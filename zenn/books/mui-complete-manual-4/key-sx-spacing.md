---
title: "テーマのキー：sxの余白（m・p・gap）"
---

`unstable_sxConfig`は、`sx`のpropに書いたキーを、どのCSSのプロパティにし、テーマのどの値で読み替えるかを決める表です。この章では、そのうち余白のキー（`m`・`p`で始まる省略形、`margin`・`padding`で始まるプロパティ、`gap`・`rowGap`・`columnGap`）を説明します。どれも数値を渡すと`theme.spacing`で長さに直し、文字を渡すとそのままCSSにします。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `unstable_sxConfig.m.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mt.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mr.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mb.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.ml.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mx.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.my.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.p.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pt.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pr.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pb.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pl.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.px.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.py.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.gap.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.rowGap.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.columnGap.style` | 関数 | 関数 | なし |

上の表に出していない`margin`・`padding`で始まる長い名前のキーも、どれも`style`だけを持ちます。`style`は、`@mui/system`の`spacing`のモジュールにある`margin`か`padding`の関数です（`gap`・`rowGap`・`columnGap`は`cssGrid`のモジュールの同じ名前の関数）。`themeKey`と`transform`は持たず、関数の中で`theme.spacing`を読みます。

## 値の読み替えの決まり

この章のキーは、どれも同じ決まりで値を読み替えます。

- 数値は`theme.spacing(数値)`の結果になります。既定のテーマでは1が`8px`なので、`p: 2`は`padding: 16px`、`pl: 0.5`は`padding-left: 4px`です
- 負の数も使えます。`m: -1`は`margin: -8px`です
- 文字はそのままCSSになります。`mx: 'auto'`は`margin-left: auto; margin-right: auto`、`p: '10px'`は`padding: 10px`です
- `{ xs: 1, md: 3 }`のように`breakpoints.values`のキーを持つオブジェクトや、`[1, 2]`のような配列を渡すと、画面の幅ごとの`@media (min-width:…)`に分かれます。`p: { xs: 1, md: 3 }`は、`@media (min-width:0px)`で`padding: 8px`、`@media (min-width:900px)`で`padding: 24px`になります
- CSSテーマ変数を有効にしたとき（`cssVariables: true`）は、長さが`--mui-spacing`の変数で書かれます。`p: 2`は`padding: calc(2 * var(--mui-spacing, 8px))`、`p: 1`は`padding: var(--mui-spacing, 8px)`になります

次の見本は、左が`sx`の省略形、右が同じ長さをCSSで直接書いた箱です。既定のテーマでは、左右が同じ大きさになります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><span class="x3">sx: p: 2</span><div class="x4"><div class="x5">Write report</div></div></div><div class="x2"><span class="x3">CSS: padding: 16px</span><div class="x6" style="padding: 16px;"><div class="x5">Write report</div></div></div></div><div class="x1"><div class="x2"><span class="x3">sx: px: 3, py: 1</span><div class="x7"><div class="x5">Write report</div></div></div><div class="x2"><span class="x3">CSS: padding: 8px 24px</span><div class="x6" style="padding: 8px 24px;"><div class="x5">Write report</div></div></div></div><div class="x1"><div class="x2"><span class="x3">sx: pl: 0.5</span><div class="x8"><div class="x5">Write report</div></div></div><div class="x2"><span class="x3">CSS: padding-left: 4px</span><div class="x6" style="padding-left: 4px;"><div class="x5">Write report</div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0,0,0,0.04);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255,255,255,0.08);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x1{display:flex}.x0,.x2{flex-direction:column}.x2{width:140px}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:flex-start}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x6,.x4,.x7,.x8{border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-action-hover);border-radius:4px}.x4{padding:calc(2 * var(--mui-spacing))}.x7{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing)}.x8{padding-left:calc(0.5 * var(--mui-spacing))}.x5{background-color:var(--mui-palette-background-paper);padding-left:var(--mui-spacing);padding-right:var(--mui-spacing);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}</style>
```

:::details SpacingEquals.tsx（コード、101行）
```tsx:SpacingEquals.tsx
// このデモはsxのキー（p・px・py・pl）の説明なので、左の箱の余白だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const SIDE_WIDTH = 140;

const ComparisonRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'flex-start',
});

const Side = styled(Stack)({
  width: SIDE_WIDTH,
});

const Code = styled(Typography)({
  fontFamily: 'monospace',
});

// 余白を書く前の外側の箱。余白は、左はsx、右はstyleで足す
const Frame = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
  borderRadius: theme.shape.borderRadius,
}));

// 内側の箱の地を変えて、余白の大きさが見えるようにする
const TaskCell = styled('div')(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  ...theme.typography.body2,
}));

