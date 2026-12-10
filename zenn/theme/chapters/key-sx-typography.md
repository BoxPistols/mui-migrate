---
title: "テーマのキー：sxの文字"
---

`unstable_sxConfig`のうち、文字のキー（`typography`・`font`・`fontFamily`・`fontSize`・`fontStyle`・`fontWeight`）を説明します。`font`以外はどれも`theme.typography`を読み、`font`はCSSテーマ変数を有効にしたときだけある`theme.font`を読みます。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## キーの一覧

{{keys unstable_sxConfig.typography unstable_sxConfig.font unstable_sxConfig.fontFamily unstable_sxConfig.fontSize unstable_sxConfig.fontStyle unstable_sxConfig.fontWeight}}

`fontFamily`・`fontSize`・`fontStyle`・`fontWeight`は、値の名前で`theme.typography`を2回探します。最初に`typography.名前`を探し、無ければ「キーの名前＋名前の先頭を大文字にしたもの」を探します。`fontWeight: 'bold'`は、`typography.bold`が無いので`typography.fontWeightBold`（`700`）になります。名前が`'default'`のときは、キーの名前そのもの（`fontFamily: 'default'`なら`typography.fontFamily`）を探します。どちらにも無ければ、書いた値がそのままCSSになります。

値が`'inherit'`のときは、テーマを探さずに`inherit`をそのまま出します。

次の見本は、左が`sx`にテーマの名前を書いた文字、右が既定のテーマでの結果をCSSで書いた文字です。

{{demo key-sx-typography/TypographyEquals}}

## `unstable_sxConfig.typography.themeKey` `unstable_sxConfig.typography.cssProperty`

`typography`はCSSにないキーです。`Typography`の`variant`と同じ名前で、文字の大きさ・太さ・行の高さ・字間・書体をまとめて決めます。

- `themeKey`は`typography`です。`typography: 'body2'`は`theme.typography.body2`のオブジェクトになります
- `cssProperty`は`false`です。キーの名前をCSSのプロパティにせず、読んだオブジェクトの中身をそのままスタイルに混ぜます

`typography: 'h6'`は、既定のテーマでは次のCSSになります。

```css
font-family: "Roboto", "Helvetica", "Arial", sans-serif;
font-weight: 500;
font-size: 1.25rem;
line-height: 1.6;
letter-spacing: 0.0075em;
```

使える名前は`h1`〜`h6`、`subtitle1`、`subtitle2`、`body1`、`body2`、`button`、`caption`、`overline`と、テーマに足したバリアントです。`typography`に無い名前を書くと、何も出ません。`typography: { xs: 'body2', md: 'h6' }`のように画面の幅ごとに変えられます。

{{type h6 body2 caption}}

## `unstable_sxConfig.font.themeKey`

`font`（まとめ書き）になります。`themeKey`は`font`です。

`theme.font`はCSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られるキーで、バリアントごとに`font`のまとめ書きの値を持ちます。このときの`font: 'h6'`は`font: var(--mui-font-h6, 500 1.25rem/1.6 "Roboto", "Helvetica", "Arial", sans-serif)`になります。`typography: 'h6'`と比べて、`letter-spacing`は含みません。

CSSテーマ変数を使わないテーマには`theme.font`が無いので、`font: 'h6'`は`font: h6`という無効なCSSになります。そのテーマでは`typography: 'h6'`を使います。

## `unstable_sxConfig.fontFamily.themeKey`

`font-family`になります。`themeKey`は`typography`です。

- `fontFamily: 'default'`は`typography.fontFamily`（既定では`"Roboto", "Helvetica", "Arial", sans-serif`）になります
- `fontFamily: 'code'`は`typography.fontFamilyCode`を探します。既定のテーマには無いので、`font-family: code`になります。テーマに`fontFamilyCode`を足すと、等幅の書体を名前で選べます（下の「変え方」）
- `'monospace'`や`'"Noto Sans JP", sans-serif'`のように、テーマに無い値はそのままCSSになります

