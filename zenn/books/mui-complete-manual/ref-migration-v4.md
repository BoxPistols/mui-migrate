---
title: "移行：v4からv5へ"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Migrating to v5: getting started](https://mui.com/material-ui/migration/migration-v4/)
- [Troubleshooting](https://mui.com/material-ui/migration/troubleshooting/)
:::

# v5への移行：はじめに（Migrating to v5: getting started）

このガイドでは、Material UIをv4からv5へ移行する方法と、移行する理由を説明します。

:::message
【この本の注釈】このページの要点
- v4からv5への移行の手引きは5つの文書に分かれていて、このページはその1つめです
- 先にReactを17.0.0以上、TypeScriptを3.5以上に上げ、アプリの根元に`ThemeProvider`を置いてから、v5のパッケージを入れます
- パッケージの名前は`@material-ui/*`から`@mui/*`に変わり、Emotionのパッケージをpeer dependencyとして足します
- codemodの`preset-safe`で大半の変更を自動で直し、残りの破壊的変更は手で直します
:::

## Material UI v5への移行（Material UI v5 migration）

1. はじめに（このページ）
2. [破壊的変更その1：スタイルとテーマ](https://mui.com/material-ui/migration/v5-style-changes/)
3. [破壊的変更その2：コンポーネント](https://mui.com/material-ui/migration/v5-component-changes/)
4. [JSSからの移行](https://mui.com/material-ui/migration/migrating-from-jss/)
5. [トラブルシューティング](#%E3%83%88%E3%83%A9%E3%83%96%E3%83%AB%E3%82%B7%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%EF%BC%88troubleshooting%EF%BC%89)

## はじめに（Introduction）

これは、アプリのMaterial UIをv4からv5に上げる手順を案内する、いくつかに分かれた文書の1つめです。

効率よく進めるために、[codemod](#codemod%E3%82%92%E5%AE%9F%E8%A1%8C%E3%81%99%E3%82%8B%EF%BC%88run-codemods%EF%BC%89)を実行することを強く勧めます。codemodは、v5で入った[破壊的変更](#%E7%A0%B4%E5%A3%8A%E7%9A%84%E5%A4%89%E6%9B%B4%E3%81%AB%E5%AF%BE%E5%BF%9C%E3%81%99%E3%82%8B%EF%BC%88address-breaking-changes%EF%BC%89)の多くを自動で直します。

v5での最も大きな変更の1つは、既定のスタイルの仕組みがJSSから[Emotion](https://emotion.sh/docs/introduction)に置き換わったことです。

v5に移行したあとも、コンポーネントへの上書きを足すのにJSS（たとえば`makeStyles`、`withStyles`）を使い続けられます。v5へのアップグレードのほかの作業を終えたら、新しいスタイルエンジンへ少しずつ移ることを勧めます。

その手順は[JSSからの移行](https://mui.com/material-ui/migration/migrating-from-jss/)で扱っています。

:::message
古いバージョンのドキュメントを見返したい場合は、[v4のドキュメント](https://v4.mui.com/)を参照してください。
:::

:::message

Next.jsを使っていて、EmotionとJSSの両方でSSRが動くように設定する方法がわからない場合は、この[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-nextjs-ts-v4-v5-migration)を参照してください。
:::

## 移行する理由（Why you should migrate）

Material UI v5には、v4からの多くの不具合の修正と改善が入っています。

改善の中で最も大きいのは新しいスタイルエンジンです。動的なスタイルの性能が大きく上がり、開発の体験もよくなります。

また、React 18に完全に対応しているのはv5だけなので、Reactの最新の機能を使うには移行が必要です。

詳しくは、[Material UI v5のリリースについてのブログの記事](https://mui.com/blog/mui-core-v5/)を参照してください。

:::message
移行を滞りなく進めるために、作業しながら小さな単位でコミットしてください。

途中で問題に当たった場合は、[トラブルシューティング](#%E3%83%88%E3%83%A9%E3%83%96%E3%83%AB%E3%82%B7%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%EF%BC%88troubleshooting%EF%BC%89)の文書を確かめてください。

そこで扱っていない問題は、「[Migration] Summary of your issue」の形の題で[issueを作って](https://github.com/mui/material-ui/issues/new/choose)ください。
:::

## 対応するブラウザとNodeのバージョン（Supported browsers and Node versions）

v5では、既定のバンドルの対象が変わりました。

正確なバージョンは、リリースの時点でbrowserslistのクエリ`"> 0.5%, last 2 versions, Firefox ESR, not dead, not IE 11, maintained node versions"`から決めて固定します。

既定のバンドルが対応する最も古いバージョンは次のとおりです。

- Node 12（8から引き上げ）
- Chrome 90（49から引き上げ）
- Edge 91（14から引き上げ）
- Firefox 78（52から引き上げ）
- Safari 14（macOS）と12.5（iOS）（10から引き上げ）
- ほか（[.browserslistrc（`stable`の項目）](https://github.com/mui/material-ui/blob/v5.0.0/.browserslistrc#L11)を参照）

Material UIはIE 11に対応しなくなりました。IE 11に対応する必要がある場合は、[レガシーバンドル](https://v5.mui.com/material-ui/guides/minimizing-bundle-size/#legacy-bundle)を参照してください。

## ReactとTypeScriptのバージョンを上げる（Update React & TypeScript version）

### Reactを上げる（Update React）

対応するReactの最も古いバージョンが、v16.8.0からv17.0.0に上がりました。

17.0.0より古いReactを使っている場合は、パッケージを少なくともMaterial UIはv4.11.2、Reactはv17.0.0に上げてください。

```bash:npm
npm install @material-ui/core@^4.11.2 react@^17.0.0
```

```bash:yarn
yarn upgrade @material-ui/core@^4.11.2 react@^17.0.0
```

### TypeScriptを上げる（Update TypeScript）

対応するTypeScriptの最も古いバージョンが、v3.2からv3.5に上がりました。

:::message
[DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped)がリリースする型（npmの`@types`の名前空間に公開されているパッケージ）に合わせるようにしています。

Material UIのマイナーバージョンで、対応する最も古いバージョンを変えることはしません。ただし、一般に、DefinitelyTypedが対応する最も古いバージョンより古いTypeScriptは使わないことを勧めます。
:::

プロジェクトに次のパッケージがある場合は、それらも上げる必要があります。

- `react-scripts`
- `@types/react`
- `@types/react-dom`

:::message alert
アプリがまだエラーなしで動くことを確かめ、次の手順に進む前に変更をコミットしてください。
:::

## `ThemeProvider`を置く（Set up `ThemeProvider`）

v5に上げる前に、既定のテーマを使っている場合でも、アプリの根元とテストに`ThemeProvider`が置かれていること、そして`useStyles`が`ThemeProvider`より前で呼ばれていないことを確かめてください。

いずれは[JSSからEmotionへ移行](https://mui.com/material-ui/migration/migrating-from-jss/)することになりますが、それまでは非推奨の`@mui/styles`パッケージで、JSSを使った以前のユーティリティを使い続けられます。このパッケージには`ThemeProvider`が必要です。

アプリの根元は次のようになります。

```js
import { ThemeProvider, createMuiTheme, makeStyles } from '@material-ui/core/styles';

const theme = createMuiTheme();

const useStyles = makeStyles((theme) => {
  root: {
    // some CSS that accesses the theme
  }
});

function App() {
  const classes = useStyles(); // ❌ If you have this, consider moving it
  // inside of a component wrapped with <ThemeProvider />
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

:::message alert
アプリがまだエラーなしで動くことを確かめ、次の手順に進む前に変更をコミットしてください。
:::

## Material UIのパッケージを上げる（Update Material UI packages）

### Material UI v5と`@mui/styles`（Material UI v5 and `@mui/styles`）

Material UI v5のパッケージを入れます。

```bash:npm
npm install @mui/material @mui/styles
```

```bash:yarn
yarn add @mui/material @mui/styles
```

`@material-ui/lab`や`@material-ui/icons`を使っている場合は、新しいパッケージを入れる必要があります。

### `@material-ui/lab`

```bash:npm
npm install @mui/lab
```

```bash:yarn
yarn add @mui/lab
```

### `@material-ui/icons`

```bash:npm
npm install @mui/icons-material
```

```bash:yarn
yarn add @mui/icons-material
```

### 日付と時刻のピッカー（Date and time pickers）

日付と時刻のピッカーのコンポーネントは、MUI Xに移りました。`@material-ui/date-pickers`や、`@mui/lab`パッケージのピッカーを使っている場合は、`@mui/x-date-pickers`へ移行する必要があります。詳しくは[labからの移行](https://mui.com/x/migration/migration-pickers-lab/)を参照してください。

### peer dependency（Peer dependencies）

次に、Emotionのパッケージを足します。

```bash:npm
npm install @emotion/react @emotion/styled
```

```bash:yarn
yarn add @emotion/react @emotion/styled
```

#### styled-components（任意）（styled-components (optional)）

Emotionではなくstyled-componentsでMaterial UI v5を使いたい場合は、[Material UIのインストールのガイド](https://mui.com/material-ui/getting-started/installation/)を参照してください。

アプリがサーバーサイドレンダリング（SSR）を使っている場合、styled-componentsのBabelプラグインに[既知の不具合](https://github.com/mui/material-ui/issues/29742)があり、`@mui/styled-engine-sc`（styled-components用のアダプター）を使えないことに注意してください。

代わりに、Emotionを使う既定の構成を使うことを強く勧めます。

:::message alert
アプリがまだエラーなしで動くことを確かめ、次の手順に進む前に変更をコミットしてください。
:::

### すべてのインポートを置き換える（Replace all imports）

v5のリリースで、ブランドの刷新に合わせて、関係するすべてのパッケージの名前が`@material-ui/*`から`@mui/*`に変わりました。詳しくは[このブログの記事](https://mui.com/blog/material-ui-is-now-mui/)を参照してください。

:::details　新しいパッケージの名前

```text
@material-ui/core -> @mui/material
@material-ui/unstyled -> @mui/base
@material-ui/icons -> @mui/icons-material
@material-ui/styles -> @mui/styles
@material-ui/system -> @mui/system
@material-ui/lab -> @mui/lab
@material-ui/types -> @mui/types
@material-ui/styled-engine -> @mui/styled-engine
@material-ui/styled-engine-sc ->@mui/styled-engine-sc
@material-ui/private-theming -> @mui/private-theming
@material-ui/codemod -> @mui/codemod
@material-ui/docs -> @mui/internal-core-docs
@material-ui/envinfo -> @mui/envinfo
```

:::

### 古いパッケージを外す（Remove old packages）

必要なパッケージをすべて入れ、アプリがまだ動くことを確かめたら、`npm uninstall @material-ui/*`または`yarn remove @material-ui/*`を実行して、古い`@material-ui/*`パッケージを外してかまいません。

:::message
[preset-safeのcodemod](#preset-safe)（下で詳しく説明します）は、これを自動で行います。
:::

## CSSの詳細度を直す（任意）（Fix CSS specificity (optional)）

CSSファイルをインポートしてコンポーネントにスタイルを当てたい場合は、目的のコンポーネントに当たるように詳細度を上げる必要があります。

次の例を考えます。

```js
import './style.css';
import Chip from '@mui/material/Chip';

const ChipWithGreenIcon = () => (
  <Chip
    classes={{ deleteIcon: 'green' }}
    label="delete icon is green"
    onDelete={() => {}}
  />
);
```

この例で、`Chip`の削除アイコンに特定のスタイルを正しく当てるには、1つの方法として、次のようにCSSのクラスの詳細度を上げます。

```css
.MuiChip-root .green {
  color: green;
}
```

これに対して、次のCSSでは削除アイコンにスタイルが当たりません。

```css
.green {
  color: green;
}
```

## codemodを実行する（Run codemods）

次のcodemodは、v5の破壊的変更に合わせて、コードの大部分を自動で直します。

codemodを1つ実行するたびに、アプリがまだエラーなしで動くことを確かめ、次の手順に進む前に変更をコミットしてください。

### preset-safe

このcodemodには、移行に必要な変換の大半が入っています。実行するのは、1つのフォルダにつき1回だけにしてください。

```bash
npx @mui/codemod@latest v5.0.0/preset-safe <path>
```

:::message
変換を1つずつ実行したい場合は、詳しくは[preset-safeのcodemod](https://github.com/mui/material-ui/blob/master/packages/mui-codemod/README.md#-preset-safe)を参照してください。
:::

### variant-prop

このcodemodは、`<TextField/>`、`<FormControl/>`、`<Select/>`のコンポーネントで、バリアントが指定されていなければ`variant="standard"`を付けます。既定のバリアントが、v4の`"standard"`からv5では`"outlined"`に変わったためです。

:::message alert
テーマで既定として`variant: "outlined"`をすでに指定している場合は、このcodemodを使わないでください。
:::

```js
// ❌ if you have a theme setup like this, don't run this codemod.
// these default props can be removed later because `outlined` is the default value in v5
createMuiTheme({
  components: {
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },
  },
});
```

コンポーネントで`variant="standard"`のままにしたい場合は、このcodemodを実行するか、テーマで対応する既定のpropsを設定してください。

```bash
npx @mui/codemod@latest v5.0.0/variant-prop <path>
```

詳しくは、[variant-propのcodemodのREADME](https://github.com/mui/material-ui/blob/master/packages/mui-codemod/README.md#variant-prop)を参照してください。

### link-underline-hover

このcodemodは、`<Link />`コンポーネントで、`underline` propが指定されていなければ`underline="hover"`を付けます。既定の`underline`が、v4の`"hover"`からv5では`"always"`に変わったためです。

:::message alert
テーマで既定として`underline: "always"`をすでに指定している場合は、このcodemodを使わないでください。
:::

```js
// if you have theme setup like this, ❌ don't run this codemod.
// this default props can be removed later because `always` is the default value in v5
createMuiTheme({
  components: {
    MuiLink: {
      defaultProps: {
        underline: 'always',
      },
    },
  },
});
```

`underline="hover"`のままにしたい場合は、このcodemodを実行するか、テーマで対応する既定のpropsを設定してください。

```bash
npx @mui/codemod@latest v5.0.0/link-underline-hover <path>
```

詳しくは、[link-underline-hoverのcodemodのREADME](https://github.com/mui/material-ui/blob/master/packages/mui-codemod/README.md#link-underline-hover)を参照してください。

## 破壊的変更に対応する（Address breaking changes）

codemodは破壊的変更の多くに対応しますが、ほかは手で対応する必要があります。

codemodを使ったかどうかにかかわらず、これで2つある[破壊的変更](https://mui.com/material-ui/migration/v5-style-changes/)の文書の1つめに進む準備ができました。

# トラブルシューティング（Troubleshooting）

この文書では、Material UIをv4からv5へ移行するときに出会う、既知の問題とよくある問題を扱います。

:::message
【この本の注釈】このページの要点
- 移行後にスタイルが崩れる場合は、`StyledEngineProvider`の設定と、依存関係に`@material-ui/core`が残っていないかを確かめます
- Storybook v6.xでは、webpackの設定とプレビューの設定を直して、最新のEmotionを使うようにします
- `makeStyles`の型のエラーは、`@mui/styles`の`DefaultTheme`をコアの`Theme`で拡張して直します
- `useStyles`や`withStyles`を`<ThemeProvider>`の外で呼ぶと、テーマが空のためにエラーになります
:::

## Material UI v5への移行（Material UI v5 migration）

1. [はじめに](#v5%E3%81%B8%E3%81%AE%E7%A7%BB%E8%A1%8C%EF%BC%9A%E3%81%AF%E3%81%98%E3%82%81%E3%81%AB%EF%BC%88migrating-to-v5%3A-getting-started%EF%BC%89)
2. [破壊的変更その1：スタイルとテーマ](https://mui.com/material-ui/migration/v5-style-changes/)
3. [破壊的変更その2：コンポーネント](https://mui.com/material-ui/migration/v5-component-changes/)
4. [JSSからの移行](https://mui.com/material-ui/migration/migrating-from-jss/)
5. トラブルシューティング（このページ）

## v5への移行後にスタイルが崩れる（Styles broken after migrating to v5）

移行の手順をすべて終えたあとにコンポーネントのスタイルが崩れる理由は、2つあります。

まず、[スタイルのライブラリ](https://mui.com/material-ui/migration/v5-style-changes/#style-library)の節に示すとおりに、`StyledEngineProvider`を正しく設定しているかを確かめてください。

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

:::message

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

:::message
【この本の注釈】補足：v9.6.0のドキュメントでは、トランジションの子が`ref`を受け取ってDOMノードに渡す必要があることを、トランジションのページの「子の要件」の節でも説明しています（根拠：公式のTransitionsのページ）。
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

2. `useStyles`は`<ThemeProvider>`の外では呼べません。この問題を直すには、[この節の手順](#makestyles%E3%81%A7undefined%E3%81%AEdrawer%E3%82%92%E8%AA%AD%E3%82%81%E3%81%AA%E3%81%84%EF%BC%88makestyles---typeerror%3A-cannot-read-property-'drawer'-of-undefined%EF%BC%89)に従ってください。

詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/28496)を参照してください。

## まだ問題が残る場合（Still having problems?）

ここで扱っていない問題に当たった場合は、「[Migration] Summary of your issue」の形の題で[GitHubのissueを作って](https://github.com/mui/material-ui/issues/new/choose)ください。
