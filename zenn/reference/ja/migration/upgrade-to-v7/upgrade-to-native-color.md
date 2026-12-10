---
title: "ネイティブの色への移行（Upgrade to native color）"
original: "Upgrade to native color"
---

# ネイティブの色への移行（Upgrade to native color）

<p class="description">このガイドでは、JavaScriptでの色の操作から、ネイティブの色へ移行する方法を説明します。</p>

ネイティブの色は、使いたい人が選んで有効にする機能で、JavaScriptでの色の操作を、CSSの`color-mix()`と相対色の構文に置き換えます。詳しくは、[ネイティブの色のドキュメント](/material-ui/customization/css-theme-variables/native-color/)を確認してください。

:::annot
このページの要点
- `createTheme()`で`cssVariables.nativeColor`を`true`にすると、色の操作がCSSの`color-mix()`と相対色の構文で行われるようになります
- 有効にしたあとは、`@mui/*`の`alpha`・`lighten`・`darken`関数で色を操作すると壊れることがあるので、`theme.alpha()`などのテーマの関数を使います
- `*Channel`のトークンの値は、空白区切りの数値とは限らなくなるので、頼らないようにします
- `v7.0.0/theme-color-functions`のcodemodで、これらの関数の呼び出しをまとめて書き換えられます
:::

## 前提（Prerequisites）

Material UIを最新のバージョン（少なくともv7.3.0）に更新します。

<!-- #npm-tag-reference -->

<codeblock storageKey="package-manager">

```bash npm
npm install @mui/material
```

```bash pnpm
pnpm add @mui/material
```

```bash yarn
yarn add @mui/material
```

</codeblock>

## ネイティブの色を有効にする（Enable native color）

`createTheme()`関数で、`cssVariables.nativeColor`のオプションを`true`にします。

```js
const theme = createTheme({
  cssVariables: { nativeColor: true },
});
```

ネイティブの色を有効にすると、Material UIは色の操作にCSSの`color-mix()`と相対色の構文を使うようになります。

動いていることを確かめるには、ブラウザの開発者ツールを開きます。Elementsタブで、Stylesのパネルを選び、「color-mix」を検索します。Material UIの色のトークンが、CSS変数として表示されるはずです。

## JavaScriptでの色の操作の扱い（Handling JavaScript color manipulation）

`@mui/*`の`alpha`、`lighten`、`darken`関数を使って、ネイティブの色を使うように更新された色を操作していると、アプリが壊れることがあります。

たとえば、`contrastText`のトークンを操作すると、アプリが壊れます。

```js
import { alpha } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: { nativeColor: true },
});

// ❌ This will break because `alpha` does not support relative colors.
console.log(alpha(theme.palette.primary.contrastText, 0.3));
```

これを直すには、色の操作に`theme.alpha()`のアダプター関数を使えます。

```js
const theme = createTheme({
  cssVariables: { nativeColor: true },
});

// ✅ This will work because `theme.alpha` supports relative colors.
console.log(theme.alpha(theme.palette.primary.contrastText, 0.3));
```

`lighten`と`darken`関数にも同じことが当てはまります。複数のファイルをまとめて更新するには、下のcodemodを使ってください。

## チャンネルのトークンを使わないようにする（Remove usage of channel tokens）

ネイティブの色を有効にしたあとは、`*Channel`のトークンに頼るべきではありません。これらの値が、チャンネル（空白で区切った数値）である保証が無くなるからです。

代わりに、次のようにテーマの色の関数で色を操作してください。

```diff
- `rgba(${theme.vars.palette.primary.mainChannel} / 0.3)`
+ `theme.alpha((theme.vars || theme).palette.primary.main, 0.3)`
```

## Codemod

このcodemodは、`@mui/system/colorManipulator`または`@mui/material/styles`の`alpha()`、`lighten()`、`darken()`関数を、テーマの色の関数に置き換えます。

```bash
npx @mui/codemod@latest v7.0.0/theme-color-functions <path>
```

次の書き換えの例は、codemodが行うことを示しています。

```diff
- import { alpha } from '@mui/system/colorManipulator';
- // or import { alpha } from '@mui/material/styles';

 styled('div')(({ theme }) => ({
   width: '100%',
   height: '100%',
   '&.good': {
-    backgroundColor: theme.vars
-      ? `rgba(${theme.vars.palette.success.mainChannel} /  0.3)`
-      : alpha(theme.palette.success.main, 0.3),
+    backgroundColor: theme.alpha((theme.vars || theme).palette.success.main, 0.3),
   },
   '&.bad': {
-    backgroundColor: theme.vars
-      ? `rgba(${theme.vars.palette.error.mainChannel} /  0.3)`
-      : alpha(theme.palette.error.main, 0.3),
+    backgroundColor: theme.alpha((theme.vars || theme).palette.error.main, 0.3),
   },
 }));
```
