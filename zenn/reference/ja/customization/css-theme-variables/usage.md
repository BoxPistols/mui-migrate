---
title: "CSSのテーマ変数の使い方（CSS theme variables - Usage）"
original: "CSS theme variables - Usage"
---

# CSSのテーマ変数の使い方（CSS theme variables - Usage）

<p class="description">CSSのテーマ変数を取り入れる方法を説明します。</p>

:::annot
このページの要点
- `createTheme`に`cssVariables: true`を渡し、`ThemeProvider`で包むと、`:root`に`--mui`で始まるCSS変数が出力されます
- ダークのスタイルは`theme.palette.mode`で切り替えず、`theme.applyStyles()`で書きます
- スタイルの中では`theme.vars`で変数を参照し、テーマの外のCSSからは`var()`で参照します
- 半透明の色は`Channel`の付いたトークンと`/`の区切りで作ります
- TypeScriptで`theme.vars`の型を使うには、`@mui/material/themeCssVarsAugmentation`を読み込みます
:::

## はじめに（Getting started）

CSSのテーマ変数を使うには、`cssVariables: true`を指定してテーマを作り、アプリを`ThemeProvider`で包みます。

レンダーのあと、HTML文書の`:root`のスタイルシートにCSS変数が現れます。既定では、これらの変数は平坦にされ、`--mui`の接頭辞が付きます。

<codeblock>

```jsx JSX
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({ cssVariables: true });

function App() {
  return <ThemeProvider theme={theme}>{/* ...your app */}</ThemeProvider>;
}
```

```css CSS
:root {
  --mui-palette-primary-main: #1976d2;
  --mui-palette-primary-light: #42a5f5;
  --mui-palette-primary-dark: #1565c0;
  --mui-palette-primary-contrastText: #fff;
  /* ...other variables */
}
```

</codeblock>

:::info
実験的な`CssVarsProvider`のAPIを使っている場合は、`ThemeProvider`に置き換えてください。以前`CssVarsProvider`で使えた機能は、すべて`ThemeProvider`で使えるようになりました。
:::

## ライトとダークのモード（Light and dark modes）

[組み込みのダークの配色](/material-ui/customization/dark-mode/#built-in-support)と`cssVariables`を有効にすると、既定のCSSのメディアの`prefers-color-scheme`の方法で、ライトとダークの両方のCSS変数が生成されます。

この方法は、追加の設定なしでサーバーサイドレンダリングで動きます。ただし、スタイルがブラウザのメディアに基づくため、利用者はモードを切り替えられません。

モードを手動で切り替えられるようにしたい場合は、[ダークモードを手動で切り替える](/material-ui/customization/css-theme-variables/configuration/#toggling-dark-mode-manually)ガイドを見てください。

## ダークのスタイルを当てる（Applying dark styles）

ダークモードのスタイルをカスタマイズするには、[`theme.applyStyles()`関数](/material-ui/customization/dark-mode/#styling-in-dark-mode)を使います。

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

:::warning
ライトとダークのスタイルを切り替えるのに`theme.palette.mode`を使わないでください。[意図しないちらつき](/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)が起きます。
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

  :::success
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

:::warning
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

:::warning
[独自の接頭辞](/material-ui/customization/css-theme-variables/configuration/#customizing-variable-prefix)を使っている場合は、既定の`--mui`を置き換えてください。
:::

TypeScriptでは、[パレットのインターフェース](#palette-interfaces)を拡張する必要があります。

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

システムの設定と手動の選択の両方に対応する必要がある場合は、[高度な設定](/material-ui/customization/css-theme-variables/configuration/)を見てください。
