---
title: "テーマのキー：sxの色と枠"
---

`unstable_sxConfig`のうち、色（`color`・`bgcolor`・`backgroundColor`）、枠（`border`で始まるキーと`outline`・`outlineColor`）、角の丸み（`borderRadius`）、影（`boxShadow`）のキーを説明します。色のキーは`palette`、角の丸みは`shape.borderRadius`、影は`shadows`を読みます。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `unstable_sxConfig.color.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.color.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.bgcolor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.bgcolor.cssProperty` | `backgroundColor` | ライトと同じ | なし |
| `unstable_sxConfig.bgcolor.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.backgroundColor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.backgroundColor.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.border.themeKey` | `borders` | ライトと同じ | なし |
| `unstable_sxConfig.border.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.borderTop.themeKey` | `borders` | ライトと同じ | なし |
| `unstable_sxConfig.borderTop.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.borderRight.themeKey` | `borders` | ライトと同じ | なし |
| `unstable_sxConfig.borderRight.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.borderBottom.themeKey` | `borders` | ライトと同じ | なし |
| `unstable_sxConfig.borderBottom.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.borderLeft.themeKey` | `borders` | ライトと同じ | なし |
| `unstable_sxConfig.borderLeft.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.borderColor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.borderTopColor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.borderRightColor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.borderBottomColor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.borderLeftColor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.outline.themeKey` | `borders` | ライトと同じ | なし |
| `unstable_sxConfig.outline.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.outlineColor.themeKey` | `palette` | ライトと同じ | なし |
| `unstable_sxConfig.borderRadius.themeKey` | `shape.borderRadius` | ライトと同じ | なし |
| `unstable_sxConfig.borderRadius.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.boxShadow.themeKey` | `shadows` | ライトと同じ | なし |

`themeKey`が`palette`のキーは、値の文字を`.`で区切って`theme.palette`の中をたどります。`'primary.main'`なら`theme.palette.primary.main`です。たどった先に値が無ければ、書いた文字がそのままCSSになります。CSSテーマ変数を有効にしたとき（`cssVariables: true`）は`theme.vars.palette`を先にたどるので、`var(--mui-palette-primary-main, #1976d2)`のような変数になります。ライトとダークで値が変わるのは、`palette`の値が配色ごとに違うためで、この表そのものは配色で変わりません。

次の見本は、左が`sx`に`palette`のキーを書いた箱、右が同じ値をCSSに直接書いた箱です。この本の見本はCSSテーマ変数を有効にしたテーマで描いているので、右のラベルは`var(…)`になります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><span class="x3">sx: bgcolor: 'primary.main'</span><div class="x4">Review PR #12</div></div><div class="x2"><span class="x5">CSS: background-color: var(--mui-palette-primary-main)</span><div class="x6" style="background-color: var(--mui-palette-primary-main); color: var(--mui-palette-primary-contrastText);">Review PR #12</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: color: 'text.secondary'</span><div class="x7">Review PR #12</div></div><div class="x2"><span class="x5">CSS: color: var(--mui-palette-text-secondary)</span><div class="x6" style="color: var(--mui-palette-text-secondary);">Review PR #12</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: border: 1, borderColor: 'error.main'</span><div class="x8">Review PR #12</div></div><div class="x2"><span class="x5">CSS: border: 1px solid var(--mui-palette-error-main)</span><div class="x6" style="border: 1px solid var(--mui-palette-error-main);">Review PR #12</div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x1{display:flex}.x0,.x2{flex-direction:column}.x2{width:300px;max-width:100%}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:flex-start}.x3,.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x5{overflow-wrap:anywhere}.x6,.x4,.x7,.x8{padding:var(--mui-spacing);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x4{background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.x7{color:var(--mui-palette-text-secondary)}.x8{border:1px solid;border-color:var(--mui-palette-error-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}</style>
```

:::details ColorEquals.tsx（コード、80行）
```tsx:ColorEquals.tsx
// このデモはsxのキー（bgcolor・color・borderColor）の説明なので、左の箱の色だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled, useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

const SIDE_WIDTH = 300;

const ComparisonRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'flex-start',
});

const Side = styled(Stack)({
  width: SIDE_WIDTH,
  maxWidth: '100%',
});

