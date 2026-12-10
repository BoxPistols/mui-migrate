---
title: "テーマのキー：sxの色と枠"
---

`unstable_sxConfig`のうち、色（`color`・`bgcolor`・`backgroundColor`）、枠（`border`で始まるキーと`outline`・`outlineColor`）、角の丸み（`borderRadius`）、影（`boxShadow`）のキーを説明します。色のキーは`palette`、角の丸みは`shape.borderRadius`、影は`shadows`を読みます。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## キーの一覧

{{keys unstable_sxConfig.color unstable_sxConfig.bgcolor unstable_sxConfig.backgroundColor unstable_sxConfig.border unstable_sxConfig.borderTop unstable_sxConfig.borderRight unstable_sxConfig.borderBottom unstable_sxConfig.borderLeft unstable_sxConfig.borderColor unstable_sxConfig.borderTopColor unstable_sxConfig.borderRightColor unstable_sxConfig.borderBottomColor unstable_sxConfig.borderLeftColor unstable_sxConfig.outline unstable_sxConfig.outlineColor unstable_sxConfig.borderRadius unstable_sxConfig.boxShadow}}

`themeKey`が`palette`のキーは、値の文字を`.`で区切って`theme.palette`の中をたどります。`'primary.main'`なら`theme.palette.primary.main`です。たどった先に値が無ければ、書いた文字がそのままCSSになります。CSSテーマ変数を有効にしたとき（`cssVariables: true`）は`theme.vars.palette`を先にたどるので、`var(--mui-palette-primary-main, #1976d2)`のような変数になります。ライトとダークで値が変わるのは、`palette`の値が配色ごとに違うためで、この表そのものは配色で変わりません。

次の見本は、左が`sx`に`palette`のキーを書いた箱、右が同じ値をCSSに直接書いた箱です。この本の見本はCSSテーマ変数を有効にしたテーマで描いているので、右のラベルは`var(…)`になります。

{{demo key-sx-color-border/ColorEquals}}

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

{{demo key-sx-color-border/BorderEquals}}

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
