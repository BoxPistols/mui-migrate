---
title: "実践：Tailwindの書き方との対応（1/2）"
---

Tailwind CSSでは、見た目のクラスを要素に直接並べます。MUIでは、見た目を書く場所を3つに分けます。繰り返し使う見た目は`styled()`で名前を付けた部品に、どの画面でも同じ見た目はテーマに、1か所だけの調整は`sx`に書きます。

この章では、Tailwind CSSのクラスで書いていた余白・色・文字・角・影・並べ方を、`styled()`の中とテーマのキーでどう書くかを、対応の表で示します。`sx`の省略の書き方は、1か所だけの調整で使う書き方として表に添えます。余白の数え方をTailwind CSSと同じ4px刻みにする設定と、そのときに部品の既定の余白がどう変わるかも説明します。

## 確かめたバージョン

- Tailwind CSS：v4.3。値は公式ドキュメント（https://tailwindcss.com/docs ）の「Theme variables」（https://tailwindcss.com/docs/theme ）にある既定のテーマで確かめました
- MUI：Material UI v9.6.0。既定値と`theme.spacing()`などの戻り値はテーマの`createTheme()`の出力、`sx`の読み替えは`@mui/system`の`styleFunctionSx/defaultSxConfig.js`で確かめました

Tailwind CSSの値はrem（ルートの文字の大きさを16pxとしたときのpx）で書かれています。この章では、くらべやすいようにpxに直した値も添えます。

## 考え方の違い

Tailwind CSSは、1つの見た目に1つのクラスを用意し、要素にクラスを並べて見た目を作ります。クラスの値は、CSSの`@theme`に書いた変数（`--spacing`、`--color-*`、`--text-*`など）から作られます。

MUIでは、同じ見た目を何回使うかで、書く場所を選びます。

| 場面 | Tailwind CSS | MUI |
| --- | --- | --- |
| 繰り返し使う見た目（一覧の行、カード） | クラスを並べた要素を、自分の部品にまとめる | `styled()`で名前を付けた部品（`const TaskCard = styled('div')(…)`） |
| どの画面でも同じ見た目（ボタンの角、入力欄の高さ） | 自分で作る部品のクラス | テーマの`components`（`styleOverrides`、`variants`、`defaultProps`） |
| 1か所だけの調整（見出しの下の余白） | 要素にクラスを足す | `sx`のprop（`sx={{ mb: 2 }}`） |

`.map()`で並べる要素や、同じファイルに2回以上出てくる見た目は、`styled()`の部品にします。`sx`に書くのは、1か所だけで、指定が1つか2つの調整です。選び方の全体は「sx・styled・テーマの使い分け」にあります。

`styled()`の中では、引数の`theme`から値を読みます。余白は`theme.spacing()`、色は`theme.vars.palette`、角は`theme.vars.shape.borderRadius`、影は`theme.vars.shadows`、文字は`theme.typography`、画面の幅は`theme.breakpoints`です。`theme.vars`は、CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）にあります。この章のコードは、このテーマを前提に書きます。有効にしていないテーマでは`theme.vars`が無いので、`theme.palette`のように`theme`から直接読みます。

TypeScriptでは、`theme.vars`の型は既定では省略可能です。そのまま`theme.vars.palette`と書くと、`undefined`かもしれないという型の誤りになります。次の1行を、`tsconfig.json`の対象に入るファイルのどれか1つに書くと、`theme.vars`をそのまま読めます。この章のコードの例では、例ごとに型が通るように、この行を先頭に入れています。

```ts
import type {} from '@mui/material/themeCssVarsAugmentation';
```

`sx`では、CSSのプロパティ名（またはその省略形）に数や名前を書くと、テーマのキーに読み替えられます。どのプロパティがどのキーを読むかは、`@mui/system`の`defaultSxConfig`の表で決まっています（「テーマのキー：unstable_sxConfigの仕組み」）。

設計上の値を置く場所は、次のように対応します。

| 設計上の値 | Tailwind CSSで置く場所 | MUIで置く場所 |
| --- | --- | --- |
| 余白の単位 | `@theme`の`--spacing` | `createTheme()`の`spacing` |
| 色 | `@theme`の`--color-*` | `createTheme()`の`palette`（ライトとダークを分けるときは`colorSchemes`） |
| 文字の大きさと太さ | `@theme`の`--text-*`、`--font-weight-*` | `createTheme()`の`typography` |
| 角の丸み | `@theme`の`--radius-*` | `createTheme()`の`shape.borderRadius` |
| 影 | `@theme`の`--shadow-*` | `createTheme()`の`shadows` |
| 画面の幅の区切り | `@theme`の`--breakpoint-*` | `createTheme()`の`breakpoints.values` |
| 部品の既定の見た目 | 自分で作る部品のクラス | `createTheme()`の`components` |

いちばん大きな違いは最後の行です。MUIの部品は、最初から見た目を持っています。Buttonの内側の余白やTextFieldの高さは、テーマの`components`で一度だけ変えると、すべての画面に効きます。Tailwind CSSのように、使う場所ごとにクラスを並べる必要はありません。

MUIとTailwind CSSを1つのプロジェクトで一緒に使う手順（CSSのレイヤーの順番、`enableCssLayer`、部品の内側のスロットへのクラスの当て方）は、公式の「Tailwind CSS v4との統合」のページ（https://mui.com/material-ui/integrations/tailwindcss/tailwindcss-v4/ ）にあります。この章では、Tailwind CSSを使わずにMUIだけで同じ見た目を書く方法を扱います。

## 対応の早見表

