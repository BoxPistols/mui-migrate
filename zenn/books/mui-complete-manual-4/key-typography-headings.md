---
title: "テーマのキー：typographyの見出し（h1〜h6）"
---

`typography.h1`から`typography.h6`は、見出しの文字のスタイルです。`<Typography variant="h5">`のように使うほか、CardHeaderの題とDialogTitleが部品の中で使っています。この章では、6つの見出しのバリアントの下のキー（`fontFamily`、`fontWeight`、`fontSize`、`lineHeight`、`letterSpacing`）を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `typography.h1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.h1.fontWeight` | `300` | ライトと同じ | なし |
| `typography.h1.fontSize` | `6rem` | ライトと同じ | なし |
| `typography.h1.lineHeight` | `1.167` | ライトと同じ | なし |
| `typography.h1.letterSpacing` | `-0.01562em` | ライトと同じ | なし |
| `typography.h2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.h2.fontWeight` | `300` | ライトと同じ | なし |
| `typography.h2.fontSize` | `3.75rem` | ライトと同じ | なし |
| `typography.h2.lineHeight` | `1.2` | ライトと同じ | なし |
| `typography.h2.letterSpacing` | `-0.00833em` | ライトと同じ | なし |
| `typography.h3.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.h3.fontWeight` | `400` | ライトと同じ | なし |
| `typography.h3.fontSize` | `3rem` | ライトと同じ | なし |
| `typography.h3.lineHeight` | `1.167` | ライトと同じ | なし |
| `typography.h3.letterSpacing` | `0em` | ライトと同じ | なし |
| `typography.h4.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.h4.fontWeight` | `400` | ライトと同じ | なし |
| `typography.h4.fontSize` | `2.125rem` | ライトと同じ | なし |
| `typography.h4.lineHeight` | `1.235` | ライトと同じ | なし |
| `typography.h4.letterSpacing` | `0.00735em` | ライトと同じ | なし |
| `typography.h5.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.h5.fontWeight` | `400` | ライトと同じ | なし |
| `typography.h5.fontSize` | `1.5rem` | ライトと同じ | なし |
| `typography.h5.lineHeight` | `1.334` | ライトと同じ | なし |
| `typography.h5.letterSpacing` | `0em` | ライトと同じ | なし |
| `typography.h6.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.h6.fontWeight` | `500` | ライトと同じ | なし |
| `typography.h6.fontSize` | `1.25rem` | ライトと同じ | なし |
| `typography.h6.lineHeight` | `1.6` | ライトと同じ | なし |
| `typography.h6.letterSpacing` | `0.0075em` | ライトと同じ | なし |

```html-embed
<div class="tk"><div class="t"><span class="meta">h1　6rem / 太さ 300 / 行の高さ 1.167 / 字間 -0.01562em</span><span class="s" style="font-size:6rem;font-weight:300;line-height:1.167;letter-spacing:-0.01562em">Heading h1 見出し</span></div><div class="t"><span class="meta">h2　3.75rem / 太さ 300 / 行の高さ 1.2 / 字間 -0.00833em</span><span class="s" style="font-size:3.75rem;font-weight:300;line-height:1.2;letter-spacing:-0.00833em">Heading h2 見出し</span></div><div class="t"><span class="meta">h3　3rem / 太さ 400 / 行の高さ 1.167 / 字間 0em</span><span class="s" style="font-size:3rem;font-weight:400;line-height:1.167;letter-spacing:0em">Heading h3 見出し</span></div><div class="t"><span class="meta">h4　2.125rem / 太さ 400 / 行の高さ 1.235 / 字間 0.00735em</span><span class="s" style="font-size:2.125rem;font-weight:400;line-height:1.235;letter-spacing:0.00735em">Heading h4 見出し</span></div><div class="t"><span class="meta">h5　1.5rem / 太さ 400 / 行の高さ 1.334 / 字間 0em</span><span class="s" style="font-size:1.5rem;font-weight:400;line-height:1.334;letter-spacing:0em">Heading h5 見出し</span></div><div class="t"><span class="meta">h6　1.25rem / 太さ 500 / 行の高さ 1.6 / 字間 0.0075em</span><span class="s" style="font-size:1.25rem;font-weight:500;line-height:1.6;letter-spacing:0.0075em">Heading h6 見出し</span></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .t{padding:12px 0;border-bottom:1px solid #d5dae1;overflow:hidden}[data-theme="dark"] .tk .t{border-color:#3a414b}.tk .t:last-child{border-bottom:0}.tk .meta{display:block;font-size:12px;margin-bottom:4px;opacity:.82}.tk .s{display:block;font-family:Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere}</style>
```

