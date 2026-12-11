---
title: "早わかり：アプリに組み込んで運用する"
---

# Next.jsで使う

## 何を扱うか

Material UIをNext.jsのApp Routerで使う手順を、公式の「Next.js integration」に沿って説明します。入れるパッケージ、`AppRouterCacheProvider`を置く場所、テーマのファイルと`'use client'`、フォントの指定、URLを読む部品と`Suspense`の関係を順に扱います。Pages Routerは要点だけを書きます。

## サーバーで描画するときに起きること

公式の「Server rendering」は、サーバーで描画するときにページが必要とするCSSもいっしょに渡すよう求めています。CSSを渡さないと、ブラウザはまずHTMLだけを描き、クライアントでCSSが差し込まれてから見た目が整います。このあいだ、見た目が崩れた画面が一瞬出ます（FOUC）。

Expressなどで自分で組むときは、リクエストごとにEmotionのキャッシュを作り、描画中に使われたCSSを取り出してHTMLに埋め込みます。Next.jsでは、この取り出しを`@mui/material-nextjs`の部品が受け持ちます。

## App Routerに入れる

`@mui/material`と`next`が入っている状態で、次の2つを足します。

```bash
npm install @mui/material-nextjs @emotion/cache
```

`app/layout.tsx`で、`<body>`の中身をすべて`AppRouterCacheProvider`で包みます。この部品は、Next.jsがHTMLを少しずつ送るあいだにMUIが作ったCSSを集め、`<head>`に入れます。使わなくても動きますが、公式は、CSSが`<body>`の中に出ないよう使うことを勧めています。

importの`v15-appRouter`は公式の例の書き方で、使っているNext.jsのバージョンに合わせて`v1X-appRouter`の数字を替えます。

テーマは`'use client'`を先頭に書いた別のファイルに置き、`layout.tsx`から読み込んで`ThemeProvider`に渡します。

```tsx
// src/theme.ts
'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
});

export default theme;
```

```tsx
// src/app/layout.tsx
import type { ReactNode } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import { Roboto } from 'next/font/google';
import theme from '../theme';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>{children}</ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
```

`cssVariables: true`はCSS変数のテーマを使うときの指定です。ダークとライトの切り替えと、最初の表示でダークがちらつくのを防ぐ`InitColorSchemeScript`は、「早わかり：テーマ」の章の「ダークモードとCSS変数のテーマ」で扱います。App Routerでは、`InitColorSchemeScript`をこの`layout.tsx`の`<body>`の最初の子に置きます。

`AppRouterCacheProvider`の`options`には、Emotionのキャッシュの設定を渡せます。たとえば`options={{ key: 'css' }}`でCSSのクラス名の接頭辞を変えられます（既定は`mui`）。

## フォントの指定

Robotoを使うときは、`next/font/google`で読み込み、その`className`を`<html>`に付けます。テーマの`fontFamily`は既定のままにします。上の`layout.tsx`がこの形です。

公式は、テーマの`typography.fontFamily`を`var(--font-roboto)`にしないよう書いています。MUIは、`fontFamily`が既定のフォントの指定と完全に一致するときだけ、Roboto向けの字間を当てます。CSS変数にするとこの判定から外れ、すべての文字の種類で字間の指定が消えます。

Roboto以外のフォントを使うときは、`next/font/google`の`variable`でCSS変数として読み込み、`<html>`に`className={inter.variable}`を付け、テーマの`typography.fontFamily`に`'var(--font-inter)'`を書きます。

## サーバーの部品とクライアントの部品

公式のページに書かれているのは次の3点です。

- テーマを作るファイルには`'use client'`を書きます
- Next.js v16で、Next.jsの`Link`をMUIの部品の`component`に渡すと「Functions cannot be passed directly to Client Components」というエラーになることがあります。`'use client'`を書いたファイルで`next/link`を読み込んでそのまま書き出し、それを使います
- `next/navigation`の`useSearchParams()`のようにURLを読むフックを使う部品は、`<Suspense>`で包みます。`page.tsx`はできるだけサーバーの部品のままにし、`useSearchParams`を呼ぶ部品だけを包みます

```tsx
// src/components/Link.tsx
'use client';
import Link from 'next/link';

export default Link;
```

`Button`などに渡す書き方と、ほかのルーティングのライブラリとの組み合わせは、「早わかり：画面を作る」の章の「部品を組み合わせる」で扱います。

`Suspense`の`fallback`には、読み込んだあとの部品と同じくらいの大きさのものを置きます。公式は`fallback={null}`を避けるよう書いています。サーバーが送る最初のHTMLにその部分が入らず、クライアントで描かれたときに配置がずれるためです。

```tsx
// src/app/tasks/page.tsx
import { Suspense } from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import TaskToolbar from './TaskToolbar';

function TaskToolbarFallback() {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center', minHeight: 56 }}>
      <Skeleton variant="rounded" width={200} height={40} />
      <Skeleton variant="rounded" width={120} height={40} />
    </Stack>
  );
}

export default function TasksPage() {
  return (
    <Suspense fallback={<TaskToolbarFallback />}>
      <TaskToolbar />
    </Suspense>
  );
}
```

`TaskToolbar`は`'use client'`を書いたファイルで、`useSearchParams()`で絞り込みの条件を読み、`TextField`や`Tabs`を描く部品です。

