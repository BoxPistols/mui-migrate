---
title: "早わかり：テーマ（1/2）"
---

# テーマを作る

## 何を扱うか

MUIのテーマは、色・文字・余白・角の丸みなど、部品の見た目の元になる値をまとめたものです。この章では、`createTheme`でテーマを作って`ThemeProvider`で部品に渡す手順と、テーマが持つ値の役割を説明します。そのあと、部品の中でテーマの値を読む方法と、テーマを入れ子にする方法を扱います。

## テーマを作って渡す

`createTheme`は、一部だけを書いたテーマの設定を受け取り、足りない部分を既定の値で補った完全なテーマを返します。`ThemeProvider`はReactのcontextでテーマを下の部品に渡すので、見た目を変えたい部品の親に置く必要があります。公式は、部品の木の根元に置くことを勧めています。

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

const theme = createTheme({ palette: { primary: { main: '#00695c' } } });

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained">Add task</Button>
    </ThemeProvider>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><span class="x4">createTheme()</span><span class="x0" role="button" style="text-align: center;">Add task</span></div><div class="x3"><span class="x4">primary.main: '#00695c'</span><span class="x1" role="button" style="text-align: center;">Add task</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:#fff}.x0{--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{--variant-containedBg:#00695c;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x3{display:flex;flex-direction:column;align-items:flex-start;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:12px}</style>
```

:::details PrimaryColor.tsx（コード、45行）
```tsx:PrimaryColor.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: "primary.main: '#00695c'", theme: createTheme({ palette: { primary: { main: '#00695c' } } }) },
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
  alignItems: 'flex-start',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)({ fontFamily: 'monospace' });

// 同じButtonを、primaryの色だけが違う2つのテーマで描く
export default function PrimaryColor() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <Caption variant="caption">{label}</Caption>
            <Button variant="contained">Add task</Button>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

`createTheme`が処理するのは1つめの引数だけです。2つめ以降の引数を渡しても今は動きますが、後方互換のために残っているもので、今後なくなる可能性があります。複数の設定を合わせるときは、`@mui/utils`の`deepmerge`で1つにまとめてから渡します。既定のテーマの中身は、公式の「Default theme viewer」で木の形で見られます。

## テーマが持つ値

| キー | 役割 |
| --- | --- |
| `palette` | 部品の色。`primary`や`error`などの色ごとに`main`・`light`・`dark`・`contrastText`を持つ |
| `typography` | 文字の種類・大きさ・太さ。`h1`から`overline`までの13のvariantを持つ |
| `spacing` | 余白の倍率。既定では`theme.spacing(2)`が`'16px'`になる |
| `shape` | 角の丸み。`borderRadius`の既定は`4px` |
| `breakpoints` | 画面の幅の区切り。「早わかり：レイアウトとレスポンシブ」の章の「画面の幅で見た目を変える」で扱う |
| `zIndex` | 重なりの順。sxの`zIndex: 'tooltip'`は`theme.zIndex.tooltip`の値になる |
| `transitions` | 部品が動くときの時間などの値 |
| `components` | 部品ごとの既定のpropsと見た目。「早わかり：テーマ」の章の「部品の既定値と見た目をテーマで決める」で扱う |

これ以外のキー（たとえば`status: { danger: ... }`）を足して、自分の値をテーマに持たせることもできます。ただし`vars`はCSS変数のために自動で作られる名前で、値を渡すとエラーになります。TypeScriptで新しいキーを使うには型の宣言が要ります。書き方は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

## paletteの色を決める

paletteの色は、`main`（その色の主な濃さ）、`light`（`main`より明るい色）、`dark`（`main`より暗い色）、`contrastText`（`main`の上に置く文字の色）の4つの値で表します。既定の色は`primary`・`secondary`・`error`・`warning`・`info`・`success`の6つです。

既定の6色は、`main`だけを書けば残りの3つを`createTheme`が計算します。`light`と`dark`は`tonalOffset`（既定は0.2）で`main`の明るさをずらして作り、`contrastText`は`contrastThreshold`（既定は3、つまり3:1のコントラスト比）を基準に選ばれます。WCAG 2.2の4.5:1を満たしたいときは、`palette.contrastThreshold`を4.5にします。`@mui/material/colors`の色の組（`teal`など）をそのまま`primary: teal`のように渡すこともできます。