`typography`はライトとダークで同じ値です。

## 既定値の決まり方

6つのバリアントは、`createTypography()`（`@mui/material/styles/createTypography.js`）が次の値から作ります。大きさと字間はMaterial Designの仕様のpxの値です。

| バリアント | 太さ | 大きさ（px） | 行の高さ | 字間（px） |
| --- | --- | --- | --- | --- |
| `h1` | `fontWeightLight` | 96 | 1.167 | -1.5 |
| `h2` | `fontWeightLight` | 60 | 1.2 | -0.5 |
| `h3` | `fontWeightRegular` | 48 | 1.167 | 0 |
| `h4` | `fontWeightRegular` | 34 | 1.235 | 0.25 |
| `h5` | `fontWeightRegular` | 24 | 1.334 | 0 |
| `h6` | `fontWeightMedium` | 20 | 1.6 | 0.15 |

各キーは次の式で決まります。

- `fontFamily`は`typography.fontFamily`の値
- `fontWeight`は、上の表の太さのキーの値
- `fontSize`は`pxToRem(大きさ)`。既定の`fontSize: 14`と`htmlFontSize: 16`では「大きさ ÷ 16」のremです
- `lineHeight`は上の表の数（単位なし。文字の大きさに対する倍率）
- `letterSpacing`は「字間 ÷ 大きさ」を小数5桁に丸めたem。`typography.fontFamily`が既定値のときだけ付きます

そのため、基本の値を変えると見出しも変わります。`fontSize: 13`にすると`h1`は約89.1pxに、`fontWeightLight: 200`にすると`h1`と`h2`の太さが200になります。書体を変えると、6つとも`letterSpacing`が無くなります。

## どこで使われるか

`Typography`の`variant`に指定すると、そのバリアントのスタイルが当たり、既定では同じ名前のHTML要素で描かれます。

| `variant` | 既定の要素（`variantMapping`） |
| --- | --- |
| `h1` | `<h1>` |
| `h2` | `<h2>` |
| `h3` | `<h3>` |
| `h4` | `<h4>` |
| `h5` | `<h5>` |
| `h6` | `<h6>` |

見た目と文書の構造を分けたいときは、`component`で要素を変えます。`<Typography variant="h4" component="h1">`は、`h4`のスタイルの`<h1>`になります。

部品の中で見出しのバリアントを使うのは、v9.6.0では次の2つです。

- CardHeaderの`title`は`h5`です。`avatar`を渡したときは`body2`になります
- DialogTitleは、`variant="h6"`の`<h2>`です