次の見本はタスクの一覧のカードです。カードの外側（`TaskCard`）、文字の列（`TaskText`）、状態のラベル（`StatusBadge`）の見た目を、`styled()`で名前を付けた部品に書いています。コードのコメントに、同じ見た目をTailwind CSSで書いたときのクラスを添えました。カードを縦に並べるところはStackのpropsで書き、幅の指定だけを`sx`に書いています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><p class="x3">Write tests</p><p class="x4">Alex · Due Dec 14</p></div><span class="x5">In progress</span></div><div class="x1"><div class="x2"><p class="x3">Review the release notes</p><p class="x4">Sam · Due Dec 18</p></div><span class="x5">Todo</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column;gap:calc(1.5 * var(--mui-spacing));width:100%;max-width:480px}.x1{align-items:center;justify-content:space-between;gap:calc(2 * var(--mui-spacing));padding:calc(1.5 * var(--mui-spacing)) calc(2 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:calc(var(--mui-shape-borderRadius) * 2);background-color:var(--mui-palette-background-paper);box-shadow:var(--mui-shadows-1)}.x2{min-width:0}.x3,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x3{font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.x4{font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-text-secondary)}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;flex-shrink:0;padding:calc(0.25 * var(--mui-spacing)) var(--mui-spacing);border-radius:9999px;color:var(--mui-palette-primary-dark);background-color:rgba(var(--mui-palette-primary-mainChannel) / 0.12)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details TaskCard.tsx（コード、67行）
```tsx:TaskCard.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

const TASKS = [
  { title: 'Write tests', assignee: 'Alex', due: 'Dec 14', status: 'In progress' },
  { title: 'Review the release notes', assignee: 'Sam', due: 'Dec 18', status: 'Todo' },
];

// 右のコメントは、同じ見た目をTailwind CSS（余白の1が4px）で書いたときのクラス。
// Tailwind CSSで要素に並べるクラスを、MUIでは名前を付けたstyledの部品に1回だけ書く

// カードの外側
const TaskCard = styled('div')(({ theme }) => ({
  display: 'flex', // flex
  alignItems: 'center', // items-center
  justifyContent: 'space-between', // justify-between
  gap: theme.spacing(2), // gap-4
  padding: theme.spacing(1.5, 2), // py-3 px-4
  border: '1px solid', // border
  borderColor: theme.vars.palette.divider, // border-gray-200にあたる、テーマの区切り線の色
  // rounded-lg。角の基準の値（shape.borderRadius、既定は4px）の2倍で8px
  borderRadius: `calc(${theme.vars.shape.borderRadius} * 2)`,
  backgroundColor: theme.vars.palette.background.paper, // bg-white
  boxShadow: theme.vars.shadows[1], // shadow-smの代わりに、テーマの影の1段め（値は同じではない）
}));

// 題と補足の文字の列。min-w-0が無いと、長い題が省略されずにカードを押し広げる
const TaskText = styled('div')({
  minWidth: 0, // min-w-0
});

// 状態のラベル
const StatusBadge = styled('span')(({ theme }) => ({
  ...theme.typography.caption, // text-xs
  fontWeight: theme.typography.fontWeightMedium, // font-medium
  flexShrink: 0, // shrink-0
  padding: theme.spacing(0.25, 1), // py-0.5 px-2
  borderRadius: 9999, // rounded-full
  color: theme.vars.palette.primary.dark, // text-blue-800にあたる、テーマの主色の暗い色
  backgroundColor: theme.alpha(theme.vars.palette.primary.main, 0.12), // bg-blue-500/10にあたる
}));

export default function TaskCardList() {
  return (
    // flex flex-col gap-3 w-full max-w-[480px]。縦に並べるだけなので、Stackのpropsで書く
    <Stack spacing={1.5} useFlexGap sx={{ width: '100%', maxWidth: 480 }}>
      {TASKS.map((task) => (
        <TaskCard key={task.title}>
          <TaskText>
            {/* text-sm font-medium truncate。大きさと太さはvariant、省略はnoWrapで指定する */}
            <Typography variant="subtitle2" component="p" noWrap>
              {task.title}
            </Typography>
            {/* text-xs text-gray-500 */}
            <Typography variant="caption" component="p" color="textSecondary">
              {task.assignee} · Due {task.due}
            </Typography>
          </TaskText>
          <StatusBadge>{task.status}</StatusBadge>
        </TaskCard>
      ))}
    </Stack>
  );
}
```
:::

以下の表の「`styled()`の中」の列は、部品に書くときの書き方です。「`sx`」の列は、1か所だけの調整で使う省略の書き方です。値は、テーマを変えていない`createTheme()`のものです。

### 余白

`styled()`の中では、`theme.spacing()`に数を渡します。既定の単位は8pxなので、MUIの`1`はTailwind CSSの`2`と同じ長さです。`sx`の`p`・`m`・`gap`などに数を書いたときも、同じ`theme.spacing()`を通ります。

| Tailwind CSS | 長さ | `styled()`の中 | `sx` |
| --- | --- | --- | --- |
| `p-1` | 4px | `padding: theme.spacing(0.5)` | `p: 0.5` |
| `p-2` | 8px | `padding: theme.spacing(1)` | `p: 1` |
| `p-3` | 12px | `padding: theme.spacing(1.5)` | `p: 1.5` |
| `p-4` | 16px | `padding: theme.spacing(2)` | `p: 2` |
| `p-6` | 24px | `padding: theme.spacing(3)` | `p: 3` |
| `p-8` | 32px | `padding: theme.spacing(4)` | `p: 4` |
| `py-2 px-4` | 上下8px、左右16px | `padding: theme.spacing(1, 2)` | `py: 1, px: 2` |
| `pt-2` | 8px | `paddingTop: theme.spacing(1)` | `pt: 1` |
| `m-4` | 16px | `margin: theme.spacing(2)` | `m: 2` |
| `mx-auto` | `auto` | `marginInline: 'auto'` | `mx: 'auto'` |
| `-mt-2` | -8px | `marginTop: theme.spacing(-1)` | `mt: -1` |
| `gap-2` | 8px | `gap: theme.spacing(1)` | `gap: 1` |
| `gap-x-4` / `gap-y-1` | 16px / 4px | `columnGap: theme.spacing(2)` / `rowGap: theme.spacing(0.5)` | `columnGap: 2` / `rowGap: 0.5` |
| `space-x-2`（子の間をあける） | 8px | `<Stack direction="row" spacing={1}>`（部品のprop） | 同じ |
| `p-px` / `p-[13px]` | 1px / 13px | `padding: 1` / `padding: 13` | `p: '1px'` / `p: '13px'` |

数の扱いは、`styled()`の中と`sx`で違います。`styled()`の中の数は、そのままpxになります（`padding: 8`は8px）。`theme.spacing()`を通るのは、自分で呼んだときだけです。`sx`の余白は、数で書くと`theme.spacing()`を通り（`p: 1`は8px）、文字で書くとそのままCSSになります（`p: '1px'`は1px）。`theme.spacing(1, 2)`のように数を2つ渡すと、`8px 16px`のように空白で区切った値になります（4つまで渡せます）。

次の見本は、Tailwind CSSのクラスと、既定のMUI（`spacing: 8`）と、単位を4pxにしたMUI（`spacing: 4`）で、同じ長さになる`theme.spacing()`の数を並べたものです。

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1">Tailwind</span><span class="x1">MUI (spacing: 8)</span><span class="x1">MUI (spacing: 4)</span><span class="x1">Length</span><span class="x2">p-1</span><span class="x2">theme.spacing(0.5)</span><span class="x2">theme.spacing(1)</span><div class="x3"><div class="x4" style="--bar-width: 4px;"></div><span class="x1">4px</span></div><span class="x2">p-2</span><span class="x2">theme.spacing(1)</span><span class="x2">theme.spacing(2)</span><div class="x3"><div class="x4" style="--bar-width: 8px;"></div><span class="x1">8px</span></div><span class="x2">p-3</span><span class="x2">theme.spacing(1.5)</span><span class="x2">theme.spacing(3)</span><div class="x3"><div class="x4" style="--bar-width: 12px;"></div><span class="x1">12px</span></div><span class="x2">p-4</span><span class="x2">theme.spacing(2)</span><span class="x2">theme.spacing(4)</span><div class="x3"><div class="x4" style="--bar-width: 16px;"></div><span class="x1">16px</span></div><span class="x2">p-6</span><span class="x2">theme.spacing(3)</span><span class="x2">theme.spacing(6)</span><div class="x3"><div class="x4" style="--bar-width: 24px;"></div><span class="x1">24px</span></div><span class="x2">p-8</span><span class="x2">theme.spacing(4)</span><span class="x2">theme.spacing(8)</span><div class="x3"><div class="x4" style="--bar-width: 32px;"></div><span class="x1">32px</span></div><span class="x2">p-12</span><span class="x2">theme.spacing(6)</span><span class="x2">theme.spacing(12)</span><div class="x3"><div class="x4" style="--bar-width: 48px;"></div><span class="x1">48px</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:auto auto auto minmax(0,1fr);column-gap:calc(3 * var(--mui-spacing));row-gap:var(--mui-spacing);align-items:center}.x2,.x1{font-family:monospace;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;white-space:nowrap}.x1{color:var(--mui-palette-text-secondary)}.x3{display:flex;align-items:center;gap:var(--mui-spacing)}.x4{width:var(--bar-width);height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(var(--mui-shape-borderRadius) * 0.5)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details SpacingScale.tsx（コード、72行）
```tsx:SpacingScale.tsx
import { Fragment, type CSSProperties } from 'react';
import { createTheme, styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

// Tailwind CSSの余白の数（1が4px）と、MUIの余白の数を、同じ長さで並べる
const muiDefault = createTheme();
const muiFour = createTheme({ spacing: 4 });

const STEPS = [1, 2, 3, 4, 6, 8, 12];

// 長さを見せる棒の太さ
const BAR_HEIGHT = 12;

// クラス、MUIの数（2通り）、長さの4列
const ScaleGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'auto auto auto minmax(0, 1fr)',
  columnGap: theme.spacing(3),
  rowGap: theme.spacing(1),
  alignItems: 'center',
}));

// クラスや値をそのまま見せるセル。桁がそろうように等幅にする
const Cell = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  fontFamily: 'monospace',
  whiteSpace: 'nowrap',
}));

// 見出しと、棒の横の値
const MutedCell = styled(Cell)(({ theme }) => ({
  color: theme.vars.palette.text.secondary,
}));

const BarCell = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

// 幅は行ごとに違うので、CSS変数で受け取る
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--bar-width)',
  height: BAR_HEIGHT,
  backgroundColor: theme.vars.palette.primary.main,
  borderRadius: `calc(${theme.vars.shape.borderRadius} * 0.5)`,
}));

export default function SpacingScale() {
  return (
    <ScaleGrid>
      <MutedCell>Tailwind</MutedCell>
      <MutedCell>MUI (spacing: 8)</MutedCell>
      <MutedCell>MUI (spacing: 4)</MutedCell>
      <MutedCell>Length</MutedCell>
      {STEPS.map((step) => (
        <Fragment key={step}>
          <Cell>p-{step}</Cell>
          <Cell>theme.spacing({step / 2})</Cell>
          <Cell>theme.spacing({step})</Cell>
          <BarCell>
            {/* どちらのテーマでも同じ長さになることを、値で示す */}
            <Bar style={{ '--bar-width': muiFour.spacing(step) } as CSSProperties} />
            <MutedCell>{muiDefault.spacing(step / 2)}</MutedCell>
          </BarCell>
        </Fragment>
      ))}
    </ScaleGrid>
  );
}
```
:::

### 色

Tailwind CSSの色は、色の名前と段（`blue-500`）で選びます。MUIの色は、`palette`の中のキーで選びます。MUIのパレットには、色の名前よりも役割の名前（`primary`、`text.secondary`、`divider`）が並んでいます。

| Tailwind CSS | `palette`のキー | 既定値（ライト） | 既定値（ダーク） |
| --- | --- | --- | --- |
| `bg-white` | `background.paper` | `#fff` | `#121212` |
| `text-gray-900` | `text.primary` | `rgba(0, 0, 0, 0.87)` | `#fff` |
| `text-gray-500` | `text.secondary` | `rgba(0, 0, 0, 0.6)` | `rgba(255, 255, 255, 0.7)` |
| `text-gray-400` | `text.disabled` | `rgba(0, 0, 0, 0.38)` | `rgba(255, 255, 255, 0.5)` |
| `border-gray-200` | `divider` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` |
| `bg-gray-100` | `grey.100` | `#f5f5f5` | `#f5f5f5` |
| `bg-blue-700` | `primary.main` | `#1976d2` | `#90caf9` |
| `text-white`（色の地の上の文字） | `primary.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` |
| `hover:bg-gray-100` | `action.hover` | `rgba(0, 0, 0, 0.04)` | `rgba(255, 255, 255, 0.08)` |

左の列のTailwind CSSのクラスは、役割が近いものを選んだ例です。色の値は同じではありません。

`styled()`の中では、キーを`theme.vars.palette`の下から読みます。`sx`では、キーを点でつないだ文字をそのまま書きます。`sx`の`bgcolor`は`backgroundColor`の省略形です。

| 色を当てる場所 | `styled()`の中 | `sx` |
| --- | --- | --- |
| 文字 | `color: theme.vars.palette.text.secondary` | `color: 'text.secondary'` |
| 地 | `backgroundColor: theme.vars.palette.background.paper` | `bgcolor: 'background.paper'` |
| 枠 | `borderColor: theme.vars.palette.divider` | `borderColor: 'divider'` |
| 数の名前のキー（`grey.100`） | `backgroundColor: theme.vars.palette.grey[100]` | `bgcolor: 'grey.100'` |

Tailwind CSSの`bg-black/75`のように、色を半透明にするときは`theme.alpha()`を使います。

```tsx
import { styled } from '@mui/material/styles';
import type {} from '@mui/material/themeCssVarsAugmentation';

// bg-blue-700/10にあたる
export const Highlight = styled('div')(({ theme }) => ({
  backgroundColor: theme.alpha(theme.vars.palette.primary.main, 0.1),
}));
```

CSSテーマ変数を有効にしていないテーマでも同じ部品を使うときは、`(theme.vars ?? theme).palette.primary.main`のように、`theme.vars`が無ければ`theme`から読む形にします。

独自の色（`bg-brand-500`のような色）をテーマに足す手続きは、「実践：独自の色と値をテーマに足す」で説明します。

### 文字

文字の大きさと太さは、テーマの`typography`のバリアント（`body2`、`caption`など）で選びます。バリアントは、大きさ・太さ・行の高さ・字間の組です。

| Tailwind CSS | 大きさ / 行の高さ | 近いバリアント | バリアントの大きさ / 行の高さ |
| --- | --- | --- | --- |
| `text-xs` | 12px / 16px | `caption` | 12px / 1.66 |
| `text-sm` | 14px / 20px | `body2` | 14px / 1.43 |
| `text-base` | 16px / 24px | `body1` | 16px / 1.5 |
| `text-lg` | 18px / 28px | 無い | テーマの`typography`にバリアントを足す |
| `text-xl` | 20px / 28px | `h6`（太さ500が付く） | 20px / 1.6 |

バリアントの当て方は、場所で変わります。

| 場所 | 書き方 |
| --- | --- |
| Typographyの部品 | `<Typography variant="body2">` |
| `styled()`の中 | `...theme.typography.body2` |
| `sx` | `typography: 'body2'` |

文字はTypographyの`variant`で指定するのが基本です。`styled()`で作った`span`や`div`に同じ文字のスタイルを当てるときは、`...theme.typography.body2`と広げます。タスクのカードの見本の`StatusBadge`がこの書き方です。

`fontSize`を直接書くと、テーマのバリアントに無い大きさが画面ごとに増えます。`sx`の`fontSize: 14`のような数は`14px`になり、テーマの値には読み替えられません（「テーマのキー：sxの文字」）。バリアントに無い大きさが何度も要るときは、テーマにバリアントを足します（「テーマのキー：typographyのbutton・caption・overline・inherit」に例があります）。

太さは、テーマの`typography`の4つの値で選びます。

| Tailwind CSS | 値 | `styled()`の中 | `sx` |
| --- | --- | --- | --- |
| `font-light` | 300 | `fontWeight: theme.typography.fontWeightLight` | `fontWeight: 'light'` |
| `font-normal` | 400 | `fontWeight: theme.typography.fontWeightRegular` | `fontWeight: 'regular'` |
| `font-medium` | 500 | `fontWeight: theme.typography.fontWeightMedium` | `fontWeight: 'medium'` |
| `font-semibold` | 600 | `fontWeight: 600`（名前は無い） | `fontWeight: 600` |
| `font-bold` | 700 | `fontWeight: theme.typography.fontWeightBold` | `fontWeight: 'bold'` |

そのほかの文字のクラスは、`styled()`の中でも`sx`でも、CSSのプロパティをそのまま書きます。

| Tailwind CSS | MUI |
| --- | --- |
| `leading-6` | `lineHeight: '24px'`（数の`1.5`は倍率になる） |
| `tracking-wide` | `letterSpacing: '0.025em'` |
| `uppercase` | `textTransform: 'uppercase'` |
| `text-center` | `textAlign: 'center'` |
| `truncate` | Typographyの`noWrap`のprop、または`overflow: 'hidden'`・`textOverflow: 'ellipsis'`・`whiteSpace: 'nowrap'` |

### 角

角の基準の値は、テーマの`shape.borderRadius`（既定値は4px）です。Tailwind CSSの角のクラスは、この値の何倍かで表せます。`sx`の`borderRadius`に数を書くと、その数の倍になります。

| Tailwind CSS | 値 | 基準の何倍か | `sx` |
| --- | --- | --- | --- |
| `rounded-none` | 0 | 0 | `borderRadius: 0` |
| `rounded-xs` | 2px | 0.5 | `borderRadius: 0.5` |
| `rounded-sm` | 4px | 1 | `borderRadius: 1` |
| `rounded-md` | 6px | 1.5 | `borderRadius: 1.5` |
| `rounded-lg` | 8px | 2 | `borderRadius: 2` |
| `rounded-xl` | 12px | 3 | `borderRadius: 3` |
| `rounded-2xl` | 16px | 4 | `borderRadius: 4` |
| `rounded-full` | 円や両端の丸い形 | 基準を使わない | `borderRadius: '9999px'`、正方形の箱を円にするときは`'50%'` |

`styled()`の中では、基準の値を`theme.vars.shape.borderRadius`で読み、倍にするときは`calc()`で掛けます。`theme.shape.borderRadius`の型は`number | string`なので、そのまま掛け算を書くと型の検査で止まります。

```tsx
import { styled } from '@mui/material/styles';
import type {} from '@mui/material/themeCssVarsAugmentation';

// rounded-sm（4px）。基準の値をそのまま使う
export const Tag = styled('span')(({ theme }) => ({
  borderRadius: theme.vars.shape.borderRadius,
}));

// rounded-lg（8px）。基準の2倍
export const Card = styled('div')(({ theme }) => ({
  borderRadius: `calc(${theme.vars.shape.borderRadius} * 2)`,
}));

// rounded-full。styled()の中の数はpxになる
export const Pill = styled('span')({
  borderRadius: 9999,
});
```

`shape.borderRadius`を変えると、倍の基準も変わります（「テーマのキー：shape」）。

### 影

MUIの影は、テーマの`shadows`の配列の何番めかで選びます。`styled()`の中では`boxShadow: theme.vars.shadows[1]`、`sx`では`boxShadow: 1`と書きます。MUIの影は3つの影を重ねた値で、Tailwind CSSの影とは作り方が違い、1対1で同じ値になる段はありません。

| Tailwind CSS | 値 |
| --- | --- |
| `shadow-2xs` | `0 1px rgb(0 0 0 / 0.05)` |
| `shadow-xs` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` |
| `shadow-sm` | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` |
| `shadow-md` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` |
| `shadow-xl` | `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` |
| `shadow-2xl` | `0 25px 50px -12px rgb(0 0 0 / 0.25)` |

`shadow-none`は、`styled()`の中では`boxShadow: 'none'`、`sx`では`boxShadow: 0`（`theme.shadows[0]`の`none`）です。Tailwind CSSと同じ影にしたいときは、`boxShadow`に上の値を文字で書くか、テーマの`shadows`の配列を書き換えます。Paperの`elevation`やButtonの影も`shadows`の段を読むので、配列を書き換えると部品の影も変わります（「テーマのキー：shadows」）。

### 幅と高さ

`width`・`height`などは、`styled()`の中でも`sx`でも`theme.spacing()`を通りません。`styled()`の中では、数はpx、割合は文字で書きます。`sx`では、1以下の数は割合、1より大きい数はpxになります（「テーマのキー：sxの大きさと表示」）。

| Tailwind CSS | 値 | `styled()`の中 | `sx` |
| --- | --- | --- | --- |
| `w-full` | 100% | `width: '100%'` | `width: 1`（または`'100%'`） |
| `w-1/2` | 50% | `width: '50%'` | `width: 0.5`（または`'50%'`） |
| `w-64` | 256px | `width: 256` | `width: 256` |
| `size-8` | 32px | `width: 32, height: 32` | `width: 32, height: 32` |
| `h-screen` | 100vh | `height: '100vh'` | `height: '100vh'` |
| `min-w-0` | 0 | `minWidth: 0` | `minWidth: 0` |
| `max-w-md` | 448px | `maxWidth: 448` | `maxWidth: 448` |
| `max-w-full` | 100% | `maxWidth: '100%'` | `maxWidth: 1` |

`sx`の`maxWidth: 'md'`は、Tailwind CSSの`max-w-md`（448px）ではありません。MUIでは`breakpoints.values.md`の幅（900px）になります。`styled()`の中で同じ幅を読むときは`theme.breakpoints.values.md`と書きます。

### flexboxとgrid

縦や横の1列に並べるだけなら、Stackのpropsで書けます。`useFlexGap`を付けると、間隔がCSSの`gap`になります。

| Tailwind CSS | MUI |
| --- | --- |
| `flex flex-col gap-2` | `<Stack spacing={1} useFlexGap>` |
| `flex gap-2` | `<Stack direction="row" spacing={1} useFlexGap>` |

折り返しや揃え方を足すときと、gridで並べるときは、`styled()`の部品にCSSのプロパティ名をそのまま書きます。`gap`には`theme.spacing()`の値を渡します。タスクのカードの見本の`TaskCard`がこの書き方です。

| Tailwind CSS | `styled()`の中 |
| --- | --- |
| `flex` / `inline-flex` | `display: 'flex'` / `display: 'inline-flex'` |
| `flex-col` | `flexDirection: 'column'` |
| `flex-wrap` | `flexWrap: 'wrap'` |
| `items-center` | `alignItems: 'center'` |
| `justify-between` | `justifyContent: 'space-between'` |
| `flex-1` | `flex: 1` |
| `grow` / `shrink-0` | `flexGrow: 1` / `flexShrink: 0` |
| `grid` | `display: 'grid'` |
| `grid-cols-3` | `gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'` |
| `col-span-2` | `gridColumn: 'span 2'` |
| `gap-4` | `gap: theme.spacing(2)` |

`sx`でも、プロパティ名は同じです。`gap`だけは、数で書くと`theme.spacing()`を通ります（`gap: 2`）。

よく使う並べ方を`Row`や`Center`のような部品にまとめる方法は、「実践：RowやCenterのような部品を切り出す」で説明します。

### ブレークポイント

どちらも、名前の付いた幅以上の画面で値を切り替えます（CSSの`min-width`）。名前は似ていますが、幅が違います。

| 名前 | Tailwind CSS | MUI |
| --- | --- | --- |
| `xs` | なし | 0px |
| `sm` | 40rem（640px） | 600px |
| `md` | 48rem（768px） | 900px |
| `lg` | 64rem（1024px） | 1200px |
| `xl` | 80rem（1280px） | 1536px |
| `2xl` | 96rem（1536px） | なし |

Tailwind CSSの`p-2 md:p-6`は、`styled()`の中では`theme.breakpoints.up('md')`で書きます。`theme.breakpoints.up('md')`は、メディアクエリーの文字（`@media (min-width:900px)`）を返します。テーマの`styleOverrides`の中でも同じ書き方です。

```tsx
import { styled } from '@mui/material/styles';

// p-2 md:p-6
export const Panel = styled('div')(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(3),
  },
}));
```

1か所だけの調整を`sx`で書くときは、名前をキーにしたオブジェクトを値にします（`sx={{ p: { xs: 1, md: 3 } }}`）。

MUIの幅をTailwind CSSに合わせるときは、`breakpoints.values`を書き換えます。Tailwind CSSの`2xl`にあたる名前を足すときは、`BreakpointOverrides`の型も広げます（「テーマのキー：breakpoints」）。既定の5つの名前は消さずに残します。部品のスタイルが`theme.breakpoints.up('sm')`のように名前で値を読んでいるためです。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    '2xl': true;
  }
}

