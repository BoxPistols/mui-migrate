---
title: 読み込む量と描画の速さ
---

## 何を扱うか

Material UIを使うときに、読み込む量と描画の速さに関わることを、公式に書かれている範囲で説明します。importの書き方、アイコンの読み込み、読み込む量を抑える設定と道具、`sx`と`styled`と素の要素の描画の速さを順に扱います。

## importの書き方

公式の「Minimizing bundle size」は、本番のビルドではバンドラーが使わないコードを取り除くので、`@mui/material`からまとめて読み込んでも本番の量は気にしなくてよい、と書いています。差が出るのは開発中です。`@mui/material`や`@mui/icons-material`のように、すべての部品を書き出す入口（barrel）から読み込むと、開発サーバーの起動と書き換えのたびの再ビルドが遅くなります。

公式が勧めるのは、部品ごとのパスから既定の書き出しを読み込む書き方です。公式の例とデモもすべてこの書き方です。特別な設定は要りません。

```tsx
// 開発中に遅くなる書き方
import { Button, List } from '@mui/material';
```

```tsx
// 公式が勧める書き方
import Button from '@mui/material/Button';
import List from '@mui/material/List';
```

## アイコンのimport

`@mui/icons-material`は差がもっと大きく、公式は、名前付きのimportはパスからのimportより最大で6倍遅くなると書いています。アイコンのページも、読み込む量の面ではパスから読み込む書き方がいちばん安全だとしています。

```tsx
// src/TaskRow.tsx
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

type Task = { id: string; name: string; done: boolean };

export default function TaskRow({ task }: { task: Task }) {
  return (
    <ListItem>
      <ListItemIcon>
        {task.done ? <CheckCircleIcon color="success" /> : <RadioButtonUncheckedIcon />}
      </ListItemIcon>
      <ListItemText primary={task.name} secondary={task.done ? 'Done' : 'In progress'} />
    </ListItem>
  );
}
```

アイコンの見た目の種類（Outlined、Roundedなど）は、名前の末尾に付けて読み込みます（`@mui/icons-material/DeleteOutlined`）。

アイコンをフォント（`Icon`の部品）で出す方法もあります。公式は、SVGのアイコンのほうが、コードを分割でき、使えるアイコンが多く、描画も速くきれいなので、できるかぎりSVGを使うよう書いています。

## 公式が挙げる設定と道具

すでにある`@mui/material`からのimportは、codemodでパスからのimportに書き換えられます。

```bash
npx @mui/codemod@latest v5.0.0/path-imports <path>
```

書き戻りを防ぐ方法として、公式は次の2つを挙げています。

- ESLintの`no-restricted-imports`に`{ "patterns": [{ "regex": "^@mui/[^/]+$" }] }`を設定し、`@mui/material`のような入口からのimportをエラーにします
- VS Codeの`.vscode/settings.json`に`"typescript.preferences.autoImportSpecifierExcludeRegexes": ["^@mui/[^/]+$"]`を書き、自動のimportが入口から読み込まないようにします

ほかに、公式は次のことを書いています。

- Next.js 13.5以降は`optimizePackageImports`でimportが自動で最適化されるので、手で設定したりBabelのプラグインを足したりする必要はありません。Next.jsでの入れ方は[Next.jsで使う](nextjs.md)で扱います
- Parcelは既定で`package.json`の`exports`を読まず、CommonJSのコードを使います。ESMを使わせるには`@parcel/resolver-default`の`packageExports`を`true`にします

`sx`を支えるMUI Systemについては、公式は、CSSは使った分だけがクライアントに送られ、最初に読み込む量はCSSのプロパティを増やしても増えないと書いています。負担は`@emotion/react`と`@mui/system`の分で、gzipで約15kBです。Material UIを使っていれば、追加の負担はありません。

## 描画の速さ

