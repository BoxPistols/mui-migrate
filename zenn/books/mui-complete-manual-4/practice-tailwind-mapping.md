---
title: "実践：Tailwindの書き方との対応（1/2）"
---

Tailwind CSSのクラスで書いていた余白・色・文字・角・影・並べ方を、MUIの`sx`とテーマのキーでどう書くかを、対応の表で示します。この章を読むと、Tailwind CSSのクラスの並びを見て、同じ見た目の`sx`をその場で書けるようになります。余白の数え方をTailwind CSSと同じ4px刻みにする設定と、そのときに部品の既定の余白がどう変わるかも説明します。

## 確かめたバージョン

- Tailwind CSS：v4.3。値は公式ドキュメント（https://tailwindcss.com/docs ）の「Theme variables」（https://tailwindcss.com/docs/theme ）にある既定のテーマで確かめました
- MUI：Material UI v9.6.0。`sx`の読み替えは`@mui/system`の`styleFunctionSx/defaultSxConfig.js`、既定値はテーマの`createTheme()`の出力で確かめました

Tailwind CSSの値はrem（ルートの文字の大きさを16pxとしたときのpx）で書かれています。この章では、くらべやすいようにpxに直した値も添えます。

## 考え方の違い

Tailwind CSSは、1つの見た目に1つのクラスを用意し、要素にクラスを並べて見た目を作ります。クラスの値は、CSSの`@theme`に書いた変数（`--spacing`、`--color-*`、`--text-*`など）から作られます。

MUIでは、部品の`sx`のpropに、CSSのプロパティ名（またはその省略形）と値を書きます。値に数や名前を書くと、テーマのキーに読み替えられます。どのプロパティがどのキーを読むかは、`@mui/system`の`defaultSxConfig`の表で決まっています（「テーマのキー：unstable_sxConfigの仕組み」）。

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

