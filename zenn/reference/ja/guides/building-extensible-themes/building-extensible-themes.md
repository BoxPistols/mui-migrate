---
title: "拡張できるテーマの作り方（Building extensible themes）"
original: "Building extensible themes"
---

# 拡張できるテーマの作り方（Building extensible themes）

<p class="description">Material UIで拡張できるテーマを作る方法を説明します。</p>

:::annot
このページの要点
- ブランドのテーマのファイルから、トークン、コンポーネントの設定、テーマそのものを別々にexportします
- コンポーネントの設定は複数のファイルに分けると、使う側が必要なものだけをimportできます
- アプリのテーマでは、パレットなどのトークンはオブジェクトのスプレッド構文で、コンポーネントの`styleOverrides`は配列の構文で合わせます
- 2つのテーマを深くマージする関数は、最初のレンダーが遅くなるので勧められていません
:::

## はじめに（Introduction）

このガイドでは、Material UIでブランド固有のテーマを作り、それを使う複数のアプリで簡単に拡張やカスタマイズができるようにするための推奨事項を説明します。

## ブランドのテーマ（Branded theme）

ブランド固有のテーマの、信頼できる唯一の元になるものです。色、タイポグラフィ、スペーシングなどを通じて、ブランドの視覚的なアイデンティティを表します。

一般に、次のように、トークン、コンポーネント、ブランドのテーマを1つのファイルからexportすることを勧めます。

```js title="brandedTheme.ts"
import { createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';

export const brandedTokens: ThemeOptions = {
  palette: {
    primary: {
      main: '#000000',
    },
    secondary: {
      main: 'rgb(229, 229, 234)',
    },
  },
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily:
      'var(--font-primary, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif)',
  },
};

export const brandedComponents: ThemeOptions['components'] = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        minWidth: 'unset',
        textTransform: 'capitalize',
        '&:hover': {
          textDecoration: 'underline',
        },
      },
    },
  },
};

const brandedTheme = createTheme({
  ...brandedTokens,
  components: brandedComponents,
});

export default brandedTheme;
```

さらに最適化するなら、ブランドのコンポーネントを複数のファイルに分けられます。そうすると、テーマを使う側は、アプリで必要なものだけをimportできます。

```js title="brandedButtons.ts"
import type { ThemeOptions } from "@mui/material/styles";

export const buttonTheme: ThemeOptions["components"] = {
  MuiButtonBase: {},
  MuiButton: {},
  MuiIconButton: {},
};
```

```js title="brandedTheme.ts"
import { buttonTheme } from './brandedButtons';
// import other branded components as needed

export const brandedTokens: ThemeOptions = {}

export default createTheme({
  ...brandedTokens,
  components: {
    ...buttonTheme,
    // other branded components
  },
});
```

## アプリのテーマ（Application theme）

ブランドのテーマを使う側は、それをアプリでそのまま使うこともできますし、自分の用途に合うように拡張することもできます。ブランドのボタンを例にすると、使う側は次のようにホバーのスタイルをカスタマイズできます。

```js title="appTheme.ts"
import { createTheme } from '@mui/material/styles';
import { brandedTokens, brandedComponents } from './brandedTheme'; // or from an npm package.

const appTheme = createTheme({
  ...brandedTokens,
  palette: {
    ...brandedTokens.palette,
    primary: {
      main: '#1976d2',
    },
  },
  components: {
    ...brandedComponents,
    MuiButton: {
      styleOverrides: {
        root: [
          // Use array syntax to preserve the branded theme styles.
          brandedComponents?.MuiButton?.styleOverrides?.root,
          {
            '&:hover': {
              transform: 'translateY(-2px)',
            },
          },
        ],
      },
    },
  },
});
```

### ブランドのテーマをマージする（Merging branded theme）

ブランドのテーマをアプリのテーマとマージするときは、パレット、タイポグラフィ、shapeのようなトークンにはオブジェクトのスプレッド構文を使うことを勧めます。

コンポーネントには配列の構文を使い、ブランドのテーマにある[バリアント](/material-ui/customization/theme-components/#variants)、状態、疑似クラスのスタイルが残るようにします。

:::warning
ブランドのテーマとアプリのテーマを深くマージするためのJavaScriptの関数やユーティリティは勧めません。

そうすると、アプリの最初のレンダーで性能の負担が増えます。影響の大きさはテーマの大きさによります。
:::

## 全体の例（Full example）

{{"demo": "ExtensibleThemes.js", "defaultCodeOpen": true}}
