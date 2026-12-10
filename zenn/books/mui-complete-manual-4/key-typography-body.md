---
title: "テーマのキー：typographyの本文（subtitle・body）"
---

`typography.subtitle1`、`subtitle2`、`body1`、`body2`は、本文と小見出しの文字のスタイルです。中でも`body1`と`body2`は、Typographyだけでなく、入力欄、リスト、表、Alertなど多くの部品の文字の大きさを決めています。この章では、4つのバリアントの下のキー（`fontFamily`、`fontWeight`、`fontSize`、`lineHeight`、`letterSpacing`）を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `typography.subtitle1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.subtitle1.fontWeight` | `400` | ライトと同じ | なし |
| `typography.subtitle1.fontSize` | `1rem` | ライトと同じ | なし |
| `typography.subtitle1.lineHeight` | `1.75` | ライトと同じ | なし |
| `typography.subtitle1.letterSpacing` | `0.00938em` | ライトと同じ | なし |
| `typography.subtitle2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.subtitle2.fontWeight` | `500` | ライトと同じ | なし |
| `typography.subtitle2.fontSize` | `0.875rem` | ライトと同じ | なし |
| `typography.subtitle2.lineHeight` | `1.57` | ライトと同じ | なし |
| `typography.subtitle2.letterSpacing` | `0.00714em` | ライトと同じ | なし |
| `typography.body1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.body1.fontWeight` | `400` | ライトと同じ | なし |
| `typography.body1.fontSize` | `1rem` | ライトと同じ | なし |
| `typography.body1.lineHeight` | `1.5` | ライトと同じ | なし |
| `typography.body1.letterSpacing` | `0.00938em` | ライトと同じ | なし |
| `typography.body2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.body2.fontWeight` | `400` | ライトと同じ | なし |
| `typography.body2.fontSize` | `0.875rem` | ライトと同じ | なし |
| `typography.body2.lineHeight` | `1.43` | ライトと同じ | なし |
| `typography.body2.letterSpacing` | `0.01071em` | ライトと同じ | なし |

```html-embed
<div class="tk"><div class="t"><span class="meta">subtitle1　1rem / 太さ 400 / 行の高さ 1.75 / 字間 0.00938em</span><span class="s" style="font-size:1rem;font-weight:400;line-height:1.75;letter-spacing:0.00938em">Heading subtitle1 見出し</span></div><div class="t"><span class="meta">subtitle2　0.875rem / 太さ 500 / 行の高さ 1.57 / 字間 0.00714em</span><span class="s" style="font-size:0.875rem;font-weight:500;line-height:1.57;letter-spacing:0.00714em">Heading subtitle2 見出し</span></div><div class="t"><span class="meta">body1　1rem / 太さ 400 / 行の高さ 1.5 / 字間 0.00938em</span><span class="s" style="font-size:1rem;font-weight:400;line-height:1.5;letter-spacing:0.00938em">Heading body1 見出し</span></div><div class="t"><span class="meta">body2　0.875rem / 太さ 400 / 行の高さ 1.43 / 字間 0.01071em</span><span class="s" style="font-size:0.875rem;font-weight:400;line-height:1.43;letter-spacing:0.01071em">Heading body2 見出し</span></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .t{padding:12px 0;border-bottom:1px solid #d5dae1;overflow:hidden}[data-theme="dark"] .tk .t{border-color:#3a414b}.tk .t:last-child{border-bottom:0}.tk .meta{display:block;font-size:12px;margin-bottom:4px;opacity:.82}.tk .s{display:block;font-family:Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere}</style>
```

`typography`はライトとダークで同じ値です。

## 既定値の決まり方

4つのバリアントは、`createTypography()`（`@mui/material/styles/createTypography.js`）が次の値から作ります。大きさと字間はMaterial Designの仕様のpxの値です。