次の見本は、タスクの一覧のカードを`sx`だけで書いたものです。コードのコメントに、同じ見た目をTailwind CSSで書いたときのクラスを添えました。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><p class="x3">Write tests</p><p class="x4">Alex · Due Dec 14</p></div><span class="x5">In progress</span></div><div class="x1"><div class="x2"><p class="x3">Review the release notes</p><p class="x4">Sam · Due Dec 18</p></div><span class="x5">Todo</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;max-width:480px;display:flex;flex-direction:column;gap:calc(1.5 * var(--mui-spacing))}.x1{display:flex;align-items:center;justify-content:space-between;gap:calc(2 * var(--mui-spacing));padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));padding-top:calc(1.5 * var(--mui-spacing));padding-bottom:calc(1.5 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:calc(2 * var(--mui-shape-borderRadius));background-color:var(--mui-palette-background-paper);box-shadow:var(--mui-shadows-1)}.x2{min-width:0}.x3,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x3{font-size:0.875rem;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.x4{font-size:0.75rem;color:var(--mui-palette-text-secondary)}.x5{flex-shrink:0;padding-left:var(--mui-spacing);padding-right:var(--mui-spacing);padding-top:calc(0.25 * var(--mui-spacing));padding-bottom:calc(0.25 * var(--mui-spacing));border-radius:9999px;font-size:0.75rem;font-weight:500;color:var(--mui-palette-primary-dark);background-color:rgba(var(--mui-palette-primary-mainChannel) / 0.12)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:TaskCardSx.tsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const TASKS = [
  { title: 'Write tests', assignee: 'Alex', due: 'Dec 14', status: 'In progress' },
  { title: 'Review the release notes', assignee: 'Sam', due: 'Dec 18', status: 'Todo' },
];

// 右のコメントは、同じ見た目をTailwind CSS（余白の1が4px）で書いたときのクラス
export default function TaskCardSx() {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 480, // max-w-[480px]
        display: 'flex', // flex
        flexDirection: 'column', // flex-col
        gap: 1.5, // gap-3
      }}
    >
      {TASKS.map((task) => (
        <Box
          key={task.title}
          sx={{
            display: 'flex', // flex
            alignItems: 'center', // items-center
            justifyContent: 'space-between', // justify-between
            gap: 2, // gap-4
            px: 2, // px-4
            py: 1.5, // py-3
            border: 1, // border
            borderColor: 'divider', // border-gray-200にあたる、テーマの区切り線の色
            borderRadius: 2, // rounded-lg（shape.borderRadius 4pxの2倍で8px）
            bgcolor: 'background.paper', // bg-white
            boxShadow: 1, // shadow-smの代わりに、テーマの影の1段め（値は同じではない）
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: '0.875rem', // text-sm
                fontWeight: 'medium', // font-medium（typography.fontWeightMedium）
                overflow: 'hidden', // truncate
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {task.title}
            </Typography>
            <Typography
              sx={{
                fontSize: '0.75rem', // text-xs
                color: 'text.secondary', // text-gray-500にあたる、テーマの2番めの文字色
              }}
            >
              {task.assignee} · Due {task.due}
            </Typography>
          </Box>
          <Box
            component="span"
            sx={{
              flexShrink: 0, // shrink-0
              px: 1, // px-2
              py: 0.25, // py-0.5
              borderRadius: '9999px', // rounded-full
              fontSize: '0.75rem', // text-xs
              fontWeight: 'medium', // font-medium
              color: 'primary.dark', // text-blue-800にあたる、テーマの主色の暗い色
              // bg-blue-500/10にあたる。theme.varsを先に読むと、ダークの配色でも変数で切り替わる
              bgcolor: (theme) => theme.alpha((theme.vars ?? theme).palette.primary.main, 0.12),
            }}
          >
            {task.status}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
```

以下の表の「MUI」の列は、テーマを変えていない`createTheme()`での書き方です。

### 余白

`sx`の`p`・`m`・`gap`などに数を書くと、`theme.spacing()`を通ります。既定の単位は8pxなので、MUIの`1`はTailwind CSSの`2`と同じ長さです。文字を書くと、そのままCSSになります。

| Tailwind CSS | 長さ | MUIの`sx` |
| --- | --- | --- |
| `p-1` | 4px | `p: 0.5` |
| `p-2` | 8px | `p: 1` |
| `p-3` | 12px | `p: 1.5` |
| `p-4` | 16px | `p: 2` |
| `p-6` | 24px | `p: 3` |
| `p-8` | 32px | `p: 4` |
| `px-4` / `py-2` | 16px / 8px | `px: 2` / `py: 1` |
| `pt-2` / `pr-2` / `pb-2` / `pl-2` | 8px | `pt: 1` / `pr: 1` / `pb: 1` / `pl: 1` |
| `m-4` / `mx-auto` | 16px / `auto` | `m: 2` / `mx: 'auto'` |
| `-mt-2` | -8px | `mt: -1` |
| `gap-2` / `gap-x-4` / `gap-y-1` | 8px / 16px / 4px | `gap: 1` / `columnGap: 2` / `rowGap: 0.5` |
| `space-x-2`（子の間をあける） | 8px | `<Stack direction="row" spacing={1}>` |
| `p-px` / `p-[13px]` | 1px / 13px | `p: '1px'` / `p: '13px'` |

`p: 1`のように数で書くと`8px`、`p: '1px'`のように文字で書くと`1px`です。1pxの余白は文字で書きます。

次の見本は、Tailwind CSSのクラスと、既定のMUI（`spacing: 8`）と、単位を4pxにしたMUI（`spacing: 4`）で、同じ長さになる書き方を並べたものです。

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1">Tailwind</p><p class="x1">MUI (spacing: 8)</p><p class="x1">MUI (spacing: 4)</p><p class="x1">Length</p><div class="x2"><p class="x3">p-1</p><p class="x3">p: 0.5</p><p class="x3">p: 1</p><div class="x4"><div class="x5"></div><p class="x1">4px</p></div></div><div class="x2"><p class="x3">p-2</p><p class="x3">p: 1</p><p class="x3">p: 2</p><div class="x4"><div class="x6"></div><p class="x1">8px</p></div></div><div class="x2"><p class="x3">p-3</p><p class="x3">p: 1.5</p><p class="x3">p: 3</p><div class="x4"><div class="x7"></div><p class="x1">12px</p></div></div><div class="x2"><p class="x3">p-4</p><p class="x3">p: 2</p><p class="x3">p: 4</p><div class="x4"><div class="x8"></div><p class="x1">16px</p></div></div><div class="x2"><p class="x3">p-6</p><p class="x3">p: 3</p><p class="x3">p: 6</p><div class="x4"><div class="x9"></div><p class="x1">24px</p></div></div><div class="x2"><p class="x3">p-8</p><p class="x3">p: 4</p><p class="x3">p: 8</p><div class="x4"><div class="xa"></div><p class="x1">32px</p></div></div><div class="x2"><p class="x3">p-12</p><p class="x3">p: 6</p><p class="x3">p: 12</p><div class="x4"><div class="xb"></div><p class="x1">48px</p></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:auto auto auto minmax(0,1fr);column-gap:calc(3 * var(--mui-spacing));row-gap:var(--mui-spacing);align-items:center}.x3,.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:13px;white-space:nowrap}.x1{color:var(--mui-palette-text-secondary)}.x2{display:contents}.x4{display:flex;align-items:center;gap:var(--mui-spacing)}.x5{width:4px;height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.x6{width:8px;height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.x7{width:12px;height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.x8{width:16px;height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.x9{width:24px;height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.xa{width:32px;height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.xb{width:48px;height:12px;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:SpacingScale.tsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

// Tailwind CSSの余白の数（1が4px）と、MUIのsxの数を、同じ長さで並べる
const muiDefault = createTheme();
const muiFour = createTheme({ spacing: 4 });

const STEPS = [1, 2, 3, 4, 6, 8, 12];

const cell = { fontFamily: 'monospace', fontSize: 13, whiteSpace: 'nowrap' } as const;

function Bar({ width }: { width: string }) {
  return <Box sx={{ width, height: 12, bgcolor: 'primary.main', borderRadius: 0.5 }} />;
}

export default function SpacingScale() {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'auto auto auto minmax(0, 1fr)',
        columnGap: 3,
        rowGap: 1,
        alignItems: 'center',
      }}
    >
      <Typography sx={{ ...cell, color: 'text.secondary' }}>Tailwind</Typography>
      <Typography sx={{ ...cell, color: 'text.secondary' }}>MUI (spacing: 8)</Typography>
      <Typography sx={{ ...cell, color: 'text.secondary' }}>MUI (spacing: 4)</Typography>
      <Typography sx={{ ...cell, color: 'text.secondary' }}>Length</Typography>
      {STEPS.map((step) => (
        <Box key={step} sx={{ display: 'contents' }}>
          <Typography sx={cell}>p-{step}</Typography>
          <Typography sx={cell}>p: {step / 2}</Typography>
          <Typography sx={cell}>p: {step}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* どちらのテーマでも同じ長さになることを、値で示す */}
            <Bar width={muiFour.spacing(step)} />
            <Typography sx={{ ...cell, color: 'text.secondary' }}>{muiDefault.spacing(step / 2)}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
```

### 色

Tailwind CSSの色は、色の名前と段（`blue-500`）で選びます。MUIの`sx`の`color`・`bgcolor`・`borderColor`は、`palette`の中のキーを点でつないだ名前で選びます。MUIのパレットには、色の名前よりも役割の名前（`primary`、`text.secondary`、`divider`）が並んでいます。

| Tailwind CSS | MUIの`sx` | 既定値（ライト） | 既定値（ダーク） |
| --- | --- | --- | --- |
| `bg-white` | `bgcolor: 'background.paper'` | `#fff` | `#121212` |
| `text-gray-900` | `color: 'text.primary'` | `rgba(0, 0, 0, 0.87)` | `#fff` |
| `text-gray-500` | `color: 'text.secondary'` | `rgba(0, 0, 0, 0.6)` | `rgba(255, 255, 255, 0.7)` |
| `text-gray-400` | `color: 'text.disabled'` | `rgba(0, 0, 0, 0.38)` | `rgba(255, 255, 255, 0.5)` |
| `border-gray-200` | `borderColor: 'divider'` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` |
| `bg-gray-100` | `bgcolor: 'grey.100'` | `#f5f5f5` | `#f5f5f5` |
| `bg-blue-700` | `bgcolor: 'primary.main'` | `#1976d2` | `#90caf9` |
| `text-white`（色の地の上の文字） | `color: 'primary.contrastText'` | `#fff` | `rgba(0, 0, 0, 0.87)` |
| `hover:bg-gray-100` | `'&:hover': { bgcolor: 'action.hover' }` | `rgba(0, 0, 0, 0.04)` | `rgba(255, 255, 255, 0.08)` |

左の列のTailwind CSSのクラスは、役割が近いものを選んだ例です。色の値は同じではありません。

Tailwind CSSの`bg-black/75`のように、色を半透明にするときは`theme.alpha()`を使います。`sx`に関数を書くと、引数でテーマを受け取れます。

```tsx
import Box from '@mui/material/Box';

export function Overlay() {
  return (
    <Box
      sx={(theme) => ({
        // bg-blue-700/10にあたる。theme.varsを先に読むと、CSSテーマ変数の有無にかかわらず同じ書き方で済む
        bgcolor: theme.alpha((theme.vars ?? theme).palette.primary.main, 0.1),
      })}
    />
  );
}
```

独自の色（`bg-brand-500`のような色）をテーマに足す手続きは、「実践：独自の色と値をテーマに足す」で説明します。

### 文字

文字の大きさは、`fontSize`に文字で書くか、`typography`のバリアントを使います。`sx`の`typography: 'body2'`は、`theme.typography.body2`の大きさ・太さ・行の高さをまとめて当てます。

| Tailwind CSS | 大きさ / 行の高さ | MUIで近いもの | MUIの大きさ / 行の高さ |
| --- | --- | --- | --- |
| `text-xs` | 12px / 16px | `typography: 'caption'` | 12px / 1.66 |
| `text-sm` | 14px / 20px | `typography: 'body2'` | 14px / 1.43 |
| `text-base` | 16px / 24px | `typography: 'body1'` | 16px / 1.5 |
| `text-lg` | 18px / 28px | `fontSize: '1.125rem'` | 書いた値 |
| `text-xl` | 20px / 28px | `typography: 'h6'`（太さ500が付く） | 20px / 1.6 |

`fontSize: 14`のように数を書くと`14px`になります。テーマの値には読み替えられません（「テーマのキー：sxの文字」）。

太さは、`fontWeight`に名前を書くと`typography`の値に読み替えられます。

| Tailwind CSS | 値 | MUIの`sx` | 既定値 |
| --- | --- | --- | --- |
| `font-light` | 300 | `fontWeight: 'light'` | 300 |
| `font-normal` | 400 | `fontWeight: 'regular'` | 400 |
| `font-medium` | 500 | `fontWeight: 'medium'` | 500 |
| `font-semibold` | 600 | `fontWeight: 600` | 名前は無い |
| `font-bold` | 700 | `fontWeight: 'bold'` | 700 |

そのほかの文字のクラスは、CSSのプロパティをそのまま書きます。

| Tailwind CSS | MUI |
| --- | --- |
| `leading-6` | `lineHeight: '24px'`（数の`1.5`は倍率になる） |
| `tracking-wide` | `letterSpacing: '0.025em'` |
| `uppercase` | `textTransform: 'uppercase'` |
| `text-center` | `textAlign: 'center'` |
| `truncate` | Typographyの`noWrap`のprop、または`overflow: 'hidden'`・`textOverflow: 'ellipsis'`・`whiteSpace: 'nowrap'` |

### 角

`sx`の`borderRadius`に数を書くと、`shape.borderRadius`（既定値は4px）の倍になります。

| Tailwind CSS | 値 | MUIの`sx` |
| --- | --- | --- |
| `rounded-none` | 0 | `borderRadius: 0` |
| `rounded-xs` | 2px | `borderRadius: 0.5` |
| `rounded-sm` | 4px | `borderRadius: 1` |
| `rounded-md` | 6px | `borderRadius: 1.5` |
| `rounded-lg` | 8px | `borderRadius: 2` |
| `rounded-xl` | 12px | `borderRadius: 3` |
| `rounded-2xl` | 16px | `borderRadius: 4` |
| `rounded-full` | 円や両端の丸い形 | `borderRadius: '9999px'`、正方形の箱を円にするときは`'50%'` |

`shape.borderRadius`を変えると、倍の基準も変わります（「テーマのキー：shape」）。

### 影

`sx`の`boxShadow`に数を書くと、`theme.shadows`の何番めかになります。MUIの影は3つの影を重ねた値で、Tailwind CSSの影とは作り方が違い、1対1で同じ値になる段はありません。

| Tailwind CSS | 値 |
| --- | --- |
| `shadow-2xs` | `0 1px rgb(0 0 0 / 0.05)` |
| `shadow-xs` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` |
| `shadow-sm` | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` |
| `shadow-md` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` |
| `shadow-xl` | `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` |
| `shadow-2xl` | `0 25px 50px -12px rgb(0 0 0 / 0.25)` |

`shadow-none`は`boxShadow: 0`（`theme.shadows[0]`の`none`）です。Tailwind CSSと同じ影にしたいときは、`sx`の`boxShadow`に上の値を文字で書くか、テーマの`shadows`の配列を書き換えます。Paperの`elevation`やButtonの影も`shadows`の段を読むので、配列を書き換えると部品の影も変わります（「テーマのキー：shadows」）。

### 幅と高さ

`width`・`height`などの数は、余白と違って`theme.spacing()`を通りません。1以下の数は割合、1より大きい数はpxになります（「テーマのキー：sxの大きさと表示」）。

| Tailwind CSS | 値 | MUIの`sx` |
| --- | --- | --- |
| `w-full` | 100% | `width: 1`（または`'100%'`） |
| `w-1/2` | 50% | `width: 0.5`（または`'50%'`） |
| `w-64` | 256px | `width: 256` |
| `size-8` | 32px | `width: 32, height: 32` |
| `h-screen` | 100vh | `height: '100vh'` |
| `min-w-0` | 0 | `minWidth: 0` |
| `max-w-md` | 448px | `maxWidth: 448` |
| `max-w-full` | 100% | `maxWidth: 1` |

`maxWidth: 'md'`は、Tailwind CSSの`max-w-md`（448px）ではありません。MUIでは`breakpoints.values.md`の幅（900px）になります。

### flexboxとgrid

flexboxとgridのクラスは、CSSのプロパティ名をそのまま書きます。`gap`だけは`theme.spacing()`を通ります。

| Tailwind CSS | MUIの`sx` |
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
| `gap-4` | `gap: 2` |

並べ方を毎回`sx`に書く代わりに、`Row`や`Center`のような部品にまとめる方法は、「実践：RowやCenterのような部品を切り出す」で説明します。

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

Tailwind CSSの`p-2 md:p-6`は、MUIでは名前をキーにしたオブジェクトで書きます。

```tsx
import Box from '@mui/material/Box';

export function Responsive() {
  return <Box sx={{ p: { xs: 1, md: 3 } }} />;
}
```

`styled()`やテーマの中では、`theme.breakpoints.up('md')`でメディアクエリーの文字（`@media (min-width:900px)`）を作れます。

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

`breakpoints.values`を変えると、`sx`の`{ md: … }`だけでなく、`theme.breakpoints.up('sm')`を使う部品（Toolbarの左右の余白、Containerの左右の余白）の切り替わる幅も変わります。

### 状態とダーク

| Tailwind CSS | MUI |
| --- | --- |
| `hover:bg-gray-100` | `'&:hover': { bgcolor: 'action.hover' }` |
| `focus-visible:outline-2` | `'&:focus-visible': { outline: '2px solid' }`。ButtonBaseを使う部品は`'&.Mui-focusVisible'` |
| `disabled:opacity-50` | `'&.Mui-disabled': { opacity: 0.5 }` |
| `dark:bg-gray-800` | `theme.applyStyles('dark', { … })` |
| `md:flex` | `display: { md: 'flex' }` |

Tailwind CSSの`hover:`は、`@media (hover: hover)`の中に`:hover`を書いたCSSになります（ポインターで指せる機器だけに効く）。MUIの`'&:hover'`はそのまま`:hover`になります。同じにしたいときは、メディアクエリーを書き足します。v9.6.0のButtonも、色ごとのポインターを乗せたときの地の色を`@media (hover: hover)`の中に書いています。

```tsx
import Box from '@mui/material/Box';

export function HoverRow() {
  return (
    <Box
      sx={{
        '@media (hover: hover)': {
          '&:hover': { bgcolor: 'action.hover' },
        },
      }}
    />
  );
}
```

Tailwind CSSの`dark:`は、既定ではOSの設定（`prefers-color-scheme`）で切り替わります。MUIでCSSテーマ変数を有効にしたテーマ（`cssVariables: true`と`colorSchemes`の`dark`）も、既定では同じ`prefers-color-scheme`で切り替わります。どちらも、クラスや属性で切り替える設定に変えられます（Tailwind CSSは`@custom-variant dark`、MUIは`cssVariables.colorSchemeSelector`）。

MUIでは、`palette`の色を`sx`の名前（`'text.secondary'`など）で書けば、ダークの値に自動で切り替わります。`dark:`のように別の値を書くのは、テーマの色では表せないときだけです。そのときは`theme.applyStyles('dark', …)`を使います。

```tsx
import Box from '@mui/material/Box';

export function DarkAware() {
  return (
    <Box
      sx={(theme) => ({
        bgcolor: 'grey.100',
        ...theme.applyStyles('dark', {
          bgcolor: 'grey.900',
        }),
      })}
    />
  );
}
```

`theme.applyStyles('dark', styles)`が返すものは、テーマの設定で変わります。v9.6.0のソースと出力で確かめた値は次のとおりです。

| テーマ | 戻り値 |
| --- | --- |
| `cssVariables: true`、`colorSchemes: { dark: true }` | `{ '@media (prefers-color-scheme: dark)': styles }` |
| `cssVariables: { colorSchemeSelector: 'class' }` | `{ '*:where(.dark) &': styles }` |
| CSSテーマ変数なし、`palette.mode: 'dark'` | `styles` |
| CSSテーマ変数なし、`palette.mode: 'light'` | `{}` |

## spacingを4px刻みにする

Tailwind CSSに慣れた人が`sx`を書くと、`p-4`のつもりで`p: 4`（32px）と書くことがあります。これを防ぐ方法は2つあります。

1. 既定の`spacing: 8`のまま、Tailwind CSSの数を半分にして書く。部品の既定の余白は変わりません
2. テーマの`spacing`を4pxにして、Tailwind CSSと同じ数で書く。`theme.spacing()`を使う部品の余白が半分になるので、元に戻す設定も書きます

新しく作るプロジェクトでも、すでにMUIを使っているプロジェクトでも、1を勧めます。2は、既存の`sx`・Stackの`spacing`・Gridの`spacing`の数をすべて倍に書き直す必要があり、部品の余白を戻す設定も要るためです。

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
<div class="mui-demo"><div class="x0"><div class="x1"><code class="MuiTypography-root x2">spacing: 8 (default)</code><div class="x3"><div class="x4"><p class="MuiTypography-root x5">Tasks</p></div><ul class="x6"><li class="x7"><div class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Inbox</span></div></li><li class="x7"><div class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V8h14zM7 10h5v5H7z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Due today</span></div></li></ul><hr class="xc"><div class="Mui-expanded xd" style="--Paper-shadow: none;"><h3 class="xe"><span class="Mui-expanded xf" aria-expanded="true" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded xg">Write tests</span><span class="Mui-expanded xh"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xi" style="min-height: 0px;"><div class="xj"><div class="xk"><div role="region"><div class="xl"><p class="MuiTypography-root xb">Assignee: Alex. Due 12/14.</p></div></div></div></div></div></div></div></div><div class="x1"><code class="MuiTypography-root x2">spacing: 4</code><div class="x3"><div class="xm"><p class="MuiTypography-root x5">Tasks</p></div><ul class="x6"><li class="x7"><div class="xn"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Inbox</span></div></li><li class="x7"><div class="xn"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V8h14zM7 10h5v5H7z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Due today</span></div></li></ul><hr class="xo"><div class="Mui-expanded xd" style="--Paper-shadow: none;"><h3 class="xe"><span class="Mui-expanded xp" aria-expanded="true" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded xg">Write tests</span><span class="Mui-expanded xh"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xi" style="min-height: 0px;"><div class="xj"><div class="xk"><div role="region"><div class="xq"><p class="MuiTypography-root xb">Assignee: Alex. Due 12/14.</p></div></div></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.xk,.x0{width:100%}.x0{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{padding:12px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2,.x5,.xb,.xc,.xo{margin:0}.x2,.x5,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2,.x5{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2{display:block;margin-bottom:8px;font-family:monospace;font-size:13px}.x5{font-weight:500}.xb{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xc,.xo{flex-shrink:0;border-width:0;border-style:solid;border-color:rgba(0,0,0,0.12);border-bottom-width:thin}.xc{margin-left:16px;margin-right:16px}.xo{margin-left:8px;margin-right:8px}.x3,.xd{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.x3{border:1px solid rgba(0,0,0,0.12);overflow:hidden}.xd{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x4,.xm{position:relative;display:flex;align-items:center}.x4{padding-left:16px;padding-right:16px;min-height:48px;background-color:rgba(0,0,0,0.04)}.xm{padding-left:8px;padding-right:8px;min-height:48px;background-color:rgba(0,0,0,0.04)}.x6{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x7,.xg,.xh,.xj{display:flex}.x7{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-top:4px;padding-bottom:4px;padding-left:16px;padding-right:16px}.xg{text-align:start;flex-grow:1;margin:12px 0}.xh{color:rgba(0,0,0,0.54);transform:rotate(0deg)}.xj{width:100%}.x8{min-width:36px;color:rgba(0,0,0,0.54);flex-shrink:0;display:inline-flex}.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xa{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.xe{all:unset}.xf,.xp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px}.xf{padding:0px 16px;font:inherit}.xp{padding:0px 8px;font:inherit}.xi{height:0;overflow:hidden;height:auto;overflow:visible}.xl{padding:8px 16px 16px}.xn{min-width:18px;color:rgba(0,0,0,0.54);flex-shrink:0;display:inline-flex}.xq{padding:4px 8px 8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x4{padding-left:24px;padding-right:24px}}.MuiTypography-root:where(.xa .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xa .MuiListItemText-secondary){display:block}.xd::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:rgba(0,0,0,0.12)}.xd:first-of-type::before{display:none}.xd.Mui-expanded::before{opacity:0}.xd.Mui-expanded:first-of-type{margin-top:0}.xd.Mui-expanded:last-of-type{margin-bottom:0}.xd.Mui-expanded+.xd.Mui-expanded::before{display:none}.xd:first-of-type{border-top-left-radius:4px;border-top-right-radius:4px}.xd:last-of-type{border-bottom-left-radius:4px;border-bottom-right-radius:4px}@supports (-ms-ime-align: auto){.xd:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.xh.Mui-expanded{transform:rotate(180deg)}@media (min-width:600px){.xm{padding-left:12px;padding-right:12px}}</style>
```

```tsx:Spacing4Components.tsx
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InboxIcon from '@mui/icons-material/Inbox';
import TodayIcon from '@mui/icons-material/Today';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// 左が既定（spacing: 8）、右がspacing: 4。theme.spacing()を使う部品の余白だけが半分になる
const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'spacing: 8 (default)', theme: createTheme() },
  { label: 'spacing: 4', theme: createTheme({ spacing: 4 }) },
];

function Sample() {
  return (
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Toolbar variant="dense" sx={{ bgcolor: 'action.hover' }}>
        <Typography sx={{ fontWeight: 500 }}>Tasks</Typography>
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
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: '12px', borderRadius: '4px', bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: '8px', fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Sample />
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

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
