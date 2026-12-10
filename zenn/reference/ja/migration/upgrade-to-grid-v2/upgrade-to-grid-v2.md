---
title: "Grid v2へのアップグレード（Upgrade to Grid v2）"
original: "Upgrade to Grid v2"
---

# Grid v2へのアップグレード（Upgrade to Grid v2）

<p class="description">このガイドでは、GridLegacyコンポーネントからGridコンポーネントへ移る方法と理由を説明します。</p>

:::annot
このページの要点
- v7では、以前のGridが`GridLegacy`に、新しいGridが`Grid`になりました（v6では`Grid2`、v5では`Unstable_Grid2`）
- 新しいGridでは`item`と`zeroMinWidth`のpropsが無くなり、すべてのグリッドがアイテムとして扱われます
- v6からは、ブレークポイントごとの大きさを`size` propにまとめて書き、`true`は`"grow"`になりました
- `direction="column"`には対応せず、既定ではコンテナーの幅いっぱいに広がりません
:::

## Gridコンポーネントのバージョン（Grid component versions）

Material UI v7では、GridLegacyコンポーネントは非推奨になり、Gridに置き換わりました。Gridには、いくつもの新しい機能と、開発のしやすさの大きな改善があります。このガイドでは、GridLegacyからGridへアップグレードする方法を説明し、Material UI v5、v6、v7それぞれの詳細も含めます。

## アップグレードする理由（Why you should upgrade）

Gridには、GridLegacyと比べて次の改善があります。

- CSS変数を使い、クラスのセレクターによるCSSの詳細度をなくしました。好きなスタイルを`sx` propで制御できます
- `item` propを指定しなくても、すべてのグリッドがアイテムとして扱われます
- [オフセットの機能](/material-ui/react-grid/#offset)で、配置をより柔軟に決められます
- [入れ子のグリッド](/material-ui/react-grid/#nested-grid)に、深さの制限がなくなりました
- 実装に負のマージンを使わないので、はみ出しません

## アップグレードの方法（How to upgrade）

### 前提条件（Prerequisites）

このアップグレードを進める前に、次のことを確かめてください。

- Material UI v5以降を使っていること
- Material UIのバージョンを上げている途中なら、先にそのアップグレードを終えること

### 1. インポートを更新する（1. Update the import）

使っているMaterial UIのバージョンに応じて、インポートを次のように更新する必要があります。

<codeblock storageKey="material-ui-version">

```diff v7
 // The legacy Grid component is named GridLegacy
-import Grid from '@mui/material/GridLegacy';

 // The updated Grid component is named Grid
+import Grid from '@mui/material/Grid';

```

```diff v6
 // The legacy Grid component is named Grid
-import Grid from '@mui/material/Grid';

 // The updated Grid component is named Grid2
+import Grid from '@mui/material/Grid2';
```

```diff v5
 // The legacy Grid component is named Grid
-import Grid from '@mui/material/Grid';

 // The updated Grid component is named Unstable_Grid2
+import Grid from '@mui/material/Unstable_Grid2';
```

</codeblock>

### 2. 以前のpropsを外す（2. Remove legacy props）

新しいGridでは、`item`と`zeroMinWidth`のpropsは削除されました。これらは外しても問題ありません。

```diff
-<Grid item zeroMinWidth>
+<Grid>
```

### 3. 大きさのpropsを更新する（3. Update the size props）

:::warning
Material UI v5を使っている場合は、この手順を飛ばしてください。
:::

GridLegacyコンポーネントでは、大きさのpropsの名前はテーマのブレークポイントに対応していました。既定のテーマでは`xs`、`sm`、`md`、`lg`、`xl`です。

Material UI v6からは、新しいGridでこれらのpropsは`size`という名前に変わりました。

```diff
 <Grid
-  xs={12}
-  sm={6}
+  size={{ xs: 12, sm: 6 }}
 >
```

すべてのブレークポイントで大きさが同じなら、1つの値で書けます。

```diff
-<Grid xs={6}>
+<Grid size={6}>
```

また、大きさのpropsの`true`という値は、`"grow"`に名前が変わりました。

```diff
-<Grid xs>
+<Grid size="grow">
```

大きさのpropsを更新するには、次のcodemodを使えます。

<codeblock storageKey="material-ui-version">

```bash v7
npx @mui/codemod@latest v7.0.0/grid-props <path/to/folder>
```

```bash v6
npx @mui/codemod@latest v6.0.0/grid-v2-props <path/to/folder>
```

```text v5
Skip this step if you're using Material UI v5.
```

</codeblock>

:::warning
このcodemodを使う前に、[インポートを更新](#1-update-the-import)しておく必要があります。
:::

### 4. 以前の負のマージンを選ぶ（4. Opt in to legacy negative margins）

:::warning
Material UI v6かv7を使っている場合は、この手順を飛ばしてください。
:::

Material UI v5を使っていて、GridLegacyと同じように負のマージンを当てたい場合は、グリッドのコンテナーに`disableEqualOverflow={true}`を指定します。すべてのグリッドに当てるには、テーマに既定のpropsを足します。

```js
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

const theme = createTheme({
  components: {
    MuiGrid2: {
      defaultProps: {
        // all grids under this theme will apply
        // negative margin on the top and left sides.
        disableEqualOverflow: true,
      },
    },
  },
});

function Demo() {
  return (
    <ThemeProvider theme={theme}>
      <Grid container>...grids</Grid>
    </ThemeProvider>
  );
}
```

## よくある問題（Common issues）

### 列の方向（Column direction）

`direction="column"`や`direction="column-reverse"`は使えません。これらの値でGridLegacyを使ったレイアウトは、新しいGridに切り替えると崩れることがあります。縦のレイアウトが必要な場合は、[Gridのドキュメント](/material-ui/react-grid/#column-direction)の手順に従ってください。

### コンテナーの幅（Container width）

新しいGridコンポーネントは、既定ではコンテナーの幅いっぱいには広がりません。幅いっぱいに広げる必要がある場合は、`sx` propを使えます。

```diff
-<GridLegacy container>
+<Grid container sx={{ width: '100%' }}>

 // alternatively, if the Grid's parent is a flex container:
-<GridLegacy container>
+<Grid container sx={{ flexGrow: 1 }}>
```

### ラップしたGridコンポーネントはcodemodの対象にならない（Codemod not covering wrapped Grid components）

用意したcodemodは、ほかのコンポーネントで包んだGridコンポーネントや、styledでスタイルを当てたGridコンポーネントを対象にしません。

```jsx
// The codemod won't cover StyledGrid
const StyledGrid = styled(Grid)({
  // styles
});

// The codemod won't cover WrappedGrid
const WrappedGrid = (props) => <Grid {...props} />;
```

これらのコンポーネントは、手で更新する必要があります。

## ドキュメントのページ（Documentation pages）

- Grid:
  - [ドキュメント](/material-ui/react-grid/)
  - [API](/material-ui/api/grid/)