export const theme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 },
  },
});
```

`breakpoints.values`を変えると、自分で書いた`theme.breakpoints.up('md')`や`sx`の`{ md: … }`だけでなく、`theme.breakpoints.up('sm')`を使う部品（Toolbarの左右の余白、Containerの左右の余白）の切り替わる幅も変わります。

### 状態とダーク

| Tailwind CSS | `styled()`の中 |
| --- | --- |
| `hover:bg-gray-100` | `'&:hover': { backgroundColor: theme.vars.palette.action.hover }` |
| `focus-visible:outline-2` | `'&:focus-visible': { outline: '2px solid' }`。ButtonBaseを使う部品は`'&.Mui-focusVisible'` |
| `disabled:opacity-50` | `'&.Mui-disabled': { opacity: 0.5 }` |
| `dark:bg-gray-800` | `...theme.applyStyles('dark', { … })` |
| `md:flex` | `[theme.breakpoints.up('md')]: { display: 'flex' }` |

`'&:hover'`のようなセレクターは、`sx`にも同じ形で書けます。

Tailwind CSSの`hover:`は、`@media (hover: hover)`の中に`:hover`を書いたCSSになります（ポインターで指せる機器だけに効く）。MUIの`'&:hover'`はそのまま`:hover`になります。同じにしたいときは、メディアクエリーを書き足します。v9.6.0のButtonも、色ごとのポインターを乗せたときの地の色を`@media (hover: hover)`の中に書いています。

```tsx
import { styled } from '@mui/material/styles';
import type {} from '@mui/material/themeCssVarsAugmentation';