// 左はsxの省略形、右は同じ値をCSSで直接書いた箱。既定のテーマでは同じ大きさになる
function Comparison({ sxCode, cssCode, left, right }: { sxCode: string; cssCode: string; left: ReactNode; right: ReactNode }) {
  return (
    <ComparisonRow direction="row" spacing={2} useFlexGap>
      <Side spacing={0.5}>
        <Code variant="caption">sx: {sxCode}</Code>
        {left}
      </Side>
      <Side spacing={0.5}>
        <Code variant="caption">CSS: {cssCode}</Code>
        {right}
      </Side>
    </ComparisonRow>
  );
}

export default function SpacingEquals() {
  return (
    <Stack spacing={2}>
      <Comparison
        sxCode="p: 2"
        cssCode="padding: 16px"
        left={
          <Frame sx={{ p: 2 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
        right={
          <Frame style={{ padding: 16 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
      />
      <Comparison
        sxCode="px: 3, py: 1"
        cssCode="padding: 8px 24px"
        left={
          <Frame sx={{ px: 3, py: 1 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
        right={
          <Frame style={{ padding: '8px 24px' }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
      />
      <Comparison
        sxCode="pl: 0.5"
        cssCode="padding-left: 4px"
        left={
          <Frame sx={{ pl: 0.5 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
        right={
          <Frame style={{ paddingLeft: 4 }}>
            <TaskCell>Write report</TaskCell>
          </Frame>
        }
      />
    </Stack>
  );
}
```
:::

## `unstable_sxConfig.m.style` `unstable_sxConfig.margin.style`

`m`は`margin`の省略形です。`m: 2`は`margin: 16px`になります。

`margin`は省略しない名前で、`m`と同じく数値が`theme.spacing`で読み替えられます。`margin: 2`も`margin: 16px`です。CSSのプロパティとしての`margin`に数値を書くと`px`の単位が付くだけですが、`sx`の中では`8`倍の長さになります。

## `unstable_sxConfig.mt.style` `unstable_sxConfig.marginTop.style`

`mt`は`margin-top`になります。`mt: 1`は`margin-top: 8px`です。

`marginTop`も`margin-top`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.mr.style` `unstable_sxConfig.marginRight.style`

`mr`は`margin-right`になります。`mr: 1`は`margin-right: 8px`です。

`marginRight`も`margin-right`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.mb.style` `unstable_sxConfig.marginBottom.style`

`mb`は`margin-bottom`になります。`mb: 2`は`margin-bottom: 16px`です。

`marginBottom`も`margin-bottom`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.ml.style` `unstable_sxConfig.marginLeft.style`

`ml`は`margin-left`になります。`ml: 2`は`margin-left: 16px`です。

`marginLeft`も`margin-left`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.mx.style` `unstable_sxConfig.marginX.style`

`mx`は`margin-left`と`margin-right`の2つになります。`mx: 1`は`margin-left: 8px; margin-right: 8px`です。

`marginX`は`mx`と同じ2つのプロパティになります。CSSに`marginX`というプロパティはありません。

## `unstable_sxConfig.my.style` `unstable_sxConfig.marginY.style`

`my`は`margin-top`と`margin-bottom`の2つになります。`my: 1`は`margin-top: 8px; margin-bottom: 8px`です。

`marginY`は`my`と同じ2つのプロパティになります。

## `unstable_sxConfig.marginInline.style` `unstable_sxConfig.marginInlineStart.style` `unstable_sxConfig.marginInlineEnd.style`

論理プロパティです。名前と同じCSSのプロパティになり、数値は`theme.spacing`で読み替えられます。

- `marginInline`は`margin-inline`（行の方向の両端）になります。`marginInline: 2`は`margin-inline: 16px`です
- `marginInlineStart`は`margin-inline-start`（横書きの左から右の文では左）になります
- `marginInlineEnd`は`margin-inline-end`（横書きの左から右の文では右）になります

## `unstable_sxConfig.marginBlock.style` `unstable_sxConfig.marginBlockStart.style` `unstable_sxConfig.marginBlockEnd.style`

ブロックの方向の論理プロパティです。名前と同じCSSのプロパティになります。

- `marginBlock`は`margin-block`（横書きでは上と下）になります
- `marginBlockStart`は`margin-block-start`（横書きでは上）になります
- `marginBlockEnd`は`margin-block-end`（横書きでは下）になります

## `unstable_sxConfig.p.style` `unstable_sxConfig.padding.style`

`p`は`padding`の省略形です。`p: 2`は`padding: 16px`になります。

`padding`は省略しない名前で、`p`と同じく数値が`theme.spacing`で読み替えられます。`padding: 2`も`padding: 16px`です。

## `unstable_sxConfig.pt.style` `unstable_sxConfig.paddingTop.style`

`pt`は`padding-top`になります。`pt: 1`は`padding-top: 8px`です。

`paddingTop`も`padding-top`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.pr.style` `unstable_sxConfig.paddingRight.style`

`pr`は`padding-right`になります。`pr: 1`は`padding-right: 8px`です。

`paddingRight`も`padding-right`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.pb.style` `unstable_sxConfig.paddingBottom.style`

`pb`は`padding-bottom`になります。`pb: 2`は`padding-bottom: 16px`です。

`paddingBottom`も`padding-bottom`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.pl.style` `unstable_sxConfig.paddingLeft.style`

`pl`は`padding-left`になります。`pl: 0.5`は`padding-left: 4px`です。

`paddingLeft`も`padding-left`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.px.style` `unstable_sxConfig.paddingX.style`

`px`は`padding-left`と`padding-right`の2つになります。`px: 3`は`padding-left: 24px; padding-right: 24px`です。`px`はCSSの単位の`px`とは関係がありません。

`paddingX`は`px`と同じ2つのプロパティになります。

## `unstable_sxConfig.py.style` `unstable_sxConfig.paddingY.style`

`py`は`padding-top`と`padding-bottom`の2つになります。`py: 1`は`padding-top: 8px; padding-bottom: 8px`です。

`paddingY`は`py`と同じ2つのプロパティになります。

## `unstable_sxConfig.paddingInline.style` `unstable_sxConfig.paddingInlineStart.style` `unstable_sxConfig.paddingInlineEnd.style`

行の方向の論理プロパティです。名前と同じCSSのプロパティになり、数値は`theme.spacing`で読み替えられます。

- `paddingInline`は`padding-inline`になります。`paddingInline: 2`は`padding-inline: 16px`です
- `paddingInlineStart`は`padding-inline-start`になります
- `paddingInlineEnd`は`padding-inline-end`になります

## `unstable_sxConfig.paddingBlock.style` `unstable_sxConfig.paddingBlockStart.style` `unstable_sxConfig.paddingBlockEnd.style`

ブロックの方向の論理プロパティです。名前と同じCSSのプロパティになります。

- `paddingBlock`は`padding-block`になります
- `paddingBlockStart`は`padding-block-start`になります
- `paddingBlockEnd`は`padding-block-end`になります。`paddingBlockEnd: 1`は`padding-block-end: 8px`です

## `unstable_sxConfig.gap.style`

`gap`になります。数値は、ほかの余白のキーと同じく`theme.spacing`で読み替えられます。`gap: 2`は`gap: 16px`です。`display: 'flex'`か`display: 'grid'`の箱で、子の間の間隔を決めます。

## `unstable_sxConfig.rowGap.style`

`row-gap`（行と行の間）になります。`rowGap: 2`は`row-gap: 16px`です。

## `unstable_sxConfig.columnGap.style`

`column-gap`（列と列の間）になります。`columnGap: 0.5`は`column-gap: 4px`です。

次の見本は、`gap`、`rowGap`と`columnGap`、負の`mt`です。

```html-embed
<div class="mui-demo"><div class="x0"><div><div class="x1">sx: display: 'flex', gap: 1  →  gap: 8px</div><div class="x2"><div class="x3"><span class="x4">Write report</span></div><div class="x3"><span class="x4">Review PR</span></div><div class="x3"><span class="x4">Plan sprint</span></div><div class="x3"><span class="x4">Fix login bug</span></div></div></div><div><div class="x1">sx: rowGap: 2, columnGap: 0.5  →  row-gap: 16px; column-gap: 4px</div><div class="x5"><div class="x6"><span class="x7">Write report</span></div><div class="x6"><span class="x7">Review PR</span></div><div class="x6"><span class="x7">Plan sprint</span></div><div class="x6"><span class="x7">Fix login bug</span></div></div></div><div><div class="x1">sx: mt: -1  →  margin-top: -8px</div><div class="x8">Sprint 12</div><div class="x9">Overlaps by 8px</div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x5{display:flex}.x0{flex-direction:column}.x2,.x5{flex-wrap:wrap}.x2{gap:var(--mui-spacing)}.x5{row-gap:calc(2 * var(--mui-spacing));column-gap:calc(0.5 * var(--mui-spacing))}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;margin-bottom:calc(0.5 * var(--mui-spacing))}.x3,.x6{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x6{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x4,.x7{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x7{padding-left:11px;padding-right:11px}.x8{border:1px solid;border-color:var(--mui-palette-divider);padding:var(--mui-spacing);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x9{margin-left:calc(2 * var(--mui-spacing));width:160px;padding:var(--mui-spacing);background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-top:calc(-1 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}</style>
```

:::details GapAndMargin.tsx（コード、68行）
```tsx:GapAndMargin.tsx
// このデモはsxのキー（gap・rowGap・columnGap・負のmargin）の説明なので、ラベルに出したキーだけはsxで書いている
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const TASKS = ['Write report', 'Review PR', 'Plan sprint', 'Fix login bug'];
const OVERLAP_WIDTH = 160;

const Label = styled((props: TypographyProps) => <Typography variant="caption" component="div" {...props} />)(({ theme }) => ({
  fontFamily: 'monospace',
  marginBottom: theme.spacing(0.5),
}));

// 折り返して並べるChipの入れ物。間隔はsxで足す
const ChipWrap = styled('div')({
  display: 'flex',
  flexWrap: 'wrap',
});

const SprintBox = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  padding: theme.spacing(1),
  ...theme.typography.body2,
}));

// 上の箱に重ねる箱。重なる量は、sxの負のmtで決める
const OverlapBox = styled('div')(({ theme }) => ({
  marginLeft: theme.spacing(2),
  width: OVERLAP_WIDTH,
  padding: theme.spacing(1),
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  ...theme.typography.body2,
}));

export default function GapAndMargin() {
  return (
    <Stack spacing={3}>
      <div>
        {/* gapもspacingを通る。gap: 1は8px。ラベルに出しているので、displayもここだけsxで書く */}
        <Label>{"sx: display: 'flex', gap: 1  →  gap: 8px"}</Label>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {TASKS.map((task) => (
            <Chip key={task} label={task} />
          ))}
        </Box>
      </div>
      <div>
        {/* rowGapとcolumnGapを別の値にする */}
        <Label>{'sx: rowGap: 2, columnGap: 0.5  →  row-gap: 16px; column-gap: 4px'}</Label>
        <ChipWrap sx={{ rowGap: 2, columnGap: 0.5 }}>
          {TASKS.map((task) => (
            <Chip key={task} label={task} variant="outlined" />
          ))}
        </ChipWrap>
      </div>
      <div>
        {/* 負の数は、spacingの値に負の符号を付けた値になる */}
        <Label>{'sx: mt: -1  →  margin-top: -8px'}</Label>
        <SprintBox>Sprint 12</SprintBox>
        <OverlapBox sx={{ mt: -1 }}>Overlaps by 8px</OverlapBox>
      </div>
    </Stack>
  );
}
```
:::

## 表に無い長さのキー

`top`、`right`、`bottom`、`left`も表に載っていますが、中身の無い項目（`{}`）です。`theme.spacing`は読まないので、`top: 2`は`top: 2px`になります。`width`や`height`は、長さを`theme.spacing`ではなく別の決まりで読み替えます（「テーマのキー：sxの大きさと表示」の章）。`borderWidth`、`inset`、`translate`のように表に無いプロパティは、書いた値がそのままCSSになります。

## 変え方

余白のキーの長さは`theme.spacing`で決まるので、`createTheme()`の`spacing`を変えると、`sx`の全部の余白が変わります。

```ts
import { createTheme } from '@mui/material/styles';

// 1を4pxにする。p: 2はpadding: 8pxになる
const theme = createTheme({ spacing: 4 });
```

配列を渡すと、数値が配列の番号になります。負の数は、その番号の値に負の符号を付けた値です。

```ts
// p: 2はpadding: 8px、m: -3はmargin: -16pxになる
const theme = createTheme({ spacing: [0, 4, 8, 16, 32] });
```

関数を渡すと、関数の結果がそのまま長さになります。

```ts
// p: 2はpadding: 0.5remになる
const theme = createTheme({ spacing: (factor: number) => `${factor * 0.25}rem` });
```

`unstable_sxConfig`の項目を書き換えて、余白のキーの読み替えそのものを変えることもできますが、書き換えた項目は既定の項目と入れ替わります（項目の中身は混ぜられません）。たとえば`p: {}`と書くと、`p: 2`は`p: 2`のまま出て、CSSのプロパティになりません。

## 型

余白の省略形の型は、`@mui/system`の`AliasesCSSProperties`にあります。`m`は`margin`、`mx`は`margin-left`の型を使います。`marginX`や`paddingY`も同じ宣言にあります。

```ts
interface AliasesCSSProperties {
  m?: StandardCSSProperties['margin'] | undefined;
  mx?: StandardCSSProperties['marginLeft'] | undefined;
  marginX?: StandardCSSProperties['marginLeft'] | undefined;
  p?: StandardCSSProperties['padding'] | undefined;
  py?: StandardCSSProperties['paddingTop'] | undefined;
  paddingY?: StandardCSSProperties['paddingTop'] | undefined;
  // mt・mr・mb・ml・my・pt・pr・pb・pl・px・paddingXも同じ形
}
```

`createTheme()`の`spacing`の型は`SpacingOptions`で、数値、文字、配列、関数を受け取ります。
