---
title: "早わかり：インストールと部品の全体像"
---

# インストールと最初の画面

## 何を扱うか

Material UIをプロジェクトに入れ、テーマで包んだ最初の画面を出すまでを説明します。入れるパッケージ、対応する環境、フォントとアイコン、`CssBaseline`の役目、バージョンの数え方を順に扱います。テーマの中身の書き方は「早わかり：テーマ」の章の「テーマを作る」で扱います。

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

```html-embed
<div class="mui-demo"><div class="x2"><h1 class="MuiTypography-root x3">Tasks</h1><ul class="x4"><li class="x5"><div class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Write the release notes</span></div><div class="x8"><span class="x0" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div></li><li class="x5"><div class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Review the pull request</span></div><div class="x8"><span class="x0" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div></li></ul><span class="x1" role="button" style="text-align: center;">Add task</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.x1{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;margin-left:auto;box-sizing:border-box;margin-right:auto;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing))}.x3,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x3{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x7{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x4{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x5{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-right:48px}.x6{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x8{position:absolute;right:16px;top:50%;transform:translateY(-50%)}.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x2{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:600px){.x2{max-width:600px}}.MuiTypography-root:where(.x6 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x6 .MuiListItemText-secondary){display:block}</style>
```

```tsx:FirstScreen.tsx
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

type Task = { id: number; name: string };

const tasks: Task[] = [
  { id: 1, name: 'Write the release notes' },
  { id: 2, name: 'Review the pull request' },
];

// 章のTaskList.tsxと同じ画面。createTheme()に何も渡さない既定のテーマで描く
export default function FirstScreen() {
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

`createTheme()`に何も渡さないと、既定のテーマになります。色や文字の設定を変えるときに、ここへ値を足します。書き方は「早わかり：テーマ」の章の「テーマを作る」にあります。

この本の入力欄の見本は、既定のテーマに、ラベルを入力欄の上に置く設定を足して描いています。設定と理由は「早わかり：画面を作る」の章の「フォームを作る」にあります。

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
- `import { DeleteOutlined } from '@mui/icons-material'`の書き方は、バンドルの大きさに響くことがあります。使う前に「早わかり：アプリに組み込んで運用する」の章の「読み込む量と描画の速さ」を確かめます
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

# 部品の全体像と選び方

## 何を扱うか

Material UIにどんな部品があるかを、公式の分類に沿って一覧にします。そのうえで、役目の近い部品（DialogとDrawerとPopoverとMenu、SnackbarとAlert、SelectとAutocomplete）をどう選ぶかを、公式のページに書かれている用途をもとに表にします。labの位置づけ、v9.6で新しく載った部品、Material UIには無くMUI Xにある部品も扱います。各部品の使い方の詳細は、それぞれの章に任せます。

## 公式の分類と部品

公式の「Components」のページは、部品を次の8つに分けています。

| 分類 | 部品 |
| --- | --- |
| Inputs | Autocomplete、Button、Button Group、Checkbox、Floating Action Button、Radio Group、Rating、Select、Slider、Switch、Text Field、Transfer List、Toggle Button |
| Data display | Avatar、Badge、Chip、Divider、Icons、Material Icons、List、Table、Tooltip、Typography |
| Feedback | Alert、Backdrop、Dialog、Progress、Skeleton、Snackbar |
| Surface | Accordion、App Bar、Card、Paper |
| Navigation | Bottom Navigation、Breadcrumbs、Drawer、Link、Menu、Pagination、Speed Dial、Stepper、Tabs |
| Layout | Box、Container、Grid、Stack、Image List |
| Lab | Masonry、Timeline |
| Utils | Click-Away Listener、CSS Baseline、Modal、No SSR、Popover、Popper、Portal、Textarea Autosize、Transitions、useMediaQuery |

PopoverとModalは、画面に重ねて出す部品ですが、公式の分類ではUtilsに入っています。Menuは同じく重ねて出しますが、Navigationに入っています。

各部品には、Material Designのガイドラインとの関係が付いています。MD2はMaterial Design 2に沿うもの、MD1はMaterial Design 1（AccordionとStepper）に沿うもの、No guidelinesはガイドラインに定めが無く、Material UIが独自に用意しているものです。公式は、ガイドラインに足りない点や食い違う点があるところでは、Webの開発の最新の標準に合わせて判断するとしています。

部品の使い方は、それぞれ次の章にあります。

- 入力の部品: 「早わかり：画面を作る」の章の「フォームを作る」
- Dialog、Menu、Snackbarなど重ねて出す部品: 「早わかり：画面を作る」の章の「ダイアログ・メニュー・通知を出す」
- ListとTable: 「早わかり：画面を作る」の章の「一覧と表を作る」
- Box、Stack、Grid、Container: 「早わかり：レイアウトとレスポンシブ」の章の「Box・Stack・Grid・Containerで並べる」

## 重ねて出す部品の選び方

画面の上に何かを重ねる部品は数が多く、取り違えやすいところです。公式の各ページに書かれている用途と動きは次のとおりです。

| 部品 | 公式に書かれている用途と動き |
| --- | --- |
| Dialog | 重要な情報を伝える、または判断を求める。開いている間はアプリのほかの操作を止め、確定、閉じる操作、必要な操作のどれかがあるまで残る。作業を止める部品なので、使う場面は絞る |
| Drawer | サイトの行き先や、アカウントの切り替えのような機能への入口を並べる。`temporary`は開いている間ほかの内容の上に重なり、項目を選ぶと閉じる。`persistent`は内容と同じ高さに置かれ、閉じるまで開いたまま残る。`permanent`は常に見えていて閉じられず、デスクトップでの既定として勧められている |
| Menu | 選択肢の一覧を、一時的な面に出す。ボタンなどの操作をきっかけに開く。位置の決め方は内部のPopoverに任せている |
| Popover | ある要素の上に内容を重ねる。Modalの上に作られていて、既定でスクロールを止め、外側をクリックすると閉じる |
| Popper | ある要素の上に内容を重ねる。スクロールは止めず、外側をクリックしても閉じない。閉じたいときはClick-Away Listenerと組み合わせる |
| Tooltip | 要素にポインタを重ねたとき、フォーカスしたとき、タップしたときに、その要素が何をするかを短い文で示す |

選ぶときは、利用者の操作を止めてよいかで分けます。止めて答えを求めるならDialog、行き先を並べるならDrawer、押したボタンの近くに選択肢を出すならMenuです。選択肢ではない内容を近くに出すときは、スクロールを止めて外側のクリックで閉じたいならPopover、止めずに出しておきたいならPopperを使います。

## 知らせる部品の選び方

SnackbarとAlertは、どちらも短い知らせを出す部品です。公式の両方のページに、違いが書かれています。

| 部品 | 公式に書かれている用途と動き |
| --- | --- |
| Snackbar | 処理の結果や進み具合を短く知らせる（toastとも呼ばれる）。位置が固定され、z-indexが高く、文書の流れから外れて浮く。重要な情報を伝えたり、ほかの操作を止めたりするためのものではない |
| Alert | 利用者の操作を止めずに、短く、時間に関わることのある知らせを出す。通常は文書の流れの中に置く |
| Dialog | 利用者の入力を受けるまで閉じない。操作を止めて答えを求める知らせ（alert dialog）はDialogで作る |

ある程度の重さ（success、errorなど）を伝えたい一時的な知らせは、Snackbarの中にAlertを入れる使い方が公式に載っています。

```tsx
import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';