| バリアント | 太さ | 大きさ（px） | 行の高さ | 字間（px） |
| --- | --- | --- | --- | --- |
| `subtitle1` | `fontWeightRegular` | 16 | 1.75 | 0.15 |
| `subtitle2` | `fontWeightMedium` | 14 | 1.57 | 0.1 |
| `body1` | `fontWeightRegular` | 16 | 1.5 | 0.15 |
| `body2` | `fontWeightRegular` | 14 | 1.43 | 0.15 |

- `fontFamily`は`typography.fontFamily`の値
- `fontSize`は`pxToRem(大きさ)`。既定では「大きさ ÷ 16」のremです
- `letterSpacing`は「字間 ÷ 大きさ」を小数5桁に丸めたem。`typography.fontFamily`が既定値のときだけ付きます

`typography.fontSize`を13にすると、`body1`は約14.9px、`body2`は13pxになります。

## Typographyでの要素

| `variant` | 既定の要素（`variantMapping`） |
| --- | --- |
| `subtitle1` | `<h6>` |
| `subtitle2` | `<h6>` |
| `body1` | `<p>` |
| `body2` | `<p>` |

`subtitle1`と`subtitle2`は、既定では`<h6>`の見出しの要素になります。見出しにしたくない小見出しの文字には`component="p"`などを渡します。Typographyの`variant`を省いたときは`body1`です。

## `typography.subtitle1`

小見出しのための、16pxのバリアントです。v9.6.0の部品の中で、`subtitle1`を使うところはありません。Typographyと`sx`の`typography: 'subtitle1'`から使います。

### `typography.subtitle1.fontFamily`

`subtitle1`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.subtitle1.fontWeight`

`subtitle1`の太さです。既定値は`400`（`fontWeightRegular`）です。`body1`と同じ太さなので、太さでは本文と区別されません。

### `typography.subtitle1.fontSize`

`subtitle1`の大きさです。既定値は`1rem`（16px）です。

### `typography.subtitle1.lineHeight`

`subtitle1`の行の高さです。既定値は`1.75`です。`body1`（`1.5`）より広く、1行の高さは28pxになります。

### `typography.subtitle1.letterSpacing`

`subtitle1`の字間です。既定値は`0.00938em`（0.15px ÷ 16px）です。

## `typography.subtitle2`

小見出しのための、14pxで少し太いバリアントです。v9.6.0の部品の中で、`subtitle2`を使うところはありません。

### `typography.subtitle2.fontFamily`

`subtitle2`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.subtitle2.fontWeight`

`subtitle2`の太さです。既定値は`500`（`fontWeightMedium`）です。

### `typography.subtitle2.fontSize`

`subtitle2`の大きさです。既定値は`0.875rem`（14px）です。

### `typography.subtitle2.lineHeight`

`subtitle2`の行の高さです。既定値は`1.57`です。

### `typography.subtitle2.letterSpacing`

`subtitle2`の字間です。既定値は`0.00714em`（0.1px ÷ 14px）です。

