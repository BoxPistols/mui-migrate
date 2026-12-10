---
title: "v5への移行：はじめに（Migrating to v5: getting started）"
original: "Migrating to v5: getting started"
---

# v5への移行：はじめに（Migrating to v5: getting started）

<p class="description">このガイドでは、Material UIをv4からv5へ移行する方法と、移行する理由を説明します。</p>

:::annot
このページの要点
- v4からv5への移行の手引きは5つの文書に分かれていて、このページはその1つめです
- 先にReactを17.0.0以上、TypeScriptを3.5以上に上げ、アプリの根元に`ThemeProvider`を置いてから、v5のパッケージを入れます
- パッケージの名前は`@material-ui/*`から`@mui/*`に変わり、Emotionのパッケージをpeer dependencyとして足します
- codemodの`preset-safe`で大半の変更を自動で直し、残りの破壊的変更は手で直します
:::

## Material UI v5への移行（Material UI v5 migration）

1. はじめに（このページ）
2. [破壊的変更その1：スタイルとテーマ](/material-ui/migration/v5-style-changes/)
3. [破壊的変更その2：コンポーネント](/material-ui/migration/v5-component-changes/)
4. [JSSからの移行](/material-ui/migration/migrating-from-jss/)
5. [トラブルシューティング](/material-ui/migration/troubleshooting/)

## はじめに（Introduction）

これは、アプリのMaterial UIをv4からv5に上げる手順を案内する、いくつかに分かれた文書の1つめです。

