---
title: "テーマのキー：テーマの関数"
---

テーマには、値のほかに関数も入っています。この章では、スタイルを書くときに使う6つの関数を説明します。モードごとのスタイルを書く`applyStyles`、キーボードのフォーカスの線を返す`applyFocusVisible`、色を変える`alpha`・`lighten`・`darken`、`sx`の書き方をスタイルのオブジェクトに変える`unstable_sx`です。どれも`createTheme()`が作るので、渡す必要はありません。内容はMaterial UI v9.6.0のものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `applyStyles` | 関数 | 関数 | なし |
| `applyFocusVisible` | 関数 | 関数 | なし |
| `alpha` | 関数 | 関数 | なし |
| `lighten` | 関数 | 関数 | なし |
| `darken` | 関数 | 関数 | なし |
| `unstable_sx` | 関数 | 関数 | なし |

関数なので、ライトとダークで同じ関数です。結果は、テーマの設定（CSSテーマ変数の有無、`palette.mode`、`colorSpace`、`focusVisible`）によって変わります。

## `applyStyles`

`theme.applyStyles(mode, styles)`は、指定したモード（`'light'`か`'dark'`）のときだけ当たるスタイルを返します。ライトとダークで違うスタイルを書くときに使います。

```ts
import { styled } from '@mui/material/styles';

const TaskCard = styled('div')(({ theme }) => [
  { backgroundColor: '#e3f2fd', color: '#0d47a1' },
  theme.applyStyles('dark', { backgroundColor: '#0d2a4a', color: '#e3f2fd' }),
]);
```

戻り値は、テーマの設定によって次のように変わります。

| テーマ | `applyStyles('dark', styles)`の戻り値 |
| --- | --- |
| CSSテーマ変数なし、`palette.mode`が`'dark'` | `styles`そのもの |
| CSSテーマ変数なし、`palette.mode`が`'light'` | `{}` |
| `cssVariables: true`、`colorSchemes`に`light`と`dark`（`colorSchemeSelector`は既定の`'media'`） | `{ '@media (prefers-color-scheme: dark)': styles }` |
| `cssVariables: { colorSchemeSelector: 'class' }`、`colorSchemes`に`dark` | `{ '*:where(.dark) &': styles }` |
| `cssVariables: { colorSchemeSelector: 'data' }`、`colorSchemes`に`dark` | `{ '*:where([data-dark]) &': styles }` |
| `cssVariables: true`で、`colorSchemes`に`dark`が無い | `{}` |

CSSテーマ変数を使うときは、どちらのモードのスタイルもCSSに書かれ、セレクターかメディアクエリで切り替わります。CSSテーマ変数を使わないときは、テーマの`palette.mode`と比べて、当てるかどうかがその場で決まります。

次の見本は、同じ`sx`を、`palette.mode`の違う2つのテーマで描いたものです。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">palette.mode: 'light'</code><div class="x3">Review PR (due today)</div></div><div class="x4"><code class="x2">palette.mode: 'dark'</code><div class="x5">Review PR (due today)</div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x1,.x4{width:300px;max-width:100%;padding:16px;border-radius:4px}.x1{background-color:#fff;color:rgba(0,0,0,0.87)}.x4{background-color:#121212;color:#fff}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:12px;font-family:monospace;font-size:13px}.x3,.x5{padding:12px;border-radius:4px;border:2px solid;border-color:#1565c0;background-color:#e3f2fd;color:#0d47a1}.x5{border-color:#90caf9;background-color:#0d2a4a;color:#e3f2fd}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:ApplyStyles.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 同じsxを、palette.modeの違う2つのテーマで描く
const THEMES = [
  { label: "palette.mode: 'light'", theme: createTheme({ palette: { mode: 'light' } }) },
  { label: "palette.mode: 'dark'", theme: createTheme({ palette: { mode: 'dark' } }) },
];

export default function ApplyStyles() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ width: 300, maxWidth: '100%', p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Box
              sx={[
                { p: 1.5, borderRadius: 1, border: 2, borderColor: '#1565c0', bgcolor: '#e3f2fd', color: '#0d47a1' },
                // 配列の最後に置く。モードがdarkのときだけ、この中のスタイルが当たる
                (t) => t.applyStyles('dark', { borderColor: '#90caf9', bgcolor: '#0d2a4a', color: '#e3f2fd' }),
              ]}
            >
              Review PR (due today)
            </Box>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