## `unstable_sxConfig.fontSize.themeKey`

`font-size`になります。`themeKey`は`typography`です。

- `fontSize: 'default'`と`fontSize: 'fontSize'`は`typography.fontSize`（`14`）になり、`font-size: 14px`です
- `fontSize: 'htmlFontSize'`は`typography.htmlFontSize`（`16`）になり、`font-size: 16px`です
- 数はそのまま渡り、Emotionが`px`を付けます。`fontSize: 20`は`font-size: 20px`です
- `'1.25rem'`のような文字は、そのままCSSになります

`fontSize: 'h6'`は、`typography.h6`のオブジェクトを読んでしまい、大きさの値になりません。バリアントの大きさにするときは`typography: 'h6'`を使います。

## `unstable_sxConfig.fontStyle.themeKey`

`font-style`になります。`themeKey`は`typography`ですが、既定のテーマの`typography`には`fontStyle`で始まるキーが無いので、`fontStyle: 'italic'`は`font-style: italic`のまま出ます。テーマに`typography.fontStyleItalic`のようなキーを足したときだけ、名前で読み替えられます。

## `unstable_sxConfig.fontWeight.themeKey`

`font-weight`になります。`themeKey`は`typography`です。名前は`fontWeight`で始まるキーに読み替えられます。

| `sx`の値 | 読むキー | 既定値 |
| --- | --- | --- |
| `'light'` | `typography.fontWeightLight` | `300` |
| `'regular'` | `typography.fontWeightRegular` | `400` |
| `'medium'` | `typography.fontWeightMedium` | `500` |
| `'bold'` | `typography.fontWeightBold` | `700` |

`fontWeight: 'bold'`はCSSの`bold`ではなく、テーマの`fontWeightBold`の値です。テーマで`fontWeightBold: 600`にすると、`sx`の`'bold'`も`600`になります。`700`のような数や、`'normal'`、`'bolder'`のようにテーマに無い名前は、そのままCSSになります。

{{demo key-sx-typography/WeightNames}}

## 表に中身の無い文字のキー

`lineHeight`、`letterSpacing`、`textTransform`、`textAlign`は、表に中身の無い項目（`{}`）として載っています。テーマの値は読まず、書いた値がそのままCSSになります。`lineHeight: 1.5`は`line-height: 1.5`で、`letterSpacing: 1`は`letter-spacing: 1px`です。

## 変え方

文字のキーで読まれる値は`theme.typography`です。`createTheme()`の`typography`を変えると、`sx`の結果も変わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    // fontFamily: 'default'とtypography: 'body1'などの書体が変わる
    fontFamily: '"Noto Sans JP", sans-serif',
    // fontWeight: 'bold'は600になる
    fontWeightBold: 600,
  },
});
```

`fontFamily: 'code'`で等幅の書体を選べるようにするには、`typography.fontFamilyCode`を足します。TypeScriptでは、`TypographyVariants`と`TypographyVariantsOptions`に宣言を足します。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    fontFamilyCode: string;
  }
  interface TypographyVariantsOptions {
    fontFamilyCode?: string;
  }
}

// fontFamily: 'code'はfont-family: ui-monospace, monospaceになる
const theme = createTheme({
  typography: { fontFamilyCode: 'ui-monospace, monospace' },
});
```

## 型

`typography`の型は`AliasesCSSProperties`に、文字の名前を受け取れるように広げた`fontWeight`の型は`OverwriteCSSProperties`にあります（どちらも`@mui/system`）。

```ts
interface AliasesCSSProperties {
  typography?: string | undefined;
}

interface OverwriteCSSProperties {
  fontWeight?: CSS.Property.FontWeight | string | undefined;
}
```

`typography`の型は`string`なので、バリアントに無い名前を書いても型の検査では見つかりません。`font`、`fontFamily`、`fontSize`、`fontStyle`は、CSSのプロパティの型（`csstype`）のままです。