自分で足した色は、4つの値が自動では計算されません。4つを自分で書くか、`theme.palette.augmentColor`で作ります。`augmentColor`はテーマの`palette`から呼ぶので、テーマを2回に分けて作ります。色の書き方はhex・rgb・hslに対応し、oklchなどを使うには「native color」の機能を有効にする必要があります。

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

declare module '@mui/material/styles' {
  interface Palette { done: Palette['primary'] }
  interface PaletteOptions { done?: PaletteOptions['primary'] }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides { done: true }
}

let theme = createTheme({ palette: { contrastThreshold: 4.5 } });

theme = createTheme(theme, {
  palette: {
    done: theme.palette.augmentColor({ color: { main: '#2e7d32' }, name: 'done' }),
  },
});

export default function DoneButton() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained" color="done">Done</Button>
    </ThemeProvider>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><div class="x3"><div class="x4" style="--swatch-color: rgb(87, 151, 91);"></div><span class="x5">done.light</span><span class="x6">rgb(87, 151, 91)</span></div><div class="x3"><div class="x4" style="--swatch-color: #2e7d32;"></div><span class="x5">done.main</span><span class="x6">#2e7d32</span></div><div class="x3"><div class="x4" style="--swatch-color: rgb(32, 87, 35);"></div><span class="x5">done.dark</span><span class="x6">rgb(32, 87, 35)</span></div><div class="x3"><div class="x4" style="--swatch-color: #fff;"></div><span class="x5">done.contrastText</span><span class="x6">#fff</span></div></div><div><span class="x0" role="button" style="text-align: center;">Done</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:#fff;--variant-containedBg:#2e7d32;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x2{display:flex}.x1{flex-direction:column;width:100%;max-width:520px}.x2{flex-direction:row;gap:var(--mui-spacing);flex-wrap:wrap}.x3{flex:1 1 110px}.x4{height:40px;margin-bottom:calc(0.5 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:4px;background-color:var(--swatch-color)}.x5,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x5{display:block;font-family:monospace}.x6{color:var(--mui-palette-text-secondary);display:block;font-family:monospace}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

:::details AugmentColor.tsx（コード、58行）
```tsx:AugmentColor.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const base = createTheme({ palette: { contrastThreshold: 4.5 } });
// mainだけを渡し、light・dark・contrastTextをaugmentColorで作る
const done = base.palette.augmentColor({ color: { main: '#2e7d32' }, name: 'done' });

// 見本では型の宣言を足さないため、作った色をprimaryに入れてButtonに当てる
const theme = createTheme({ palette: { primary: done } });

const KEYS = ['light', 'main', 'dark', 'contrastText'] as const;

// 色見本の四角の大きさ
const SWATCH_MIN_WIDTH = 110;
const SWATCH_HEIGHT = 40;

// 色見本と、その下の名前と値
const SwatchItem = styled('div')({ flex: `1 1 ${SWATCH_MIN_WIDTH}px` });

// 色は見本ごとに違うので、CSS変数で受け取る
const Swatch = styled('div')(({ theme }) => ({
  height: SWATCH_HEIGHT,
  marginBottom: theme.spacing(0.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: 'var(--swatch-color)',
}));

const SwatchText = styled(Typography)({ display: 'block', fontFamily: 'monospace' });

export default function AugmentColor() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {KEYS.map((key) => (
          <SwatchItem key={key}>
            <Swatch style={{ '--swatch-color': done[key] } as CSSProperties} />
            <SwatchText variant="caption">done.{key}</SwatchText>
            <SwatchText variant="caption" color="textSecondary">
              {done[key]}
            </SwatchText>
          </SwatchItem>
        ))}
      </Stack>
      <ThemeProvider theme={theme}>
        <div>
          <Button variant="contained">Done</Button>
        </div>
      </ThemeProvider>
    </Stack>
  );
}
```
:::

## typographyで文字の大きさを決める