`sx`では、テーマを受け取る関数の中で呼びます。`@mui/system`の説明では、オブジェクトのスプレッド構文（`...`）で混ぜずに、配列で並べて最後に置くことが勧められています。CSSテーマ変数を使うときは、`applyStyles()`のスタイルのほうが詳細度が高くなるため、後から上書きするスタイルも`applyStyles()`で書く必要があります。

```tsx
import Box from '@mui/material/Box';

<Box
  sx={[
    { bgcolor: '#e3f2fd' },
    (theme) => theme.applyStyles('dark', { bgcolor: '#0d2a4a' }),
  ]}
/>
```

v9.6.0の部品では、AppBar、Avatar、Breadcrumbs（省略の印のボタン）、FilledInput、OutlinedInput、Slider、StepButtonのスタイルで使われています。

## `applyFocusVisible`

`theme.applyFocusVisible(position)`は、キーボードでフォーカスしたときに描く線（フォーカスリング）のスタイルを返します。`position`は`'outset'`（部品の外側に描く）か`'inset'`（部品の内側に描く）です。

フォーカスリングは、テーマに`focusVisible`を指定したときだけ作られます。既定のテーマでは`focusVisible`を指定していないので、`applyFocusVisible()`はどちらの`position`でも`{}`を返します。

`createTheme({ focusVisible: true })`のときの戻り値は次のとおりです。

| 呼び方 | 戻り値 |
| --- | --- |
| `applyFocusVisible('outset')` | `{ outlineStyle: 'solid', outlineColor: '#1976d2', outlineWidth: 2, outlineOffset: 2, boxShadow: 'var(--_focusVisible-shadow, 0 0)' }` |
| `applyFocusVisible('inset')` | `{ outlineStyle: 'solid', outlineColor: '#1976d2', outlineWidth: 2, outlineOffset: -2, boxShadow: 'inset var(--_focusVisible-shadow, 0 0)' }` |

`outset`は`theme.focusVisible`の値をそのまま返します。`inset`は、`outlineOffset`を線の太さのぶん内側にし、`boxShadow`に`inset`を付けたものです。`focusVisible`に`insetOverrides`を渡すと、`inset`のときだけ、そのスタイルが上に重なります。線の色は、CSSテーマ変数を使うときは`var(--mui-palette-primary-main)`になります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">applyFocusVisible('outset')</code><div class="x3">Write report</div></div><div class="x1"><code class="x2">applyFocusVisible('inset')</code><div class="x4">Write report</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:row;gap:24px;flex-wrap:wrap;padding:16px;border-radius:4px;background-color:#fff}.x1{flex-direction:column}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:13px;color:rgba(0,0,0,0.87)}.x3,.x4{width:200px;padding-left:16px;padding-right:16px;padding-top:12px;padding-bottom:12px;border-radius:4px;background-color:rgba(0,0,0,0.04);color:rgba(0,0,0,0.87);font-size:14px;outline-style:solid;outline-color:#1976d2;outline-width:2px}.x3{outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x4{outline-offset:-2px;box-shadow:inset var(--_focusVisible-shadow,0 0)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:8px}</style>
```

```tsx:FocusRing.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// focusVisibleを有効にしたテーマ。applyFocusVisible() はフォーカスの線のスタイルを返す
const theme = createTheme({ focusVisible: true });
const POSITIONS = ['outset', 'inset'] as const;