export default function AddTaskButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Add task</Button>
      <Snackbar open={open} autoHideDuration={6000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="success" variant="filled">
          Task added
        </Alert>
      </Snackbar>
    </>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x1"><p class="x2">Alert inside Snackbar (variant="filled")</p><div class="x3" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x6">Task added</div><div class="x7"><span class="x0" aria-label="Close" title="Close" role="button" style="font-family: Arial; font-weight: 400; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span></div></div><p class="x2">Alert in the page flow</p><div class="x9" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x6">Task added</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-success-main:#2e7d32;--mui-palette-success-dark:#1b5e20;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);color-scheme:light}[data-theme="dark"]{--mui-palette-success-main:#66bb6a;--mui-palette-success-dark:#388e3c;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-dark,#388e3c);--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-overlays-0:none;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:inherit;padding:5px;font-size:1.125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x7{display:flex}.x1{flex-direction:column;width:100%;max-width:420px}.x7{align-items:flex-start;padding:4px 0 0 16px;margin-left:auto;margin-right:-8px}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.x3,.x9{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x3{font-weight:500;color:var(--mui-palette-Alert-successFilledColor);background-color:var(--mui-palette-Alert-successFilledBg)}.x9{color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.x4{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x5,.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x5{font-size:inherit}.x8{font-size:1.25rem}.x6{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x9 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}</style>
```

```tsx:AlertInSnackbar.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Snackbarは画面の隅に固定して出るので、見本では中のAlertだけを描く
export default function AlertInSnackbar() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 420 }}>
      <Typography variant="body2" color="textSecondary">
        Alert inside Snackbar (variant=&quot;filled&quot;)
      </Typography>
      <Alert onClose={() => {}} severity="success" variant="filled">
        Task added
      </Alert>
      <Typography variant="body2" color="textSecondary">
        Alert in the page flow
      </Typography>
      <Alert severity="success">Task added</Alert>
    </Stack>
  );
}
```

## 選択肢から選ぶ部品の選び方

| 部品 | 公式に書かれている用途と動き |
| --- | --- |
| Select | 用意した選択肢から値を選ぶ。ネイティブの`<select>`要素と置き換えられるように作られている |
| NativeSelect | モバイルの端末で、プラットフォームのネイティブの選択の画面を使う |
| Autocomplete | 入力欄に候補のパネルを付ける。決まった値から選ばせる場合（combo box）と、自由な値を入れさせつつ候補を出す場合（free solo）の両方に使う |

Selectのページは、combo box、複数の選択、入力による絞り込み、非同期の読み込み、新しい値の作成が要るときはAutocompleteを使うよう案内しています。タスクの状態のように選択肢が少なく決まっているならSelect、担当者のように候補が多く入力で絞りたいならAutocompleteです。

## labの位置づけ

`@mui/lab`は、まだ`@mui/material`に移す準備ができていない部品を置くパッケージです。v9.6の一覧では、MasonryとTimelineがLabの分類にあります。

coreとの違いはバージョンの上げ方です。labは必要なときに互換性のない変更を出せる一方、coreは公式のリリースの方針に沿ってゆっくり変わります。coreに移す判断には、使われている量、coreと同じ品質（型の定義とテスト）、近いうちに互換性のない変更が要らないことなどが使われます。

入れるときは`@mui/material`もいっしょに入れます（labは`@mui/material`をpeer dependencyにしています）。

```bash
npm install @mui/lab @mui/material
```

TypeScriptでlabの部品をテーマの`components`に書くときは、型を広げるために次の1行を読み込みます。

```tsx
import type {} from '@mui/lab/themeAugmentation';
```

## v9.6で新しく載った部品

v9.6.0の公式のドキュメントでは、Menubar（デスクトップのアプリにあるような、常に見えているメニューのバー）とNumber Field（数を入れる欄に、増やすボタンと減らすボタンが付いたもの）に「New」が付いています。

この2つは`@mui/material`には入っていません。公式のページは、Base UIの部品を組み合わせてMaterial Design（MD2）に合う見た目にした例を載せていて、使う側はBase UIを入れたうえで、例のコードを自分のプロジェクトに写して使います。

```bash
npm install @base-ui/react
```

## Material UIに無く、MUI Xにある部品

公式の「Supported components」の表では、次の部品は「Support in MUI X」とされていて、Material UIのパッケージには入っていません。

- Data Grid
- Date Pickers
- Tree View

同じ表で、Bannerは部品を組み合わせて作るもの（Composable）、Navigation Railは対応していないもの（No support）とされています。

## つまずきやすい点

- Popperは外側をクリックしても閉じません。PopoverやMenuと同じつもりで使うと、開いたまま残ります。閉じたいときはClick-Away Listenerと組み合わせます
- PopoverとMenuは、開いている間ページのスクロールを止めます。スクロールを止めたくない場面では、MenuListとPopperを組み合わせる例が公式のMenuのページにあります
- AlertとSnackbarは利用者の操作を止めないので、答えが要る知らせには向きません。公式のAlertのページは、その場合にDialogのalert dialogの例を案内しています
- 枠線だけのAlert（`variant="outlined"`）をSnackbarに入れると、後ろの内容が透けて見えます。公式は、Alertの背景に`background.paper`を指定する方法を示しています
- `permanent`のDrawerは閉じられません。狭い画面では`temporary`、広い画面では`permanent`に切り替える例が公式にあります
- Number FieldとMenubarは`@mui/material`から読み込めません。Base UIを入れ、公式のページの例を写して使います

## 確かめ方

- 使いたい部品が、公式の「Components」の一覧と「Supported components」の表のどちらにあるかを見ます。「Support in MUI X」とあれば、MUI Xのパッケージを調べます
- 重ねて出す部品は、実際に開いて、外側をクリックしたとき閉じるか、ページがスクロールできるか、キーボードのTabでどこにフォーカスが移るかを確かめます
- labの部品を使っているときは、`@mui/lab`を上げたときに互換性のない変更が入っていないかを変更履歴で確かめます

## MUI公式のページ

- [Material UI components](https://mui.com/material-ui/all-components/)
- [Supported components](https://mui.com/material-ui/getting-started/supported-components/)
- [About the lab](https://mui.com/material-ui/about-the-lab/)
- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)
- [Popper](https://mui.com/material-ui/react-popper/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Snackbar](https://mui.com/material-ui/react-snackbar/)
- [Alert](https://mui.com/material-ui/react-alert/)
- [Select](https://mui.com/material-ui/react-select/)
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