export const HoverRow = styled('div')(({ theme }) => ({
  '@media (hover: hover)': {
    '&:hover': { backgroundColor: theme.vars.palette.action.hover },
  },
}));
```

Tailwind CSSの`dark:`は、既定ではOSの設定（`prefers-color-scheme`）で切り替わります。MUIでCSSテーマ変数を有効にしたテーマ（`cssVariables: true`と`colorSchemes`の`dark`）も、既定では同じ`prefers-color-scheme`で切り替わります。どちらも、クラスや属性で切り替える設定に変えられます（Tailwind CSSは`@custom-variant dark`、MUIは`cssVariables.colorSchemeSelector`）。

MUIでは、色を`theme.vars.palette`のキー（`sx`では`'text.secondary'`のような名前）で書けば、ダークの値に自動で切り替わります。`dark:`のように別の値を書くのは、テーマの色では表せないときだけです。そのときは、明るいときの見た目のあとに`...theme.applyStyles('dark', …)`を広げます。

```tsx
import { styled } from '@mui/material/styles';
import type {} from '@mui/material/themeCssVarsAugmentation';

// bg-gray-100 dark:bg-gray-900
export const Note = styled('div')(({ theme }) => ({
  backgroundColor: theme.vars.palette.grey[100],
  ...theme.applyStyles('dark', {
    backgroundColor: theme.vars.palette.grey[900],
  }),
}));
```

`theme.applyStyles('dark', styles)`が返すものは、テーマの設定で変わります。v9.6.0のソースと出力で確かめた値は次のとおりです。

| テーマ | 戻り値 |
| --- | --- |
| `cssVariables: true`、`colorSchemes: { dark: true }` | `{ '@media (prefers-color-scheme: dark)': styles }` |
| `cssVariables: { colorSchemeSelector: 'class' }`、`colorSchemes: { dark: true }` | `{ '*:where(.dark) &': styles }` |
| CSSテーマ変数なし、`palette.mode: 'dark'` | `styles` |
| CSSテーマ変数なし、`palette.mode: 'light'` | `{}` |

## spacingを4px刻みにする

Tailwind CSSに慣れた人がMUIの余白を書くと、`p-4`のつもりで`theme.spacing(4)`や`p: 4`（32px）と書くことがあります。これを防ぐ方法は2つあります。

1. 既定の`spacing: 8`のまま、Tailwind CSSの数を半分にして書く。部品の既定の余白は変わりません
2. テーマの`spacing`を4pxにして、Tailwind CSSと同じ数で書く。`theme.spacing()`を使う部品の余白が半分になるので、元に戻す設定も書きます

新しく作るプロジェクトでも、すでにMUIを使っているプロジェクトでも、1を勧めます。2は、既存の`theme.spacing()`・`sx`・Stackの`spacing`・Gridの`spacing`の数をすべて倍に書き直す必要があり、部品の余白を戻す設定も要るためです。

### 単位を変える書き方

Tailwind CSSの`--spacing`は`0.25rem`で、`p-4`は`calc(var(--spacing) * 4)`です。MUIでも、`spacing`に文字を渡すと同じ形の計算になります。

```ts
import { createTheme } from '@mui/material/styles';