const SxCode = styled(Typography)({
  fontFamily: 'monospace',
});

// CSSの側は色の値で長くなるので、幅に収まらないときは語の途中でも折り返す
const CssCode = styled(Typography)({
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
});

// 比べる箱の土台。色は、左はsx、右はstyleで足す
const TaskSample = styled('div')(({ theme }) => ({
  padding: theme.spacing(1),
  ...theme.typography.body2,
}));

// 左はsxに色の名前を書いた箱、右は同じ結果をCSSで書いた箱
function Comparison({ sxCode, cssCode, left, right }: { sxCode: string; cssCode: string; left: ReactNode; right: ReactNode }) {
  return (
    <ComparisonRow direction="row" spacing={2} useFlexGap>
      <Side spacing={0.5}>
        <SxCode variant="caption">sx: {sxCode}</SxCode>
        {left}
      </Side>
      <Side spacing={0.5}>
        <CssCode variant="caption">CSS: {cssCode}</CssCode>
        {right}
      </Side>
    </ComparisonRow>
  );
}

export default function ColorEquals() {
  const theme = useTheme();
  // CSSテーマ変数を有効にしたテーマではvarsにvar(--mui-…)が入る。無ければ色の値そのもの
  const palette = (theme.vars ?? theme).palette;

  return (
    <Stack spacing={2}>
      <Comparison
        sxCode="bgcolor: 'primary.main'"
        cssCode={`background-color: ${palette.primary.main}`}
        left={<TaskSample sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>Review PR #12</TaskSample>}
        right={
          <TaskSample style={{ backgroundColor: palette.primary.main, color: palette.primary.contrastText }}>Review PR #12</TaskSample>
        }
      />
      <Comparison
        sxCode="color: 'text.secondary'"
        cssCode={`color: ${palette.text.secondary}`}
        left={<TaskSample sx={{ color: 'text.secondary' }}>Review PR #12</TaskSample>}
        right={<TaskSample style={{ color: palette.text.secondary }}>Review PR #12</TaskSample>}
      />
      <Comparison
        sxCode="border: 1, borderColor: 'error.main'"
        cssCode={`border: 1px solid ${palette.error.main}`}
        left={<TaskSample sx={{ border: 1, borderColor: 'error.main' }}>Review PR #12</TaskSample>}
        right={<TaskSample style={{ border: `1px solid ${palette.error.main}` }}>Review PR #12</TaskSample>}
      />
    </Stack>
  );
}
```
:::

## `unstable_sxConfig.color.themeKey` `unstable_sxConfig.color.transform`

`color`（文字の色）になります。

- `themeKey`は`palette`です。`color: 'text.secondary'`は、ライトでは`color: rgba(0, 0, 0, 0.6)`になります
- `transform`は`@mui/system`の`paletteTransform`です。値が`'grey'`のときだけ、`theme.palette.grey`（色の一覧のオブジェクト）ではなく、CSSの色の名前の`grey`をそのまま返します。それ以外は、たどった値を変えずに返します

`'#f00'`や`'red'`のように`palette`に無い値は、そのままCSSになります。`'primary'`のように色の一覧のオブジェクトを指す値を書くと、オブジェクトが返るので色の値になりません。`'primary.main'`のように最後のキーまで書きます。

## `unstable_sxConfig.bgcolor.themeKey` `unstable_sxConfig.bgcolor.cssProperty` `unstable_sxConfig.bgcolor.transform`

`bgcolor`はCSSにない省略形です。

- `cssProperty`が`backgroundColor`なので、`background-color`になります
- `themeKey`は`palette`です。`bgcolor: 'background.paper'`は、ライトでは`background-color: #fff`になります
- `transform`は`color`と同じ`paletteTransform`です。`bgcolor: 'grey'`は`background-color: grey`、`bgcolor: 'grey.100'`は`background-color: #f5f5f5`です

## `unstable_sxConfig.backgroundColor.themeKey` `unstable_sxConfig.backgroundColor.transform`

`background-color`になります。`themeKey`は`palette`、`transform`は`paletteTransform`で、`bgcolor`と同じ結果になります。`backgroundColor: 'success.light'`は、ライトでは`background-color: #4caf50`です。

`background`は表に無いので、`background: 'primary.main'`は`palette`を読まず、`background: primary.main`という無効なCSSになります。

## `unstable_sxConfig.border.themeKey` `unstable_sxConfig.border.transform`

`border`になります。

- `themeKey`は`borders`です。既定のテーマには`borders`のキーが無いので、既定では何も読みません。`borders`を足したテーマでは、`border: 'thin'`が`theme.borders.thin`の値になります（下の「変え方」）
- `transform`は`@mui/system`の`borderTransform`です。数値を渡すと「数値`px solid`」にします。`border: 1`は`border: 1px solid`、`border: 0`は`border: 0px solid`です。文字はそのまま返します

色を書かないので、枠の色はCSSの決まりどおり文字の色（`currentColor`）になります。色は`borderColor`で別に決めます。`border: '1px solid primary.main'`のように文字の中に`palette`のキーを書いても、読み替えられません。

## `unstable_sxConfig.borderTop.themeKey` `unstable_sxConfig.borderTop.transform`

`border-top`になります。`themeKey`は`borders`、`transform`は`borderTransform`で、`border`と同じ決まりです。`borderTop: 2`は`border-top: 2px solid`です。

## `unstable_sxConfig.borderRight.themeKey` `unstable_sxConfig.borderRight.transform`

`border-right`になります。決まりは`border`と同じです。`borderRight: 1`は`border-right: 1px solid`です。

## `unstable_sxConfig.borderBottom.themeKey` `unstable_sxConfig.borderBottom.transform`

`border-bottom`になります。決まりは`border`と同じです。`borderBottom: 1`は`border-bottom: 1px solid`です。一覧の行の区切りに使うときは、`borderBottom: 1, borderColor: 'divider'`と書きます。

## `unstable_sxConfig.borderLeft.themeKey` `unstable_sxConfig.borderLeft.transform`

`border-left`になります。決まりは`border`と同じです。`borderLeft: 1`は`border-left: 1px solid`です。

## `unstable_sxConfig.borderColor.themeKey`

`border-color`になります。`themeKey`は`palette`で、`borderColor: 'divider'`は、ライトでは`border-color: rgba(0, 0, 0, 0.12)`です。

`transform`を持たないので、`color`や`bgcolor`と違い、`'grey'`の特別な扱いがありません。`borderColor: 'grey'`は`theme.palette.grey`のオブジェクトになり、色の値になりません。灰色の枠は`borderColor: 'grey.300'`のように番号まで書きます。

## `unstable_sxConfig.borderTopColor.themeKey`

`border-top-color`になります。`themeKey`は`palette`です。`borderTopColor: 'primary.main'`は、ライトでは`border-top-color: #1976d2`です。

## `unstable_sxConfig.borderRightColor.themeKey`

`border-right-color`になります。`themeKey`は`palette`です。

## `unstable_sxConfig.borderBottomColor.themeKey`

`border-bottom-color`になります。`themeKey`は`palette`です。

## `unstable_sxConfig.borderLeftColor.themeKey`

`border-left-color`になります。`themeKey`は`palette`です。`borderLeftColor: 'error.main'`は、ライトでは`border-left-color: #d32f2f`です。

## `unstable_sxConfig.outline.themeKey` `unstable_sxConfig.outline.transform`

`outline`になります。`themeKey`は`borders`、`transform`は`borderTransform`で、`border`と同じ決まりです。`outline: 2`は`outline: 2px solid`です。

## `unstable_sxConfig.outlineColor.themeKey`

`outline-color`になります。`themeKey`は`palette`です。`outlineColor: 'warning.main'`は、ライトでは`outline-color: #ed6c02`です。

## `unstable_sxConfig.borderRadius.themeKey` `unstable_sxConfig.borderRadius.style`

`border-radius`になります。

- `themeKey`は`shape.borderRadius`です。既定値は`4`です
- `style`は`@mui/system`の`borders`のモジュールにある`borderRadius`の関数です。数値を渡すと`shape.borderRadius`の倍にします。`borderRadius: 1`は`border-radius: 4px`、`borderRadius: 2`は`border-radius: 8px`、`borderRadius: 0.5`は`border-radius: 2px`です
- 文字はそのままCSSになります。`borderRadius: '50%'`や`borderRadius: '8px'`は、書いたとおりです

数値が`px`の長さではなく倍率になる点が、CSSの`border-radius`と違います。`borderRadius: 8`は`32px`です。CSSテーマ変数を有効にしたときは、`borderRadius: 2`が`calc(2 * var(--mui-shape-borderRadius, 4px))`になります。

## `unstable_sxConfig.boxShadow.themeKey`

`box-shadow`になります。`themeKey`は`shadows`（25個の影の配列）です。数値は配列の番号として読まれ、`boxShadow: 3`は`theme.shadows[3]`の影になります。`boxShadow: 0`は`theme.shadows[0]`の`none`です。

配列に無い番号（`25`以上）や、`'none'`のような文字は、そのままCSSになります。`boxShadow: 25`は`box-shadow: 25px`という無効な値になります。

次の見本は、`border`、`borderRadius`、`boxShadow`、`outline`の数値と、同じ結果をCSSで書いた箱です。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><span class="x3">sx: border: 2</span><div class="x4">Plan sprint</div></div><div class="x2"><span class="x5">CSS: border: 2px solid</span><div class="x6" style="border: 2px solid;">Plan sprint</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: border: 1, borderRadius: 2</span><div class="x7">Plan sprint</div></div><div class="x2"><span class="x5">CSS: border: 1px solid; border-radius: 8px</span><div class="x6" style="border: 1px solid; border-radius: 8px;">Plan sprint</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: boxShadow: 3</span><div class="x8">Plan sprint</div></div><div class="x2"><span class="x5">CSS: box-shadow: theme.shadows[3]</span><div class="x6" style="box-shadow: var(--mui-shadows-3); background-color: var(--mui-palette-background-paper);">Plan sprint</div></div></div><div class="x1"><div class="x2"><span class="x3">sx: outline: 2, outlineColor: 'warning.main'</span><div class="x9">Plan sprint</div></div><div class="x2"><span class="x5">CSS: outline: 2px solid var(--mui-palette-warning-main)</span><div class="x6" style="outline: 2px solid var(--mui-palette-warning-main);">Plan sprint</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-3:0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-warning-main:#ed6c02;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-warning-main:#ffa726;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x1{display:flex}.x0,.x2{flex-direction:column}.x2{width:300px;max-width:100%}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:flex-start}.x3,.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x5{overflow-wrap:anywhere}.x6,.x4,.x7,.x8,.x9{padding:calc(1.5 * var(--mui-spacing));font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x4{border:2px solid}.x7{border:1px solid;border-radius:calc(2 * var(--mui-shape-borderRadius))}.x8{box-shadow:var(--mui-shadows-3);background-color:var(--mui-palette-background-paper)}.x9{outline:2px solid;outline-color:var(--mui-palette-warning-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2.5 * var(--mui-spacing))}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:var(--mui-spacing)}</style>
```

:::details BorderEquals.tsx（コード、86行）
```tsx:BorderEquals.tsx
// このデモはsxのキー（border・borderRadius・boxShadow・outline）の説明なので、左の箱の見た目だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled, useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

const SIDE_WIDTH = 300;

const ComparisonRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'flex-start',
});

const Side = styled(Stack)({
  width: SIDE_WIDTH,
  maxWidth: '100%',
});

const SxCode = styled(Typography)({
  fontFamily: 'monospace',
});

// CSSの側は色の値で長くなるので、幅に収まらないときは語の途中でも折り返す
const CssCode = styled(Typography)({
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
});

// 比べる箱の土台。枠や影は、左はsx、右はstyleで足す
const TaskSample = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  ...theme.typography.body2,
}));