export default function FocusRing() {
  return (
    <ThemeProvider theme={theme}>
      <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
        {POSITIONS.map((position) => (
          <Stack key={position} spacing={1}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13, color: 'text.primary' }}>
              applyFocusVisible(&apos;{position}&apos;)
            </Typography>
            {/* 見本ではフォーカスできないので、:focus-visibleのときのスタイルを最初から当てる */}
            <Box
              sx={[
                { width: 200, px: 2, py: 1.5, borderRadius: 1, bgcolor: 'action.hover', color: 'text.primary', fontSize: 14 },
                (t) => t.applyFocusVisible(position),
              ]}
            >
              Write report
            </Box>
          </Stack>
        ))}
      </Stack>
    </ThemeProvider>
  );
}
```

v9.6.0の部品では、内側に線を描く部品が`applyFocusVisible('inset')`を使っています。Autocompleteの候補の行、BottomNavigationAction、CardActionArea、DialogContent、Input、ListItemButton、MenuItem、Tab、TablePaginationのボタンです。外側に描く部品は、`theme.focusVisible`を直接使っています。

自分で作った部品にも、同じリングを付けられます。

```ts
import { styled } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  '&:focus-visible': theme.applyFocusVisible('inset'),
}));
```

## `alpha`

`theme.alpha(color, value)`は、色に不透明度を付けた色を返します。`value`は0から1の数です。部品のスタイルでは、ポインターを乗せたときの地の色（`palette.action.hoverOpacity`を掛けた色）や、選択中の地の色を作るのに使われています。

| テーマ | `theme.alpha(…, 0.5)`の戻り値 |
| --- | --- |
| CSSテーマ変数なし | `theme.alpha('#1976d2', 0.5)`が`'rgba(25, 118, 210, 0.5)'` |
| `cssVariables: true` | `theme.alpha(theme.vars.palette.primary.main, 0.5)`が`'rgba(var(--mui-palette-primary-mainChannel, 25 118 210) / 0.5)'` |
| `colorSpace: 'oklch'` | `theme.alpha('#1976d2', 0.5)`が`'oklch(from #1976d2 l c h / 0.5)'` |

CSSテーマ変数を使うときは、`var(--mui-palette-primary-main)`のような変数を渡すと、`mainChannel`の変数に置き換えて半透明の色を作ります。`value`に文字を渡すと`calc()`の中に入るので、`theme.alpha(theme.vars.palette.primary.main, theme.vars.palette.action.hoverOpacity)`のように、不透明度も変数で渡せます。CSSテーマ変数を使わないときに文字を渡すと、その中の数を足した値になります（`'0.12 + 0.04'`は`0.16`）。

`theme.alpha((theme.vars || theme).palette.primary.main, 0.5)`と書くと、CSSテーマ変数の有無にかかわらず、同じ色になります。

`@mui/material/styles`から`alpha`を直接読み込むこともできますが、こちらは`var()`を含む色を受け付けません。CSSテーマ変数を使うテーマでは、`theme.alpha`を使います。

## `lighten`

`theme.lighten(color, coefficient)`は、色を白に近づけた色を返します。`coefficient`は0から1の数で、赤・緑・青のそれぞれを、255との差に`coefficient`を掛けたぶん増やします。

| 呼び方 | 戻り値 |
| --- | --- |
| `theme.lighten('#1976d2', 0.2)` | `'rgb(71, 145, 219)'` |
| `colorSpace: 'oklch'`のテーマで`theme.lighten('#1976d2', 0.2)` | `'color-mix(in oklch, #1976d2, #fff 20%)'` |

`palette`の`light`の色（`tonalOffset`で`main`から計算する色）も、`@mui/system`の同じ計算の`lighten`で作られます。v9.6.0の部品では、CSSテーマ変数を使わないテーマで、LinearProgressの地の色、`track="inverted"`のSliderの線の色、無効にしたSwitchの色、TableCellの下の線の色に使われています。

:::message
`theme.lighten`と`theme.darken`は、`colorSpace`を指定していないとき、`var()`を含む色を受け付けません。`theme.lighten(theme.vars.palette.primary.main, 0.2)`は、`MUI: Unsupported … color`という誤りになります。CSSテーマ変数を使うテーマでも、`theme.palette.primary.main`のように、変数でない色を渡します。
:::

## `darken`

`theme.darken(color, coefficient)`は、色を黒に近づけた色を返します。`coefficient`は0から1の数で、赤・緑・青のそれぞれに`1 - coefficient`を掛けます。

| 呼び方 | 戻り値 |
| --- | --- |
| `theme.darken('#1976d2', 0.3)` | `'rgb(17, 82, 147)'` |
| `colorSpace: 'oklch'`のテーマで`theme.darken('#1976d2', 0.3)` | `'color-mix(in oklch, #1976d2, #000 30%)'` |

`palette`の`dark`の色も、`@mui/system`の同じ計算の`darken`で作られます。v9.6.0の部品では、`lighten`と同じ部品で、主にダークのときの色に使われています。

`alpha`・`lighten`・`darken`の`coefficient`に0から1の外の数を渡すと、開発用のビルドで`MUI: The value provided … is out of range [0, 1].`という誤りが出て、0か1に丸められます。

次の見本は、`palette.primary.main`（`#1976d2`）に3つの関数を当てた色です。`alpha`の色は、白と黒の縞の上に塗っています。

