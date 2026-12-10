---
title: "カスタマイズ：CSSテーマ変数（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS theme variables](https://mui.com/material-ui/customization/css-theme-variables/overview/)
- [CSS theme variables - Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)
- [CSS theme variables - Configuration](https://mui.com/material-ui/customization/css-theme-variables/configuration/)
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# CSSのテーマ変数（CSS theme variables）

Material UIでCSSのテーマ変数を採用することについての概要です。

[CSS変数](https://www.w3.org/TR/css-variables-1/)は、主要なブラウザで使える新しい機能で、CSSで変数を宣言し、ほかのプロパティで使い回せます。CSS変数を取り入れると、Material UIでテーマを当てたりカスタマイズしたりする作業がしやすくなります。

:::message
【この本の注釈】このページの要点
- CSSのテーマ変数を使うと、開発者ツールで値の代わりにどのテーマのトークンが使われているかが見えます
- ダークモードでのサーバーサイドレンダリングのちらつきを防げ、`light`と`dark`以外の配色もいくつでも作れます
- サーバーサイドのアプリケーションでは、HTMLが大きくなり、FCPが少し遅くなる一方、ダークモードではTTIが短くなります
- 始め方は「基本の使い方」のページ、設定は「設定」のページにあります
:::

:::message
CSS変数に初めて触れる場合は、先に進む前に、[CSSのカスタムプロパティについてのMDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)を読んでください。
:::

:::message
[Material UIのテーマのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-theming)を使うと、AIのコーディングアシスタントに、CSSのテーマ変数、`theme.vars`、SSRのちらつきの防ぎ方についての情報を一通り渡せます。
:::

## はじめに（Introduction）

CSSのテーマ変数は、Material UIのコンポーネントの中の生の値を置き換えます。ブラウザの開発者ツールで、どのテーマのトークンが値として使われているかが見えるので、開発がしやすくなります。

さらに、これらの変数を使うと、ビルドのときにアプリのスタイルシートにテーマを入れておけるので、アプリ全体がレンダーされる前に、利用者が選んだ設定を当てられます。

## 利点（Advantages）

- [ダークモードでのSSRのちらつき](https://github.com/mui/material-ui/issues/27651)を防げます。
- `light`と`dark`のほかにも、配色をいくつでも作れます。
- 開発者だけでなく、チームのデザイナーにとってもデバッグがしやすくなります。
- Webサイトの配色が、ブラウザのタブの間で自動的にそろいます。
- CSSのテーマ変数はグローバルに使えるので、外部のツールとの統合が簡単になります。
- アプリケーションの特定の部分にダークのスタイルを当てたいときに、テーマを入れ子にする必要が減ります。

## トレードオフ（Trade-offs）

サーバーサイドのアプリケーションでは、考えておくべきトレードオフがいくつかあります。

|                                                              | 既定の方法と比べて | 理由 |
| :----------------------------------------------------------- | :---------------------------- | :------------------------------------------------------------------------------------------------------------- |
| HTMLの大きさ | 大きい | ビルドのときに、ライトとダークの両方のモードのCSS変数を生成するためです。 |
| [First Contentful Paint (FCP)](https://web.dev/articles/fcp) | 長い | HTMLが大きくなるので、内容を表示する前にHTMLをダウンロードする時間が少し長くなります。 |
| [Time to Interactive (TTI)](https://web.dev/articles/tti) | 短い（ダークモードの場合） | ライトとダークのモードの間でスタイルシートを生成し直さないので、JavaScriptのコードを実行する時間がずっと短くなります。 |

:::message alert
性能の指標に影響する要因はとても多いため、上の表の比較は、大きく複雑なアプリケーションには当てはまらないことがあります。
:::

## 次に読むもの（What's next）

- CSSのテーマ変数で新しいプロジェクトを始めるには、[基本の使い方のガイド](#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%E3%81%AE%E4%BD%BF%E3%81%84%E6%96%B9%EF%BC%88css-theme-variables---usage%EF%BC%89)を見てください。
- テーマを当てたりカスタマイズしたりするには、[手順のガイド](#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%E3%81%AE%E8%A8%AD%E5%AE%9A%EF%BC%88css-theme-variables---configuration%EF%BC%89)を見てください。

# CSSのテーマ変数の使い方（CSS theme variables - Usage）

CSSのテーマ変数を取り入れる方法を説明します。

:::message
【この本の注釈】このページの要点
- `createTheme`に`cssVariables: true`を渡し、`ThemeProvider`で包むと、`:root`に`--mui`で始まるCSS変数が出力されます
- ダークのスタイルは`theme.palette.mode`で切り替えず、`theme.applyStyles()`で書きます
- スタイルの中では`theme.vars`で変数を参照し、テーマの外のCSSからは`var()`で参照します
- 半透明の色は`Channel`の付いたトークンと`/`の区切りで作ります
- TypeScriptで`theme.vars`の型を使うには、`@mui/material/themeCssVarsAugmentation`を読み込みます
:::

## はじめに（Getting started）

CSSのテーマ変数を使うには、`cssVariables: true`を指定してテーマを作り、アプリを`ThemeProvider`で包みます。

レンダーのあと、HTML文書の`:root`のスタイルシートにCSS変数が現れます。既定では、これらの変数は平坦にされ、`--mui`の接頭辞が付きます。

```jsx:JSX
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({ cssVariables: true });

function App() {
  return <ThemeProvider theme={theme}>{/* ...your app */}</ThemeProvider>;
}
```

```css:CSS
:root {
  --mui-palette-primary-main: #1976d2;
  --mui-palette-primary-light: #42a5f5;
  --mui-palette-primary-dark: #1565c0;
  --mui-palette-primary-contrastText: #fff;
  /* ...other variables */
}
```

:::message
実験的な`CssVarsProvider`のAPIを使っている場合は、`ThemeProvider`に置き換えてください。以前`CssVarsProvider`で使えた機能は、すべて`ThemeProvider`で使えるようになりました。
:::

## ライトとダークのモード（Light and dark modes）

[組み込みのダークの配色](https://mui.com/material-ui/customization/dark-mode/#built-in-support)と`cssVariables`を有効にすると、既定のCSSのメディアの`prefers-color-scheme`の方法で、ライトとダークの両方のCSS変数が生成されます。

この方法は、追加の設定なしでサーバーサイドレンダリングで動きます。ただし、スタイルがブラウザのメディアに基づくため、利用者はモードを切り替えられません。

モードを手動で切り替えられるようにしたい場合は、[ダークモードを手動で切り替える](#%E3%83%80%E3%83%BC%E3%82%AF%E3%83%A2%E3%83%BC%E3%83%89%E3%82%92%E6%89%8B%E3%81%A7%E5%88%87%E3%82%8A%E6%9B%BF%E3%81%88%E3%82%8B%EF%BC%88toggling-dark-mode-manually%EF%BC%89)ガイドを見てください。

## ダークのスタイルを当てる（Applying dark styles）

ダークモードのスタイルをカスタマイズするには、[`theme.applyStyles()`関数](https://mui.com/material-ui/customization/dark-mode/#styling-in-dark-mode)を使います。

次の例は、ダークモードでのCardコンポーネントのスタイルをカスタマイズする方法を示します。

```js
import Card from '@mui/material/Card';

<Card
  sx={[
    (theme) => ({
      backgroundColor: theme.vars.palette.background.default,
    }),
    (theme) =>
      theme.applyStyles('dark', {
        backgroundColor: theme.vars.palette.grey[900],
      }),
  ]}
/>;
```

:::message alert
ライトとダークのスタイルを切り替えるのに`theme.palette.mode`を使わないでください。[意図しないちらつき](#%E3%82%B5%E3%83%BC%E3%83%90%E3%83%BC%E3%82%B5%E3%82%A4%E3%83%89%E3%83%AC%E3%83%B3%E3%83%80%E3%83%AA%E3%83%B3%E3%82%B0%E3%81%A7%E3%81%AE%E3%81%A1%E3%82%89%E3%81%A4%E3%81%8D%E3%82%92%E9%98%B2%E3%81%90%EF%BC%88preventing-ssr-flickering%EF%BC%89)が起きます。
:::

## テーマ変数を使う（Using theme variables）

CSS変数の機能を有効にすると、テーマに`vars`のノードが加わります。この`vars`のオブジェクトは、シリアライズできるテーマと同じ構造を持ち、それぞれの値がCSS変数に対応します。

- `theme.vars`（推奨）：CSSのテーマ変数を参照するオブジェクトです。

  ```js
  const Button = styled('button')(({ theme }) => ({
    backgroundColor: theme.vars.palette.primary.main, // var(--mui-palette-primary-main)
    color: theme.vars.palette.primary.contrastText, // var(--mui-palette-primary-contrastText)
  }));
  ```

  TypeScriptでは、型は既定では有効になっていません。型を有効にするには、[TypeScriptの設定](#typescript)に従ってください。

  :::message
  コンポーネントを`CssVarsProvider`の外でレンダーする必要がある場合は、テーマのオブジェクトへの代わりの参照を加えてください。

  ```js
  backgroundColor: (theme.vars || theme).palette.primary.main;
  ```

  :::

- ネイティブのCSS：テーマのオブジェクトを参照できない場合、たとえば純粋なCSSファイルでは、[`var()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/var)を直接使えます。

  ```css
  /* external-scope.css */
  .external-section {
    background-color: var(--mui-palette-grey-50);
  }
  ```

## 色のチャンネルのトークン（Color channel tokens）

`cssVariables`を有効にすると、半透明の色を作るためのチャンネルのトークンが自動で生成されます。これらのトークンは、アルファの成分を除いた色空間のチャンネルを、空白で区切って並べたものです。

これらの色には、末尾に`Channel`が付きます。たとえば次のとおりです。

```js
const theme = createTheme({ cssVariables: true });

console.log(theme.palette.primary.mainChannel); // '25 118 210'
// This token is generated from `theme.colorSchemes.light.palette.primary.main`.
```

チャンネルのトークンを使うと、次のように半透明の色を作れます。

```js
const theme = createTheme({
  cssVariables: true,
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'outlined', color: 'primary' },
              style: {
                backgroundColor: `rgba(${theme.vars.palette.primary.mainChannel} / 0.12)`,
              },
            },
          ],
        }),
      },
    },
  },
});
```

:::message alert
区切りにコンマ（`,`）を使わないでください。チャンネルの色は、[透明度](https://www.w3.org/TR/css-color-4/#transparency)を表すのに空白を使うためです。

```js
`rgba(${theme.vars.palette.primary.mainChannel}, 0.12)`, // 🚫 this does not work
`rgba(${theme.vars.palette.primary.mainChannel} / 0.12)`, // ✅ always use `/`
```

:::

## 新しいテーマのトークンを足す（Adding new theme tokens）

テーマの入力にほかのキーと値の組を足すと、それらもCSSのテーマ変数の一部として生成されます。

```js
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        // The best part is that you can refer to the variables wherever you like 🤩
        gradient:
          'linear-gradient(to left, var(--mui-palette-primary-main), var(--mui-palette-primary-dark))',
        border: {
          subtle: 'var(--mui-palette-neutral-200)',
        },
      },
    },
    dark: {
      palette: {
        gradient:
          'linear-gradient(to left, var(--mui-palette-primary-light), var(--mui-palette-primary-main))',
        border: {
          subtle: 'var(--mui-palette-neutral-600)',
        },
      },
    },
  },
});