h1〜h4を部品の中で使うところはありません。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="MuiTypography-root x2">Default theme</p><div class="x3"><div class="x4"><div class="x5"><div class="x6"><span class="MuiTypography-root MuiCardHeader-title x7">Release tasks</span><span class="MuiTypography-root MuiCardHeader-subheader x8">Due Friday</span></div></div><div class="x9"><p class="MuiTypography-root xa">4 of 6 tasks are done.</p></div></div><div class="xb"><h2 class="MuiTypography-root xc">Delete this task?</h2><p class="MuiTypography-root xd">The task and its comments will be removed.</p></div></div></div><div class="x1"><p class="MuiTypography-root x2">h5: 1.25rem / 600, h6: 1.125rem / 700</p><div class="x3"><div class="x4"><div class="x5"><div class="x6"><span class="MuiTypography-root MuiCardHeader-title xe">Release tasks</span><span class="MuiTypography-root MuiCardHeader-subheader x8">Due Friday</span></div></div><div class="x9"><p class="MuiTypography-root xa">4 of 6 tasks are done.</p></div></div><div class="xb"><h2 class="MuiTypography-root xf">Delete this task?</h2><p class="MuiTypography-root xd">The task and its comments will be removed.</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing));align-items:start}.x1,.x9{padding:16px}.x1{border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x9{padding-top:0}.x2,.x7,.x8,.xd,.xa,.xc,.xe,.xf{margin:0}.x2,.x7,.x8,.xd,.xa,.xc{font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.x7,.x8,.xd,.xa{font-weight:400}.x2{font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.x7{font-size:1.5rem;line-height:1.334;letter-spacing:0em}.x8,.xd{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:rgba(0,0,0,0.6)}.xd{padding-left:24px;padding-right:24px;padding-bottom:16px}.xa{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xc{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;padding:16px 24px;flex:0 0 auto}.xe{font-size:1.25rem;font-weight:600;font-family:"Roboto","Helvetica","Arial",sans-serif;line-height:1.334;letter-spacing:0em}.xf{font-size:1.125rem;font-weight:700;font-family:"Roboto","Helvetica","Arial",sans-serif;line-height:1.6;letter-spacing:0.0075em;padding:16px 24px;flex:0 0 auto}.x3,.x5{display:flex}.x3{flex-direction:column}.x5{align-items:center;padding:16px}.xb,.x4{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12)}.x4{overflow:hidden}.x6{flex:1 1 auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:16px}.MuiTypography-root:where(.x6 .MuiCardHeader-title){display:block}.MuiTypography-root:where(.x6 .MuiCardHeader-subheader){display:block}.x9:last-child{padding-bottom:24px}</style>
```

:::details InComponents.tsx（コード、82行）
```tsx:InComponents.tsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// CardHeaderのtitleはh5、DialogTitleはh6のバリアントで描かれる
const customTheme = createTheme({
  typography: {
    h5: { fontSize: '1.25rem', fontWeight: 600 },
    h6: { fontSize: '1.125rem', fontWeight: 700 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['h5: 1.25rem / 600, h6: 1.125rem / 700', customTheme],
];

// 2つのテーマを左右に並べて比べる
const PanelGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// CardHeaderのすぐ下に置く本文。上の余白はCardHeaderの下の余白に任せる
const CardBody = styled(CardContent)({
  paddingTop: 0,
});

// DialogContentの代わりに、DialogTitleと同じ左右の余白を持たせる
const DialogBody = styled(DialogContentText)(({ theme }) => ({
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
  paddingBottom: theme.spacing(2),
}));

export default function InComponents() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Stack spacing={2}>
              <Card variant="outlined">
                <CardHeader title="Release tasks" subheader="Due Friday" />
                <CardBody>
                  <Typography variant="body2">4 of 6 tasks are done.</Typography>
                </CardBody>
              </Card>
              {/* DialogTitleはDialogの外でも描ける。見本は動かないので、開いたDialogの代わりにPaperに置く */}
              <Paper variant="outlined">
                <DialogTitle>Delete this task?</DialogTitle>
                <DialogBody>The task and its comments will be removed.</DialogBody>
              </Paper>
            </Stack>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}
```
:::

`sx`では`typography: 'h6'`と書くと、`h6`の5つのスタイルがまとめて当たります。CSSテーマ変数を有効にしたとき（`cssVariables: true`）は、`--mui-font-h1`のような変数に、`fontWeight`、`fontSize`、`lineHeight`、`fontFamily`が`font`の一括指定の形で入ります（`letterSpacing`は入りません）。

## 変え方

`createTheme()`の`typography`に、バリアントの名前でオブジェクトを渡します。渡したキーだけが既定値に上書きされ、ほかのキーは残ります。

```ts
const theme = createTheme({
  typography: {
    h5: { fontSize: '1.25rem', fontWeight: 600 },
  },
});
```

バリアントのオブジェクトにはCSSのプロパティをどれでも書けます。`textTransform`や`color`、`'@media (min-width:600px)'`のようなメディアクエリも書けます。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="x2">Default theme</p><h4 class="x3">Sprint 12</h4><h5 class="x4">Release tasks</h5><h6 class="x5">Write tests</h6><p class="x6">Add unit tests for the task list filters.</p></div><div class="x1"><p class="x2">h4–h6: Georgia, 700</p><h4 class="x7">Sprint 12</h4><h5 class="x8">Release tasks</h5><h6 class="x9">Write tests</h6><p class="x6">Add unit tests for the task list filters.</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%;max-width:560px}.x1{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x2,.x3,.x4,.x6,.x5,.x7,.x8,.x9{margin:0}.x2,.x3,.x4,.x6,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.x3,.x4,.x6{font-weight:400}.x2{font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.x3{font-size:2.125rem;line-height:1.235;letter-spacing:0.00735em}.x4{font-size:1.5rem;line-height:1.334;letter-spacing:0em}.x6{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0,0,0,0.6)}.x5{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x7,.x8,.x9{font-family:Georgia,"Times New Roman",serif;font-weight:700}.x7{letter-spacing:-0.01em;font-size:2.125rem;line-height:1.235}.x8{font-size:1.5rem;line-height:1.334;letter-spacing:0em}.x9{line-height:1.4;font-size:1.25rem;letter-spacing:0.0075em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

:::details HeadingFont.tsx（コード、51行）
```tsx:HeadingFont.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

const HEADING_FONT = 'Georgia, "Times New Roman", serif';

// 見出しだけ書体を変える。本文とボタンは既定のRobotoのまま
const customTheme = createTheme({
  typography: {
    h4: { fontFamily: HEADING_FONT, fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontFamily: HEADING_FONT, fontWeight: 700 },
    h6: { fontFamily: HEADING_FONT, fontWeight: 700, lineHeight: 1.4 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['h4–h6: Georgia, 700', customTheme],
];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

export default function HeadingFont() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h4">Sprint 12</Typography>
            <Typography variant="h5">Release tasks</Typography>
            <Typography variant="h6">Write tests</Typography>
            <Typography variant="body2" color="textSecondary">
              Add unit tests for the task list filters.
            </Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## `typography.h1`

`h1`はいちばん大きい見出しです。

### `typography.h1.fontFamily`

`h1`の書体です。既定値は`"Roboto", "Helvetica", "Arial", sans-serif`で、`typography.fontFamily`と同じです。見出しだけ書体を変えるときに渡します。

### `typography.h1.fontWeight`

`h1`の太さです。既定値は`300`（`fontWeightLight`）です。

### `typography.h1.fontSize`

`h1`の大きさです。既定値は`6rem`（96px）です。数を渡すとpxとして扱われます（`fontSize: 48`は48px）。remで渡すと、利用者がブラウザの文字の大きさを変えたときに追従します。

### `typography.h1.lineHeight`

`h1`の行の高さです。既定値は`1.167`です。単位の無い数なので、`fontSize`を変えても比率が保たれます。

### `typography.h1.letterSpacing`

`h1`の字間です。既定値は`-0.01562em`（-1.5px ÷ 96px）です。

## `typography.h2`

`h2`は2番目に大きい見出しです。

### `typography.h2.fontFamily`

`h2`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.h2.fontWeight`

`h2`の太さです。既定値は`300`（`fontWeightLight`）です。

### `typography.h2.fontSize`

`h2`の大きさです。既定値は`3.75rem`（60px）です。

### `typography.h2.lineHeight`

`h2`の行の高さです。既定値は`1.2`です。

### `typography.h2.letterSpacing`

`h2`の字間です。既定値は`-0.00833em`（-0.5px ÷ 60px）です。

## `typography.h3`

### `typography.h3.fontFamily`

`h3`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.h3.fontWeight`

`h3`の太さです。既定値は`400`（`fontWeightRegular`）です。h1とh2より太く、h3からh5は同じ太さです。

### `typography.h3.fontSize`

`h3`の大きさです。既定値は`3rem`（48px）です。

### `typography.h3.lineHeight`

`h3`の行の高さです。既定値は`1.167`で、`h1`と同じです。

### `typography.h3.letterSpacing`

`h3`の字間です。既定値は`0em`です。仕様の字間が0なので、値は0ですがキーはあります。

## `typography.h4`

### `typography.h4.fontFamily`

`h4`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.h4.fontWeight`

`h4`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.h4.fontSize`

`h4`の大きさです。既定値は`2.125rem`（34px）です。

### `typography.h4.lineHeight`

`h4`の行の高さです。既定値は`1.235`です。

### `typography.h4.letterSpacing`

`h4`の字間です。既定値は`0.00735em`（0.25px ÷ 34px）です。

## `typography.h5`

CardHeaderの`title`（`avatar`が無いとき）に使われるバリアントです。

### `typography.h5.fontFamily`

`h5`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.h5.fontWeight`

`h5`の太さです。既定値は`400`（`fontWeightRegular`）です。CardHeaderの題を太くしたいときは、ここを変えるとすべてのCardHeaderに効きます。

### `typography.h5.fontSize`

`h5`の大きさです。既定値は`1.5rem`（24px）です。CardHeaderの題の大きさになります。

### `typography.h5.lineHeight`

`h5`の行の高さです。既定値は`1.334`です。

### `typography.h5.letterSpacing`

`h5`の字間です。既定値は`0em`です。

## `typography.h6`

DialogTitleに使われるバリアントです。

### `typography.h6.fontFamily`

`h6`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.h6.fontWeight`

`h6`の太さです。既定値は`500`（`fontWeightMedium`）です。見出しの中で、`fontWeightMedium`を使うのは`h6`だけです。

### `typography.h6.fontSize`

`h6`の大きさです。既定値は`1.25rem`（20px）です。DialogTitleの文字の大きさになります。

### `typography.h6.lineHeight`

`h6`の行の高さです。既定値は`1.6`です。

### `typography.h6.letterSpacing`

`h6`の字間です。既定値は`0.0075em`（0.15px ÷ 20px）です。

## `responsiveFontSizes()`

`responsiveFontSizes(theme, options)`は、テーマを受け取り、バリアントの`fontSize`を画面の幅ごとのメディアクエリに書き換えたテーマを返します。

```ts
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme();
theme = responsiveFontSizes(theme);
```

v9.6.0の`@mui/material/styles/responsiveFontSizes.js`の動きは次のとおりです。

- 対象は`options.variants`（既定は13のバリアント）です。ただし、`fontSize`が1rem以下のバリアントは変えません。既定のテーマで変わるのは`h1`〜`h6`だけです
- 元の`fontSize`を最大の値とし、最小の値を「1 + (最大 − 1) ÷ `factor`」remにします。`factor`の既定値は`2`です
- `options.breakpoints`（既定は`['sm', 'md', 'lg']`）の幅ごとに、最小と最大の間の値を`@media (min-width: …)`で足します。いちばん大きい幅では、元の値に戻ります
- `disableAlign`が`false`（既定）のときは、行の高さが4pxの格子に乗るように大きさを丸めます。このとき`lineHeight`は単位の無い数である必要があり、そうでないとエラーになります

既定のテーマに使ったときの`fontSize`は次のとおりです。

| バリアント | 600px未満 | 600px以上 | 900px以上 | 1200px以上 |
| --- | --- | --- | --- | --- |
| `h1` | `3.5rem` | `4.7129rem` | `5.3556rem` | `6rem` |
| `h2` | `2.375rem` | `3.125rem` | `3.3333rem` | `3.75rem` |
| `h3` | `2rem` | `2.5707rem` | `2.7849rem` | `3rem` |
| `h4` | `1.5625rem` | `1.8219rem` | `2.0243rem` | `2.125rem` |
| `h5` | `1.25rem` | `1.3118rem` | `1.4993rem` | `1.5rem` |
| `h6` | `1.125rem` | `1.25rem` | `1.25rem` | `1.25rem` |

次の見本は、`responsiveFontSizes()`を通したテーマで描いたものです。見本を描いた画面の幅によって、見出しの大きさが変わります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><h1 class="x2">Tasks (h1)</h1><h3 class="x3">Tasks (h3)</h3><h5 class="x4">Tasks (h5)</h5><h6 class="x5">Tasks (h6)</h6></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;max-width:560px;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x1{display:flex;flex-direction:column}.x2,.x3,.x4,.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2{font-weight:300;font-size:3.5rem;line-height:1.167;letter-spacing:-0.01562em}.x3,.x4{font-weight:400}.x3{font-size:2rem;line-height:1.167;letter-spacing:0em}.x4{font-size:1.25rem;line-height:1.334;letter-spacing:0em}.x5{font-weight:500;font-size:1.125rem;line-height:1.6;letter-spacing:0.0075em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:8px}@media (min-width:600px){.x2{font-size:4.7129rem}}@media (min-width:900px){.x2{font-size:5.3556rem}}@media (min-width:1200px){.x2{font-size:6rem}}@media (min-width:600px){.x3{font-size:2.5707rem}}@media (min-width:900px){.x3{font-size:2.7849rem}}@media (min-width:1200px){.x3{font-size:3rem}}@media (min-width:600px){.x4{font-size:1.3118rem}}@media (min-width:900px){.x4{font-size:1.4993rem}}@media (min-width:1200px){.x4{font-size:1.5rem}}@media (min-width:600px){.x5{font-size:1.25rem}}@media (min-width:900px){.x5{font-size:1.25rem}}@media (min-width:1200px){.x5{font-size:1.25rem}}</style>
```

```tsx:Responsive.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, responsiveFontSizes, styled } from '@mui/material/styles';

// h1〜h6のfontSizeが、sm・md・lgの幅ごとのメディアクエリになる
const theme = responsiveFontSizes(createTheme());

const VARIANTS = ['h1', 'h3', 'h5', 'h6'] as const;
const SURFACE_MAX_WIDTH = 560;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: SURFACE_MAX_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function Responsive() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Stack spacing={1}>
          {VARIANTS.map((variant) => (
            <Typography key={variant} variant={variant}>
              Tasks ({variant})
            </Typography>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```

`responsiveFontSizes()`は、受け取ったテーマの`typography`の値から計算します。`createTheme()`で見出しを変えてから渡すと、変えた値が最大の値になります。

```ts
const theme = responsiveFontSizes(
  createTheme({
    typography: {
      h1: { fontSize: '4rem' },
    },
  }),
  { factor: 3 },
);
```

## 型

見出しのバリアントの型は`TypographyStyle`（`CSSProperties`）です。`theme.typography.h1`は`TypographyVariants`の`Record<TypographyVariant, TypographyStyle>`の部分で宣言されています。`createTheme()`に渡すときは`TypographyVariantsOptions`で、各バリアントは省略できます。

```ts
type TypographyVariant =
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'subtitle1' | 'subtitle2' | 'body1' | 'body2'
  | 'caption' | 'button' | 'overline';

interface TypographyVariants
  extends Record<TypographyVariant, TypographyStyle>, FontStyle, TypographyUtils {}

interface TypographyVariantsOptions
  extends Partial<Record<TypographyVariant, TypographyStyleOptions> & FontStyleOptions> {}
```

見出しを使わないようにする書き方（`h3: undefined`と、`TypographyPropsVariantOverrides`の`h3: false`）は、「テーマのキー：typographyのbutton・caption・overline・inherit」で独自のバリアントと一緒に説明します。
