---
title: "移行：v7へのアップグレード"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Upgrade to v7](https://mui.com/material-ui/migration/upgrade-to-v7/)
- [Migrating from deprecated APIs](https://mui.com/material-ui/migration/v7/migrating-from-deprecated-apis/)
- [Upgrade to native color](https://mui.com/material-ui/migration/upgrade-to-native-color/)
:::

# v7へのアップグレード（Upgrade to v7）

このガイドでは、Material UI v6からv7へアップグレードする方法を説明します。

:::message
【この本の注釈】このページの要点
- パッケージの構成が`package.json`の`exports`に合わせて変わり、2階層以上の深いインポートは使えなくなりました
- 非推奨だった`Grid`は`GridLegacy`に名前が変わり、`Grid2`が`Grid`になりました
- CSSのテーマ変数を有効にしたテーマは、ライトとダークを切り替えてもテーマのオブジェクトが変わらなくなりました
- v5で非推奨になっていたAPIが削除され、`@mui/lab`の一部のコンポーネントは`@mui/material`へ移りました
:::

## Material UI v7にアップグレードする理由（Why you should upgrade to Material UI v7）

### ESMへの対応の改善（Improved ESM support）

パッケージの構成が更新され、`package.json`の`exports`フィールドによって、正しいESMとCommonJSの両方に曖昧さなく対応するようになりました。パッケージのexportsについては、[Node.jsのドキュメント](https://nodejs.org/api/packages.html#packages_exports)で詳しく読めます。

この更新により、Viteやwebpackのようなよく使われるバンドラーでのいくつかの問題が直り、Node.jsのESモジュールからMUIのパッケージを読み込めるようになりました。

### 使い勝手の改善（Quality-of-life improvements）

Material UI v7には、ほかにも次のような使い勝手の改善があります。

- すべてのコンポーネントで、スロットの仕組みを統一しました
- CSSのレイヤーに対応しました。クライアントサイドのアプリでは`StyledEngineProvider`の`enableCssLayer` propで、Next.jsのApp Routerのアプリでは`AppRouterCacheProvider`で使えます
- APIの範囲を減らし、ドキュメントを探しやすくするために、非推奨のAPIを削除しました

次のパッケージのいずれかを使っている場合は、それらのバージョンも`"7.0.0"`に上げてください。

- `@mui/icons-material`
- `@mui/system`
- `@mui/lab`
- `@mui/material-nextjs`
- `@mui/styled-engine`
- `@mui/styled-engine-sc`
- `@mui/utils`

MUI Xのパッケージは、Material UIと同じバージョンの付け方をしていない点に注意してください。次のパッケージのいずれかを使っている場合は、アップグレードの作業中もそのままにしておきます。

- `@mui/x-data-grid`
- `@mui/x-data-grid-pro`
- `@mui/x-data-grid-premium`
- `@mui/x-date-pickers`
- `@mui/x-date-pickers-pro`
- `@mui/x-charts`
- `@mui/x-tree-view`
- `@mui/x-tree-view-pro`

## TypeScriptの最小バージョン（Minimum TypeScript version）

対応するTypeScriptの最小バージョンが、v4.7から4.9に上がりました。

:::message
Material UIは、[DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped)（npmでは`@types`の名前空間で公開されています）の[サポート期間](https://github.com/DefinitelyTyped/DefinitelyTyped?tab=readme-ov-file#support-window)に合わせています。

Material UIのマイナーバージョンで、対応する最小バージョンを変えることはありません。ただし、DefinitelyTypedが対応する最も低いバージョンより古いTypeScriptは使わないことをおすすめします。
:::

`@types/react*`のパッケージは、使っている`react`と同じメジャーバージョンにしてください。必要であれば、次のコマンドでプロジェクトを更新します（`<version>`は、使っている`react`のメジャーバージョンに置き換えてください）。

```bash:npm
npm install @types/react@<version> @types/react-dom@<version>
```

```bash:pnpm
pnpm add @types/react@<version> @types/react-dom@<version>
```

```bash:yarn
yarn add @types/react@<version> @types/react-dom@<version>
```

:::message alert
次の手順に進む前に、アプリケーションがまだエラーなく動くことを確かめ、変更をコミットしてください。
:::

## React 18以前（React 18 and below）

React 18以前を使っている場合は、`react-is`パッケージのバージョンを、使っている`react`と同じバージョンに解決させる設定が必要です。

例えば`react@18.3.1`を使っている場合は、次の手順を行います。

1. `react-is@18.3.1`をインストールします。

```bash:npm
npm install react-is@18.3.1
```

```bash:pnpm
pnpm add react-is@18.3.1
```

```bash:yarn
yarn add react-is@18.3.1
```

2. `package.json`に、resolutionsまたはoverridesを設定します。

```json:npm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json:pnpm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json:yarn
{
  …
  "resolutions": {
    "react-is": "^18.3.1"
  }
}
```

### なぜ必要なのか（Why is this needed?）

Material UI v7は`react-is@19`を使っており、このバージョンではReactの要素を見分ける方法が変わりました。

React 18以前を使っている場合、`react-is`のバージョンが合っていないと、propの型の検査で実行時のエラーが起きることがあります。`react-is`をReactのバージョンにそろえると、このエラーを防げます。

## 非推奨（Deprecations）

Material UI v7を使うために、非推奨の項目にすぐ対応する必要はありません。

[非推奨のページ](#%E9%9D%9E%E6%8E%A8%E5%A5%A8%E3%81%AEapi%E3%81%8B%E3%82%89%E3%81%AE%E7%A7%BB%E8%A1%8C%EF%BC%88migrating-from-deprecated-apis%EF%BC%89)を見ながら、自分のペースで進められます。これらの非推奨の項目は、次のメジャーバージョンで削除されます。

## 破壊的変更（Breaking changes）

v7は新しいメジャーリリースなので、公開APIに影響する変更がいくつか含まれています。Material UI v6からv7へ移行するために必要な手順を、以下で説明します。

### パッケージの構成の更新（Package layout updated）

パッケージの構成が、Node.jsのexportsフィールドを使うように更新されました。これにより、いくつかの変更があります。

2階層以上の深いインポートは、まったく使えなくなりました（もともと非公開のAPIとして扱われていました）。例えば次のとおりです。

```diff
-import createTheme from '@mui/material/styles/createTheme';
+import { createTheme } from '@mui/material/styles';
```

これは公式に対応したことはありませんでしたが、これからはバンドラーと実行環境によって制限されます。

小さなバンドルにできる余地がもう大きくないため、modernのバンドルも削除されました。これらのバンドルにエイリアスを設定している場合は、ここで削除する必要があります。

```diff
 {
   resolve: {
     alias: {
-      '@mui/material': '@mui/material/modern',
-      '@mui/styled-engine': '@mui/styled-engine/modern',
-      '@mui/system': '@mui/system/modern',
-      '@mui/base': '@mui/base/modern',
-      '@mui/utils': '@mui/utils/modern',
-      '@mui/lab': '@mui/lab/modern',
     }
   }
 }
```

:::message
このガイドの以前のバージョンでは、`mui-modern`という条件付きのexportsがあると書いていました。これはその後削除されました。これは破壊的変更ではなく、バンドラーはESMのバンドルに切り替えて読み込みます。
:::

アイコンのパッケージでESMのインポートを強制するためにViteのエイリアスを使っている場合は、もう必要ないので削除してください。

```diff
 // vite.config.js
   resolve: {
     alias: [
-      {
-        find: /^@mui\/icons-material\/(.*)/,
-        replacement: "@mui/icons-material/esm/$1",
-      },
     ],
   },
```

テーマを拡張していて、深い階層のインポートに対する宣言を使っている場合は、それらを`@mui/material/styles`に置き換えてください。一部のインターフェースは`@mui/material/styles`から別の名前でエクスポートされているため、インターフェースの名前を変える必要がある場合もあります。

```diff
-declare module '@mui/material/styles/createTypography' {
+declare module '@mui/material/styles' {
-  interface TypographyOptions {
+  interface TypographyVariantsOptions {
     // ...
   }

-  interface Typography {
+  interface TypographyVariants {
     // ...
   }
 }
```

### GridとGrid2の名前の変更（Grid and Grid2 renamed）

非推奨の`Grid`コンポーネントは、`GridLegacy`に名前が変わりました。`Grid2`コンポーネントは、`Grid`の名前空間に移りました。プロジェクトに応じて、次のいずれかの方法で対応します。

1. 非推奨のグリッドを使っていて、アップグレードしたい場合は、次のcodemodを実行します。

   
   ```bash
   npx @mui/codemod@latest v7.0.0/grid-props <path/to/folder>
   ```

   詳しくは[Gridのアップグレードガイド](https://mui.com/material-ui/migration/upgrade-to-grid-v2/)を見てください。

2. 非推奨のグリッドを使っていて、そのまま使い続けたい場合は、`Grid`への参照を次のように更新します。

   ```diff
    // imports
   -import Grid, { gridClasses, GridProps } from '@mui/material/Grid';
   +import Grid, { gridLegacyClasses, GridLegacyProps } from '@mui/material/GridLegacy';

   -import { Grid } from '@mui/material';
   +import { GridLegacy as Grid } from '@mui/material';

    // theme
    const theme = createTheme({
      components: {
   -    MuiGrid: {
   +    MuiGridLegacy: {
          // ...
        },
      },
    });

    // CSS classes
   -.MuiGrid-root
   +.MuiGridLegacy-root
   ```

3. Grid2を使っている場合は、`Grid2`への参照を次のように更新します。

   ```diff
    // imports
   -import Grid, { grid2Classes as gridClasses, Grid2Props as GridProps } from '@mui/material/Grid2';
   +import Grid, { gridClasses, GridProps } from '@mui/material/Grid';

   -import { Grid2 as Grid } from '@mui/material';
   +import { Grid } from '@mui/material';

    // theme
    const theme = createTheme({
      components: {
   -    MuiGrid2: {
   +    MuiGrid: {
          // ...
        },
      },
    });

    // CSS classes
   -.MuiGrid2-root
   +.MuiGrid-root
   ```

### InputLabelのsize propの統一（InputLabel size prop standardized）

`InputLabel`の`size` propは、`Button`や`TextField`などほかのコンポーネントで使われている標準の名前の付け方に従うようになりました。統一のため、`'normal'`は`'medium'`に置き換えられました。

`size="normal"`を使っていた場合は、`size="medium"`に更新してください。

```diff
-<InputLabel size="normal">Label</InputLabel>
+<InputLabel size="medium">Label</InputLabel>
```

既定の動作は変わらないので、`size="normal"`を明示的に指定していなければ、更新は必要ありません。

次のcodemodで、`size`の値を自動で更新できます。

```bash
npx @mui/codemod@latest v7.0.0/input-label-size-normal-medium <path/to/folder>
```

注：`InputLabel`の既定のサイズが`normal`から`medium`に変わったため、`MuiInputLabel‑sizeMedium`クラスは付かなくなりました。このクラスに頼ってスタイルを当てていた場合は、別のクラスを使ってください。

### SvgIconのdata-testidの削除（SvgIcon's data-testid removed）

本番用のバンドルでは、`@mui/icons-material`のアイコンから、既定の`data-testid` propが削除されました。この変更により、`data-testid` propは必要な場所でだけ定義されるようになり、名前の衝突の可能性が減り、本番での不要なプロパティがなくなります。

テストがこれに頼っていた場合は、テストの中で必要な場所に付け直してください。

### TablePaginationActionsの型のインポートパスの変更（TablePaginationActions types import path changed）

型のインポートパスが、`@mui/material/TablePagination/TablePaginationActions`から`@mui/material/TablePaginationActions`に変わりました。

```diff
- import type { TablePaginationActionsProps } from '@mui/material/TablePagination/TablePaginationActions';
+ import type { TablePaginationActionsProps } from '@mui/material/TablePaginationActions';
```

### テーマの動作の変更（Theme behavior changes）

組み込みのライトとダークのカラースキームでCSSのテーマ変数を有効にしている場合、モードが変わってもテーマは変わらなくなりました。次のコードはこの動作を示しています。利用者がダークモードに切り替えると、`useColorScheme`の`mode`の状態は変わりますが、テーマのオブジェクトは変わらなくなりました。

```js
import {
  ThemeProvider,
  createTheme,
  useTheme,
  useColorScheme,
} from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class',
  },
  colorSchemes: {
    light: true,
    dark: true,
  },
});
console.log(theme.palette.mode); // 'light' is the default mode

function ColorModeToggle() {
  const { setMode, mode } = useColorScheme();
  const theme = useTheme();

  React.useEffect(() => {
    console.log(mode); // logged 'light' at first render, and 'dark' after the button click
  }, [mode]);

  React.useEffect(() => {
    // logged 'light' at first render, no log after the button click
    console.log(theme.palette.mode);
  }, [theme]);

  return <button onClick={() => setMode('dark')}>Toggle dark mode</button>;
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <ColorModeToggle />
    </ThemeProvider>
  );
}
```

この既定の動作は、モードが変わったときの不要な再レンダーを避けて、性能を上げるために取り入れられました。

スタイルの値には`theme.vars.*`を使い、CSS変数を直接参照することをおすすめします。

```js
const Custom = styled('div')(({ theme }) => ({
  color: theme.vars.palette.text.primary,
  background: theme.vars.palette.primary.main,
}));
```

実行時に計算する必要がある場合は、できるだけJavaScriptではなくCSSを使うことをおすすめします。例えば、色のアルファチャンネルの調整は、[`color-mix`関数](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix)で行えます。

```js
const Custom = styled('div')(({ theme }) => ({
  color: `color-mix(in srgb, ${theme.vars.palette.text.primary}, transparent 50%)`,
}));
```

ただし、CSSでの方法が使えない場合は、`theme.colorSchemes`オブジェクトから値を直接取り出し、ライトとダークの両方のスタイルを当てることもできます。

```js
const Custom = styled('div')(({ theme }) => ({
  color: alpha(theme.colorSchemes.light.palette.text.primary, 0.5),
  ...theme.applyStyles('dark', {
    color: alpha(theme.colorSchemes.dark.palette.text.primary, 0.5),
  }),
}));
```

上のどの方法もプロジェクトに合わない場合は、ThemeProviderコンポーネントに`forceThemeRerender` propを渡して、この動作をやめられます。

```js
<ThemeProvider forceThemeRerender />
```

:::message
【この本の注釈】補足：`cssVariables: true`を指定したテーマでは、ライトとダークを切り替えても`ThemeProvider`が再レンダーしないことと、`forceThemeRerender`でこれをやめられることは、CSSのテーマ変数の設定のページにも書かれています（根拠：公式のCSS theme variables - Configurationのページ）。
:::

### 非推奨のAPIの削除（Deprecated APIs removed）

v5で非推奨になったAPIは、v7で削除されました。

#### createMuiTheme関数（createMuiTheme function）

非推奨の`createMuiTheme`関数は削除されました。代わりに`createTheme`を使ってください。

```diff
-import { createMuiTheme } from '@mui/material/styles';
+import { createTheme } from '@mui/material/styles';
```

#### DialogのonBackdropClick prop（Dialog's onBackdropClick prop）

非推奨の`onBackdropClick` propは、`Dialog`コンポーネントから削除されました。代わりに[`onClose`](https://mui.com/material-ui/api/dialog/#dialog-prop-onClose)コールバックを使ってください。このコールバックは、イベントと、ダイアログが閉じる理由を受け取ります。使い方の例は次のとおりです。

```jsx
function Example() {
  const [open, setOpen] = React.useState(false);

  const handleClose = (event, reason) => {
    if (reason === 'backdropClick') {
      // Handle the backdrop click
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      {/* Dialog content */}
    </Dialog>
  );
}
```

#### experimentalStyled関数（experimentalStyled function）

非推奨の`experimentalStyled`関数は削除されました。代わりに`styled`を使ってください。

```diff
-import { experimentalStyled as styled } from '@mui/material/styles';
+import { styled } from '@mui/material/styles';
```

#### HiddenとPigmentHiddenのコンポーネント（Hidden and PigmentHidden components）

非推奨の`Hidden`と`PigmentHidden`のコンポーネントは削除されました。

`implementation="css"`の置き換えには、`sx` propを使います。

```diff
-<Hidden implementation="css" xlUp><Paper /></Hidden>
+<Paper sx={{ display: { xl: 'none', xs: 'block' } }} />
```

```diff
-<Hidden implementation="css" mdDown><Paper /></Hidden>
+<Paper sx={{ display: { xs: 'none', md: 'block' } }} />
```

`implementation="js"`の置き換えには、`useMediaQuery`フックを使います。

```diff
-<Hidden implementation="js" xlUp><Paper /></Hidden>
+const hidden = useMediaQuery(theme => theme.breakpoints.up('xl'));
+return hidden ? null : <Paper />;
```

#### ModalのonBackdropClick prop（Modal's onBackdropClick prop）

非推奨の`onBackdropClick` propは、`Modal`コンポーネントから削除されました。代わりに[`onClose`](https://mui.com/material-ui/api/modal/#modal-prop-onClose)コールバックを使ってください。このコールバックは、イベントと、モーダルが閉じる理由を受け取ります。使い方の例は次のとおりです。

```jsx
function Example() {
  const [open, setOpen] = React.useState(false);

  const handleClose = (event, reason) => {
    if (reason === 'backdropClick') {
      // Handle the backdrop click
    }
    setOpen(false);
  };

  return (
    <Modal open={open} onClose={handleClose}>
      {/* Modal content */}
    </Modal>
  );
}
```

#### RatingのMuiRating-readOnlyのCSSクラス（Rating's MuiRating-readOnly CSS class）

非推奨の`MuiRating-readOnly`クラスは削除され、グローバルクラスの`Mui-readOnly`に置き換えられました。

```diff
-.MuiRating-readOnly
+.Mui-readOnly
```

#### StepButtonIconの型（StepButtonIcon type）

非推奨の`StepButtonIcon`型は削除されました。代わりに`StepButtonProps['icon']`を使ってください。

```diff
-import { StepButtonIcon } from '@mui/material/StepButton';
+import { StepButtonProps } from '@mui/material/StepButton';

-StepButtonIcon
+StepButtonProps['icon']
```

#### StyledEngineProviderのインポートパス（StyledEngineProvider import path）

`StyledEngineProvider`を`'@mui/material'`からインポートすることは非推奨でしたが、これが削除されました。代わりに`'@mui/material/styles'`からインポートしてください。

```diff
-import { StyledEngineProvider } from '@mui/material';
+import { StyledEngineProvider } from '@mui/material/styles';
```

#### メインのパッケージへ移ったLabのコンポーネント（Lab components moved to the main package）

次の`@mui/lab`のコンポーネントとフックは、`@mui/material`に移りました。

- Alert
- AlertTitle
- Autocomplete
- AvatarGroup
- Pagination
- PaginationItem
- Rating
- Skeleton
- SpeedDial
- SpeedDialAction
- SpeedDialIcon
- ToggleButton
- ToggleButtonGroup
- usePagination

これらのコンポーネントとフックを使い続けるには、`@mui/lab`ではなく`@mui/material`からインポートしてください。

```diff
-import Alert from '@mui/lab/Alert';
+import Alert from '@mui/material/Alert';

-import { Alert } from '@mui/lab';
+import { Alert } from '@mui/material';
```

次のcodemodで、インポートを自動で更新できます。

```bash
npx @mui/codemod@latest v7.0.0/lab-removed-components <path/to/folder>
```

:::message alert
このcodemodは、コンポーネントに関わる型のインポートには対応していません。
:::

# 非推奨のAPIからの移行（Migrating from deprecated APIs）

最近非推奨になったAPIを、破壊的変更になる前に移行する方法を説明します。

:::message
【この本の注釈】このページの要点
- 非推奨のAPIは、次のメジャーバージョンで破壊的変更になることが多いので、早めに移すと次の更新が楽になります
- Autocompleteの`renderTags` propは非推奨になり、`renderValue`に置き換わります
- `useAutocomplete`の戻り値の`getTagProps`は`getItemProps`に、`focusedTag`は`focusedItem`に置き換わります
- これらの書き換えは、`deprecations/autocomplete-props`のcodemodでまとめて行えます
:::

## 移行する理由（Why you should migrate）

メンテナーがAPIを改善していくにつれて、機能は時間とともに非推奨になります。改善されたAPIに移ると開発しやすくなるので、最新の状態を保つことが利用者自身の利益になります。非推奨のAPIは、その後のメジャーバージョンで破壊的変更になることが多いので、早く移行するほど、次のメジャーアップデートが滞りなく進みます。

## Autocomplete

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#autocomplete-props)を使います。

```bash
npx @mui/codemod@latest deprecations/autocomplete-props <path>
```

### renderTags prop

`renderTags` propは非推奨になりました。代わりに`renderValue`を使ってください。

```diff
 <Autocomplete
   multiple
   options={options}
-  renderTags={(value, getTagProps, ownerState) =>
-    value.map((option, index) => (
-      <Chip label={option.label} {...getTagProps({ index })} />
-    ))
-  }
+  renderValue={(value, getItemProps, ownerState) =>
+    value.map((option, index) => (
+      <Chip label={option.label} {...getItemProps({ index })} />
+    ))
+  }
 />
```

---

### useAutocompleteの非推奨のフィールド（useAutocomplete deprecated fields）

`useAutocomplete`フックの戻り値の次のフィールドは非推奨になりました。

- `getTagProps` → `getItemProps`を使ってください
- `focusedTag` → `focusedItem`を使ってください

#### getTagProps

```diff
 const {
-  getTagProps,
+  getItemProps,
 } = useAutocomplete(props);

 // ...
-<Chip {...getTagProps({ index })} />
+<Chip {...getItemProps({ index })} />
```

#### focusedTag

```diff
 const {
-  focusedTag,
+  focusedItem,
 } = useAutocomplete(props);
```

# ネイティブの色への移行（Upgrade to native color）

このガイドでは、JavaScriptでの色の操作から、ネイティブの色へ移行する方法を説明します。

ネイティブの色は、使いたい人が選んで有効にする機能で、JavaScriptでの色の操作を、CSSの`color-mix()`と相対色の構文に置き換えます。詳しくは、[ネイティブの色のドキュメント](https://mui.com/material-ui/customization/css-theme-variables/native-color/)を確認してください。

:::message
【この本の注釈】このページの要点
- `createTheme()`で`cssVariables.nativeColor`を`true`にすると、色の操作がCSSの`color-mix()`と相対色の構文で行われるようになります
- 有効にしたあとは、`@mui/*`の`alpha`・`lighten`・`darken`関数で色を操作すると壊れることがあるので、`theme.alpha()`などのテーマの関数を使います
- `*Channel`のトークンの値は、空白区切りの数値とは限らなくなるので、頼らないようにします
- `v7.0.0/theme-color-functions`のcodemodで、これらの関数の呼び出しをまとめて書き換えられます
:::

## 前提（Prerequisites）

Material UIを最新のバージョン（少なくともv7.3.0）に更新します。

```bash:npm
npm install @mui/material
```

```bash:pnpm
pnpm add @mui/material
```

```bash:yarn
yarn add @mui/material
```

## ネイティブの色を有効にする（Enable native color）

`createTheme()`関数で、`cssVariables.nativeColor`のオプションを`true`にします。

```js
const theme = createTheme({
  cssVariables: { nativeColor: true },
});
```

ネイティブの色を有効にすると、Material UIは色の操作にCSSの`color-mix()`と相対色の構文を使うようになります。

動いていることを確かめるには、ブラウザの開発者ツールを開きます。Elementsタブで、Stylesのパネルを選び、「color-mix」を検索します。Material UIの色のトークンが、CSS変数として表示されるはずです。

## JavaScriptでの色の操作の扱い（Handling JavaScript color manipulation）

`@mui/*`の`alpha`、`lighten`、`darken`関数を使って、ネイティブの色を使うように更新された色を操作していると、アプリが壊れることがあります。

たとえば、`contrastText`のトークンを操作すると、アプリが壊れます。

```js
import { alpha } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: { nativeColor: true },
});

// ❌ This will break because `alpha` does not support relative colors.
console.log(alpha(theme.palette.primary.contrastText, 0.3));
```

これを直すには、色の操作に`theme.alpha()`のアダプター関数を使えます。

```js
const theme = createTheme({
  cssVariables: { nativeColor: true },
});

// ✅ This will work because `theme.alpha` supports relative colors.
console.log(theme.alpha(theme.palette.primary.contrastText, 0.3));
```

`lighten`と`darken`関数にも同じことが当てはまります。複数のファイルをまとめて更新するには、下のcodemodを使ってください。

## チャンネルのトークンを使わないようにする（Remove usage of channel tokens）

ネイティブの色を有効にしたあとは、`*Channel`のトークンに頼るべきではありません。これらの値が、チャンネル（空白で区切った数値）である保証が無くなるからです。

代わりに、次のようにテーマの色の関数で色を操作してください。

```diff
- `rgba(${theme.vars.palette.primary.mainChannel} / 0.3)`
+ `theme.alpha((theme.vars || theme).palette.primary.main, 0.3)`
```

## Codemod

このcodemodは、`@mui/system/colorManipulator`または`@mui/material/styles`の`alpha()`、`lighten()`、`darken()`関数を、テーマの色の関数に置き換えます。

```bash
npx @mui/codemod@latest v7.0.0/theme-color-functions <path>
```

次の書き換えの例は、codemodが行うことを示しています。

```diff
- import { alpha } from '@mui/system/colorManipulator';
- // or import { alpha } from '@mui/material/styles';

 styled('div')(({ theme }) => ({
   width: '100%',
   height: '100%',
   '&.good': {
-    backgroundColor: theme.vars
-      ? `rgba(${theme.vars.palette.success.mainChannel} /  0.3)`
-      : alpha(theme.palette.success.main, 0.3),
+    backgroundColor: theme.alpha((theme.vars || theme).palette.success.main, 0.3),
   },
   '&.bad': {
-    backgroundColor: theme.vars
-      ? `rgba(${theme.vars.palette.error.mainChannel} /  0.3)`
-      : alpha(theme.palette.error.main, 0.3),
+    backgroundColor: theme.alpha((theme.vars || theme).palette.error.main, 0.3),
   },
 }));
```