## Pages Routerに入れる

Pages Routerでは`@emotion/server`も足します。

```bash
npm install @mui/material-nextjs @emotion/cache @emotion/server
```

- `pages/_document.tsx`で、`documentGetInitialProps`を`getInitialProps`に使い、`DocumentHeadTags`を`<Head>`の中に置きます。TypeScriptでは、propsの型に`DocumentHeadTagsProps`を足します
- `pages/_app.tsx`で、`AppCacheProvider`をいちばん外側に置きます
- importは`@mui/material-nextjs/v15-pagesRouter`の形で、数字はNext.jsのバージョンに合わせます
- フォントは、`pages/_app.tsx`で`<Component>`を包む要素に`className`を付けます

## つまずきやすい点

- `typography.fontFamily`を`var(--font-roboto)`にすると、エラーは出ず、字間だけが変わります。Robotoのときは`<html>`の`className`で指定します
- Next.js v16で`<Button component={Link}>`と書いてエラーになるときは、`next/link`をそのまま使っています。`'use client'`のファイルを通した`Link`に替えます
- `useSearchParams`を使う部品を`Suspense`で包まないと、ビルドが失敗したり、実行時にSuspenseの境界が無いという表示が出たりします。どちらになるかはNext.jsのバージョンと、静的に描くかどうかで変わります
- MUIのほかにCSS ModulesやTailwind CSSを使うときは、`AppRouterCacheProvider`の`options`に`enableCssLayer: true`を渡します。MUIのCSSが`@layer mui`に入り、層を持たないほかのCSSのほうが優先されます

## 確かめ方

- 本番のビルドを動かし、ページを読み込み直したときに、見た目の崩れた画面が一瞬出ないかを見ます
- ブラウザの開発者ツールで、MUIのCSSの`<style>`要素が`<head>`に入っているかを見ます
- ブラウザの開発者ツールで通信を遅くして、`Suspense`の`fallback`から本来の部品に替わるときに配置がずれないかを見ます

## MUI公式のページ

