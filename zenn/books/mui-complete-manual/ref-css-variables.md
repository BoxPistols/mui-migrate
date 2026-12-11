---
title: "カスタマイズ：CSSテーマ変数"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS theme variables](https://mui.com/material-ui/customization/css-theme-variables/overview/)
- [CSS theme variables - Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)
- [CSS theme variables - Configuration](https://mui.com/material-ui/customization/css-theme-variables/configuration/)
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

![デモ「DisableTransitionOnChange」の画面](/images/mui-complete-manual/customization/css-theme-variables/DisableTransitionOnChange.png =700x)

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

![デモ「NativeCssColors」の画面](/images/mui-complete-manual/customization/css-theme-variables/NativeCssColors.png =700x)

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

デモ「ModernColorSpaces」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#modern-color-spaces)）

![デモ「ModernColorSpaces」の画面](/images/mui-complete-manual/customization/css-theme-variables/ModernColorSpaces.png =700x)

:::details ModernColorSpaces.tsx（コード、64行）
```tsx:ModernColorSpaces.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

export default function ModernColorSpaces() {
  const colorSpaces = [
    'color(display-p3 0.7 0.5 0)', // Mud
    'oklch(0.62 0.25 29)', // Orange
    'oklab(0.59 0.1 -0.14)', // Purple
    'hsl(141, 70%, 48%)', // Green
    'rgb(25, 118, 210)', // Blue
  ];

  const [selectedColor, setSelectedColor] = React.useState(colorSpaces[0]);

  const theme = React.useMemo(
    () =>
      createTheme({
        cssVariables: {
          nativeColor: true,
          cssVarPrefix: 'modern-color-spaces',
        },
        palette: {
          primary: {
            main: selectedColor,
          },
        },
      }),
    [selectedColor],
  );

  return (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
      <FormControl>
        <FormLabel>Main color</FormLabel>
        <RadioGroup
          value={selectedColor}
          onChange={(event) => setSelectedColor(event.target.value)}
        >
          {colorSpaces.map((value) => (
            <FormControlLabel
              key={value}
              value={value}
              control={<Radio />}
              label={value}
            />
          ))}
        </RadioGroup>
      </FormControl>

      <ThemeProvider theme={theme}>
        <Button variant="contained" size="large">
          Button
        </Button>
      </ThemeProvider>
    </Box>
  );
}
```
:::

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

デモ「AliasColorVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#aliasing-color-variables)）

![デモ「AliasColorVariables」の画面](/images/mui-complete-manual/customization/css-theme-variables/AliasColorVariables.png =700x)

```tsx
{/* This is just a demo to replicate the global CSS file */}
<GlobalStyles
  styles={{
    ':root': {
      '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
    },
  }}
/>

{/* Your App */}
<ThemeProvider theme={theme}>
  <Box sx={{ p: 2 }}>
    <Button variant="contained">Branded Button</Button>
  </Box>
</ThemeProvider>
```

:::details AliasColorVariables.tsx（コードの全体、38行）
```tsx:AliasColorVariables.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'alias', // This is for the demo only, you don't need to set this to use the feature
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});

export default function AliasColorVariables() {
  return (
    <div>
      {/* This is just a demo to replicate the global CSS file */}
      <GlobalStyles
        styles={{
          ':root': {
            '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
          },
        }}
      />

      {/* Your App */}
      <ThemeProvider theme={theme}>
        <Box sx={{ p: 2 }}>
          <Button variant="contained">Branded Button</Button>
        </Box>
      </ThemeProvider>
    </div>
  );
}
```
:::

## テーマの色の関数（Theme color functions）

テーマのオブジェクトには、`alpha()`、`lighten()`、`darken()`という色のユーティリティがあります。

ネイティブの色を有効にすると、これらの関数は、JavaScriptで色を操作する代わりに、CSSの`color-mix()`と相対カラー構文を使います。

デモ「ThemeColorFunctions」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#theme-color-functions)）

![デモ「ThemeColorFunctions」の画面](/images/mui-complete-manual/customization/css-theme-variables/ThemeColorFunctions.png =700x)

:::details ThemeColorFunctions.tsx（コード、137行）
```tsx:ThemeColorFunctions.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { blue, purple, red, green, orange, brown } from '@mui/material/colors';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    // This is for the demo only, you don't need to set this to use the feature
    cssVarPrefix: 'demo',
    colorSchemeSelector: 'data',
  },
  colorSchemes: {
    light: true,
    dark: true,
  },
});

const colorSwatches = [
  { color: blue[500] },
  { color: purple[500] },
  { color: red[500] },
  { color: brown[600] },
  { color: green[600] },
  { color: orange[500] },
];

function ColorDisplay({ color }: { color: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          width: 48,
          height: 48,
          bgcolor: color,
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
        }}
      />
      <Typography
        variant="caption"
        sx={{
          color: 'text.secondary',
          fontFamily: 'monospace',
          wordBreak: 'break-all',
        }}
      >
        {color}
      </Typography>
    </Box>
  );
}

export default function ThemeColorFunctions() {
  const [selectedColor, setSelectedColor] = React.useState(colorSwatches[0]);

  const colorValues = {
    alpha: theme.alpha(selectedColor.color, 0.5),
    lighten: theme.lighten(selectedColor.color, 0.5),
    darken: theme.darken(selectedColor.color, 0.5),
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          {colorSwatches.map((swatch) => {
            const isSelected = selectedColor.color === swatch.color;
            return (
              <Button
                key={swatch.color}
                variant={isSelected ? 'contained' : 'outlined'}
                onClick={() => setSelectedColor(swatch)}
                sx={(t) => ({
                  width: 56,
                  height: 56,
                  minWidth: 56,
                  p: 0,
                  fontSize: '0.625rem',
                  fontFamily: 'monospace',
                  borderColor: isSelected ? 'transparent' : swatch.color,
                  bgcolor: isSelected ? swatch.color : 'transparent',
                  color: isSelected
                    ? t.palette.getContrastText(swatch.color)
                    : swatch.color,
                })}
              >
                {swatch.color}
              </Button>
            );
          })}
        </Box>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.alpha(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.alpha} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.lighten(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.lighten} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.darken(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.darken} />
          </div>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
テーマの色の関数には後方互換性があります。ネイティブの色を有効にしていない場合は、JavaScriptで色を操作する方法に戻ります。
:::

## コントラストの色の関数（Contrast color function）

`theme.palette.getContrastText()`関数は、コントラストのとれた色を返します。下のデモは、`theme.palette.getContrastText()`関数の結果を示しています。この関数は、選んだ背景をもとに文字の色を返します。

デモ「ContrastTextDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#contrast-color-function)）

![デモ「ContrastTextDemo」の画面](/images/mui-complete-manual/customization/css-theme-variables/ContrastTextDemo.png =700x)

:::details ContrastTextDemo.tsx（コード、122行）
```tsx:ContrastTextDemo.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'contrast', // This is for the demo only, you don't need to set this to use the feature
  },
});

