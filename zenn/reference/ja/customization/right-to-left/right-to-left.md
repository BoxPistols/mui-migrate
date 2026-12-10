---
title: "右から左への対応（Right-to-left support）"
original: "Right-to-left support"
---

# 右から左への対応（Right-to-left support）

<p class="description">アラビア語、ペルシア語、ヘブライ語などの言語に対応するために、Material UIで右から左（RTL）の文字の向きを実装する方法を説明します。</p>

:::annot
このページの要点
- RTLに対応するには、HTMLの`dir`、テーマの`direction`、スタイルのRTLプラグインの3つを設定します
- `dir="rtl"`はページ全体の`<html>`にも、個々の要素にも付けられます。ポータルを使うDialogなどには直接付けます
- Emotionでは`CacheProvider`、styled-componentsでは`StyleSheetManager`に`rtlPlugin`を渡します
- 一部のスタイルだけ向きを反転させたくないときは、`/* @noflip */`を書きます
:::

## 設定（Setup）

このガイドでは、RTLの言語に対応するために、Material UIの文字を扱うコンポーネントの向きを変える3つの手順を説明します。次のデモのようになります。

{{"demo": "RtlDemo.js"}}

### 1. HTMLの向きを設定する（1. Set the HTML direction）

文字の向きは、用途に応じて、全体（アプリ全体）にも、局所的（個々のコンポーネント）にも設定できます。

#### 全体に設定する（Globally）

全体の文字の向きを設定するには、アプリのルートの`<html>`に`dir="rtl"`を付けます。

```html
<html dir="rtl"></html>
```

ルートの`<html>`要素に`dir`属性を直接付けられないときは、回避策として、ページがレンダーされる前にJavaScriptのAPIを使います。

```js
document.documentElement.setAttribute('dir', 'rtl');
```

#### 局所的に設定する（Locally）

文字の向きを、ある要素とその子に限りたいときは、ほかのHTML要素やReactのコンポーネントに`dir="rtl"`属性を付けます。

:::warning
Reactのポータルを使うコンポーネント（[Dialog](/material-ui/react-dialog/)など）は、親から`dir`属性を受け継ぎません。実際には親のDOMツリーの外にレンダーされるためです。

全体の向きが右から左に設定されていないときは、これらのコンポーネントに`dir`属性を直接付ける必要があります。

```jsx
<Box dir="rtl">
  <Dialog /> // ❌ this Dialog will still be left-to-right (the default)
</Box>
<Box dir="rtl">
  <Dialog dir="rtl" /> // ✅ this Dialog will be right-to-left as intended
</Box>
```

:::

### 2. テーマの向きを設定する（2. Set the theme direction）

`createTheme()`のAPIを使い、テーマの向きを`'rtl'`にします。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  direction: 'rtl',
});
```

### 3. RTLのスタイルのプラグインを設定する（3. Configure RTL style plugin）

次のコマンドのどれかで、`@mui/stylis-plugin-rtl`を入れます。

<codeblock storageKey="package-manager">

```bash npm
npm install stylis @mui/stylis-plugin-rtl
```

```bash pnpm
pnpm add stylis @mui/stylis-plugin-rtl
```

```bash yarn
yarn add stylis @mui/stylis-plugin-rtl
```

</codeblock>

#### Emotionで使う（With Emotion）

Emotionを使っているときは、[CacheProvider](https://emotion.sh/docs/cache-provider)を使い、`@mui/stylis-plugin-rtl`の`rtlPlugin`を使う新しいキャッシュのインスタンスを作って、アプリのツリーのいちばん上に置きます。

```jsx
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';

// Create rtl cache
const rtlCache = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

function Rtl(props) {
  return <CacheProvider value={rtlCache}>{props.children}</CacheProvider>;
}
```

#### styled-componentsで使う（With styled-components）

styled-componentsを使っているときは、[StyleSheetManager](https://styled-components.com/docs/api#stylesheetmanager)を使い、`stylisPlugins`のプロパティに`rtlPlugin`を渡します。

```jsx
import { StyleSheetManager } from 'styled-components';
import rtlPlugin from '@mui/stylis-plugin-rtl';

function Rtl(props) {
  return (
    <StyleSheetManager stylisPlugins={[rtlPlugin]}>
      {props.children}
    </StyleSheetManager>
  );
}
```

## 局所的にRTLをやめる（Opting out of RTL locally）

特定のコンポーネントでRTLを無効にするには、テンプレートリテラルの構文を使い、`/* @noflip */`の指示を書きます。

```js
const LeftToRightTextInRtlApp = styled('div')`
  /* @noflip */
  text-align: left;
`;
```

{{"demo": "RtlOptOut.js"}}
