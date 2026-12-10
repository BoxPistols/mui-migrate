---
title: インストールと最初の画面
---

## 何を扱うか

Material UIをプロジェクトに入れ、テーマで包んだ最初の画面を出すまでを説明します。入れるパッケージ、対応する環境、フォントとアイコン、`CssBaseline`の役目、バージョンの数え方を順に扱います。テーマの中身の書き方は[テーマを作る](theme-basics.md)で扱います。

## 入れるパッケージ

公式のインストールの手順では、`@mui/material`と、見た目を書くときに使うEmotionの2つのパッケージをいっしょに入れます。

```bash
npm install @mui/material @emotion/react @emotion/styled
```

`react`と`react-dom`はpeer dependencyで、Material UIより先に入っている必要があります。対応する範囲は、どちらも`^17.0.0 || ^18.0.0 || ^19.0.0`です。

React 18以前を使うときは、`react-is`のバージョンを、使っている`react`と同じにそろえます。Material UIは`react-is@19`を使っていて、バージョンがずれるとpropsの型の検査で実行時のエラーが出ることがあるためです。`react@18.3.1`なら、`react-is@18.3.1`を入れ、`package.json`の`overrides`に`"react-is": "^18.3.1"`と書いて固定します。

Emotionの代わりにstyled-components（`@mui/styled-engine-sc`）を使う手順もありますが、公式はサーバーで描画するプロジェクトではEmotionを強く勧めています。CDNから読み込む方法は、使わない部品も含めて全体を読み込むため、本番では勧められていません。

## 対応する環境

公式の「Supported platforms」に書かれている範囲は次のとおりです。ブラウザに足りない機能は部品の中で扱うので、JavaScriptのpolyfillを足す必要はありません。

| 対象 | 対応する範囲 |
| --- | --- |
| React | ^17.0.0以降 |
| TypeScript | 5以降 |
| Node.js（サーバーでの描画） | 14.0以降 |
| webpack | v5以降（v4以前は`??`と`?.`を扱えない） |
| Edge / Firefox | 121以降 |
| Chrome | 117以降 |
| Safari（macOS・iOS） | 17.0以降 |

## フォント

Material UIの既定のフォントはRobotoです。Fontsourceで入れる場合は、`npm install @fontsource/roboto`を実行し、入口のファイルで太さごとのCSSを読み込みます（読み込む書き方は後の`main.tsx`にあります）。既定の文字の設定が使う太さは300・400・500・700だけなので、この4つを読み込めば足ります。Google Fontsから読み込む方法もあり、その場合は`<head>`に`link`要素を書きます。

## アイコン

Material Iconsを部品として使うときは、`npm install @mui/icons-material`で入れます。このパッケージは`SvgIcon`を使って描くので、`@mui/material`がpeer dependencyです。読み込み方は2つあります。公式は、バンドルの大きさの面で1つめが最も安全だとしています。

```tsx
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
// import { DeleteOutlined } from '@mui/icons-material'; でも書ける
```

各アイコンには、Filled（既定）、Outlined、Rounded、TwoTone、Sharpの5つの形があり、名前の後ろに付けて選びます（`DeleteOutlined`など）。フォントのアイコンを`Icon`部品で出す方法もありますが、公式は、分割して読み込めて描画も速いSVGを、できる場合は勧めています。

## 画面の幅とCssBaseline

公式の「Usage」は、部品が動くために全体のスタイルは要らないとしたうえで、次の2つを足すことを勧めています。

1つめは、`<head>`に置く`<meta name="viewport" content="initial-scale=1, width=device-width" />`です。Material UIは狭い画面を先に考えて作られていて、拡大と縮小を正しく扱うために必要です。

2つめは`CssBaseline`です。ブラウザごとの違いをそろえ、Material UIに合わせたリセットを当てます。公式のページに書かれている主な働きは次のとおりです。

- `<html>`と`<body>`の余白（margin）を消す
- 背景にテーマの`palette.background.default`の色を当てる（印刷では白）
- `box-sizing`を`border-box`にし、すべての要素と`::before`・`::after`に受け継がせる
- `<body>`にテーマの`typography.body1`を当て、`<b>`と`<strong>`の太さを`typography.fontWeightBold`にする
- `enableColorScheme`を付けると、`<html>`に`color-scheme`を当て、スクロールバーなどブラウザの部品の明暗をテーマの`palette.mode`に合わせる

既存のサイトを少しずつ移すときなど、ページ全体にリセットを当てられない場合は、`ScopedCssBaseline`で包んだ部分だけに当てられます。

