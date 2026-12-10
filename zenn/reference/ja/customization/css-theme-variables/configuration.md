---
title: "CSSのテーマ変数の設定（CSS theme variables - Configuration）"
original: "CSS theme variables - Configuration"
---

# CSSのテーマ変数の設定（CSS theme variables - Configuration）

<p class="description">Material UIでCSSのテーマ変数を設定するためのガイドです。</p>

:::annot
このページの要点
- `cssVariables.cssVarPrefix`で変数の接頭辞（既定は`--mui`）を変えたり、無くしたりできます
- ライトとダークを手で切り替えるには、`colorSchemeSelector`に`class`・`data`・独自のセレクターのどれかを指定し、`useColorScheme`フックの`setMode`で切り替えます
- サーバーサイドレンダリングでの画面のちらつきを防ぐには、`theme.palette.mode === 'dark'`の条件を`theme.applyStyles()`に置き換え、`InitColorSchemeScript`を置きます
- `disableCssColorScheme`、`disableTransitionOnChange`、`forceThemeRerender`で、`color-scheme`の出力、切り替え時のトランジション、再レンダーの有無を変えられます
:::

## 変数の接頭辞をカスタマイズする（Customizing variable prefix）

変数の既定の接頭辞（`--mui`）を変えるには、次のように`cssVarPrefix`プロパティに文字列を渡します。

```js
createTheme({ cssVariables: { cssVarPrefix: 'any' } });

// generated stylesheet:
// --any-palette-primary-main: ...;
```

接頭辞を無くすには、値に空の文字列を使います。

```js
createTheme({ cssVariables: { cssVarPrefix: '' } });

// generated stylesheet:
// --palette-primary-main: ...;
```

## ダークモードを手で切り替える（Toggling dark mode manually）

モードを手で切り替えるには、`colorSchemeSelector`に次のセレクターのどれかを設定します。

- `class`：`<html>`要素にクラスを足します。

  ```js class
  createTheme({
    colorSchemes: { light: true, dark: true },
    cssVariables: {
      colorSchemeSelector: 'class'
    }
  });

  // CSS Result
  .light { ... }
  .dark { ... }
  ```

- `data`：`<html>`要素にdata属性を足します。

  ```js data
  createTheme({
    colorSchemes: { light: true, dark: true },
    cssVariables: {
      colorSchemeSelector: 'data'
    }
  });

  // CSS Result
  [data-light] { ... }
  [data-dark] { ... }
  ```

- `string`：`<html>`要素に独自のセレクターを足します。

  ```js string
  // The value must start with dot (.) for class or square brackets ([]) for data
  createTheme({
    colorSchemes: { light: true, dark: true },
    cssVariables: {
      colorSchemeSelector: '.theme-%s'
    }
  });

  // CSS Result
  .theme-light { ... }
  .theme-dark { ... }
  ```

次に、`useColorScheme`フックを使ってモードを切り替えます。

```jsx
import { useColorScheme } from '@mui/material/styles';

function ModeSwitcher() {
  const { mode, setMode } = useColorScheme();

  if (!mode) {
    return null;
  }

  return (
    <select
      value={mode}
      onChange={(event) => {
        setMode(event.target.value);
        // For TypeScript, cast `event.target.value as 'light' | 'dark' | 'system'`:
      }}
    >
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
```

:::success
Reactがツリーをハイドレーションしたあと、利用者の設定に従うように、モードは`system`に設定されます。
:::

### システムのモードを調べる（Determining the system mode）

システムのモードが`light`か`dark`かを調べるには、`systemMode`プロパティを使います。

```js
const { mode, systemMode } = useColorScheme();

console.log(mode); // 'system'
console.log(systemMode); // 'light' | 'dark'
```

ただし、モードが`system`でない場合、`systemMode`は`undefined`になります。

```js
const { mode, systemMode } = useColorScheme();

console.log(mode); // 'light' | 'dark'
console.log(systemMode); // undefined
```

### サーバーサイドレンダリングでのちらつきを防ぐ（Preventing SSR flickering）

SSR（サーバーサイドレンダリング）のアプリケーションでは、Material UIは利用者が選んだモードをサーバー側で知ることができません。そのため、クライアント側のハイドレーションの段階で、画面がライトからダークへちらつきます。

この問題を防ぐには、コードベースのどこでも`theme.palette.mode === 'dark'`を使っていないようにする必要があります。

