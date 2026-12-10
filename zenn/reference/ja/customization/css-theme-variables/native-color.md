---
title: "CSSのテーマ変数とネイティブの色（CSS theme variables - Native color）"
original: "CSS theme variables - Native color"
---

# CSSのテーマ変数とネイティブの色（CSS theme variables - Native color）

<p class="description">CSSのテーマ変数でネイティブの色を使う方法を説明します。</p>

:::annot
このページの要点
- `cssVariables`に`nativeColor: true`を設定すると、色の計算をJavaScriptではなくCSSの`color-mix()`と相対カラー構文で行います
- パレットに`oklch`・`oklab`・`display-p3`の色や、`var(--colors-brand-primary)`のようなCSS変数をそのまま渡せます
- `theme.alpha()`・`theme.lighten()`・`theme.darken()`と`theme.palette.getContrastText()`も、CSSの色の関数を使うようになります
- 新しいブラウザでしか動かず、JavaScriptで計算した色と完全には一致しないことがあります
:::

:::warning
この機能は新しいブラウザでしか動きません。使う前に[ブラウザの対応状況](https://caniuse.com/css-relative-colors)を確かめてください。
:::

## 利点（Benefits）

- 色を操作するのにJavaScriptを使う必要がありません。
- `oklch`、`oklab`、`display-p3`のような新しい色空間に対応しています。
- 外部のCSS変数を色の別名として使えます。
- mainの色から、コントラストのとれた文字の色を自動で計算します。

## 使い方（Usage）

テーマのオプションで、`cssVariables`に`nativeColor: true`を設定します。Material UIは、JavaScriptで色を操作する代わりに、CSSのcolor-mixと相対カラー構文を使うようになります。

:::success
下のデモを開発者ツールで調べて、色のトークンの計算された値を確かめてみてください。
:::

```js
const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
});
```

{{"demo": "NativeCssColors.js"}}

## 新しい色空間（Modern color spaces）

テーマのパレットは、`oklch`、`oklab`、`display-p3`を含む、すべての新しい色空間に対応しています。

```js
const theme = createTheme({
  cssVariables: { nativeColor: true },
  palette: {
    primary: {
      main: 'color(display-p3 0.5 0.8 0.2)',
    },
  },
});
```

{{"demo": "ModernColorSpaces.js"}}

## 色の変数に別名を付ける（Aliasing color variables）

CSS変数で色を定義している場合は、その値をテーマのパレットのオプションに渡せます。

```js
const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});
```

{{"demo": "AliasColorVariables.js"}}

## テーマの色の関数（Theme color functions）

テーマのオブジェクトには、`alpha()`、`lighten()`、`darken()`という色のユーティリティがあります。

ネイティブの色を有効にすると、これらの関数は、JavaScriptで色を操作する代わりに、CSSの`color-mix()`と相対カラー構文を使います。

{{"demo": "ThemeColorFunctions.js"}}

:::info
テーマの色の関数には後方互換性があります。ネイティブの色を有効にしていない場合は、JavaScriptで色を操作する方法に戻ります。
:::

## コントラストの色の関数（Contrast color function）

`theme.palette.getContrastText()`関数は、コントラストのとれた色を返します。下のデモは、`theme.palette.getContrastText()`関数の結果を示しています。この関数は、選んだ背景をもとに文字の色を返します。

{{"demo": "ContrastTextDemo.js"}}

:::info
CSS変数の`--__l`と`--__a`は、Material UIがグローバルに設定する内部の変数です。

使っている計算式について詳しくは、[Lea Verouによる色のコントラストについての記事](https://lea.verou.me/blog/2024/contrast-color/)を見てください。
:::

## 注意点（Caveats）

- CSSとJavaScriptではコントラストの計算方法が違うため、CSSで得られる色が、置き換え前のJavaScriptで得られる色と完全には一致しないことがあります。
- 将来、ブラウザの対応が進んだら、相対カラー構文によるコントラストの計算は、ネイティブの[CSSの`contrast-color()`関数](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color)に置き換わる予定です。
- 相対カラー構文によるコントラストの計算では、内部で色空間が自動的に`oklch`に設定されます。いまはこれを変えられませんが、変える必要がある用途があれば[issueを作成](https://github.com/mui/material-ui/issues/new/)してください。