## ThemeProviderで包んだ最初の画面

入口のファイルで、テーマを`ThemeProvider`に渡し、その中に`CssBaseline`と画面を置きます。`ThemeProvider`はReactのcontextでテーマを渡すので、テーマを使う部品より外側に置く必要があります。

```tsx
// main.tsx
import { createRoot } from 'react-dom/client';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import TaskList from './TaskList';

const theme = createTheme();

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <TaskList />
  </ThemeProvider>,
);
```

```tsx
// TaskList.tsx
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

type Task = { id: number; name: string };

const tasks: Task[] = [
  { id: 1, name: 'Write the release notes' },
  { id: 2, name: 'Review the pull request' },
];

export default function TaskList() {
  return (
    <Container maxWidth="sm">
      <Typography variant="h6" component="h1">Tasks</Typography>
      <List>
        {tasks.map((task) => (
          <ListItem
            key={task.id}
            secondaryAction={
              <IconButton aria-label="Delete task">
                <DeleteOutlinedIcon />
              </IconButton>
            }
          >
            <ListItemText primary={task.name} />
          </ListItem>
        ))}
      </List>
      <Button variant="contained">Add task</Button>
    </Container>
  );
}
```

{{demo tour-getting-started/FirstScreen}}

`createTheme()`に何も渡さないと、既定のテーマになります。色や文字の設定を変えるときに、ここへ値を足します。書き方は[テーマを作る](theme-basics.md)にあります。

この本の入力欄の見本は、既定のテーマに、ラベルを入力欄の上に置く設定を足して描いています。設定と理由は[フォームを作る](forms.md)にあります。

## バージョンの数え方

MUIのオープンソースのパッケージはSemantic Versioning 2.0.0に従い、`major.minor.patch`の3つの数で表します。

- major: 大きな新機能と、互換性のない変更を含みます。更新のスクリプトの実行、コードの書き換え、追加のテストが要ることがあります
- minor: 新機能を含み、互換性は保ちます。上げるときの作業は要りません
- patch: 不具合の修正と小さな新機能です。上げるときの作業は要りません

公式の目安は、majorが12か月ごと、majorごとにminorがいくつか、patchが毎月です。v9.0.0は2026年4月に出ました。公式の「Versions」のページでは、v9が本番での利用を勧める最新の安定したバージョン、v10が次のバージョン（next）です。古いバージョンの説明は、v8.mui.comやv7.mui.comのように別のサイトに残っています。

次のものは互換性のない変更に数えません。`unstable_`で始まるAPI、実験的と書かれたAPI、説明の無い内部の構造、開発時の警告、プレリリースのバージョン、見た目への影響が小さいCSSの変更です。廃止するAPIは変更履歴で知らせ、移る先を示し、廃止の期間中は動き続けます。

## つまずきやすい点

- Emotionを使う構成では、公式の手順のとおり`@mui/material`、`@emotion/react`、`@emotion/styled`の3つを1回でいっしょに入れます。`@mui/material`だけを入れて済ませないようにします
- React 18で`react-is`をそろえないと、propsの型の検査で実行時のエラーが出ることがあります
- `@fontsource/roboto`を入れても、入口で4つのCSSを読み込まなければ文字はRobotoになりません
- `import { DeleteOutlined } from '@mui/icons-material'`の書き方は、バンドルの大きさに響くことがあります。使う前に[読み込む量と描画の速さ](bundle-and-performance.md)を確かめます
- `ThemeProvider`の外に置いた部品には、作ったテーマが届かず既定のテーマで描かれます

## 確かめ方

- `package.json`の`dependencies`に、`@mui/material`、`@emotion/react`、`@emotion/styled`があるかを見ます
- ブラウザの開発者ツールで`<body>`を選び、`margin`が0で、`font-family`にRobotoがあるかを見ます
- `createTheme()`に`palette.primary`の色を1つ渡し、`Add task`のボタンの色が変わればテーマが届いています

## MUI公式のページ

- [Installation](https://mui.com/material-ui/getting-started/installation/)
- [Usage](https://mui.com/material-ui/getting-started/usage/)
- [CSS Baseline](https://mui.com/material-ui/react-css-baseline/)
- [Icons](https://mui.com/material-ui/icons/)
- [Supported platforms](https://mui.com/material-ui/getting-started/supported-platforms/)
- [Material UI Versions](https://mui.com/material-ui/getting-started/versions/)
- [Theming](https://mui.com/material-ui/customization/theming/)
- [List](https://mui.com/material-ui/react-list/)
