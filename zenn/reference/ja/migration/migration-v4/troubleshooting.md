---
title: "トラブルシューティング（Troubleshooting）"
original: "Troubleshooting"
---

# トラブルシューティング（Troubleshooting）

<p class="description">この文書では、Material UIをv4からv5へ移行するときに出会う、既知の問題とよくある問題を扱います。</p>

:::annot
このページの要点
- 移行後にスタイルが崩れる場合は、`StyledEngineProvider`の設定と、依存関係に`@material-ui/core`が残っていないかを確かめます
- Storybook v6.xでは、webpackの設定とプレビューの設定を直して、最新のEmotionを使うようにします
- `makeStyles`の型のエラーは、`@mui/styles`の`DefaultTheme`をコアの`Theme`で拡張して直します
- `useStyles`や`withStyles`を`<ThemeProvider>`の外で呼ぶと、テーマが空のためにエラーになります
:::

## Material UI v5への移行（Material UI v5 migration）

1. [はじめに](/material-ui/migration/migration-v4/)
2. [破壊的変更その1：スタイルとテーマ](/material-ui/migration/v5-style-changes/)
3. [破壊的変更その2：コンポーネント](/material-ui/migration/v5-component-changes/)
4. [JSSからの移行](/material-ui/migration/migrating-from-jss/)
5. トラブルシューティング（このページ）

## v5への移行後にスタイルが崩れる（Styles broken after migrating to v5）

移行の手順をすべて終えたあとにコンポーネントのスタイルが崩れる理由は、2つあります。

