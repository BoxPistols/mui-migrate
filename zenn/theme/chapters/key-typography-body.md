---
title: "テーマのキー：typographyの本文（subtitle・body）"
---

`typography.subtitle1`、`subtitle2`、`body1`、`body2`は、本文と小見出しの文字のスタイルです。中でも`body1`と`body2`は、Typographyだけでなく、入力欄、リスト、表、Alertなど多くの部品の文字の大きさを決めています。この章では、4つのバリアントの下のキー（`fontFamily`、`fontWeight`、`fontSize`、`lineHeight`、`letterSpacing`）を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys typography.subtitle1 typography.subtitle2 typography.body1 typography.body2}}

{{type subtitle1 subtitle2 body1 body2}}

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

{{demo key-typography-body/Subtitles}}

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

{{demo key-typography-body/ScopedBaseline}}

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

{{demo key-typography-body/WhereBodyShows}}

`body1`と`body2`の大きさだけを、ほかのバリアントとの比を保って変えたいときは、`typography.fontSize`を変える方法もあります。このときは、見出しや`button`、部品の中の`pxToRem()`の値も一緒に変わります。

CSSテーマ変数を有効にしたとき（`cssVariables: true`）は、`--mui-font-body1`のような変数に、`fontWeight`、`fontSize`、`lineHeight`、`fontFamily`が`font`の一括指定の形で入ります。

## 型

4つのバリアントの型は`TypographyStyle`（`CSSProperties`）です。型の全体は「テーマのキー：typographyの見出し（h1〜h6）」の型の節にあります。`createTheme()`の`typography`に関数を渡すときの型は`(palette: Palette) => TypographyVariantsOptions`です。
