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

![見本「Subtitles」の画面](/images/mui-complete-manual/book/key-typography-body/Subtitles.png =700x)

:::details Subtitles.tsx（コード、52行）
```tsx:Subtitles.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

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

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

export default function Subtitles() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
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
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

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

入力欄のラベル（FormLabelとInputLabel）は、既定ではこの大きさです。既定のテーマのTextFieldで、浮き上がって縮んだラベルは、この大きさを`scale(0.75)`で0.75倍に描いたものです。ラベルを枠の外の上に置く設定（「MUIリセット：入力欄のラベルを枠の外に置く」）は、InputLabelの大きさを`pxToRem(14)`で上書きするので、`body1.fontSize`を変えてもラベルの大きさは変わりません。

### `typography.body1.lineHeight`

`body1`の行の高さです。既定値は`1.5`です。InputBaseとFormLabelは`lineHeight`を`1.4375em`に上書きするので、この値を変えても入力欄の高さは変わりません。

### `typography.body1.letterSpacing`

`body1`の字間です。既定値は`0.00938em`（0.15px ÷ 16px）です。

次の見本では、ScopedCssBaselineの中の素のHTMLの文字が、`body1`の大きさと行の高さになります。CssBaselineを使うと、同じスタイルが`<body>`に当たります。

![見本「ScopedBaseline」の画面](/images/mui-complete-manual/book/key-typography-body/ScopedBaseline.png =700x)

:::details ScopedBaseline.tsx（コード、63行）
```tsx:ScopedBaseline.tsx
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    body1: { fontSize: '0.9375rem', lineHeight: 1.7 },
  },
});

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// 地の色と文字の色はScopedCssBaselineが当てるので、ここでは余白と枠だけを足す
const BaselineScope = styled(ScopedCssBaseline)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// MUIの部品を通さない素のHTML。CssBaselineのスタイルが届くかどうかを見るために、styleだけで書く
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
        <Surface>
          <Typography variant="overline" component="p" color="textSecondary">
            Without CssBaseline
          </Typography>
          <PlainText />
        </Surface>
        {/* ScopedCssBaselineはCssBaselineのbodyのスタイル（body1を含む）を、自分の要素にだけ当てる */}
        <BaselineScope>
          <Typography variant="overline" component="p" color="textSecondary">
            Inside ScopedCssBaseline (body1: 15px / 1.7)
          </Typography>
          <PlainText />
        </BaselineScope>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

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

次の見本は、`body1`を15px、`body2`を13pxにしたテーマです。リストの主な文字と入力欄の文字は`body1`、リストの副の文字、Alert、表は`body2`に合わせて変わります。入力欄は、ラベルを付けないOutlinedInputで描いています。

![見本「WhereBodyShows」の画面](/images/mui-complete-manual/book/key-typography-body/WhereBodyShows.png =700x)

:::details WhereBodyShows.tsx（コード、78行）
```tsx:WhereBodyShows.tsx
import Alert from '@mui/material/Alert';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// body1はListItemTextの主な文字と入力欄の文字、body2は副の文字とAlertとTableCellに出る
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

// 2つのテーマを左右に並べて比べる
const PanelGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

export default function WhereBodyShows() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5} useFlexGap>
            <div>
              <Typography variant="overline" component="p" color="textSecondary">
                {label}
              </Typography>
              <List disablePadding>
                <ListItem disableGutters>
                  <ListItemText primary="Write tests" secondary="Due Friday · 2 comments" />
                </ListItem>
              </List>
            </div>
            {/* 縦に並べたStackは子を幅いっぱいに伸ばすので、入力欄も箱の幅になる */}
            <OutlinedInput size="small" defaultValue="Draft the outline" inputProps={{ 'aria-label': 'Task name' }} />
            <Alert severity="info">3 tasks are due this week.</Alert>
            <Table size="small" aria-label="Tasks">
              <TableBody>
                <TableRow>
                  <TableCell>Review the release notes</TableCell>
                  <TableCell>Open</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}
```
:::

`body1`と`body2`の大きさだけを、ほかのバリアントとの比を保って変えたいときは、`typography.fontSize`を変える方法もあります。このときは、見出しや`button`、部品の中の`pxToRem()`の値も一緒に変わります。

CSSテーマ変数を有効にしたとき（`cssVariables: true`）は、`--mui-font-body1`のような変数に、`fontWeight`、`fontSize`、`lineHeight`、`fontFamily`が`font`の一括指定の形で入ります。

## 型

4つのバリアントの型は`TypographyStyle`（`CSSProperties`）です。型の全体は「テーマのキー：typographyの見出し（h1〜h6）」の型の節にあります。`createTheme()`の`typography`に関数を渡すときの型は`(palette: Palette) => TypographyVariantsOptions`です。