```html-embed
<div class="mui-demo"><div class="x0"><div><code class="x1">theme.alpha('#1976d2', n)</code><div class="x2"><div class="x3"><div class="x4"></div><code class="x5">n = 0.08<br>rgba(25, 118, 210, 0.08)</code></div><div class="x3"><div class="x6"></div><code class="x5">n = 0.38<br>rgba(25, 118, 210, 0.38)</code></div><div class="x3"><div class="x7"></div><code class="x5">n = 0.6<br>rgba(25, 118, 210, 0.6)</code></div><div class="x3"><div class="x8"></div><code class="x5">n = 1<br>rgba(25, 118, 210, 1)</code></div></div></div><div><code class="x1">theme.lighten('#1976d2', n)</code><div class="x2"><div class="x3"><div class="x9"></div><code class="x5">n = 0.2<br>rgb(71, 145, 219)</code></div><div class="x3"><div class="xa"></div><code class="x5">n = 0.4<br>rgb(117, 172, 228)</code></div><div class="x3"><div class="xb"></div><code class="x5">n = 0.62<br>rgb(167, 202, 237)</code></div><div class="x3"><div class="xc"></div><code class="x5">n = 0.88<br>rgb(227, 238, 249)</code></div></div></div><div><code class="x1">theme.darken('#1976d2', n)</code><div class="x2"><div class="x3"><div class="xd"></div><code class="x5">n = 0.2<br>rgb(20, 94, 168)</code></div><div class="x3"><div class="xe"></div><code class="x5">n = 0.4<br>rgb(15, 70, 126)</code></div><div class="x3"><div class="xf"></div><code class="x5">n = 0.5<br>rgb(12, 59, 105)</code></div><div class="x3"><div class="xg"></div><code class="x5">n = 0.68<br>rgb(7, 37, 67)</code></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x2{display:flex}.x0,.x3{flex-direction:column}.x3{width:140px}.x2{flex-direction:row;gap:var(--mui-spacing);flex-wrap:wrap}.x1,.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x1{display:block;margin-bottom:var(--mui-spacing);font-family:monospace;font-size:13px}.x5{font-family:monospace;font-size:12px}.x4,.x6,.x7,.x8,.x9,.xa,.xb,.xc,.xd,.xe,.xf,.xg{height:40px;border-radius:var(--mui-shape-borderRadius);border:1px solid;border-color:var(--mui-palette-divider)}.x4{background-image:linear-gradient(rgba(25,118,210,0.08),rgba(25,118,210,0.08)),linear-gradient(90deg,#fff 50%,#000 50%)}.x6{background-image:linear-gradient(rgba(25,118,210,0.38),rgba(25,118,210,0.38)),linear-gradient(90deg,#fff 50%,#000 50%)}.x7{background-image:linear-gradient(rgba(25,118,210,0.6),rgba(25,118,210,0.6)),linear-gradient(90deg,#fff 50%,#000 50%)}.x8{background-image:linear-gradient(rgba(25,118,210,1),rgba(25,118,210,1)),linear-gradient(90deg,#fff 50%,#000 50%)}.x9{background-image:linear-gradient(rgb(71,145,219),rgb(71,145,219)),linear-gradient(90deg,#fff 50%,#000 50%)}.xa{background-image:linear-gradient(rgb(117,172,228),rgb(117,172,228)),linear-gradient(90deg,#fff 50%,#000 50%)}.xb{background-image:linear-gradient(rgb(167,202,237),rgb(167,202,237)),linear-gradient(90deg,#fff 50%,#000 50%)}.xc{background-image:linear-gradient(rgb(227,238,249),rgb(227,238,249)),linear-gradient(90deg,#fff 50%,#000 50%)}.xd{background-image:linear-gradient(rgb(20,94,168),rgb(20,94,168)),linear-gradient(90deg,#fff 50%,#000 50%)}.xe{background-image:linear-gradient(rgb(15,70,126),rgb(15,70,126)),linear-gradient(90deg,#fff 50%,#000 50%)}.xf{background-image:linear-gradient(rgb(12,59,105),rgb(12,59,105)),linear-gradient(90deg,#fff 50%,#000 50%)}.xg{background-image:linear-gradient(rgb(7,37,67),rgb(7,37,67)),linear-gradient(90deg,#fff 50%,#000 50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}</style>
```