function App() {
  return <ThemeProvider theme={theme}>...</ThemeProvider>;
}
```

そのあと、`theme.vars`のオブジェクトからこれらの変数を参照できます。

```js
const Divider = styled('hr')(({ theme }) => ({
  height: 1,
  border: '1px solid',
  borderColor: theme.vars.palette.border.subtle,
  backgroundColor: theme.vars.palette.gradient,
}));
```

または、`var()`を使ってCSS変数を直接参照します。

```css
/* global.css */
.external-section {
  background-color: var(--mui-palette-gradient);
}
```

:::message alert
[独自の接頭辞](#%E5%A4%89%E6%95%B0%E3%81%AE%E6%8E%A5%E9%A0%AD%E8%BE%9E%E3%82%92%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%99%E3%82%8B%EF%BC%88customizing-variable-prefix%EF%BC%89)を使っている場合は、既定の`--mui`を置き換えてください。
:::

TypeScriptでは、[パレットのインターフェース](#%E3%83%91%E3%83%AC%E3%83%83%E3%83%88%E3%81%AE%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%95%E3%82%A7%E3%83%BC%E3%82%B9%EF%BC%88palette-interfaces%EF%BC%89)を拡張する必要があります。

## TypeScript

テーマ変数の型は、既定では有効になっていません。型を有効にするには、モジュールの拡張を読み込みます。

```ts
// The import can be in any file that is included in your `tsconfig.json`
import type {} from '@mui/material/themeCssVarsAugmentation';
import { styled } from '@mui/material/styles';

