---
title: "テーマのスコープ（Theme scoping）"
original: "Theme scoping"
---

# テーマのスコープ（Theme scoping）

<p class="description">1つのMaterial UIのアプリで、複数のスタイルの仕組みを使う方法を説明します。</p>

:::warning
スタイルのライブラリを2つ以上使うと、プロジェクトが不必要に複雑になることがあります。そうするには、相応の理由が必要です。
:::

[v5.12.0](https://github.com/mui/material-ui/releases/tag/v5.12.0)から、Material UIは、Emotionやstyled-componentsに依存するほかのコンポーネントのライブラリと共存できます。これはテーマのスコープ（theme scoping）の仕組みによるものです。

:::annot
このページの要点
- Material UIのテーマを`THEME_ID`のキーに入れて渡すと、Emotionやstyled-componentsを使うほかのライブラリのテーマと分けて持てます
- Material UIの`ThemeProvider`は、ほかのライブラリのプロバイダーの内側に置きます
- `styled`、`sx` prop、`useTheme`からは、ふだんどおりMaterial UIのテーマを参照できます
- この仕組みはv5.12.0で入りました。Theme UIとChakra UIでの例が載っています
:::

そのためには、次のように、Material UIの`ThemeProvider`を内側のプロバイダーとしてレンダーし、`THEME_ID`を使ってテーマを入れます。

```js
import { ThemeProvider, THEME_ID, createTheme } from '@mui/material/styles';
import { AnotherThemeProvider } from 'another-ui-library';

const materialTheme = createTheme(/* your theme */);

function App() {
  return (
    <AnotherThemeProvider>
      <ThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        {/* components from another library and Material UI */}
      </ThemeProvider>
    </AnotherThemeProvider>
  );
}
```

:::annot
補足：`THEME_ID`は`@mui/material/styles`から書き出されている文字列の定数で、値は`'$$material'`です（根拠：MUI v9.6.0の`@mui/material/styles/identifier.js`）。
:::

Material UIのテーマはほかのライブラリのテーマと分けられるので、`styled`、`sx` prop、`useTheme`などのAPIを使うときは、ふだんどおりMaterial UIのテーマを参照できます。

## 必要なバージョン（Minimum version）

[テーマのスコープ](https://github.com/mui/material-ui/pull/36664)はMaterial UI v5.12.0で入ったので、そのバージョン以上を使っていることを確かめてください。

### Theme UIと使う（Using with Theme UI）

Material UIのテーマのプロバイダーをTheme UIのプロバイダーの下にレンダーし、`materialTheme`を`THEME_ID`のプロパティに割り当てます。

```js
import { ThemeUIProvider } from 'theme-ui';
import { createTheme as materialCreateTheme, THEME_ID } from '@mui/material/styles';

const themeUITheme = {
  fonts: {
    body: 'system-ui, sans-serif',
    heading: '"Avenir Next", sans-serif',
    monospace: 'Menlo, monospace',
  },
  colors: {
    text: '#000',
    background: '#fff',
    primary: '#33e',
  },
};

const materialTheme = materialCreateTheme();

function App() {
  return (
    <ThemeUIProvider theme={themeUITheme}>
      <MaterialThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        Theme UI components and Material UI components
      </MaterialThemeProvider>
    </ThemeUIProvider>
  );
}
```

:::annot
補足：原文のこの例は`MaterialThemeProvider`をimportしていません。次のChakra UIの例と同じく、`@mui/material/styles`の`ThemeProvider`を`ThemeProvider as MaterialThemeProvider`としてimportする必要があります（根拠：公式のTheme scopingのページのChakra UIの例）。
:::

### Chakra UIと使う（Using with Chakra UI）

Material UIのテーマのプロバイダーをChakra UIのプロバイダーの下にレンダーし、`materialTheme`を`THEME_ID`のプロパティに割り当てます。

```js
import { ChakraProvider, extendTheme as chakraExtendTheme } from '@chakra-ui/react';
import {
  ThemeProvider as MaterialThemeProvider,
  createTheme as muiCreateTheme,
  THEME_ID,
} from '@mui/material/styles';

const chakraTheme = chakraExtendTheme();
const materialTheme = muiCreateTheme();

function App() {
  return (
    <ChakraProvider theme={chakraTheme} resetCSS>
      <MaterialThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        Chakra UI components and Material UI components
      </MaterialThemeProvider>
    </ChakraProvider>
  );
}
```