そのような条件がある場合は、[`theme.applyStyles()`関数](/material-ui/customization/dark-mode/#styling-in-dark-mode)に置き換えます。

```diff
 import Card from '@mui/material/Card';

 function App() {
   return (
     <Card
-      sx={(theme) => ({
-        backgroundColor: theme.palette.mode === 'dark' ? '#000' : '#fff',
-        '&:hover': {
-          backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#f5f5f5',
-        },
-      })}
+      sx={[
+        {
+          backgroundColor: '#fff',
+          '&:hover': {
+            backgroundColor: '#f5f5f5',
+          },
+        },
+        (theme) =>
+          theme.applyStyles('dark', {
+            backgroundColor: '#000',
+            '&:hover': {
+              backgroundColor: '#333',
+            },
+          }),
+      ]}
     />
   );
 }
```

次に、`media`ではない独自のセレクターを使っている場合は、使っているフレームワークに合わせて[`InitColorSchemeScript`](/material-ui/react-init-color-scheme-script/)コンポーネントを足します。

:::success
`attribute`は、`colorSchemeSelector`プロパティに設定したものと同じにする必要があります。

```js
createTheme({
  cssVariables: {
    colorSchemeSelector: 'class'
  }
})

<InitColorSchemeScript attribute="class" />
```

:::

### Next.jsのApp Router（Next.js App Router）

[ルートのレイアウト](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layouts)のファイルに、次のコードを足します。

```jsx title="app/layout.js"
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function RootLayout(props) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* must come before the <main> element */}
        <InitColorSchemeScript attribute="class" />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

:::warning
`<html>`タグに`suppressHydrationWarning`を足さないと、`InitColorSchemeScript`がその要素を書き換えるため、`"Extra attributes from the server"`という警告が出ます。
:::

### Next.jsのPages Router（Next.js Pages Router）

独自の[`pages/_document.js`](https://nextjs.org/docs/pages/building-your-application/routing/custom-document)ファイルに、次のコードを足します。

```jsx title="pages/_document.js"
import Document, { Html, Head, Main, NextScript } from 'next/document';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>...</Head>
        <body>
          {/* must come before the <Main> element */}
          <InitColorSchemeScript attribute="class" />
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
```

### Gatsby

[`gatsby-ssr.js`](https://www.gatsbyjs.com/docs/reference/config-files/gatsby-ssr/)ファイルにスクリプトを置きます。

```jsx
import * as React from 'react';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export function onRenderBody({ setPreBodyComponents }) {
  setPreBodyComponents([<InitColorSchemeScript attribute="class" />]);
}
```

## 特定の配色を強制する（Forcing a specific color scheme）

アプリケーションの一部で特定の配色を強制するには、コンポーネントやHTMLの要素に直接セレクターを設定します。

次の例では、`div`の中のすべてのコンポーネントが常にダークになります。

<codeblock>

```js class
// if the selector is '.mode-%s'
<div className=".mode-dark">
  <Paper sx={{ p: 2 }}>
    <TextField label="Email" type="email" margin="normal" />
    <TextField label="Password" type="password" margin="normal" />
    <Button>Sign in</Button>
  </Paper>
  {/* other components */}
</div>
```

```js data-attribute
// if the selector is '[data-mode-%s]'
<div data-mode-dark>
  <Paper sx={{ p: 2 }}>
    <TextField label="Email" type="email" margin="normal" />
    <TextField label="Password" type="password" margin="normal" />
    <Button>Sign in</Button>
  </Paper>
  {/* other components */}
</div>
```

</codeblock>

## CSSのcolor-schemeを無効にする（Disabling CSS color scheme）

既定では、`createTheme()`はパレットのモードに応じて[CSSの`color-scheme`プロパティ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme)を付けます。`disableCssColorScheme`を`true`にすると、これを無効にできます。

```js
createTheme({
  cssVariables: { disableCssColorScheme: true },
});
```

生成されるCSSには、`color-scheme`プロパティが入りません。

```diff
 @media (prefers-color-scheme: dark) {
   :root {
-    color-scheme: dark;
     --mui-palette-primary-main: #90caf9;
     ...
   }
 }
```

## 配色を切り替えるときにトランジションを省く（Instant transition between color schemes）

モードを切り替えるときのCSSのトランジションを無効にするには、`disableTransitionOnChange` propを当てます。

```js
<ThemeProvider disableTransitionOnChange />
```

{{"demo": "DisableTransitionOnChange.js"}}

## モードの切り替えでテーマを計算し直させる（Force theme recalculation between modes）

既定では、テーマに`cssVariables: true`を設定していると、ライトとダークのモードを切り替えても`ThemeProvider`は再レンダーしません。

この動きをやめたい場合は、ThemeProviderに`forceThemeRerender` propを使います。

```js
<ThemeProvider forceThemeRerender />
```