`typography`は、`h1`〜`h6`、`subtitle1`、`subtitle2`、`body1`、`body2`、`button`、`caption`、`overline`の13のvariantを持ち、それぞれを個別に変えられます。全体の文字の大きさは`typography.fontSize`（既定は14px）で決まり、MUIはこれを`rem`に直して使います。公式の例には、中国語や日本語は文字が大きく見えやすいので小さめの値が合う場合がある、という注記があります。

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const theme = createTheme({ typography: { fontSize: 13, h6: { fontWeight: 700 } } });

export default function TaskHeader() {
  return (
    <ThemeProvider theme={theme}>
      <Typography variant="h6">Tasks</Typography>
    </ThemeProvider>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">createTheme()</code><h6 class="x3">Tasks</h6><p class="x4">Write the release notes</p><p class="x5">Due tomorrow</p></div><div class="x1"><code class="x2">fontSize: 13, h6: { fontWeight: 700 }</code><h6 class="x6">Tasks</h6><p class="x7">Write the release notes</p><p class="x8">Due tomorrow</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{display:flex;flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x3,.x4,.x5,.x7,.x8,.x6{margin:0}.x3,.x4,.x5,.x7,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif}.x3{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x4,.x5,.x7,.x8{font-weight:400}.x4{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x7{font-size:0.9285714285714286rem;line-height:1.5;letter-spacing:0.00938em}.x8{font-size:0.8125rem;line-height:1.43;letter-spacing:0.01071em}.x6{font-weight:700;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.1607142857142858rem;line-height:1.6;letter-spacing:0.0075em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:8px}</style>
```

:::details TaskHeader.tsx（コード、50行）
```tsx:TaskHeader.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'fontSize: 13, h6: { fontWeight: 700 }', theme: createTheme({ typography: { fontSize: 13, h6: { fontWeight: 700 } } }) },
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

// 見本の中の見出し。テーマの文字の大きさを変える見本なので、テーマに合わせず12pxに固定する
const CAPTION_FONT_SIZE = 12;
const Caption = styled('code')(({ theme }) => ({
  fontFamily: 'monospace',
  fontSize: CAPTION_FONT_SIZE,
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 同じ見出しと本文を、typographyの違う2つのテーマで描く
export default function TaskHeader() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <Caption>{label}</Caption>
            <Typography variant="h6">Tasks</Typography>
            <Typography variant="body1">Write the release notes</Typography>
            <Typography variant="body2">Due tomorrow</Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

画面の幅で文字の大きさを変えたいときは、variantの中にメディアクエリを書くか、`responsiveFontSizes(theme)`を使います。新しいvariant（たとえば`poster`）を足したり、使わないvariantを`undefined`で外したりもできます。その場合の型の宣言は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。部品の側で文字の大きさを選ぶ書き方は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「文字の大きさはsxで上書きせず、Typographyのvariantで指定する」の章を見てください。

## spacingとshape

`spacing`は余白の倍率です。既定は8で、`theme.spacing(2)`は`'16px'`を返します。`spacing`には数（`4`）、関数、配列を渡せます。配列にした場合は正の整数しか受け付けず、`theme.spacing(0.5)`や`theme.spacing(1, 'auto')`は使えません。`theme.spacing(1, 2)`のように4つまで引数を渡すと、`'8px 16px'`のような値をまとめて作れます。

sxの`p`や`m`も、この倍率を掛けた値になります。余白を倍数で書く理由は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「余白は'16px'でなく、テーマの間隔の倍数で書く」の章にあります。

`shape`は角の丸みで、持っている値は`borderRadius`（既定は4px）の1つです。いくつかの部品がこの値を使います。`borderRadiusLg`のような値を自分で足すこともできます。sxの`borderRadius: 2`は、`theme.shape.borderRadius`の2倍になります。

## 部品の中でテーマの値を読む

テーマの値を読む方法は3つあります。`styled`の関数で受け取る`theme`、sxに渡す関数の引数、`useTheme`です。`useTheme`は、MUIの部品でない要素（下の例ではSVGの円）にテーマの色を渡したいときに使えます。下の例では、行の数だけくり返す見た目を`styled`の`TaskRow`に書き、1か所だけの指定をsxに書いています。

```tsx
import Box from '@mui/material/Box';
import { styled, useTheme } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
}));

export function TaskList({ tasks }: { tasks: { id: string; name: string }[] }) {
  const theme = useTheme();
  return (
    <Box component="section" sx={(t) => ({ ...t.typography.body2 })}>
      <svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="6" fill={theme.palette.primary.main} /></svg>
      <Box component="ul" sx={{ m: 0, p: 0 }}>
        {tasks.map((task) => <TaskRow key={task.id}>{task.name}</TaskRow>)}
      </Box>
    </Box>
  );
}
```

sxでは、`{ height: (theme) => theme.spacing(10) }`のように値の位置に関数を書く形は非推奨です。`sx={(theme) => ({ height: theme.spacing(10) })}`のように、sx全体を関数にします。

## テーマを入れ子にする

`ThemeProvider`は入れ子にできます。内側のテーマは外側のテーマを上書きします。外側のテーマを受け取って広げたいときは、内側の`ThemeProvider`の`theme`に、オブジェクトの代わりに関数を渡します。

## ダークモード

ライトとダークの両方の色を1つのテーマに持たせるには`colorSchemes`を使い、`cssVariables: true`にするとテーマの値がCSS変数として書き出されます。どちらも「早わかり：テーマ」の章の「ダークモードとCSS変数のテーマ」で扱います。新しい色やキーを足したときの型の宣言は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

## つまずきやすい点

- 自分で足した色に`main`だけを書くと、`light`・`dark`・`contrastText`は作られません。`theme.palette.done.light`が`undefined`になります。4つを書くか、`augmentColor`を使います
- 同じ`createTheme`の呼び出しの中では、そのテーマの値（`theme.palette.augmentColor`や`theme.palette.secondary.main`）を参照できません。テーマを2回に分けて作ります
- `palette`と`colorSchemes`の両方を書くと、既定の配色（`palette.mode`と同じ側。指定が無ければライト）で、`palette`の値が`colorSchemes`の値を上書きします
- `spacing`を配列にすると、`theme.spacing(0.5)`のような小数や負の数が使えなくなります
- `ThemeProvider`の外にある部品には、自分のテーマが届かず既定のテーマが使われます
- テーマの値はそのままスタイルシートに書き込まれます。利用者の入力からテーマを作るときは、先に値の形を確かめます

## 確かめ方

- 作ったテーマを`console.log(theme)`で出し、公式の「Default theme viewer」と見比べて、変えた値と補われた値を確かめます
- ブラウザの開発者ツールで部品の計算済みのスタイルを開き、色・余白・角の丸みがテーマの値になっているかを見ます
- `contrastThreshold`を変えたときは、`contrastText`の色と背景のコントラスト比を道具で測ります。公式は、APCAでも改善しているかを確かめるよう勧めています

## MUI公式のページ

- [Theming](https://mui.com/material-ui/customization/theming/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Typography](https://mui.com/material-ui/customization/typography/)
- [Spacing](https://mui.com/material-ui/customization/spacing/)
- [Shape](https://mui.com/material-ui/customization/shape/)
- [Default theme viewer](https://mui.com/material-ui/customization/default-theme/)
- [Color](https://mui.com/material-ui/customization/color/)
- [The sx prop](https://mui.com/system/getting-started/the-sx-prop/)

# 部品の既定値と見た目をテーマで決める

## 何を扱うか

テーマの`components`には、MUIの部品ごとに、既定のprops・既定の見た目・propsに応じた見た目を書けます。ここに書いた値は、`ThemeProvider`の下にあるすべての同じ部品に当たります。この章では、`defaultProps`・`styleOverrides`・`variants`の3つが何を決めるかと、自分で作る部品をテーマに対応させる方法を説明します。

## componentsに書く3つのキー

`components`のキーは部品の名前（`MuiButton`、`MuiChip`など）で、その中に次の3つを書きます。

| キー | 決めるもの | 使う場面 |
| --- | --- | --- |
| `defaultProps` | propsの既定値 | すべてのButtonを`variant="contained"`にしたい、など |
| `styleOverrides` | スロットごとの既定のスタイル | すべてのChipの角の丸みや文字の太さを変えたい、など |
| `variants` | propsの値に応じたスタイル | `variant="outlined"`のCardだけ枠を太くしたい、新しいvariantを足したい、など |

公式は、テーマは使わない部分を取り除く仕組み（tree-shaking）の対象にならないので、大きく作り替えるときは新しい部品を作るほうがよいとしています。

## defaultPropsで既定のpropsを決める

```tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

const theme = createTheme({
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiButton: { defaultProps: { variant: 'contained' } },
  },
});

export default function TaskActions() {
  return (
    <ThemeProvider theme={theme}>
      <Button>Add task</Button>
    </ThemeProvider>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><span class="x4">createTheme()</span><span class="x0" role="button" style="text-align: center;">Add task</span></div><div class="x3"><span class="x4">MuiButton: { defaultProps: { variant: 'contained' } }</span><span class="x1" role="button" style="text-align: center;">Add task</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-textColor:#1976d2;--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x1{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x3{display:flex;flex-direction:column;align-items:flex-start;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;color:rgba(0,0,0,0.6)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:12px}</style>
```

:::details DefaultProps.tsx（コード、56行）
```tsx:DefaultProps.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  {
    label: "MuiButton: { defaultProps: { variant: 'contained' } }",
    theme: createTheme({
      components: {
        MuiButtonBase: { defaultProps: { disableRipple: true } },
        MuiButton: { defaultProps: { variant: 'contained' } },
      },
    }),
  },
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
  alignItems: 'flex-start',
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

// どちらも<Button>Add task</Button>と書いている。違うのはテーマだけ
export default function DefaultProps() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <Caption variant="caption">{label}</Caption>
            <Button>Add task</Button>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

使う側で同じpropsを渡すと、その値が既定値を置き換えます。`className`と`style`も既定では置き換えになります。テーマの値と使う側の値を合わせたいときは、`components.mergeClassNameAndStyle`を`true`にします。

## styleOverridesでスロットの見た目を決める

`styleOverrides`のキーはスロットの名前です。一番外側の要素は`root`で、部品によっては`label`や`icon`などのスロットもあります。値にはCSSのプロパティを書き、入れ子のセレクターも書けます。スロットの名前は、ブラウザの開発者ツールでクラス名を見ると分かります。MUIのクラス名は`[hash]-Mui[部品の名前]-[スロットの名前]`の形なので、`.MuiChip-label`なら`MuiChip`の`label`スロットです。

下の例の`MuiChip`は`styleOverrides`でスロットごとの見た目を決め、`MuiCard`はスロットの中の`variants`でpropsに応じた見た目を決めています（`variants`は次の節で説明します）。

```tsx
import { createTheme } from '@mui/material/styles';

let theme = createTheme();

theme = createTheme(theme, {
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: theme.shape.borderRadius,
          fontWeight: 600,
          '&.Mui-disabled': { color: theme.palette.text.secondary },
        },
        label: { paddingInline: theme.spacing(1) },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: { borderWidth: 2, borderColor: theme.palette.primary.main },
            },
          ],
        },
      },
    },
  },
});

export default theme;
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><span class="x2">createTheme()</span><div class="x3"><div class="x4"><div class="x5"><span class="x6">Done</span></div><div class="Mui-disabled x5"><span class="x6">On hold</span></div></div><div class="x4"><div class="x7" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="x8">Draft</div></div><div class="x9"><div class="x8">Review</div></div></div></div></div><div class="x1"><span class="x2">styleOverrides + variants</span><div class="x3"><div class="x4"><div class="xa"><span class="xb">Done</span></div><div class="Mui-disabled xa"><span class="xb">On hold</span></div></div><div class="x4"><div class="xc" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="x8">Draft</div></div><div class="xd"><div class="x8">Review</div></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x3,.x1,.x4{display:flex}.x3,.x1{flex-direction:column}.x1{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{flex-direction:row}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;color:rgba(0,0,0,0.6)}.x5,.xa{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xa{border-radius:4px;font-weight:600}.x6,.xb{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xb{padding-inline:8px}.x7,.xc,.x9,.xd{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.x7,.xc{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden}.x9,.xd{border:1px solid rgba(0,0,0,0.12);overflow:hidden}.xd{border-width:2px;border-color:#1976d2}.x8{padding:16px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:12px}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:12px}.x4>:not(style):not(style){margin:0}.x4>:not(style)~:not(style){margin-left:8px}.x5.Mui-disabled{opacity:0.38}.x8:last-child{padding-bottom:24px}.xa.Mui-disabled{opacity:0.38}.xa.Mui-disabled{color:rgba(0,0,0,0.6)}</style>
```

:::details ChipAndCard.tsx（コード、97行）
```tsx:ChipAndCard.tsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

let theme = createTheme();

theme = createTheme(theme, {
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: theme.shape.borderRadius,
          fontWeight: 600,
          '&.Mui-disabled': { color: theme.palette.text.secondary },
        },
        label: { paddingInline: theme.spacing(1) },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: { borderWidth: 2, borderColor: theme.palette.primary.main },
            },
          ],
        },
      },
    },
  },
});

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'styleOverrides + variants', theme },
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