// 左はsxの数値、右は同じ結果をCSSで書いた箱
function Comparison({ sxCode, cssCode, left, right }: { sxCode: string; cssCode: string; left: ReactNode; right: ReactNode }) {
  return (
    <ComparisonRow direction="row" spacing={2} useFlexGap>
      <Side spacing={1}>
        <SxCode variant="caption">sx: {sxCode}</SxCode>
        {left}
      </Side>
      <Side spacing={1}>
        <CssCode variant="caption">CSS: {cssCode}</CssCode>
        {right}
      </Side>
    </ComparisonRow>
  );
}

export default function BorderEquals() {
  const theme = useTheme();
  const vars = theme.vars ?? theme;

  return (
    <Stack spacing={2.5}>
      {/* 枠の色は親から受け継いだ文字の色になる */}
      <Comparison
        sxCode="border: 2"
        cssCode="border: 2px solid"
        left={<TaskSample sx={{ border: 2 }}>Plan sprint</TaskSample>}
        right={<TaskSample style={{ border: '2px solid' }}>Plan sprint</TaskSample>}
      />
      <Comparison
        sxCode="border: 1, borderRadius: 2"
        cssCode="border: 1px solid; border-radius: 8px"
        left={<TaskSample sx={{ border: 1, borderRadius: 2 }}>Plan sprint</TaskSample>}
        right={<TaskSample style={{ border: '1px solid', borderRadius: 8 }}>Plan sprint</TaskSample>}
      />
      <Comparison
        sxCode="boxShadow: 3"
        cssCode="box-shadow: theme.shadows[3]"
        left={<TaskSample sx={{ boxShadow: 3, bgcolor: 'background.paper' }}>Plan sprint</TaskSample>}
        right={
          <TaskSample style={{ boxShadow: vars.shadows[3], backgroundColor: vars.palette.background.paper }}>Plan sprint</TaskSample>
        }
      />
      <Comparison
        sxCode="outline: 2, outlineColor: 'warning.main'"
        cssCode={`outline: 2px solid ${vars.palette.warning.main}`}
        left={<TaskSample sx={{ outline: 2, outlineColor: 'warning.main' }}>Plan sprint</TaskSample>}
        right={<TaskSample style={{ outline: `2px solid ${vars.palette.warning.main}` }}>Plan sprint</TaskSample>}
      />
    </Stack>
  );
}
```
:::

## 表に無い色と枠のキー

`background`、`fill`、`stroke`、`borderWidth`、`borderStyle`、`outlineWidth`は表に無いので、`palette`やテーマの値を読まず、書いた値がそのままCSSになります。SVGのアイコンの色を`palette`から決めるときは、`color: 'primary.main'`と書いて、アイコンの`fill`を`currentColor`のままにします。

## 変え方

色のキーで読まれる値は`palette`、角の丸みは`shape.borderRadius`、影は`shadows`です。テーマのこれらを変えると、`sx`の結果も変わります。

```ts
import { createTheme } from '@mui/material/styles';