効率よく進めるために、[codemod](#run-codemods)を実行することを強く勧めます。codemodは、v5で入った[破壊的変更](#address-breaking-changes)の多くを自動で直します。

v5での最も大きな変更の1つは、既定のスタイルの仕組みがJSSから[Emotion](https://emotion.sh/docs/introduction)に置き換わったことです。

v5に移行したあとも、コンポーネントへの上書きを足すのにJSS（たとえば`makeStyles`、`withStyles`）を使い続けられます。v5へのアップグレードのほかの作業を終えたら、新しいスタイルエンジンへ少しずつ移ることを勧めます。

その手順は[JSSからの移行](/material-ui/migration/migrating-from-jss/)で扱っています。

:::info
古いバージョンのドキュメントを見返したい場合は、[v4のドキュメント](https://v4.mui.com/)を参照してください。
:::

:::info
<!-- #target-branch-reference -->

Next.jsを使っていて、EmotionとJSSの両方でSSRが動くように設定する方法がわからない場合は、この[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-nextjs-ts-v4-v5-migration)を参照してください。
:::

## 移行する理由（Why you should migrate）

Material UI v5には、v4からの多くの不具合の修正と改善が入っています。

改善の中で最も大きいのは新しいスタイルエンジンです。動的なスタイルの性能が大きく上がり、開発の体験もよくなります。

また、React 18に完全に対応しているのはv5だけなので、Reactの最新の機能を使うには移行が必要です。

詳しくは、[Material UI v5のリリースについてのブログの記事](https://mui.com/blog/mui-core-v5/)を参照してください。

:::success
移行を滞りなく進めるために、作業しながら小さな単位でコミットしてください。

途中で問題に当たった場合は、[トラブルシューティング](/material-ui/migration/troubleshooting/)の文書を確かめてください。

そこで扱っていない問題は、「[Migration] Summary of your issue」の形の題で[issueを作って](https://github.com/mui/material-ui/issues/new/choose)ください。
:::

## 対応するブラウザとNodeのバージョン（Supported browsers and Node versions）

v5では、既定のバンドルの対象が変わりました。

正確なバージョンは、リリースの時点でbrowserslistのクエリ`"> 0.5%, last 2 versions, Firefox ESR, not dead, not IE 11, maintained node versions"`から決めて固定します。

既定のバンドルが対応する最も古いバージョンは次のとおりです。

<!-- #stable-snapshot -->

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

<codeblock storageKey="package-manager">

```bash npm
npm install @material-ui/core@^4.11.2 react@^17.0.0
```

```bash yarn
yarn upgrade @material-ui/core@^4.11.2 react@^17.0.0
```

</codeblock>

### TypeScriptを上げる（Update TypeScript）

対応するTypeScriptの最も古いバージョンが、v3.2からv3.5に上がりました。

:::info
[DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped)がリリースする型（npmの`@types`の名前空間に公開されているパッケージ）に合わせるようにしています。

Material UIのマイナーバージョンで、対応する最も古いバージョンを変えることはしません。ただし、一般に、DefinitelyTypedが対応する最も古いバージョンより古いTypeScriptは使わないことを勧めます。
:::

プロジェクトに次のパッケージがある場合は、それらも上げる必要があります。

- `react-scripts`
- `@types/react`
- `@types/react-dom`

:::warning
アプリがまだエラーなしで動くことを確かめ、次の手順に進む前に変更をコミットしてください。
:::

## `ThemeProvider`を置く（Set up `ThemeProvider`）

v5に上げる前に、既定のテーマを使っている場合でも、アプリの根元とテストに`ThemeProvider`が置かれていること、そして`useStyles`が`ThemeProvider`より前で呼ばれていないことを確かめてください。

いずれは[JSSからEmotionへ移行](/material-ui/migration/migrating-from-jss/)することになりますが、それまでは非推奨の`@mui/styles`パッケージで、JSSを使った以前のユーティリティを使い続けられます。このパッケージには`ThemeProvider`が必要です。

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

:::warning
アプリがまだエラーなしで動くことを確かめ、次の手順に進む前に変更をコミットしてください。
:::

## Material UIのパッケージを上げる（Update Material UI packages）

### Material UI v5と`@mui/styles`（Material UI v5 and `@mui/styles`）

Material UI v5のパッケージを入れます。

<codeblock storageKey="package-manager">
```bash npm
npm install @mui/material @mui/styles
```

```bash yarn
yarn add @mui/material @mui/styles
```

</codeblock>

`@material-ui/lab`や`@material-ui/icons`を使っている場合は、新しいパッケージを入れる必要があります。

### `@material-ui/lab`

<codeblock storageKey="package-manager">
```bash npm
npm install @mui/lab
```

```bash yarn
yarn add @mui/lab
```

</codeblock>

### `@material-ui/icons`

<codeblock storageKey="package-manager">
```bash npm
npm install @mui/icons-material
```

```bash yarn
yarn add @mui/icons-material
```

</codeblock>

### 日付と時刻のピッカー（Date and time pickers）

日付と時刻のピッカーのコンポーネントは、MUI Xに移りました。`@material-ui/date-pickers`や、`@mui/lab`パッケージのピッカーを使っている場合は、`@mui/x-date-pickers`へ移行する必要があります。詳しくは[labからの移行](https://mui.com/x/migration/migration-pickers-lab/)を参照してください。

### peer dependency（Peer dependencies）

次に、Emotionのパッケージを足します。

<codeblock storageKey="package-manager">

```bash npm
npm install @emotion/react @emotion/styled
```

```bash yarn
yarn add @emotion/react @emotion/styled
```

</codeblock>

#### styled-components（任意）（styled-components (optional)）

Emotionではなくstyled-componentsでMaterial UI v5を使いたい場合は、[Material UIのインストールのガイド](/material-ui/getting-started/installation/)を参照してください。

アプリがサーバーサイドレンダリング（SSR）を使っている場合、styled-componentsのBabelプラグインに[既知の不具合](https://github.com/mui/material-ui/issues/29742)があり、`@mui/styled-engine-sc`（styled-components用のアダプター）を使えないことに注意してください。

代わりに、Emotionを使う既定の構成を使うことを強く勧めます。

:::warning
アプリがまだエラーなしで動くことを確かめ、次の手順に進む前に変更をコミットしてください。
:::

### すべてのインポートを置き換える（Replace all imports）

v5のリリースで、ブランドの刷新に合わせて、関係するすべてのパッケージの名前が`@material-ui/*`から`@mui/*`に変わりました。詳しくは[このブログの記事](/blog/material-ui-is-now-mui/)を参照してください。

<details>
<summary>新しいパッケージの名前</summary>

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

</details>

### 古いパッケージを外す（Remove old packages）

必要なパッケージをすべて入れ、アプリがまだ動くことを確かめたら、`npm uninstall @material-ui/*`または`yarn remove @material-ui/*`を実行して、古い`@material-ui/*`パッケージを外してかまいません。

:::success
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

:::info
変換を1つずつ実行したい場合は、詳しくは[preset-safeのcodemod](https://github.com/mui/material-ui/blob/master/packages/mui-codemod/README.md#-preset-safe)を参照してください。
:::

### variant-prop

このcodemodは、`<TextField/>`、`<FormControl/>`、`<Select/>`のコンポーネントで、バリアントが指定されていなければ`variant="standard"`を付けます。既定のバリアントが、v4の`"standard"`からv5では`"outlined"`に変わったためです。

:::error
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

:::error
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

codemodを使ったかどうかにかかわらず、これで2つある[破壊的変更](/material-ui/migration/v5-style-changes/)の文書の1つめに進む準備ができました。