function Sample() {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1}>
        <Chip label="Done" />
        <Chip label="On hold" disabled />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Card>
          <CardContent>Draft</CardContent>
        </Card>
        <Card variant="outlined">
          <CardContent>Review</CardContent>
        </Card>
      </Stack>
    </Stack>
  );
}

// 同じChipとCardを、componentsを書く前と書いた後のテーマで描く
export default function ChipAndCard() {
  return (
    <Columns>
      {THEMES.map((item) => (
        <ThemeProvider key={item.label} theme={item.theme}>
          <Surface spacing={1.5}>
            <Caption variant="caption">{item.label}</Caption>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

テーマの値を使うときは、上のようにテーマを2回に分けて作り、1回めのテーマの値を2回めで参照します。公式は、`styleOverrides`の中で`theme.unstable_sx`を使ってsxの書き方をする方法も示していますが、テーマの中でのsxは実験的な機能という扱いです。

状態に応じた見た目は、`.Mui-disabled`や`.Mui-selected`のような状態のクラスで書きます。公式は、状態のクラスだけを対象にするとすべての部品に影響するので、必ず部品のクラスと組み合わせるよう求めています。`styleOverrides`の中では、上の例のように`&.Mui-disabled`と書くと、そのスロットの要素に限られます。使える状態のクラスは`.Mui-active`、`.Mui-checked`、`.Mui-disabled`、`.Mui-error`、`.Mui-expanded`、`.Mui-focused`、`.Mui-focusVisible`、`.Mui-selected`などです。

## variantsでpropsに応じた見た目を決める

propsの値に応じた見た目は、スロットの中に`variants`の配列を書き、`props`と`style`の組で指定します。`props`が一致したときに`style`が当たります。`props`には関数も渡せるので、「`color`が`secondary`でない」のような条件も書けます。配列の後ろにあるものほど優先されます。前の節の例では、`variant="outlined"`のCardだけ枠が太くなります。

以前の書き方の`root: ({ ownerState, theme }) => ({ ... })`のように、関数で`ownerState`を受け取る形は非推奨になり、`variants`に置き換えるよう案内されています。

新しいvariantの名前を足す方法と、どの見た目をvariantsにまとめるかの判断は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「何度も出てくる見た目は、テーマのvariantsにまとめる」の章にあります。

## 自分で作る部品をテーマに対応させる

自分で作った部品も、次の3つを満たすと、テーマの`components`で既定のpropsと見た目を決められます。複数のプロジェクトで使う部品集を作るときの方法で、1つのプロジェクトの中だけで使う部品なら、テーマにつなぐ必要はないと公式は書いています。

- `styled`の2つめの引数に`name`（部品の名前）と`slot`（スロットの名前）を渡す。一番外側のスロットは`root`にすることが勧められています
- 部品の中で`useThemeProps({ props: inProps, name: '...' })`を呼び、テーマの`defaultProps`を取り込む
- propsや内部の状態で見た目を変えるときは、`ownerState`としてスロットに渡す。`ownerState`という名前のpropsはDOMに渡されません

```tsx
import * as React from 'react';
import { styled, useThemeProps } from '@mui/material/styles';

export interface TaskSummaryProps { label: string; count: number; variant?: 'outlined' }
type OwnerState = { ownerState: TaskSummaryProps };

const TaskSummaryRoot = styled('div', { name: 'MuiTaskSummary', slot: 'root' })<OwnerState>(({ theme }) => ({
  padding: theme.spacing(2, 3),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  variants: [
    { props: { variant: 'outlined' }, style: { border: `1px solid ${theme.palette.divider}` } },
  ],
}));

const TaskSummaryCount = styled('div', { name: 'MuiTaskSummary', slot: 'count' })<OwnerState>(
  ({ theme }) => ({ ...theme.typography.h4 }),
);

export const TaskSummary = React.forwardRef<HTMLDivElement, TaskSummaryProps>(
  function TaskSummary(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: 'MuiTaskSummary' });
    const { label, count, variant, ...other } = props;
    const ownerState = { ...props, variant };
    return (
      <TaskSummaryRoot ref={ref} ownerState={ownerState} {...other}>
        <TaskSummaryCount ownerState={ownerState}>{count}</TaskSummaryCount>
        {label}
      </TaskSummaryRoot>
    );
  },
);
```

テーマの側では、`components.MuiTaskSummary`に`defaultProps`（たとえば`variant: 'outlined'`）や`styleOverrides`（`root`、`count`）を書けます。TypeScriptでは、`ComponentNameToClassKey`・`ComponentsPropsList`・`Components`の3つに型を足す必要があります。書き方は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

## 公式の4段階との対応

公式の「How to customize」は、見た目を変える方法を、狭い範囲から広い範囲の順に4つ挙げています。この章が扱うのは3つめです。どれを選ぶかの判断は「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「sx・styled・テーマの使い分け」の章にあります。

| 公式の段階 | 主な道具 | この本の章 |
| --- | --- | --- |
| 1. One-off customization | `sx`、`className` | 「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「1か所だけの調整はsxのまま残す」の章 |
| 2. Reusable component | `styled()` | 「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ループの中のsxは、名前の付いたstyledの部品にする」の章 |
| 3. Global theme overrides | テーマの`components` | この章 |
| 4. Global CSS override | `GlobalStyles`、`MuiCssBaseline`の`styleOverrides` | この章では扱いません |

## つまずきやすい点

- `styleOverrides`と`defaultProps`は、書き換えた箇所以外も含めて、`ThemeProvider`の下のすべての同じ部品に当たります
- sxのスタイルは`styleOverrides`のスタイルと同じクラスの後ろに書き出されるので、使う側にsxが残っていると、テーマを変えてもその箇所の見た目は変わりません。`styleOverrides`の側で`&.Mui-disabled`のように詳細度を上げた指定には、sxの同じプロパティは勝ちません
- `.Mui-disabled`のような状態のクラスを単独で対象にすると、その状態のすべての部品に影響します
- `variants`で後ろに書いたものが優先されるので、優先したい指定を後ろに置きます
- 自分の部品で`styled`に`name`と`slot`を渡していないか、`useThemeProps`を呼んでいないと、テーマの`components`に書いた値が当たりません
- 使う側で`className`や`style`を渡すと、`mergeClassNameAndStyle`が`true`でない限り、`defaultProps`の`className`と`style`は使われません

## 確かめ方

- ブラウザの開発者ツールで部品の要素を選び、`.MuiChip-root`などのクラスにテーマで書いたスタイルが当たっているか、sxで上書きされていないかを見ます
- disabledやselectedなどの状態を実際に作り、状態のクラスが付いたときの見た目を確かめます
- `styleOverrides`を変えたときは、その部品を使っているすべての画面を見ます。Storybookや画面の比較のテストがあると確かめやすくなります

## MUI公式のページ

- [Themed components](https://mui.com/material-ui/customization/theme-components/)
- [Creating themed components](https://mui.com/material-ui/customization/creating-themed-components/)
- [How to customize](https://mui.com/material-ui/customization/how-to-customize/)
- [Theming](https://mui.com/material-ui/customization/theming/)

# ダークモードとCSS変数のテーマ

## 何を扱うか

MUIのテーマにダークの配色を用意する方法と、利用者がライトとダークを切り替えられるようにする方法を説明します。あわせて、テーマの値をCSS変数として書き出す`cssVariables`の設定で何が変わるかを扱います。ダークのときだけ部品の見た目を変える書き方は、「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」の章にあります。

## ダークを用意する2つの方法

### palette.modeでダークだけのテーマにする

`palette.mode`を`'dark'`にすると、利用者の設定に関係なくダークのテーマになります。文字・背景・区切り線などの色がダーク向けの値に変わり、`ThemeProvider`の中に`CssBaseline`を置くとページの背景もダークになります。

```tsx
import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({ palette: { mode: 'dark' } });
```

この方法でダーク向けに変わるのは、既定のパレットの色だけです。`primary`などを自分で決めているときは、ダーク向けの値も自分で書きます。

### colorSchemesでライトとダークの両方を持つ

`colorSchemes`に`dark: true`を書くと、ライトとダークの2つの配色を持つテーマになります。ライトは最初から有効なので、ダークだけを足せば足ります。配色ごとに色を変えるときは、`true`の代わりに`palette`を持つオブジェクトを渡します。

```tsx
import { blue } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  colorSchemes: {
    light: { palette: { primary: { main: blue[700] } } },
    dark: { palette: { primary: { main: blue[300] } } },
  },
});
```

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><span class="x4">colorSchemes.light</span><p class="x5">Review the pull request</p><p class="x6">Due tomorrow</p><div class="x7"><span class="x0" role="button" style="text-align: center;">Add task</span><div class="x8"><span class="x9">In progress</span></div></div></div><div class="xa"><span class="xb">colorSchemes.dark</span><p class="x5">Review the pull request</p><p class="xc">Due tomorrow</p><div class="x7"><span class="x1" role="button" style="text-align: center;">Add task</span><div class="xd"><span class="x9">In progress</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{--variant-containedColor:rgba(0,0,0,0.87);--variant-containedBg:#64b5f6;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x3,.xa,.x7{display:flex}.x3,.xa{flex-direction:column;padding:16px;border:1px solid}.x3{border-color:rgba(0,0,0,0.12);border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.xa{border-color:rgba(255,255,255,0.12);border-radius:4px;background-color:#121212;color:#fff}.x7{flex-direction:row;align-items:center}.x4,.xb,.x5,.x6,.xc{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4,.xb{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x4{color:rgba(0,0,0,0.6)}.xb{color:rgba(255,255,255,0.7)}.x5{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6,.xc{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x6{color:rgba(0,0,0,0.6)}.xc{color:rgba(255,255,255,0.7)}.x8,.xd{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5}.x8{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#1976d2;color:#fff;background-color:transparent;border:1px solid #bdbdbd;color:#1976d2;border:1px solid rgba(25,118,210,0.7)}.xd{color:#fff;background-color:rgba(255,255,255,0.16);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#64b5f6;color:rgba(0,0,0,0.87);background-color:transparent;border:1px solid #616161;color:#64b5f6;border:1px solid rgba(100,181,246,0.7)}.x9{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:12px}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-left:8px}.xa>:not(style):not(style){margin:0}.xa>:not(style)~:not(style){margin-top:12px}</style>
```

:::details LightAndDark.tsx（コード、61行）
```tsx:LightAndDark.tsx
import { blue } from '@mui/material/colors';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 章のcolorSchemesの2つの配色を、見本では入れ子のテーマ2つで並べて描く
const SCHEMES = [
  { label: 'colorSchemes.light', theme: createTheme({ palette: { mode: 'light', primary: { main: blue[700] } } }) },
  { label: 'colorSchemes.dark', theme: createTheme({ palette: { mode: 'dark', primary: { main: blue[300] } } }) },
];

// 2つの配色を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// その配色の地の色と文字の色で描く面
const SchemeCard = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// ボタンとChipの並び
const Actions = styled(Stack)({ alignItems: 'center' });

export default function LightAndDark() {
  return (
    <Columns>
      {SCHEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <SchemeCard spacing={1.5}>
            <Caption variant="caption">{label}</Caption>
            <Typography variant="body1">Review the pull request</Typography>
            <Typography variant="body2" color="textSecondary">
              Due tomorrow
            </Typography>
            <Actions direction="row" spacing={1}>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" variant="outlined" />
            </Actions>
          </SchemeCard>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::