// borderRadius: 1は8px、borderRadius: 2は16pxになる
const theme = createTheme({ shape: { borderRadius: 8 } });
```

`border`・`outline`で始まるキーの`themeKey`の`borders`は、既定のテーマにありません。テーマに足すと、名前で枠を選べるようになります。TypeScriptでは、`Theme`と`ThemeOptions`に宣言を足します。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    borders: { thin: string; strong: string };
  }
  interface ThemeOptions {
    borders?: { thin: string; strong: string };
  }
}

// border: 'thin'はborder: 1px solid #e0e0e0になる
const theme = createTheme({
  borders: { thin: '1px solid #e0e0e0', strong: '2px solid #1976d2' },
});
```

CSSテーマ変数を有効にしたテーマでは、足した`borders`も変数になり、`border: 'thin'`は`var(--mui-borders-thin, 1px solid #e0e0e0)`になります。

## 型

`bgcolor`の型は`AliasesCSSProperties`に、数値を受け取れるように広げた`border`と`boxShadow`の型は`OverwriteCSSProperties`にあります（どちらも`@mui/system`）。

```ts
interface AliasesCSSProperties {
  bgcolor?: StandardCSSProperties['backgroundColor'] | undefined;
}

interface OverwriteCSSProperties {
  border?: CSS.Property.Border | number | undefined;
  boxShadow?: CSS.Property.BoxShadow | number | undefined;
}
```

`color`、`borderColor`、`borderRadius`などは、CSSのプロパティの型（`csstype`）のままです。`'primary.main'`のようなキーは文字として受け取られるので、存在しないキーを書いても型の検査では見つかりません。