MUI Systemの「Usage」の「Performance tradeoffs」は、CSS-in-JSを使うぶん、実行時の速さが下がると書き、次の表を載せています。値は公式の表の「Time normalized」の列のもので、素の要素を1,000個描く行が100msになっています（出典は下の公式のページ。再現の手順は公式のbenchmarkのフォルダにあります）。

| 測ったもの | 書き方 | 時間（そろえた値） |
| --- | --- | --- |
| a. 素の要素を1,000個 | `<div className="…">` | 100ms |
| b. 部品を1,000個 | `<Div>` | 112ms |
| c. styledの部品を1,000個 | `<StyledDiv>` | 181ms |
| d. `Box`を1,000個 | `<Box sx={…}>` | 296ms |

{{demo tour-bundle-and-performance/RenderTimes}}

公式は、たいていの場合はこれで十分速いとしたうえで、速さが問題になるときの回避策を挙げています。項目の多い一覧では、外側の1つの要素（表のd）に子のセレクタで見た目を書き、各項目は素の要素（表のa）にします。CSSを差し込む場所が1か所になります。

```tsx
// src/TaskList.tsx
import Box from '@mui/material/Box';

type Task = { id: string; name: string };

export default function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, '& > li': { listStyle: 'none', py: 1, color: 'text.secondary' } }}>
      {tasks.map((task) => (
        <li key={task.id}>{task.name}</li>
      ))}
    </Box>
  );
}
```

値が頻繁に大きく変わるもの（色を選ぶ画面の見本など）は、毎回ちがう値を`sx`に渡すのではなく、インラインのCSS変数で渡すよう公式は勧めています。不要な`style`要素がDOMに増えるのを避けるためです。行ごとに変わる値の渡し方は[ループの変数で変わる見た目は、propsかCSS変数で渡す](dynamic-sx-in-loop.md)で扱います。

mui-migrateで同じ比較を測った結果と、そこから言えることは[よくある疑問](qa.md)の「styledにすると速くなりますか」に書いています。測った値は https://mui-migrate.netlify.app/#bench で見られます。

## どこに見た目を書くかとの関係

表の上ではstyledのほうが`sx`より速くなりますが、この本は速さを主な理由に書く場所を選んでいません。`sx`・`styled`・テーマの使い分けは[sx・styled・テーマの使い分け](choosing.md)で扱います。

## つまずきやすい点

- `import { Delete } from '@mui/icons-material'`のように書くと、本番の量は変わらなくても、開発サーバーの起動と再ビルドが遅くなります。エディタの自動のimportがこの形で入れることがあるので、上のVS Codeの設定で止めます
- 速さを理由にすべての`sx`をstyledに替えても、公式の表の差は1,000個を描いたときのものです。まず実際の画面で測り、遅い一覧があれば、上の子のセレクタの書き方を試します
- アイコンを`Icon`の部品とアイコンのフォントで出すと、SVGのアイコンのようにコードを分割できません。公式はできるかぎりSVGのアイコンを使うよう書いています

## 確かめ方

- `grep -rE "from '@mui/[^/]+'" src`で、入口から読み込んでいる箇所が残っていないかを探します。ESLintの設定を足したら、`npx eslint src`でエラーが出ないことを確かめます
- 開発サーバーの起動にかかる時間を、書き換えの前後で比べます
- 描画の速さは、ReactのProfilerやブラウザの開発者ツールのPerformanceで、実際の一覧を描いたときの時間を測ります

## MUI公式のページ

- [Minimizing bundle size](https://mui.com/material-ui/guides/minimizing-bundle-size/)
- [Icons](https://mui.com/material-ui/icons/)
- [Material Icons](https://mui.com/material-ui/material-icons/)
- [MUI System: Usage（Performance tradeoffs）](https://mui.com/system/getting-started/usage/#performance-tradeoffs)
- [MUI System: The sx prop（Dynamic values）](https://mui.com/system/getting-started/the-sx-prop/#dynamic-values)
