---
title: "テーマのキー：typographyの見出し（h1〜h6）"
---

`typography.h1`から`typography.h6`は、見出しの文字のスタイルです。`<Typography variant="h5">`のように使うほか、CardHeaderの題とDialogTitleが部品の中で使っています。この章では、6つの見出しのバリアントの下のキー（`fontFamily`、`fontWeight`、`fontSize`、`lineHeight`、`letterSpacing`）を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys typography.h1 typography.h2 typography.h3 typography.h4 typography.h5 typography.h6}}

{{type h1 h2 h3 h4 h5 h6}}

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

{{demo key-typography-headings/InComponents}}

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

{{demo key-typography-headings/HeadingFont}}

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

{{demo key-typography-headings/Responsive}}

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