- [Next.js integration](https://mui.com/material-ui/integrations/nextjs/)
- [Server rendering](https://mui.com/material-ui/guides/server-rendering/)
- [Routing libraries](https://mui.com/material-ui/integrations/routing/)
- [InitColorSchemeScript](https://mui.com/material-ui/react-init-color-scheme-script/)

# 読み込む量と描画の速さ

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

- Next.js 13.5以降は`optimizePackageImports`でimportが自動で最適化されるので、手で設定したりBabelのプラグインを足したりする必要はありません。Next.jsでの入れ方は「早わかり：アプリに組み込んで運用する」の章の「Next.jsで使う」で扱います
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

値が頻繁に大きく変わるもの（色を選ぶ画面の見本など）は、毎回ちがう値を`sx`に渡すのではなく、インラインのCSS変数で渡すよう公式は勧めています。不要な`style`要素がDOMに増えるのを避けるためです。行ごとに変わる値の渡し方は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ループの変数で変わる見た目は、propsかCSS変数で渡す」の章で扱います。

mui-migrateで同じ比較を測った結果と、そこから言えることは「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「よくある疑問」の章の「styledにすると速くなりますか」に書いています。測った値は https://mui-migrate.netlify.app/#bench で見られます。

## どこに見た目を書くかとの関係

表の上ではstyledのほうが`sx`より速くなりますが、この本は速さを主な理由に書く場所を選んでいません。`sx`・`styled`・テーマの使い分けは「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「sx・styled・テーマの使い分け」の章で扱います。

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

# アクセシビリティ

## 何を扱うか

MUIの部品は、キーボードの操作やARIAのロールの多くを部品の側で用意しています。一方で、ラベルの結び付けや、アイコンだけのボタンの名前のように、使う側が指定しないと足りないものもあります。この章は、公式のページに書かれている範囲で、部品ごとに「MUIが用意していること」と「使う側が指定すること」を分けて示し、フォーカスの見た目と色のコントラストの決め方、確かめ方を説明します。

## 公式の適合の報告で分かること

公式のAccessibilityのページは、WCAG 2.2のレベルAとAAに対して、部品がどこまで満たしているかをVPATの形式でまとめた報告です。v9.6.0の時点で評価されているのは13の部品（Accordion、AccordionSummary、Avatar、Button、Checkbox、CircularProgress、LinearProgress、Radio、RadioGroup、Switch、TextField、ToggleButton、ToggleButtonGroup）です。報告には次の制限が書かれています。

- Select、Autocomplete、Dialog、Menu、Table、Tabs、Slider、Tooltip、Snackbar、Drawerはまだ評価されておらず、報告はこれらについて何も述べていません
- 読み上げの道具（支援技術）を使った試験はまだ行われていません
- 部品は既定のpropsと既定のテーマで、1つずつ評価されています。カスタマイズや組み合わせ方、周りのページで結果は変わります
- 外部の監査を受けていない自己評価です

報告は、基準ごとに誰が満たす責任を持つかを、部品、使い方どおりに使ったときの共同、使う側の3つで記録しています。公式は、MUIで作ったアプリが自動的にアクセシブルになるわけではなく、製品としてWCAGを満たす責任は作るチームにあると書いています。ブロックを飛ばす手段（2.4.1）やページの言語（3.1.1）のような、ページやアプリの単位の基準も使う側の責任です。

## 部品ごとの分担

次の表は、各部品のページのAccessibilityの節と、Dialogが参照するModalのページから作りました。

| 部品 | MUIが用意していること | 使う側が指定すること |
| --- | --- | --- |
| Dialog（Modal） | フォーカスを中身へ移し、閉じるまで中に留める。適切なARIAのロールを自動で付ける。背面の操作を止める | 題を指す`aria-labelledby`。説明があれば`aria-describedby`。確認を求める警告には`role="alertdialog"` |
| TextField | `id`を渡すと、ラベルと補足の文を入力欄に結び付ける | 一意の`id`。FormControlで組み立てるときは、ラベル（`FormLabel`か`InputLabel`）の`htmlFor`と、入力の`aria-describedby` |
| Tabs | タブの間のフォーカスとキーボードの操作。既定は矢印キーで移ってから選ぶ手動の方式 | Tabsの`aria-label`か`aria-labelledby`。各Tabと`role="tabpanel"`のパネルを`id`、`aria-controls`、`aria-labelledby`で結ぶ |
| Tooltip | 表示中は中身を子の要素に自動で結び付ける。既定では子のラベルになる。ポインタを中身へ動かしても閉じない | 子がすでに見える文字か`aria-label`を持つなら`describeChild`で説明として結ぶ。子はフォーカスでき、ポインタを当てられる要素にする |
| IconButton | `focusVisible`を有効にしたときのフォーカスの輪郭 | `aria-label`で名前を付ける（公式の例はすべて付けている） |
| Button | `focusVisible`を有効にしたときのフォーカスの輪郭。読み込み中の`loading`の状態 | `component`で`<div>`のような要素を描くときは`nativeButton={false}`を渡し、キーボードで操作できるようにする |

Tabsは、パネルに中身へのフォーカスできる要素が無いときに、パネルへ`tabIndex={0}`を付けるよう公式が勧めています。`@mui/lab`の`TabContext`、`TabList`、`TabPanel`を使うと、タブとパネルを結ぶ指定を自分で書かずに済みます。選んだタブを矢印キーの移動に合わせて切り替えたいときは、Tabsに`selectionFollowsFocus`を渡します。

Tooltipの中身は、省略された文字の代わりの全文として使わないよう公式が書いています。`disableInteractive`を渡すと、ポインタを中身へ動かしたときに閉じるようになり、WCAG 2.2の1.4.13（レベルAA）を満たさなくなります。無効のボタンにTooltipを付けるときは、`<span>`で包みます。

## 使う側の指定を入れた例

タスクを消す前に確かめるダイアログと、アイコンだけの削除のボタンです。

```tsx
import { useId, useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';

export function DeleteTaskButton({ taskName, onDelete }: { taskName: string; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <>
      {/* アイコンだけのボタンは、aria-labelで名前を付ける。Tooltipは説明として結ぶ */}
      <Tooltip describeChild title="Delete this task">
        <IconButton aria-label={`Delete ${taskName}`} onClick={() => setOpen(true)}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        role="alertdialog"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <DialogTitle id={titleId}>Delete task?</DialogTitle>
        <DialogContent>
          <DialogContentText id={descriptionId}>{taskName} will be removed from Tasks.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={onDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
```

IconButtonに`aria-label`があるので、Tooltipは`describeChild`で説明として結びます。`aria-label`を付けずにTooltipだけで名前を与える書き方も公式は認めていますが、その場合は`describeChild`を付けません。付けると子の名前が無くなります。

## フォーカスの見た目を決める

v9.4から、テーマの`focusVisible`でキーボードのフォーカスの印をCSSで描けます。`focusVisible: true`にすると、ButtonBaseから派生するすべての部品が、キーボードでフォーカスされたときに`palette.primary.main`の色で、太さ2px、2px離れた実線の輪郭を描きます。公式の報告は、既定の状態のフォーカスの印がリップルや背景の淡い色で、コントラストが確かめられていないことを既知の課題に挙げ、この設定を回避策として示しています。この輪郭はリップルに頼らないので、`disableRipple`でも見えます。

```tsx
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  focusVisible: true,
  palette: {
    // 文字色を決めるしきい値を、WCAGの1.4.3が求める4.5:1に合わせる
    contrastThreshold: 4.5,
  },
});
```

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><span class="x8">createTheme()</span><div class="x9"><span class="Mui-focusVisible x0" role="button" style="text-align: center;">Add task</span><span class="Mui-focusVisible x1" role="button" style="text-align: center;">Cancel</span><span class="Mui-focusVisible x2" aria-label="Delete Review PR" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span><div class="Mui-focusVisible xb" tabindex="0" role="button"><span class="xc">In progress</span></div></div></div><div class="x7"><span class="x8">focusVisible: true</span><div class="x9"><span class="Mui-focusVisible x3" role="button" style="text-align: center;">Add task</span><span class="Mui-focusVisible x4" role="button" style="text-align: center;">Cancel</span><span class="Mui-focusVisible x5" aria-label="Delete Review PR" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span><div class="Mui-focusVisible xd" tabindex="0" role="button"><span class="xc">In progress</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x3,.x1,.x4{--variant-textColor:#1976d2;--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0,.x3{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1,.x4{border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x2,.x5,.xb,.xd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x2,.x5{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:rgba(0,0,0,0.54)}.xb,.xd{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.mui-demo{justify-content:center;padding:24px;display:flex}.x6{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x7,.x9{display:flex}.x7{flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x9{flex-direction:row;gap:16px;flex-wrap:wrap;align-items:center}.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;color:rgba(0,0,0,0.6)}.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xc{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:16px}.x0.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.xb.Mui-focusVisible{background-color:rgba(0,0,0,0.2)}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12),var(--_focusVisible-shadow,0 0)}.x4.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x5.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.xd.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}</style>
```

:::details FocusVisible.tsx（コード、60行）
```tsx:FocusVisible.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'focusVisible: true', theme: createTheme({ focusVisible: true, palette: { contrastThreshold: 4.5 } }) },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// フォーカスの印を見比べる部品の並び
const Controls = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

// 見本は動かないので、キーボードでフォーカスされた状態をclassName="Mui-focusVisible"で最初から描く
export default function FocusVisible() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <Caption variant="caption">{label}</Caption>
            <Controls direction="row" spacing={2} useFlexGap>
              <Button variant="contained" className="Mui-focusVisible">Add task</Button>
              <Button className="Mui-focusVisible">Cancel</Button>
              <IconButton aria-label="Delete Review PR" className="Mui-focusVisible">
                <DeleteIcon />
              </IconButton>
              <Chip label="In progress" onClick={() => {}} className="Mui-focusVisible" />
            </Controls>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

公式のページに書かれている調整は次のとおりです。

- `focusVisible`にCSSのオブジェクトを渡すと、既定の輪郭に混ぜて使います。`outlineColor`だけを渡せば、太さと離れ方は2pxのまま色だけが変わります
- `boxShadow`を足すと、輪郭の外側に2つめの層が付き、どの背景の上でも見える2色の輪郭になります。`boxShadow`は1層だけにします。カンマで区切った複数の層は使えません
- 輪郭をbox-shadowに置き換えるときは、`outline: 'none'`ではなく`outlineColor: 'transparent'`にします。強制カラーモードではbox-shadowが消えて輪郭がシステムの色で描かれるので、`outline: 'none'`にすると印が何も残りません
- Tab、MenuItem、ListItemButton、Select、Autocompleteなどは、はみ出しが切られないよう内側に印を描きます。v9.6から、これらの印は`insetOverrides`で変えられます
- 部品ごとに外側と内側を選び直すときは、スタイルの上書きで`theme.applyFocusVisible('outset')`か`theme.applyFocusVisible('inset')`を使います。分割代入した関数では動きません

`focusVisible`を有効にすると、Chip、MenuItem、ListItemButtonなどが持っていた半透明の背景によるフォーカスの見た目は外れ、テーマの印だけになります。テーマの値をどこに書くかは「早わかり：テーマ」の章の「テーマを作る」で扱っています。

## 色のコントラスト

パレットの`contrastText`は、`contrastThreshold`の値を使って、背景との差が大きくなるよう計算されます。既定値は3で、3:1の最小のコントラスト比を表します。公式は、WCAG 2.2の1.4.3が求める4.5:1を満たすには、上の例のように`contrastThreshold`を4.5にするよう書いています。ただし、この値は逆の効果を生むことがあるので、APCAの方式でコントラストが良くなったかを確かめるよう添えています。

公式の報告は、既定のパレットの一部の色が最小のコントラストに届かないことも既知の課題に挙げ、当たる色をパレットで上書きするよう書いています。Windowsのハイコントラストモード（強制カラー）では、v9.1.0からの`enhanceHighContrast`に作ったテーマを渡すと、`@media (forced-colors: active)`の上書きが当たる部品に加わります。パレットの組み方は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「直書きの色はテーマの色にする」の章にあります。

## つまずきやすい点

- `<IconButton><DeleteIcon /></IconButton>`と書くと、ボタンに名前がありません。`aria-label`を付けるか、`describeChild`の無いTooltipで包みます
- Tooltipは既定で子のラベルになります。公式は、子がすでに見える文字か`aria-label`を持つときは、`describeChild`を付けて説明として結ぶよう書いています
- `id`を渡さないTextFieldは、画面がハイドレートされるまでラベルが入力欄に結び付きません。サーバーで描く画面では`id`を渡します
- Dialogの中にDialogTitleを置くと、Dialogが作ったidで題とダイアログが結び付きます。Modalを直接使うときと、DialogTitle以外の要素を題にするときは結び付かないので、題に`id`を付け、それを指す`aria-labelledby`を自分で付けます
- 色の付いたToggleButtonは、選ばれた状態をほぼ色の違いだけで示します。公式はアイコンのような色以外の手がかりを足すよう書いています
- 読み込み中のButtonや、エラーになったTextFieldの状態の変化は読み上げられません。公式は自前の`aria-live`の領域を隣に置くよう書いています
- テーマを広げて`createTheme({ ...base, palette })`のように色だけを変えると、フォーカスの色は元のパレットのままです。同じ呼び出しで`focusVisible`も渡し直します

## 確かめ方

- マウスを使わず、Tabキーと矢印キーだけで画面を操作します。フォーカスの輪郭がどの部品でも見えるか、ダイアログを開くとフォーカスが中へ移り、閉じるまで外へ出ないかを見ます
- Tabsは、既定では矢印キーで移っただけでは選ばれず、`selectionFollowsFocus`を付けたときは移ると選ばれます。意図した動きになっているかを見ます
- ブラウザの開発者ツールでアクセシビリティのツリーを開き、IconButton、Dialog、Tabs、TextFieldに名前が付いているかを確かめます。公式の報告も、読み上げの道具の試験の代わりに、このツリーから評価しています
- 強制カラーモードで、フォーカスの印が消えていないかを見ます
- 部品のテストで役割と名前から要素を探すと、名前の付け忘れはテストが落ちて分かります。書き方は「早わかり：アプリに組み込んで運用する」の章の「日本語の表示とテスト」にあります

## MUI公式のページ

- [Accessibility conformance report](https://mui.com/material-ui/getting-started/accessibility/)
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Modal](https://mui.com/material-ui/react-modal/)
- [Text Field](https://mui.com/material-ui/react-text-field/)
- [Tabs](https://mui.com/material-ui/react-tabs/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Button](https://mui.com/material-ui/react-button/)

# 日本語の表示とテスト

## 何を扱うか

MUIの既定の言語は英語（米国）です。この章は、ページ送りのような部品が自分で出す文言を日本語にする方法と、日本語のフォントをテーマで指定する方法を説明します。後半では、公式のTestingのページが勧めるテストの書き方を、タスク一覧の部品の例で示します。

## 部品の文言を日本語にする

部品が自分で出す文言は、テーマにlocaleを渡して、アプリ全体でまとめて切り替えます。localeは`@mui/material/locale`からimportし、`createTheme`の2つめの引数に渡します。公式の対応している言語の一覧に、日本語は次の名前で載っています。

| 言語 | BCP 47の言語タグ | importの名前 |
| --- | --- | --- |
| Japanese | ja-JP | `jaJP` |

```tsx
import { createTheme } from '@mui/material/styles';
import { jaJP } from '@mui/material/locale';

export const theme = createTheme(
  {
    typography: {
      fontFamily: ['"Noto Sans JP"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'].join(','),
    },
  },
  jaJP,
);
```

作ったテーマは、いつもどおり`ThemeProvider`でアプリを包んで渡します。公式のページの例では、TablePaginationの1ページの行数や件数の表示が、渡したlocaleの言語に変わります。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><span class="x4">createTheme()</span><div class="x5"><div class="x6"><div class="x7"></div><p id="_r_3_" class="x8">Rows per page:</p><div class="MuiInputBase-root MuiTablePagination-select x9"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_3_" id="_r_2_" class="MuiSelect-select MuiTablePagination-select x0">10</div><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="x8">1–10 of 42</p><div class="MuiTablePagination-actions"><span class="Mui-disabled Mui-disabled x1" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="x1" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div><div class="x3"><span class="x4">createTheme({ … }, jaJP)</span><div class="x5"><div class="x6"><div class="x7"></div><p id="_r_c_" class="x8">ページあたりの行数:</p><div class="MuiInputBase-root MuiTablePagination-select x9"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_c_" id="_r_b_" class="MuiSelect-select MuiTablePagination-select x0">10</div><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="x8">1～10 / 42</p><div class="MuiTablePagination-actions"><span class="Mui-disabled Mui-disabled x1" aria-label="前のページへ" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="x1" aria-label="次のページへ" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:24px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;width:100%}.x3{border:1px solid;border-color:rgba(0,0,0,0.12);border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;padding:12px 16px 0px;font-family:monospace;color:rgba(0,0,0,0.6)}.x5{overflow:auto;color:rgba(0,0,0,0.87);font-size:0.875rem}.x6{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px;min-height:52px;padding-right:2px}.x7{flex:1 1 100%}.x8,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x8{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.x9{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xb,.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xa{position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x5:last-child{padding:0}@media (min-width:600px){.x6{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.x6{min-height:48px}}}@media (min-width:600px){.x6{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.x6{min-height:52px}}@media (min-width:600px){.x6{min-height:52px;padding-right:2px}}.x6 .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.x9.Mui-disabled{color:rgba(0,0,0,0.38)}.x9 .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:#fff}.x0.x0.x0{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}.x0.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xa.Mui-disabled{color:rgba(0,0,0,0.26)}.x1.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}</style>
```

:::details JapaneseLocale.tsx（コード、43行）
```tsx:JapaneseLocale.tsx
import Stack from '@mui/material/Stack';
import TablePagination from '@mui/material/TablePagination';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { jaJP } from '@mui/material/locale';

// 2つめの引数にlocaleを渡すと、TablePaginationが自分で出す文言がその言語になる
const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'createTheme({ … }, jaJP)', theme: createTheme({}, jaJP) },
];

// 入れ子のテーマの地の色と文字の色で描く、枠のある面
const LocalePanel = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  padding: theme.spacing(1.5, 2, 0),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function JapaneseLocale() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <LocalePanel>
            <Caption variant="caption">{label}</Caption>
            <TablePagination component="div" count={42} page={0} rowsPerPage={10} rowsPerPageOptions={[10, 25]} onPageChange={() => {}} />
          </LocalePanel>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

公式のページに書かれている注意は次のとおりです。

- Data GridとData Grid Proは、独自のlocalizationのページを持っています
- 訳を自分で作るときや、英語の文言を変えたいときは、GitHubにあるlocaleのファイル（`packages/mui-material/src/locale/index.ts`）をプロジェクトに写し、直してから、そのファイルのlocaleをimportします
- 右から左へ書く言語は別のガイドで扱っています

テーマの作り方そのものは「早わかり：テーマ」の章の「テーマを作る」にあります。

## 日本語のフォントを指定する

フォントは`theme.typography.fontFamily`で変えます。公式の例は、既定のRobotoの代わりにシステムのフォントを使う指定を、名前の配列を`join(',')`でつないで書いています。上の例は、その並びの先頭に日本語のフォントを足したものです。CSSの`font-family`と同じく、先頭のフォントが使えないときは次の候補が使われます。

文字の大きさについて、公式の`typography.fontSize`の例には、中国語と日本語は文字が大きく見えることが多いので小さめの値が合うことがある、という注記があります。`fontSize`の既定値は14です。

```tsx
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  typography: {
    // 公式の例の値。日本語の文字は大きく見えやすいので、既定の14より小さくしている
    fontSize: 12,
  },
});
```

`<html>`の文字の大きさを変えているときは、`typography.htmlFontSize`でその値をMUIに伝えます。公式は、`<html>`の文字の大きさを変えると、ブラウザで文字を大きくしている利用者の設定を損なうことがあると書いています。

フォントのファイルを自分の配信元から読み込むときは、`woff2`のファイルをimportし、`@font-face`をCssBaselineのスタイルの上書きで宣言します。`@font-face`を複数書くときは、先に書いた宣言が置き換わらないよう、文字列のCSSで書きます。文字の大きさをsxで上書きしない理由は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「文字の大きさはsxで上書きせず、Typographyのvariantで指定する」の章にあります。

## テストについて公式が書いていること

公式のTestingのページは短く、書かれているのは次のことです。

- アプリのテストは、MUIに強く結び付けずに書くことを勧めています。MUI自身の部品も内部ではそう試験しています
- この書き方を正面から支える道具として`@testing-library/react`を挙げています
- たとえばTextFieldを描いたとき、テストはMUIのTextFieldの部品そのものを探すのではなく、`input`や`[role="textbox"]`を探すべきだとしています
- Reactの部品の木に頼らなければ、MUIの内部の変更や、スナップショットのテストをするならcontextのproviderのような包む部品を足したときにもテストが壊れにくくなります
- スナップショットのテストは勧めていません

テストを動かす道具（`test`、`expect`、DOMの環境）については書かれていません。次の例では、テストの実行にVitestを使っています。これはこの本での選択で、公式が勧めているものではありません。

## タスク一覧を役割と名前で確かめる

確かめる部品です。TextFieldに`id`と`label`を渡し、削除のIconButtonには`aria-label`を付けます。

```tsx
// TaskList.tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';

export function TaskList() {
  const [name, setName] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);

  return (
    <Stack spacing={2}>
      <Typography variant="h6" component="h2">Tasks</Typography>
      <TextField id="task-name" label="Task name" value={name} onChange={(e) => setName(e.target.value)} />
      <Button onClick={() => { setTasks([...tasks, name]); setName(''); }}>Add task</Button>
      {tasks.map((task) => (
        <Stack key={task} direction="row" spacing={1}>
          <Typography>{task}</Typography>
          <IconButton aria-label={`Delete ${task}`} onClick={() => setTasks(tasks.filter((t) => t !== task))}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      ))}
    </Stack>
  );
}
```

テストは、MUIの部品の名前やクラス名を使わず、利用者に見える役割と名前で要素を探します。

```tsx
// TaskList.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { ThemeProvider } from '@mui/material/styles';
// 上の「部品の文言を日本語にする」で作ったテーマ
import { theme } from './theme';
import { TaskList } from './TaskList';

test('adds and deletes a task', async () => {
  render(
    <ThemeProvider theme={theme}>
      <TaskList />
    </ThemeProvider>,
  );

  // TextFieldの部品ではなく、role="textbox"とラベルの名前で探す
  fireEvent.change(screen.getByRole('textbox', { name: 'Task name' }), { target: { value: 'Write report' } });
  // ボタンのクリックは、波紋の表示の更新を待つためにactとawaitで包む
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Add task' })); });

  // アイコンだけのボタンも、aria-labelの名前で探せる
  const deleteButton = screen.getByRole('button', { name: 'Delete Write report' });
  await act(async () => { fireEvent.click(deleteButton); });
  expect(screen.queryByRole('button', { name: 'Delete Write report' })).toBeNull();
});
```

`getByRole`は、当たる要素が無いと例外を投げてテストを落とします。そのため、TextFieldの`label`やIconButtonの`aria-label`を付け忘れると、このテストは要素を見つけられずに落ちます。アクセシビリティの指定は「早わかり：アプリに組み込んで運用する」の章の「アクセシビリティ」で扱っています。

ラベルを入力欄の上に置くテーマ（「早わかり：画面を作る」の章の「フォームを作る」）を入れても、このテストは書き換えずに済みます。テーマが変えるのはラベルの場所と大きさだけです。TextFieldのラベルは`<label>`要素のままで、`for`で入力欄の`id`に結び付いているので、`getByRole('textbox', { name: 'Task name' })`や`getByLabelText('Task name')`で同じ入力欄が見つかります。

## つまずきやすい点

- Data Gridを使うときは、このページの手順だけで済ませず、Data Gridのlocalizationのページも確かめます
- `fontFamily`に`'Noto Sans JP'`のように空白を含む名前を書くときは、公式の例の`'"Segoe UI"'`と同じく、名前を引用符で囲みます
- `.MuiTextField-root`のようなクラス名や、部品の木の形でテストの要素を探すと、MUIの内部が変わったときに壊れます。公式は`input`や`role`で探すよう書いています
- ボタン、Checkbox、Chip、Radio Group、Switch、Tabsへの`fireEvent`を`act`と`await`で包まないと、Reactの警告が出ます。v6で波紋の表示の作りが変わったためで、公式のv6への手引きに書かれています。ほかのバージョンでの変更は「早わかり：アプリに組み込んで運用する」の章の「バージョンを上げる」にまとめています
- テストの`render`をThemeProviderで包まないと、テーマに渡したlocaleやフォントの指定は当たりません。文言を確かめるテストでは、アプリと同じテーマで包みます

## 確かめ方

- TablePaginationのように文言を出す部品を画面に置き、表示が日本語に変わっているかを見ます
- ブラウザの開発者ツールで文字の要素を選び、使われているフォントが`fontFamily`の先頭のものになっているかを見ます
- テストで、ラベルを一時的に消してみて、`getByRole`がテストを落とすことを確かめます。落ちないなら、そのテストは名前を確かめていません

## MUI公式のページ

- [Localization](https://mui.com/material-ui/guides/localization/)
- [Testing](https://mui.com/material-ui/guides/testing/)
- [Upgrade to v6](https://mui.com/material-ui/migration/upgrade-to-v6/)
- [Typography](https://mui.com/material-ui/customization/typography/)

# バージョンを上げる

## 何を扱うか

Material UIをv5から最新のv9まで上げるときに、各段階で何が変わるかと、公式が勧める進め方を説明します。公式の移行の手引きは、v5からv6、v6からv7、v7からv9の3つに分かれています。この章はその3つと、Gridの移行、廃止された書き方の移行のページを元にしています。

## 各段階で変わること

公式の手引きに書かれている主なものを、段階ごとに並べます。すべての変更は各手引きにあります。

### v5からv6

- 必要な条件: React 17以上（v5と同じ）。TypeScript 4.7以上。Node.js 14以上。IE 11は対象外
- 主な壊れる変更: UMDのバンドルの削除。`Grid2`の大きさのpropsが`size`と`offset`に。`ListItem`の`button`などの削除。Accordionの見出しが`<h3>`で包まれる
- codemod: `v6.0.0/grid-v2-props`、`v6.0.0/list-item-button-prop`、`v6.0.0/styled`、`v6.0.0/sx-prop`、`v6.0.0/theme-v6`

### v6からv7

- 必要な条件: TypeScript 4.9以上
- 主な壊れる変更: `package.json`の`exports`による2段以上の深さのimportの禁止。`Grid`が`GridLegacy`に、`Grid2`が`Grid`に改名。`InputLabel`の`size="normal"`が`"medium"`に。v5で廃止した`createMuiTheme`や`Hidden`などの削除。`@mui/lab`の一部の部品が`@mui/material`へ
- codemod: `v7.0.0/grid-props`、`v7.0.0/input-label-size-normal-medium`、`v7.0.0/lab-removed-components`

### v7からv9

- 必要な条件: 既定の対象のブラウザがChrome 117、Firefox 121、Safari 17.0などに上がる
- 主な壊れる変更: 廃止されていた書き方の削除（system propsを含む）。`GridLegacy`の削除。`Grid`の`direction="column"`の削除。`Dialog`と`Modal`の`disableEscapeKeyDown`の削除。末尾が`Outline`のアイコン23個の削除
- codemod: `deprecations/<名前>`の各codemod、`v9.0.0/system-props`

### Reactとほかのパッケージのバージョン

React 18以前を使っているときは、v6とv7の手引きが、`react-is`を使っている`react`と同じバージョンにそろえるよう書いています。v6以降は`react-is@19`を使っていて、ずれるとpropsの型の検査で実行時のエラーが出ることがあるためです。v9の手引きには、ReactとTypeScriptの最低のバージョンの記載がありません。v9で対応する範囲は「早わかり：インストールと部品の全体像」の章の「インストールと最初の画面」の「対応する環境」にあります。

いっしょに使っているMUIのパッケージ（`@mui/icons-material`、`@mui/system`、`@mui/lab`、`@mui/material-nextjs`、`@mui/utils`など）も、同じバージョンに上げます。MUI Xのパッケージ（`@mui/x-data-grid`など）はバージョンの付け方が別で、v6とv7の手引きは、上げる作業のあいだは変えないよう書いています。

## v8が無いこと

公式の「Versions」の表にはv8の行がありますが、リリースノートの欄は空です。リリースの予定の表は、v7.0.0（2025年3月）の次がv9.0.0（2026年4月）です。v9の手引きも、v7からv9へ上げる手順として書かれています。v8を飛ばした理由は、読んだページには書かれていませんでした。

## 進め方

公式の手引きが勧めていることを、順に並べます。

1. 段階ごとの手引きに沿って、1つずつ上げます。v6とv7の手引きは、ReactやTypeScriptを上げたあと、アプリがエラーなしで動くことを確かめ、変更をコミットしてから次へ進むよう書いています
2. 廃止された書き方は、次の大きなバージョンで削除されます。v6とv7の手引きは、使い始めるときにすぐ直す必要はないとしていますが、v9では削除されているので、v7のうちに直しておきます。廃止された書き方のcodemodは、次のコマンドでまとめて実行できます

```bash
npx @mui/codemod@latest deprecations/all <path>
```

3. 各段階のcodemodを実行し、codemodが扱わない箇所を手で直します。たとえばGridのcodemodは、`styled(Grid)`や`Grid`を包んだ部品を書き換えません
4. Gridの移行は、Material UIのバージョンを上げ終えてから行うよう、Gridの手引きが書いています

v6で入った`theme.applyStyles()`は、ダークの見た目を`theme.palette.mode`の分岐で書く代わりの書き方です。v7からは、CSS変数とライト・ダークの両方を持つテーマで、モードを切り替えても`theme.palette.mode`が変わらなくなりました。書き方は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」の章で扱います。

v9で削除されたsystem propsは、codemodで`sx`に移せます。

```bash
npx @mui/codemod@latest v9.0.0/system-props <path/to/folder>
```

```tsx
// 変更前（v9では使えない）
<Typography mt={2} color="text.secondary">Tasks</Typography>

// 変更後
<Typography sx={{ mt: 2, color: 'text.secondary' }}>Tasks</Typography>
```

codemodは、書かれていた場所のまま`sx`に移します。移したあとの`sx`を残すか、styledの部品やテーマに移すかは、「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「sx・styled・テーマの使い分け」の章で決めます。

## Gridの書き方の変更

v7で、それまでの`Grid`は`GridLegacy`に、v6で安定した`Grid2`は`Grid`に名前が替わりました。v9で`GridLegacy`は削除されています。今の`Grid`では、`item`と`zeroMinWidth`は要らず、画面の幅ごとの大きさは`size`に書きます。`xs`のように`true`を渡していたものは`size="grow"`にします。

```tsx
// src/TaskGrid.tsx
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

type Task = { id: string; name: string };

export default function TaskGrid({ tasks }: { tasks: Task[] }) {
  return (
    <Grid container spacing={2}>
      {tasks.map((task) => (
        <Grid key={task.id} size={{ xs: 12, sm: 6 }}>
          <Paper>{task.name}</Paper>
        </Grid>
      ))}
    </Grid>
  );
}
```

`GridLegacy`から移すときのcodemodは`v7.0.0/grid-props`です。先にimportを`@mui/material/Grid`に替えてから実行します。並べ方そのものは「早わかり：レイアウトとレスポンシブ」の章の「Box・Stack・Grid・Containerで並べる」で扱います。

## つまずきやすい点

- 今の`Grid`は負のmarginを使わず、項目の間を`gap`で空けます。`Grid`の`container`は、既定では親の幅いっぱいに広がりません。広げるときは`sx={{ width: '100%' }}`か、親がflexなら`sx={{ flexGrow: 1 }}`を付けます
- `Grid`で縦に並べていた（`direction="column"`）箇所は、v9では`Stack`に替えます
- v7からは、`@mui/material/styles/createTheme`のような2段以上の深さのimportがバンドラーで止められます。`@mui/material/styles`から読み込みます。テーマの型を広げる`declare module`も、`@mui/material/styles`に向けます
- v9で削除された`ErrorOutline`のようなアイコンは、名前に`d`を足すだけでは同じ見た目にならないことがあります。`ErrorOutlined`は塗りつぶした円です。同じ見た目にするには`ErrorOutlineOutlined`を使います
- v9では、`<button>`を描く部品（`Button`など）の`component`に、`<div>`のようなボタンでない要素を描く部品を渡すとき、`nativeButton={false}`を付けます。付け忘れると開発中に警告が出ます

## 確かめ方

- 各段階で、型の検査とテストを実行し、アプリがエラーなしで動くことを確かめてからコミットします
- テストの書き換えが要ることがあります。v6では、波紋の表示が変わったため、`fireEvent`のクリックを`act`と`await`で包みます。v7では、本番のビルドで`@mui/icons-material`のアイコンに既定の`data-testid`が付かなくなりました。v9では、jsdomやhappy-domの判定のしかたが変わり、CIの結果が変わることがあります
- 開発中のコンソールに出る警告を見ます。公式は、次の大きなバージョンで壊れる変更を開発中の警告で知らせています
- 見た目の変化は、上げる前と後の画面を撮って比べます。mui-migrateの公開サイト https://mui-migrate.netlify.app/ には、変換の前後の画面を並べて比べる画面があります

## MUI公式のページ

- [Upgrade to v9](https://mui.com/material-ui/migration/upgrade-to-v9/)
- [Upgrade to v7](https://mui.com/material-ui/migration/upgrade-to-v7/)
- [Upgrade to v6](https://mui.com/material-ui/migration/upgrade-to-v6/)
- [Upgrade to Grid v2](https://mui.com/material-ui/migration/upgrade-to-grid-v2/)
- [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/)
- [Material UI Versions](https://mui.com/material-ui/getting-started/versions/)