次の見本は、`subtitle1`と`subtitle2`を変えたテーマです。`typography`に関数を渡すと、引数の`palette`から色を使えます。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="x2">Default theme</p><h3 class="x3">Due today</h3><p class="x4">Write tests for the task filters</p><p class="x5">Cover the status and owner filters.</p></div><div class="x1"><p class="x2">subtitle1: 500, subtitle2: secondary text</p><h3 class="x6">Due today</h3><p class="x7">Write tests for the task filters</p><p class="x5">Cover the status and owner filters.</p></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%;max-width:560px}.x1{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x2,.x4,.x5,.x3,.x6,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.x4,.x5{font-weight:400}.x2{font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.x4{font-size:1rem;line-height:1.75;letter-spacing:0.00938em}.x5{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0,0,0,0.6)}.x3,.x6,.x7{font-weight:500}.x3,.x6{font-size:0.875rem;line-height:1.57}.x3{letter-spacing:0.00714em}.x6{letter-spacing:0.06em;color:rgba(0,0,0,0.6);text-transform:uppercase}.x7{font-size:1rem;line-height:1.75;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

```tsx:Subtitles.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// typographyに関数を渡すと、paletteの値を使ってバリアントを決められる
const customTheme = createTheme({
  typography: (palette) => ({
    subtitle1: { fontWeight: 500 },
    subtitle2: { color: palette.text.secondary, textTransform: 'uppercase', letterSpacing: '0.06em' },
  }),
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['subtitle1: 500, subtitle2: secondary text', customTheme],
];

export default function Subtitles() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            {/* subtitle1とsubtitle2は既定で<h6>になる。ここではcomponentで要素を選ぶ */}
            <Typography variant="subtitle2" component="h3">
              Due today
            </Typography>
            <Typography variant="subtitle1" component="p">
              Write tests for the task filters
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Cover the status and owner filters.
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

## `typography.body1`

本文の基準になる、16pxのバリアントです。v9.6.0では、次の部品がこのバリアントのスタイルを使います。

- CssBaselineの`<body>`と、ScopedCssBaselineの要素
- InputBase（TextField、Select、Autocompleteの入力欄）。`lineHeight`は`1.4375em`で上書きされます
- FormLabelとInputLabel。`lineHeight`は`1.4375em`で上書きされます
- MenuItem（`dense`でないとき）
- Autocompleteの候補の一覧（Paperのslot）
- SpeedDialActionの、常に出すラベル（StaticTooltipLabelのslot）
- ListItemTextの`primary`（Listが`dense`でないとき）
- DialogContentText
- CardHeaderの`subheader`（`avatar`が無いとき）

Typographyの`variant`の既定値が`body1`なので、`variant`を渡さずにTypographyを使う部品も`body1`になります。FormControlLabelのラベル、InputAdornmentの文字、AlertTitle（太さは`fontWeightMedium`で上書き）、Breadcrumbsです。

### `typography.body1.fontFamily`

`body1`の書体です。既定値は`typography.fontFamily`と同じです。CssBaselineを入れている画面では、`<body>`の`font-family`になるので、Material UIの部品でない文字にも効きます。

### `typography.body1.fontWeight`

`body1`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.body1.fontSize`

`body1`の大きさです。既定値は`1rem`（16px）です。入力欄の文字とラベル、メニューの項目、リストの主な文字の大きさになります。

### `typography.body1.lineHeight`

`body1`の行の高さです。既定値は`1.5`です。InputBaseとFormLabelは`lineHeight`を`1.4375em`に上書きするので、この値を変えても入力欄の高さは変わりません。

### `typography.body1.letterSpacing`

`body1`の字間です。既定値は`0.00938em`（0.15px ÷ 16px）です。

次の見本では、ScopedCssBaselineの中の素のHTMLの文字が、`body1`の大きさと行の高さになります。CssBaselineを使うと、同じスタイルが`<body>`に当たります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="x2">Without CssBaseline</p><p style="margin: 0px;">Plain HTML paragraph with no MUI component.</p><ul style="margin: 8px 0px 0px;"><li>Write tests</li><li>Review the release notes</li></ul></div><div class="x3"><p class="x2">Inside ScopedCssBaseline (body1: 15px / 1.7)</p><p style="margin: 0px;">Plain HTML paragraph with no MUI component.</p><ul style="margin: 8px 0px 0px;"><li>Write tests</li><li>Review the release notes</li></ul></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%;max-width:560px}.x1{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.x3{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%;color:rgba(0,0,0,0.87);font-size:0.9375rem;line-height:1.7;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;letter-spacing:0.00938em;background-color:#fff;padding:16px;border-radius:4px;border:1px solid;border-color:rgba(0,0,0,0.12)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:16px}.x3 *,.x3 *::before,.x3 *::after{box-sizing:inherit}.x3 strong,.x3 b{font-weight:700}</style>
```

```tsx:ScopedBaseline.tsx
import Box from '@mui/material/Box';
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    body1: { fontSize: '0.9375rem', lineHeight: 1.7 },
  },
});

function PlainText() {
  return (
    <>
      <p style={{ margin: 0 }}>Plain HTML paragraph with no MUI component.</p>
      <ul style={{ margin: '8px 0 0' }}>
        <li>Write tests</li>
        <li>Review the release notes</li>
      </ul>
    </>
  );
}

