---
title: "テーマのキー：sxの余白（m・p・gap）"
---

`unstable_sxConfig`は、`sx`のpropに書いたキーを、どのCSSのプロパティにし、テーマのどの値で読み替えるかを決める表です。この章では、そのうち余白のキー（`m`・`p`で始まる省略形、`margin`・`padding`で始まるプロパティ、`gap`・`rowGap`・`columnGap`）を説明します。どれも数値を渡すと`theme.spacing`で長さに直し、文字を渡すとそのままCSSにします。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## キーの一覧

{{keys unstable_sxConfig.m unstable_sxConfig.mt unstable_sxConfig.mr unstable_sxConfig.mb unstable_sxConfig.ml unstable_sxConfig.mx unstable_sxConfig.my unstable_sxConfig.p unstable_sxConfig.pt unstable_sxConfig.pr unstable_sxConfig.pb unstable_sxConfig.pl unstable_sxConfig.px unstable_sxConfig.py unstable_sxConfig.gap unstable_sxConfig.rowGap unstable_sxConfig.columnGap}}

上の表に出していない`margin`・`padding`で始まる長い名前のキーも、どれも`style`だけを持ちます。`style`は、`@mui/system`の`spacing`のモジュールにある`margin`か`padding`の関数です（`gap`・`rowGap`・`columnGap`は`cssGrid`のモジュールの同じ名前の関数）。`themeKey`と`transform`は持たず、関数の中で`theme.spacing`を読みます。

## 値の読み替えの決まり

この章のキーは、どれも同じ決まりで値を読み替えます。

- 数値は`theme.spacing(数値)`の結果になります。既定のテーマでは1が`8px`なので、`p: 2`は`padding: 16px`、`pl: 0.5`は`padding-left: 4px`です
- 負の数も使えます。`m: -1`は`margin: -8px`です
- 文字はそのままCSSになります。`mx: 'auto'`は`margin-left: auto; margin-right: auto`、`p: '10px'`は`padding: 10px`です
- `{ xs: 1, md: 3 }`のように`breakpoints.values`のキーを持つオブジェクトや、`[1, 2]`のような配列を渡すと、画面の幅ごとの`@media (min-width:…)`に分かれます。`p: { xs: 1, md: 3 }`は、`@media (min-width:0px)`で`padding: 8px`、`@media (min-width:900px)`で`padding: 24px`になります
- CSSテーマ変数を有効にしたとき（`cssVariables: true`）は、長さが`--mui-spacing`の変数で書かれます。`p: 2`は`padding: calc(2 * var(--mui-spacing, 8px))`、`p: 1`は`padding: var(--mui-spacing, 8px)`になります

次の見本は、左が`sx`の省略形、右が同じ長さをCSSで直接書いた箱です。既定のテーマでは、左右が同じ大きさになります。

{{demo key-sx-spacing/SpacingEquals}}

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

{{demo key-sx-spacing/GapAndMargin}}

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