const StyledComponent = styled('button')(({ theme }) => ({
  // ✅ typed-safe
  color: theme.vars.palette.primary.main,
}));
```

### パレットのインターフェース（Palette interfaces）

テーマのパレットに新しいトークンを足すには、`PaletteOptions`と`Palette`のインターフェースを拡張する必要があります。

```ts
declare module '@mui/material/styles' {
  interface PaletteOptions {
    gradient: string;
    border: {
      subtle: string;
    };
  }
  interface Palette {
    gradient: string;
    border: {
      subtle: string;
    };
  }
}
```

## 次のステップ（Next steps）

システムの設定と手動の選択の両方に対応する必要がある場合は、[高度な設定](#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%E3%81%AE%E8%A8%AD%E5%AE%9A%EF%BC%88css-theme-variables---configuration%EF%BC%89)を見てください。

# CSSのテーマ変数の設定（CSS theme variables - Configuration）

Material UIでCSSのテーマ変数を設定するためのガイドです。

:::message
【この本の注釈】このページの要点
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

  ```js:class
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

  ```js:data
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

  ```js:string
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

:::message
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

そのような条件がある場合は、[`theme.applyStyles()`関数](https://mui.com/material-ui/customization/dark-mode/#styling-in-dark-mode)に置き換えます。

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

次に、`media`ではない独自のセレクターを使っている場合は、使っているフレームワークに合わせて[`InitColorSchemeScript`](https://mui.com/material-ui/react-init-color-scheme-script/)コンポーネントを足します。

:::message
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

```jsx:app/layout.js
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

:::message alert
`<html>`タグに`suppressHydrationWarning`を足さないと、`InitColorSchemeScript`がその要素を書き換えるため、`"Extra attributes from the server"`という警告が出ます。
:::

### Next.jsのPages Router（Next.js Pages Router）

独自の[`pages/_document.js`](https://nextjs.org/docs/pages/building-your-application/routing/custom-document)ファイルに、次のコードを足します。

```jsx:pages/_document.js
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

```js:class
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

```js:data-attribute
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

デモ「DisableTransitionOnChange」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/configuration/#instant-transition-between-color-schemes)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="MuiInputBase-root x9"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" class="MuiSelect-select x0">System</div><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xb"><legend class="xc"><span aria-hidden="true">​</span></legend></fieldset></div><label class="x2"><span class="x3"><span class="x4"><input role="switch" class="MuiSwitch-input x5" type="checkbox" style=""><span class="x6"></span></span><span class="x7"></span></span><span class="x8">Disable transition</span></label></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrack:0.38;color-scheme:light}:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrack:0.3;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;flex-direction:column;width:100%;border-radius:4px;padding:calc(2 * var(--mui-spacing));gap:calc(2 * var(--mui-spacing));display:flex;justify-content:center;align-items:center;background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary)}.x2,.x4,.x3{display:inline-flex}.x2,.x4{align-items:center}.x2{vertical-align:middle;margin-left:-11px;margin-right:16px}.x4{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x3{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x5{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x6{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x7{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius);min-width:120px}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.xb{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xc{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4 .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.x7{box-sizing:border-box;border:1px solid ButtonBorder}}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where(.demo-disable-transition-dark) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

:::details DisableTransitionOnChange.tsx（コード、71行）
```tsx:DisableTransitionOnChange.tsx
import * as React from 'react';
import { createTheme, ThemeProvider, useColorScheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import Select from '@mui/material/Select';
import FormControlLabel from '@mui/material/FormControlLabel';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: '.demo-disable-transition-%s',
  },
  colorSchemes: { dark: true },
});

function ModeSwitcher() {
  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }
  return (
    <Select
      value={mode}
      onChange={(event) =>
        setMode(event.target.value as 'system' | 'light' | 'dark')
      }
      sx={{ minWidth: 120 }}
    >
      <MenuItem value="system">System</MenuItem>
      <MenuItem value="light">Light</MenuItem>
      <MenuItem value="dark">Dark</MenuItem>
    </Select>
  );
}

export default function DisableTransitionOnChange() {
  const [disableTransition, setDisableTransition] = React.useState(false);
  return (
    <ThemeProvider
      theme={theme}
      disableNestedContext
      disableTransitionOnChange={disableTransition}
    >
      <Stack
        sx={{
          width: '100%',
          borderRadius: '4px',
          p: 2,
          gap: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: 'background.default',
          color: 'text.primary',
          transition: '1s',
        }}
      >
        <ModeSwitcher />
        <FormControlLabel
          control={
            <Switch
              checked={disableTransition}
              onChange={(event) => setDisableTransition(event.target.checked)}
            />
          }
          label="Disable transition"
        />
      </Stack>
    </ThemeProvider>
  );
}
```
:::

## モードの切り替えでテーマを計算し直させる（Force theme recalculation between modes）

既定では、テーマに`cssVariables: true`を設定していると、ライトとダークのモードを切り替えても`ThemeProvider`は再レンダーしません。

この動きをやめたい場合は、ThemeProviderに`forceThemeRerender` propを使います。

```js
<ThemeProvider forceThemeRerender />
```

# CSSのテーマ変数とネイティブの色（CSS theme variables - Native color）

CSSのテーマ変数でネイティブの色を使う方法を説明します。

:::message
【この本の注釈】このページの要点
- `cssVariables`に`nativeColor: true`を設定すると、色の計算をJavaScriptではなくCSSの`color-mix()`と相対カラー構文で行います
- パレットに`oklch`・`oklab`・`display-p3`の色や、`var(--colors-brand-primary)`のようなCSS変数をそのまま渡せます
- `theme.alpha()`・`theme.lighten()`・`theme.darken()`と`theme.palette.getContrastText()`も、CSSの色の関数を使うようになります
- 新しいブラウザでしか動かず、JavaScriptで計算した色と完全には一致しないことがあります
:::

:::message alert
この機能は新しいブラウザでしか動きません。使う前に[ブラウザの対応状況](https://caniuse.com/css-relative-colors)を確かめてください。
:::

## 利点（Benefits）

- 色を操作するのにJavaScriptを使う必要がありません。
- `oklch`、`oklab`、`display-p3`のような新しい色空間に対応しています。
- 外部のCSS変数を色の別名として使えます。
- mainの色から、コントラストのとれた文字の色を自動で計算します。

## 使い方（Usage）

テーマのオプションで、`cssVariables`に`nativeColor: true`を設定します。Material UIは、JavaScriptで色を操作する代わりに、CSSのcolor-mixと相対カラー構文を使うようになります。

:::message
下のデモを開発者ツールで調べて、色のトークンの計算された値を確かめてみてください。
:::

```js
const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
});
```

デモ「NativeCssColors」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#usage)）

```html-embed
<div class="mui-demo"><div class="x2" style="--Paper-shadow: var(--nativeColor-shadows-1); --Paper-overlay: var(--nativeColor-overlays-1);"><div class="x3"><div class="x4" role="alert" style="--Paper-shadow: var(--nativeColor-shadows-0); --Paper-overlay: var(--nativeColor-overlays-0);"><div class="MuiAlert-icon x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x7">This theme uses the <code>oklch</code> color space.</div></div></div><div class="x8"><span class="x0" role="button" style="text-align: center;">Submit</span><span class="x1" role="button" style="text-align: center;">Cancel</span></div></div></div><style>:root{--nativeColor-shape-borderRadius:4px;--nativeColor-shadows-0:none;--nativeColor-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--nativeColor-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-mui-color-scheme="light"]{--nativeColor-palette-primary-main:#1976d2;--nativeColor-palette-primary-contrastText:oklch(from #1976d2 var(--__l) 0 h / var(--__a));--nativeColor-palette-info-main:#0288d1;--nativeColor-palette-info-light:#03a9f4;--nativeColor-palette-text-primary:rgba(0,0,0,0.87);--nativeColor-palette-background-paper:#fff;--nativeColor-palette-Alert-infoColor:color-mix(in oklch,var(--nativeColor-palette-info-light),#000 60%);--nativeColor-palette-Alert-infoStandardBg:color-mix(in oklch,var(--nativeColor-palette-info-light),#fff 90%);--nativeColor-palette-Alert-infoIconColor:var(--nativeColor-palette-info-main,#0288d1);color-scheme:light}[data-mui-color-scheme="dark"]{--nativeColor-palette-primary-main:#90caf9;--nativeColor-palette-primary-contrastText:oklch(from #90caf9 var(--__l) 0 h / var(--__a));--nativeColor-palette-info-main:#29b6f6;--nativeColor-palette-info-light:#4fc3f7;--nativeColor-palette-text-primary:#fff;--nativeColor-palette-background-paper:#121212;--nativeColor-palette-Alert-infoColor:color-mix(in oklch,var(--nativeColor-palette-info-light),#fff 60%);--nativeColor-palette-Alert-infoStandardBg:color-mix(in oklch,var(--nativeColor-palette-info-light),#000 90%);--nativeColor-palette-Alert-infoIconColor:var(--nativeColor-palette-info-main,#29b6f6);--nativeColor-overlays-0:none;--nativeColor-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}:root{--__l-threshold:0.7;--__l:clamp(0,(l / var(--__l-threshold) - 1) * -infinity,1);--__a:clamp(0.87,(l / var(--__l-threshold) - 1) * -infinity,1)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:var(--nativeColor-palette-primary-main);--variant-outlinedBorder:oklch(from var(--nativeColor-palette-primary-main) l c h / 0.5);--variant-containedColor:var(--nativeColor-palette-primary-contrastText);--variant-containedBg:var(--nativeColor-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:var(--nativeColor-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--nativeColor-shadows-2)}.x1{border-radius:var(--nativeColor-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x4{background-color:var(--nativeColor-palette-background-paper);color:var(--nativeColor-palette-text-primary);border-radius:var(--nativeColor-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.x2{overflow:hidden}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--nativeColor-palette-Alert-infoColor);background-color:var(--nativeColor-palette-Alert-infoStandardBg)}.x3{padding:16px}.x5{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x7{padding:8px 0;min-width:0;overflow:auto}.x8{display:flex;align-items:center;padding:8px;justify-content:flex-end}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3:last-child{padding-bottom:24px}.x4 .MuiAlert-icon{color:var(--nativeColor-palette-Alert-infoIconColor)}.x8>:not(style)~:not(style){margin-left:8px}</style>
```

```tsx:NativeCssColors.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'nativeColor', // This is for the demo only, you don't need to set this to use the feature
    colorSchemeSelector: 'data-mui-color-scheme',
  },
  colorSchemes: {
    light: true,
    dark: true,
  },
});

export default function NativeCssColors() {
  return (
    <ThemeProvider theme={theme}>
      <Card>
        <CardContent>
          <Alert severity="info">
            This theme uses the <code>oklch</code> color space.
          </Alert>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button variant="contained" color="primary">
            Submit
          </Button>
          <Button variant="outlined" color="primary">
            Cancel
          </Button>
        </CardActions>
      </Card>
    </ThemeProvider>
  );
}
```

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