export default function ScopedBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
        <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
          <Typography variant="overline" component="p" color="textSecondary">
            Without CssBaseline
          </Typography>
          <PlainText />
        </Box>
        {/* ScopedCssBaselineはCssBaselineのbodyのスタイル（body1を含む）を、自分の要素にだけ当てる */}
        <ScopedCssBaseline sx={{ p: 2, borderRadius: 1, border: 1, borderColor: 'divider' }}>
          <Typography variant="overline" component="p" color="textSecondary">
            Inside ScopedCssBaseline (body1: 15px / 1.7)
          </Typography>
          <PlainText />
        </ScopedCssBaseline>
      </Stack>
    </ThemeProvider>
  );
}
```

## `typography.body2`

14pxの小さい本文のバリアントです。v9.6.0では、次の部品がこのバリアントのスタイルを使います。

- Alert
- MenuItem（`dense`のとき）
- PaginationItem
- Sliderの値のラベル（ValueLabelのslot。太さは500で上書き）と目盛りのラベル（MarkLabelのslot）
- SnackbarContent
- StepLabelのラベル
- Tableの中の`<caption>`
- TableCell
- TablePaginationの「Rows per page:」のラベルと件数の表示（SelectLabelとDisplayedRowsのslot）
- ListItemTextの`secondary`と、Listが`dense`のときの`primary`
- CardHeaderの`title`と`subheader`（`avatar`があるとき）

### `typography.body2.fontFamily`

`body2`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.body2.fontWeight`

`body2`の太さです。既定値は`400`（`fontWeightRegular`）です。見出しの行（`variant="head"`）のTableCellは、太さを`fontWeightMedium`で上書きします。

### `typography.body2.fontSize`

`body2`の大きさです。既定値は`0.875rem`（14px）です。表、Alert、Snackbarの文字の大きさになります。

### `typography.body2.lineHeight`

`body2`の行の高さです。既定値は`1.43`です。見出しの行のTableCellは`pxToRem(24)`、合計の行（`variant="footer"`）は`pxToRem(21)`で上書きします。

### `typography.body2.letterSpacing`

`body2`の字間です。既定値は`0.01071em`（0.15px ÷ 14px）です。

## 変え方

`createTheme()`の`typography`に、バリアントの名前でオブジェクトを渡します。渡したキーだけが上書きされます。

```ts
const theme = createTheme({
  typography: {
    body1: { fontSize: '0.9375rem' },
    body2: { fontSize: '0.8125rem', lineHeight: 1.5 },
  },
});
```