まず、[スタイルのライブラリ](/material-ui/migration/v5-style-changes/#style-library)の節に示すとおりに、`StyledEngineProvider`を正しく設定しているかを確かめてください。

`StyledEngineProvider`をすでにアプリの最上位で使っていて、それでもスタイルが崩れる場合は、アプリにまだ`@material-ui/core`が残っている可能性があります。

これは、アプリのほかの依存関係がまだMaterial UI v4に頼っていることが原因で起きることがあります。

確かめるには、`npm ls @material-ui/core`（または`yarn why @material-ui/core`）を実行してください。プロジェクトにそのような依存関係がある場合は、次のような一覧が表示されます。

```bash
$ npm ls @material-ui/core
project@0.1.0 /path/to/project
└─┬  @mui/x-data-grid@4.0.0
  └── @material-ui/core@4.12.3
```

上の出力は、`@material-ui/core`が`@mui/x-data-grid`の依存関係であることを示しています。

この例では、`@mui/x-data-grid`のバージョンを[v5](https://www.npmjs.com/package/@mui/x-data-grid)に上げ、代わりに`@mui/material`に依存するようにする必要があります。

## StorybookとEmotion（Storybook and Emotion）

プロジェクトでStorybook v6.xを使っている場合は、最新のバージョンのEmotionを使うように、`.storybook/main.js`のwebpackの設定を直す必要があります。

```js
// .storybook/main.js

const path = require('path');
const toPath = (filePath) => path.join(process.cwd(), filePath);

module.exports = {
  webpackFinal: async (config) => {
    return {
      ...config,
      resolve: {
        ...config.resolve,
        alias: {
          ...config.resolve.alias,
          '@emotion/core': toPath('node_modules/@emotion/react'),
          'emotion-theming': toPath('node_modules/@emotion/react'),
        },
      },
    };
  },
};
```

次に、StorybookのDocsのタブに空のページが表示されないように、`.storybook/preview.js`を直します。

```js
// .storybook/preview.js

import { ThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as Emotion10ThemeProvider } from 'emotion-theming';

const defaultTheme = createTheme(); // or your custom theme

const withThemeProvider = (Story, context) => {
  return (
    <Emotion10ThemeProvider theme={defaultTheme}>
      <ThemeProvider theme={defaultTheme}>
        <Story {...context} />
      </ThemeProvider>
    </Emotion10ThemeProvider>
  );
};

export const decorators = [withThemeProvider];

// ...other storybook exports
```

:::info

この方法は、次のバージョンで確かめられています。

```json
{
  "@storybook/react": "6.3.8",
  "@storybook/addon-docs": "6.3.8",
  "@emotion/react": "11.4.1",
  "@emotion/styled": "11.3.0",
  "@mui/material": "5.0.2"
}
```

これは回避策なので、違うバージョンを使っている場合は状況に合わないことがあります。

詳しくは、次のGitHubのissueを参照してください。

- https://github.com/storybookjs/storybook/issues/16099
- https://github.com/mui/material-ui/issues/24282#issuecomment-796755133

  :::

## nullのscrollTopを読めない（Cannot read property scrollTop of null）

このエラーは、DOMノードが無いために、`Fade`、`Grow`、`Slide`、`Zoom`のコンポーネントで起きます。

自作のコンポーネントでは、子が`ref`をDOMに渡すようにしてください。

```jsx
// Ex. 1-1 ❌ This will cause an error because the Fragment is not a DOM node:
<Fade in>
  <React.Fragment>
    <CustomComponent />
  </React.Fragment>
</Fade>
```

```jsx
// Ex. 1-2 ✅ Add a DOM node such as this div:
<Fade in>
  <div>
    <CustomComponent />
  </div>
</Fade>
```

```jsx
// Ex. 2-1 ❌ This will cause an error because `CustomComponent` does not forward `ref` to the DOM:
function CustomComponent() {
  return <div>...</div>;
}

<Fade in>
  <CustomComponent />
</Fade>;
```

```jsx
// Ex. 2-2 ✅ Add `React.forwardRef` to forward `ref` to the DOM:
const CustomComponent = React.forwardRef(function CustomComponent(props, ref) {
  return (
    <div ref={ref}>
      ...
    </div>
  )
})

<Fade in>
  <CustomComponent />
</Fade>
```

詳しくは、GitHubの[このissue](https://github.com/mui/material-ui/issues/27154)を参照してください。

:::annot
補足：v9.6.0のドキュメントでは、トランジションの子が`ref`を受け取ってDOMノードに渡す必要があることを、トランジションのページの「子の要件」の節でも説明しています（根拠：公式のTransitionsのページ）。
:::

## 型のエラー：paletteやspacingがDefaultThemeに無い（[Types] Property "palette", "spacing" does not exist on type 'DefaultTheme'）

このエラーは、`makeStyles`が`@mui/styles`パッケージからエクスポートされるようになったために起きます。このパッケージは、コアのパッケージの`Theme`を知りません。

直すには、`@mui/styles`の`DefaultTheme`（空のオブジェクト）を、コアの`Theme`で拡張する必要があります。

モジュールの拡張（module augmentation）については、[TypeScriptの公式のドキュメント](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation)で詳しく読めます。

### TypeScript

テーマのファイルに、次のコードを足してください。

```ts
// it could be your App.tsx file or theme file that is included in your tsconfig.json
import { Theme } from '@mui/material/styles';

declare module '@mui/styles/defaultTheme' {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface (remove this line if you don't have the rule enabled)
  interface DefaultTheme extends Theme {}
}
```

### JavaScript

VS Codeのように`d.ts`ファイルから型を推論できるIDEを使っている場合は、`src`フォルダに`index.d.ts`を作り、次のコードを足してください。

```js
// index.d.ts
declare module '@mui/private-theming' {
  import type { Theme } from '@mui/material/styles';

  interface DefaultTheme extends Theme {}
}
```

## Jestでの構文エラー：予期しないexport（[Jest] SyntaxError: Unexpected token 'export'）

`@mui/material/colors/red`は、v1.0.0から非公開のものとして扱われています。このエラーを直すには、インポートを置き換える必要があります。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/27296)を参照してください。

プロジェクトのすべてのインポートを直すには、次のcodemodを使うことを勧めます。

```bash
npx @mui/codemod@latest v5.0.0/optimal-imports <path>
```

手で直す場合は次のようにします。

```diff
-import red from '@mui/material/colors/red';
+import { red } from '@mui/material/colors';
```

## makeStylesでundefinedのdrawerを読めない（makeStyles - TypeError: Cannot read property 'drawer' of undefined）

このエラーは、次の例のように、`<ThemeProvider>`の範囲の外で`useStyles`や`withStyles`を呼んだときに起きます。

```js
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import makeStyles from '@mui/styles/makeStyles';
import Card from '@mui/material/Card';
import CssBaseline from '@mui/material/CssBaseline';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
}));

const theme = createTheme();

function App() {
  const classes = useStyles(); // ❌ called outside of ThemeProvider
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Card className={classes.root}>...</Card>
    </ThemeProvider>
  );
}

export default App;
```

`useStyles`を別のコンポーネントの中に移し、`<ThemeProvider>`の下で呼ばれるようにすると直ります。

```js
// ...imports

function AppContent(props) {
  const classes = useStyles(); // ✅ This is safe because it is called inside ThemeProvider
  return <Card className={classes.root}>...</Card>;
}

function App(props) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppContent {...props} />
    </ThemeProvider>
  );
}

export default App;
```

## undefinedのpxToRemを読めない（TypeError: Cannot read properties of undefined (reading 'pxToRem')）

このエラーは、空のテーマにアクセスしようとしたために起きます。

次の点に対応しているかを確かめてください。

1. `styled`は、`@mui/material/styles`からだけインポートしてください（単独の`@mui/system`を使っていない場合）。

```js
import { styled } from '@mui/material/styles';
```

2. `useStyles`は`<ThemeProvider>`の外では呼べません。この問題を直すには、[この節の手順](#makestyles-typeerror-cannot-read-property-drawer-of-undefined)に従ってください。

詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/28496)を参照してください。

## まだ問題が残る場合（Still having problems?）

ここで扱っていない問題に当たった場合は、「[Migration] Summary of your issue」の形の題で[GitHubのissueを作って](https://github.com/mui/material-ui/issues/new/choose)ください。