// 数を渡す: theme.spacing(4)は'16px'
export const pxTheme = createTheme({ spacing: 4 });

// 文字を渡す: theme.spacing(4)は'calc(4 * 0.25rem)'
export const remTheme = createTheme({ spacing: '0.25rem' });
```

CSSテーマ変数を有効にすると、`--mui-spacing`の値が`4px`（数を渡したとき）か`0.25rem`（文字を渡したとき）になり、`theme.spacing(4)`は`calc(4 * var(--mui-spacing, 4px))`のような文字になります（「テーマのキー：spacing」）。

### 部品の既定の余白がどう変わるか

v9.6.0の部品のスタイルで`theme.spacing()`を呼んでいるところは次のとおりです。`spacing: 4`にすると、これらがすべて半分になります。Buttonの内側の余白（`6px 16px`）やListItemButtonの上下の余白（`8px`）、MenuItemの高さのように、数を直接書いているスタイルは変わりません。

| 部品 | 使っているところ | `spacing: 8` | `spacing: 4` |
| --- | --- | --- | --- |
| Toolbar | 左右の余白（`disableGutters`でないとき） | 16px、幅600px以上で24px | 8px、幅600px以上で12px |
| Container | 左右の余白（`disableGutters`でないとき） | 16px、幅600px以上で24px | 8px、幅600px以上で12px |
| ListItemIcon | 最小の幅`theme.spacing(4.5)` | 36px | 18px |
| AccordionSummary | 内側の余白`theme.spacing(0, 2)` | 上下0、左右16px | 上下0、左右8px |
| AccordionDetails | 内側の余白`theme.spacing(1, 2, 2)` | 上8px、左右16px、下16px | 上4px、左右8px、下8px |
| Divider | `variant="middle"`の外側の余白 | 横向きは左右16px、縦向きは上下8px | 横向きは左右8px、縦向きは上下4px |
| Divider | 文字を挟んだときの文字の左右 | `8px * 1.2` | `4px * 1.2` |
| MenuItem | 直後に置いたDividerの上下の外側の余白 | 8px | 4px |
| Tab | アイコンと文字の間（`iconPosition`が`start`・`end`のとき） | 8px | 4px |
| Table | `caption`の内側の余白 | 16px | 8px |
| Breadcrumbs | 省略の印（`…`）の左右の外側の余白 | `8px * 0.5` | `4px * 0.5` |

次の見本は、左が既定のテーマ、右が`spacing: 4`のテーマです。Toolbarの左右、ListItemIconの幅（アイコンと文字の間）、Dividerの左右、Accordionの内側の余白が狭くなっています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">spacing: 8 (default)</code><div class="x3"><div class="x4"><p class="MuiTypography-root x5">Tasks</p></div><ul class="x6"><li class="x7"><div class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Inbox</span></div></li><li class="x7"><div class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V8h14zM7 10h5v5H7z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Due today</span></div></li></ul><hr class="xc"><div class="Mui-expanded xd" style="--Paper-shadow: none;"><h3 class="xe"><span class="Mui-expanded xf" aria-expanded="true" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded xg">Write tests</span><span class="Mui-expanded xh"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xi" style="min-height: 0px;"><div class="xj"><div class="xk"><div role="region"><div class="xl"><p class="MuiTypography-root xb">Assignee: Alex. Due 12/14.</p></div></div></div></div></div></div></div></div><div class="x1"><code class="x2">spacing: 4</code><div class="x3"><div class="xm"><p class="MuiTypography-root x5">Tasks</p></div><ul class="x6"><li class="x7"><div class="xn"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Inbox</span></div></li><li class="x7"><div class="xn"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V8h14zM7 10h5v5H7z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Due today</span></div></li></ul><hr class="xo"><div class="Mui-expanded xd" style="--Paper-shadow: none;"><h3 class="xe"><span class="Mui-expanded xp" aria-expanded="true" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded xg">Write tests</span><span class="Mui-expanded xh"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xi" style="min-height: 0px;"><div class="xj"><div class="xk"><div role="region"><div class="xq"><p class="MuiTypography-root xb">Assignee: Alex. Due 12/14.</p></div></div></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.xk,.x0{width:100%}.x0{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{padding:12px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2{font-family:monospace;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;margin-bottom:8px}.x3,.xd{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.x3{border:1px solid rgba(0,0,0,0.12);overflow:hidden}.xd{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x4,.xm{position:relative;display:flex;align-items:center}.x4{padding-left:16px;padding-right:16px;min-height:48px;background-color:rgba(0,0,0,0.04)}.xm{padding-left:8px;padding-right:8px;min-height:48px;background-color:rgba(0,0,0,0.04)}.x5,.xb,.xc,.xo{margin:0}.x5,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-weight:500}.xb{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xc,.xo{flex-shrink:0;border-width:0;border-style:solid;border-color:rgba(0,0,0,0.12);border-bottom-width:thin}.xc{margin-left:16px;margin-right:16px}.xo{margin-left:8px;margin-right:8px}.x6{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x7,.xg,.xh,.xj{display:flex}.x7{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-top:4px;padding-bottom:4px;padding-left:16px;padding-right:16px}.xg{text-align:start;flex-grow:1;margin:12px 0}.xh{color:rgba(0,0,0,0.54);transform:rotate(0deg)}.xj{width:100%}.x8{min-width:36px;color:rgba(0,0,0,0.54);flex-shrink:0;display:inline-flex}.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xa{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.xe{all:unset}.xf,.xp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px}.xf{padding:0px 16px;font:inherit}.xp{padding:0px 8px;font:inherit}.xi{height:0;overflow:hidden;height:auto;overflow:visible}.xl{padding:8px 16px 16px}.xn{min-width:18px;color:rgba(0,0,0,0.54);flex-shrink:0;display:inline-flex}.xq{padding:4px 8px 8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x4{padding-left:24px;padding-right:24px}}.MuiTypography-root:where(.xa .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xa .MuiListItemText-secondary){display:block}.xd::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:rgba(0,0,0,0.12)}.xd:first-of-type::before{display:none}.xd.Mui-expanded::before{opacity:0}.xd.Mui-expanded:first-of-type{margin-top:0}.xd.Mui-expanded:last-of-type{margin-bottom:0}.xd.Mui-expanded+.xd.Mui-expanded::before{display:none}.xd:first-of-type{border-top-left-radius:4px;border-top-right-radius:4px}.xd:last-of-type{border-bottom-left-radius:4px;border-bottom-right-radius:4px}@supports (-ms-ime-align: auto){.xd:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.xh.Mui-expanded{transform:rotate(180deg)}@media (min-width:600px){.xm{padding-left:12px;padding-right:12px}}</style>
```