次の見本は、`body1`を15px、`body2`を13pxにしたテーマです。リストの主な文字と入力欄は`body1`、リストの副の文字、Alert、表は`body2`に合わせて変わります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="MuiTypography-root x2">Default theme (body1: 16px, body2: 14px)</p><ul class="x3"><li class="x4"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Write tests</span><p class="MuiTypography-root MuiListItemText-secondary x7">Due Friday · 2 comments</p></div></li></ul><div class="x8"><label class="x9" data-shrink="false" for="_r_2_" id="_r_2_-label">Task name</label><div class="MuiInputBase-formControl xa"><span aria-invalid="false" id="_r_2_" class="xb" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="xc"><legend class="xd"><span>Task name</span></legend></fieldset></div></div><div class="xe" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon xf"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="xh">3 tasks are due this week.</div></div><table class="xi" aria-label="Tasks"><tbody class="xj"><tr class="xk"><td class="xl">Review the release notes</td><td class="xl">Open</td></tr></tbody></table></div><div class="x1"><p class="MuiTypography-root x2">body1: 15px, body2: 13px</p><ul class="x3"><li class="x4"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary xm">Write tests</span><p class="MuiTypography-root MuiListItemText-secondary xn">Due Friday · 2 comments</p></div></li></ul><div class="x8"><label class="xo" data-shrink="false" for="_r_4_" id="_r_4_-label">Task name</label><div class="MuiInputBase-formControl xp"><span aria-invalid="false" id="_r_4_" class="xb" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="xc"><legend class="xd"><span>Task name</span></legend></fieldset></div></div><div class="xq" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon xf"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="xh">3 tasks are due this week.</div></div><table class="xr" aria-label="Tasks"><tbody class="xj"><tr class="xk"><td class="xs">Review the release notes</td><td class="xs">Open</td></tr></tbody></table></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing));align-items:start}.x1{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);border:1px solid;border-color:rgba(0,0,0,0.12)}.x2,.x6,.x7,.xm,.xn{margin:0}.x2,.x6,.x7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;color:rgba(0,0,0,0.6)}.x6{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0,0,0,0.6)}.xm{font-size:0.9375rem;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;line-height:1.5;letter-spacing:0.00938em}.xn{font-size:0.8125rem;line-height:1.5;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;letter-spacing:0.01071em;color:rgba(0,0,0,0.6)}.x3{list-style:none;margin:0;padding:0;position:relative}.x4{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px}.x5{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.x8{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin-top:12px;margin-bottom:12px}.x9,.xo{color:rgba(0,0,0,0.6)}.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xo{font-size:0.9375rem;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xa,.xl{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xa{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xl{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87);padding:6px 16px}.xb{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xc{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xd{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xe,.xq{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.xe{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(1,67,97);background-color:rgb(229,246,253);margin-bottom:12px}.xq{font-size:0.8125rem;line-height:1.5;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(1,67,97);background-color:rgb(229,246,253);margin-bottom:12px}.xf{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.xg{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.xh{padding:8px 0;min-width:0;overflow:auto}.xi,.xr{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xj{display:table-row-group}.xk{color:inherit;display:table-row;vertical-align:middle}.xp{font-size:0.9375rem;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xs{font-size:0.8125rem;line-height:1.5;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87);padding:6px 16px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x5 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-secondary){display:block}.xb::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xb::-webkit-input-placeholder{opacity:0!important}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xb:-webkit-autofill{border-radius:inherit}.xd>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xe .MuiAlert-icon{color:#0288d1}.xi caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}.xq .MuiAlert-icon{color:#0288d1}.xr caption{font-size:0.8125rem;line-height:1.5;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}</style>
```

```tsx:WhereBodyShows.tsx
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// body1はListItemTextの主な文字とTextFieldの入力欄、body2は副の文字とAlertとTableCellに出る
const customTheme = createTheme({
  typography: {
    body1: { fontSize: '0.9375rem' },
    body2: { fontSize: '0.8125rem', lineHeight: 1.5 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme (body1: 16px, body2: 14px)', createTheme()],
  ['body1: 15px, body2: 13px', customTheme],
];

export default function WhereBodyShows() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <List disablePadding>
              <ListItem disableGutters>
                <ListItemText primary="Write tests" secondary="Due Friday · 2 comments" />
              </ListItem>
            </List>
            <TextField size="small" label="Task name" sx={{ my: 1.5 }} />
            <Alert severity="info" sx={{ mb: 1.5 }}>
              3 tasks are due this week.
            </Alert>
            <Table size="small" aria-label="Tasks">
              <TableBody>
                <TableRow>
                  <TableCell>Review the release notes</TableCell>
                  <TableCell>Open</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

`body1`と`body2`の大きさだけを、ほかのバリアントとの比を保って変えたいときは、`typography.fontSize`を変える方法もあります。このときは、見出しや`button`、部品の中の`pxToRem()`の値も一緒に変わります。

CSSテーマ変数を有効にしたとき（`cssVariables: true`）は、`--mui-font-body1`のような変数に、`fontWeight`、`fontSize`、`lineHeight`、`fontFamily`が`font`の一括指定の形で入ります。

## 型

4つのバリアントの型は`TypographyStyle`（`CSSProperties`）です。型の全体は「テーマのキー：typographyの見出し（h1〜h6）」の型の節にあります。`createTheme()`の`typography`に関数を渡すときの型は`(palette: Palette) => TypographyVariantsOptions`です。
