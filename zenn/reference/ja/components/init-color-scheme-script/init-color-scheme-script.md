---
title: "InitColorSchemeScript"
original: "InitColorSchemeScript"
---

# InitColorSchemeScript

<p class="description">InitColorSchemeScriptコンポーネントは、サーバーサイドレンダリングするアプリケーションで起きるダークモードのちらつきをなくします。</p>

:::annot
このページの要点
- `InitColorSchemeScript`は、Reactより先に動くスクリプトで、利用者の設定に応じた属性を付けて、最初のレンダーから正しい配色にします
- テーマで`cssVariables`の`colorSchemeSelector`を設定し、`<body>`の最初の子としてレンダーします
- `attribute` propで、付ける属性を`data`・`class`・`%s`を含む任意の形から選べます
- `attribute`と`defaultMode`を変えたら、テーマの`colorSchemeSelector`と`ThemeProvider`の`defaultMode`も同じ値にそろえます
:::

## はじめに（Introduction）

`InitColorSchemeScript`コンポーネントは、サーバーサイドレンダリング（SSR）するアプリケーションで起きることのある、ダークモードのちらつきを取り除くために使います。このスクリプトはReactより先に動き、利用者の設定に基づいて属性を付けます。それにより、最初のレンダーで正しいカラーモードが当たります。

利用者にとって最もよい体験にするには、ライトとダークの両方のモードに対応した、サーバーでレンダーするMaterial UIのアプリならどれにも、このコンポーネントを組み込んでください。

## 基本（Basics）

まず、テーマで`colorSchemeSelector: 'data'`を指定してCSS変数を有効にします。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data',
  },
});

function App() {
  return <ThemeProvider theme={theme}>{/* Your app */}</ThemeProvider>;
}
```

次に、`InitColorSchemeScript`コンポーネントを`<body>`タグの最初の子としてレンダーします。

以下の節では、Next.jsで使うときに`InitColorSchemeScript`コンポーネントをどこでレンダーするかを詳しく説明します。

### Next.jsのApp Router（Next.js App Router）

`InitColorSchemeScript`コンポーネントを、ルートの`layout`ファイルに置きます。

```js title="src/app/layout.tsx"
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="data" />
        {props.children}
      </body>
    </html>
  );
}
```

### Next.jsのPages Router（Next.js Pages Router）

`InitColorSchemeScript`コンポーネントを、独自の`_document`ファイルに置きます。

```js title="pages/_document.tsx"
import { Html, Head, Main, NextScript } from 'next/document';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function MyDocument(props) {
  return (
    <Html lang="en">
      <Head>{/* tags */}</Head>
      <body>
        <InitColorSchemeScript attribute="data" />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
```

## カスタマイズ（Customization）

### class属性（Class attribute）

DOMの要素にクラスを付けるには、`attribute` propを`"class"`にします。

```js
<InitColorSchemeScript attribute="class" />
```

こうすると、利用者のシステムの設定に応じて、カラースキームを付けるノード（既定は`<html>`）にクラス名が設定されます。

```html
<html class="dark"></html>
```

:::annot
補足：カラースキームを付けるノードは`colorSchemeNode` propで変えられます。既定値は`'document.documentElement'`です。型の説明では、この値は固定の値にし、利用者の入力から作らないよう求めています（根拠：MUI v9.6.0のInitColorSchemeScriptの型）。
:::

### 任意の属性（Arbitrary attribute）

DOMの要素に任意の属性を付けるには、`attribute` propで`%s`を置き換えの印として使います。

```js
<InitColorSchemeScript attribute="[data-theme='%s']" /> // <html data-theme="dark">
<InitColorSchemeScript attribute=".mode-%s" /> // <html class="mode-dark">
```

### 既定のモード（Default mode）

利用者が初めてページを訪れたときのモードを指定するには、`defaultMode` propを設定します。

たとえば、初めて訪れた利用者にダークモードを見せたいなら、`defaultMode` propを`"dark"`にします。

```js
<InitColorSchemeScript defaultMode="dark" />
```

:::annot
補足：`defaultMode`に渡せるのは`'system'`・`'light'`・`'dark'`で、既定値は`'system'`です。この値が使われるのは、モードを保存するlocalStorage（既定のキーは`'mui-mode'`）が空のときです（根拠：MUI v9.6.0のInitColorSchemeScriptの型）。
:::

## 注意点（Caveats）

### 属性（Attribute）

`attribute` propをカスタマイズするときは、テーマの`colorSchemeSelector`を、使っている属性に合わせて必ず設定してください。

```js
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'same value as the `attribute` prop',
  },
});
```

### 既定のモード（Default mode）

`defaultMode` propをカスタマイズするときは、`ThemeProvider`コンポーネントにも必ず同じ設定をしてください。

```js
<ThemeProvider theme={theme} defaultMode="dark">
```