:::details Spacing4Components.tsx（コード、95行）
```tsx:Spacing4Components.tsx
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InboxIcon from '@mui/icons-material/Inbox';
import TodayIcon from '@mui/icons-material/Today';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// 左が既定（spacing: 8）、右がspacing: 4。theme.spacing()を使う部品の余白だけが半分になる
const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'spacing: 8 (default)', theme: createTheme() },
  { label: 'spacing: 4', theme: createTheme({ spacing: 4 }) },
];

// 左右の列で枠の寸法をそろえる。列ごとにテーマのspacingが違うので、theme.spacing()を通さずpxで決める
const FRAME_PADDING = 12;
const FRAME_RADIUS = 4;
const LABEL_GAP = 8;

const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地と文字の色で描く枠。入れ子のテーマにはtheme.varsが無い
const Surface = styled('div')(({ theme }) => ({
  padding: FRAME_PADDING,
  borderRadius: FRAME_RADIUS,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列のテーマの設定を見せるラベル
const ThemeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'block',
  marginBottom: LABEL_GAP,
  fontFamily: 'monospace',
}));

function Sample() {
  return (
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Toolbar variant="dense" sx={{ bgcolor: 'action.hover' }}>
        <Typography sx={{ fontWeight: 'medium' }}>Tasks</Typography>
      </Toolbar>
      <List dense>
        <ListItem>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="Inbox" />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <TodayIcon />
          </ListItemIcon>
          <ListItemText primary="Due today" />
        </ListItem>
      </List>
      <Divider variant="middle" />
      <Accordion defaultExpanded disableGutters elevation={0}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>Write tests</AccordionSummary>
        <AccordionDetails>
          <Typography variant="body2">Assignee: Alex. Due 12/14.</Typography>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

export default function Spacing4Components() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel>{label}</ThemeLabel>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

### 部品の余白を元に戻す

`spacing: 4`のまま部品の余白を元の大きさにするには、テーマの`components`で、上の表の値を倍の数で書き直します。部品のスタイルは、`theme.spacing()`の結果をそのまま使っているので、数を倍にすると元の長さになります。

```ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  spacing: 4,
  components: {
    MuiToolbar: {
      styleOverrides: {
        // guttersは、disableGuttersでないときだけ当たるスロット
        gutters: ({ theme }) => ({
          paddingLeft: theme.spacing(4),
          paddingRight: theme.spacing(4),
          [theme.breakpoints.up('sm')]: {
            paddingLeft: theme.spacing(6),
            paddingRight: theme.spacing(6),
          },
        }),
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { disableGutters: false },
              style: {
                paddingLeft: theme.spacing(4),
                paddingRight: theme.spacing(4),
                [theme.breakpoints.up('sm')]: {
                  paddingLeft: theme.spacing(6),
                  paddingRight: theme.spacing(6),
                },
              },
            },
          ],
        }),
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: ({ theme }) => ({ minWidth: theme.spacing(9) }),
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: ({ theme }) => ({ padding: theme.spacing(0, 4) }),
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: ({ theme }) => ({ padding: theme.spacing(2, 4, 4) }),
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'middle', orientation: 'horizontal' },
              style: { marginLeft: theme.spacing(4), marginRight: theme.spacing(4) },
            },
            {
              props: { variant: 'middle', orientation: 'vertical' },
              style: { marginTop: theme.spacing(2), marginBottom: theme.spacing(2) },
            },
          ],
        }),
      },
    },
  },
});
```