```tsx:ColorFunctions.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

// 色の文字は、CSSテーマ変数を使わない既定のテーマで計算する
const plain = createTheme();
const BASE = plain.palette.primary.main;

const ROWS = [
  { name: 'alpha', coefficients: [0.08, 0.38, 0.6, 1], apply: (c: number) => plain.alpha(BASE, c) },
  { name: 'lighten', coefficients: [0.2, 0.4, 0.62, 0.88], apply: (c: number) => plain.lighten(BASE, c) },
  { name: 'darken', coefficients: [0.2, 0.4, 0.5, 0.68], apply: (c: number) => plain.darken(BASE, c) },
];

export default function ColorFunctions() {
  return (
    <Stack spacing={2}>
      {ROWS.map((row) => (
        <Box key={row.name}>
          <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 13 }}>
            theme.{row.name}(&apos;{BASE}&apos;, n)
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {row.coefficients.map((coefficient) => {
              const color = row.apply(coefficient);
              return (
                <Stack key={coefficient} spacing={0.5} sx={{ width: 140 }}>
                  {/* alphaの透け具合が分かるように、白と黒の縞の上に塗る */}
                  <Box
                    sx={{
                      height: 40,
                      borderRadius: 1,
                      border: 1,
                      borderColor: 'divider',
                      backgroundImage: `linear-gradient(${color}, ${color}), linear-gradient(90deg, #fff 50%, #000 50%)`,
                    }}
                  />
                  <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12 }}>
                    n = {coefficient}
                    <br />
                    {color}
                  </Typography>
                </Stack>
              );
            })}
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}
```

## `unstable_sx`

`theme.unstable_sx(sx)`は、`sx`と同じ書き方のオブジェクトを、そのテーマでCSSのオブジェクトに変えます。`styled()`や`styleOverrides`の中で、`sx`の短い書き方（`p: 1`、`color: 'text.secondary'`、`boxShadow: 2`など）を使いたいときに呼びます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme();

theme.unstable_sx({ p: 1, color: 'primary.main' });
// { padding: '8px', color: '#1976d2' }

theme.unstable_sx({ borderRadius: 1, boxShadow: 2, zIndex: 'tooltip', mx: { xs: 1, md: 2 } });
// {
//   '@media (min-width:0px)': { marginLeft: '8px', marginRight: '8px' },
//   '@media (min-width:900px)': { marginLeft: '16px', marginRight: '16px' },
//   borderRadius: 4,
//   boxShadow: '0px 3px 1px -2px rgba(0,0,0,0.2),…',
//   zIndex: 1500,
// }
```

`styleOverrides`では、次のように使います。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) =>
          theme.unstable_sx({
            px: 1,
            py: 0.25,
            borderRadius: 1,
          }),
      },
    },
  },
});
```

名前に`unstable_`が付いているとおり、公式のドキュメントでは、テーマの中で`sx`の書き方を使うことはまだ試験的な機能とされています。v9.6.0の部品のスタイルでは使われていません。どのキーをどう変えるかは、`theme.unstable_sxConfig`で決まります。

## 型

```ts
interface Theme {
  applyStyles: ApplyStyles<SupportedColorScheme>;
  applyFocusVisible: (position: 'inset' | 'outset') => CSSObject;
  alpha: (color: string, value: number | string) => string;
  lighten: (color: string, coefficient: number | string) => string;
  darken: (color: string, coefficient: number | string) => string;
  unstable_sx: (props: SxProps<Theme>) => CSSObject;
}
```

`ApplyStyles<K>`は、`(key: K, styles: CSSObject) => CSSObject`の形の関数の型です。`SupportedColorScheme`は、既定では`'light' | 'dark'`です。`applyFocusVisible`は、テーマから呼ぶ前提の関数です（`theme.applyFocusVisible(…)`の形で呼び、分割代入で取り出さない）。