export default function ContrastTextDemo() {
  const [lightness, setLightness] = React.useState(0.65);
  const [chroma, setChroma] = React.useState(0.3);
  const [hue, setHue] = React.useState(29);

  // Create OKLCH color from slider values
  const backgroundColor = `oklch(${lightness} ${chroma} ${hue})`;

  // Get contrast text using theme function
  const contrastText = theme.palette.getContrastText(backgroundColor);

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          p: 2,
          display: 'flex',
          gap: 5,
          alignItems: 'flex-start',
          justifyContent: 'center',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        {/* Live Preview Square */}
        <Box
          sx={{
            mt: 2,
            width: 200,
            height: 200,
            bgcolor: backgroundColor,
            color: contrastText,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'divider',
            flexShrink: 0,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            {backgroundColor}
          </Typography>
        </Box>
        {/* Sliders */}
        <Box sx={{ flex: '1 1 300px', maxWidth: 400 }}>
          <Typography variant="h6" gutterBottom>
            OKLCH
          </Typography>
          <div>
            <Typography variant="body2" gutterBottom>
              Lightness: {lightness}
            </Typography>
            <Slider
              value={lightness}
              onChange={(_, value) => setLightness(value)}
              min={0}
              max={1}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Chroma: {chroma}
            </Typography>
            <Slider
              value={chroma}
              onChange={(_, value) => setChroma(value)}
              min={0}
              max={0.4}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Hue: {hue}°
            </Typography>
            <Slider
              value={hue}
              onChange={(_, value) => setHue(value)}
              min={0}
              max={360}
              step={1}
              valueLabelDisplay="auto"
            />
          </div>
        </Box>
        <Box
          sx={{
            p: 2,
            display: 'flex',
            gap: 3,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            <b>Text color:</b> {contrastText}
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
CSS変数の`--__l`と`--__a`は、Material UIがグローバルに設定する内部の変数です。

使っている計算式について詳しくは、[Lea Verouによる色のコントラストについての記事](https://lea.verou.me/blog/2024/contrast-color/)を見てください。
:::

## 注意点（Caveats）

- CSSとJavaScriptではコントラストの計算方法が違うため、CSSで得られる色が、置き換え前のJavaScriptで得られる色と完全には一致しないことがあります。
- 将来、ブラウザの対応が進んだら、相対カラー構文によるコントラストの計算は、ネイティブの[CSSの`contrast-color()`関数](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color)に置き換わる予定です。
- 相対カラー構文によるコントラストの計算では、内部で色空間が自動的に`oklch`に設定されます。いまはこれを変えられませんが、変える必要がある用途があれば[issueを作成](https://github.com/mui/material-ui/issues/new/)してください。
