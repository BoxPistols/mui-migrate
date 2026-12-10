---
title: "v5の破壊的変更 その2：コアのコンポーネント（Breaking changes in v5, part two: core components）"
original: "Breaking changes in v5, part two: core components"
---

## ExpansionPanelSummary

### focusedをfocusVisibleに名前を変える（Rename focused to focusVisible）

名前を揃えるため、`focused`を`focusVisible`に変えます。

```diff
 <AccordionSummary
   classes={{
-    focused: 'custom-focus-visible-classname',
+    focusVisible: 'custom-focus-visible-classname',
   }}
 />
```

### IconButtonProps propを外す（Remove IconButtonProps prop）

`AccordionSummary`（以前の`ExpansionPanelSummary`）から`IconButtonProps` propを外します。

このコンポーネントは`IconButton`ではなく`<div>`要素をレンダーするので、このpropは要らなくなりました。

## Fab

### roundをcircularに名前を変える（Rename round to circular）

```diff
-<Fab variant="round">
+<Fab variant="circular">
```

### spanとlabelを外す（Remove span and label）

子要素を包んでいた`span`要素を外しました。`label`のclassKeyも外しました。

この変更の詳しい内容は[このGitHubのプルリクエスト](https://github.com/mui/material-ui/pull/27112)にあります。この要素は、以前はiOSのために必要でした。

```diff
 <button class="MuiFab-root">
-  <span class="MuiFab-label">
     {children}
-  </span>
 </button>
```

## FormControl

### 既定のバリアントを変える（Update default variant）

既定のバリアントを`standard`から`outlined`に変えます。

`standard`はMaterial Designのガイドラインから外されました。

:::success
これは[variant-propのcodemod](/material-ui/migration/migration-v4/#variant-prop)で処理されます。このcodemodを実行する前に、説明をよく読んでください。
:::

```diff
-<FormControl value="Standard" />
-<FormControl value="Outlined" variant="outlined" />
+<FormControl value="Standard" variant="standard" />
+<FormControl value="Outlined" />
```

## FormControlLabel

### label propが必須になる（Add required label prop）

`label` propが必須になりました。`label`なしで`FormControlLabel`を使っていた場合は、`control` propに渡していた値だけに置き換えられます。

```diff
-<FormControlLabel control={<Checkbox />} />
+<Checkbox />
```

## Grid

### justify propの名前を変える（Rename justify prop）

CSSのプロパティの名前に揃えるため、`justify` propを`justifyContent`に変えます。

```diff
-<Grid justify="center">
+<Grid justifyContent="center">
```

### alignとjustifyのpropsとクラスを外す（Remove align and justify props and classes）

`alignItems`・`alignContent`・`justifyContent`のpropsを、それぞれのクラスとスタイルの上書きのキーとあわせて外しました。外したものは次のとおりです。

"align-items-xs-center", "align-items-xs-flex-start", "align-items-xs-flex-end", "align-items-xs-baseline", "align-content-xs-center", "align-content-xs-flex-start", "align-content-xs-flex-end", "align-content-xs-space-between", "align-content-xs-space-around", "justify-content-xs-center", "justify-content-xs-flex-end", "justify-content-xs-space-between", "justify-content-xs-space-around"、"justify-content-xs-space-evenly"。

これらのpropsは、`Grid`コンポーネント自体ではなく、MUI Systemの一部として扱われるようになりました。

これらに対して引き続き上書きを足したい場合は、[`styleOverrides`の値にコールバックを使う方法](https://v5.mui.com/material-ui/customization/theme-components/#overrides-based-on-props)を使えます。

```diff
 const theme = createTheme({
   components: {
     MuiGrid: {
-      styleOverrides: {
-        'align-items-xs-flex-end': {
-          marginTop: 20,
-        },
-      },
+      styleOverrides: ({ ownerState }) => ({
+        ...ownerState.alignItems === 'flex-end' && {
+          marginTop: 20,
+        },
+      }),
     },
   },
 });
```

### 負のマージンの変更（Change negative margins）

負のマージンは、グリッドのコンテナーの上と左の辺にだけ当たります。すべての辺に負のマージンが必要な場合は、新しいGrid v2を使うことをおすすめします。

```diff
- import Grid from '@mui/material/Grid';
+ import Grid from '@mui/material/Grid2';
```

Grid2について詳しくは、[Grid2コンポーネントのドキュメント](/material-ui/react-grid/)と[アップグレードのガイド](/material-ui/migration/upgrade-to-grid-v2/)を見てください。

:::info
Grid2はMaterial UI v5.9.1で入り、既定ですべての辺に負のマージンを持ちます。
:::

## GridList

### GridListコンポーネントの名前を変える（Rename GridList component）

いまのMaterial Designでの呼び名に揃えるため、`GridList`のコンポーネントを`ImageList`に名前を変えます。

### GridListのpropsの名前を変える（Rename GridList props）

- CSSの属性に揃えるため、GridListの`spacing` propを`gap`に名前を変えます。
- GridListの`cellHeight` propを`rowHeight`に名前を変えます。
- GridListに`variant` propを足します。
- GridListItemBarの`actionPosition` propを`position`に名前を変えます（関係するクラス名の変更にも注意してください）。

### CSSのobject-fitを使う（Use CSS object-fit）

CSSの`object-fit`を使います。IE 11に対応するには、[このnpmのパッケージ](https://www.npmjs.com/package/object-fit-images)のようなポリフィルを使うか、v4のコンポーネントを使い続けてください。

```diff
-import GridList from '@mui/material/GridList';
-import GridListTile from '@mui/material/GridListTile';
-import GridListTileBar from '@mui/material/GridListTileBar';
+import ImageList from '@mui/material/ImageList';
+import ImageListItem from '@mui/material/ImageListItem';
+import ImageListItemBar from '@mui/material/ImageListItemBar';

-<GridList spacing={8} cellHeight={200}>
-  <GridListTile>
+<ImageList gap={8} rowHeight={200}>
+  <ImageListItem>
    <img src="file.jpg" alt="Image title" />
-    <GridListTileBar
+    <ImageListItemBar
      title="Title"
      subtitle="Subtitle"
    />
-  </GridListTile>
-</GridList>
+  </ImageListItem>
+</ImageList>
```

## Hidden

### 非推奨のコンポーネントを置き換える（Replace deprecated component）

このコンポーネントは、同じ働きを[`sx`](/system/getting-started/the-sx-prop/) propや[`useMediaQuery`](/material-ui/react-use-media-query/)フックで作れるため、非推奨になりました。

:::success
これは[preset-safeのcodemod](/material-ui/migration/migration-v4/#preset-safe)で、アプリケーションが落ちないように仮の`Hidden`コンポーネントを当てることで処理されます。ただし、そのあとの修正が必要です。
:::

`implementation="css"`は、`sx` propで置き換えます。

```diff
-<Hidden implementation="css" xlUp><Paper /></Hidden>
-<Hidden implementation="css" xlUp><button /></Hidden>
+<Paper sx={{ display: { xl: 'none', xs: 'block' } }} />
+<Box component="button" sx={{ display: { xl: 'none', xs: 'block' } }} />
```

```diff
-<Hidden implementation="css" mdDown><Paper /></Hidden>
-<Hidden implementation="css" mdDown><button /></Hidden>
+<Paper sx={{ display: { xs: 'none', md: 'block' } }} />
+<Box component="button" sx={{ display: { xs: 'none', md: 'block' } }} />
```

`implementation="js"`は、`useMediaQuery`フックで置き換えます。

```diff
-<Hidden implementation="js" xlUp><Paper /></Hidden>
+const hidden = useMediaQuery(theme => theme.breakpoints.up('xl'));
+return hidden ? null : <Paper />;
```

## Icon

### fontSize="default"を外す（Remove fontSize="default"）

名前を揃えるため、`fontSize`の既定値を`default`から`medium`に変えました。もし値`default`を使っていた場合は、そのpropを外せます。

```diff
-<Icon fontSize="default">icon-name</Icon>
+<Icon>icon-name</Icon>
```

## IconButton

### size propを変える（Update size prop）

既定のサイズのパディングを8pxに減らし、全体で40pxになりました。

以前の既定のサイズである48pxにするには、`size="large"`を使います。

この変更は、Material Designがアイコンボタンのパターンを文書にしなくなったときに、Googleの製品に合わせるために行いました。

```diff
- <IconButton>
+ <IconButton size="large">
```

### spanとlabelを外す（Remove span and label）

子要素を包んでいた`span`要素を外しました。`label`のclassKeyも外しました。

この変更の詳しい内容は[このGitHubのプルリクエスト](https://github.com/mui/material-ui/pull/26666)にあります。この要素は、以前はiOSのために必要でした。

```diff
 <button class="MuiIconButton-root">
-  <span class="MuiIconButton-label">
     <svg />
-  </span>
 </button>
```

## Link

### underline propの既定値を変える（Update default underline prop）

`underline` propの既定値を`"hover"`から`"always"`に変えました。

v4の振る舞いに戻すには、テーマで`defaultProps`を当てます。

:::success
これは[link-underline-hoverのcodemod](/material-ui/migration/migration-v4/#link-underline-hover)で処理されます。このcodemodを実行する前に、説明をよく読んでください。
:::

```js
createTheme({
  components: {
    MuiLink: {
      defaultProps: {
        underline: 'hover',
      },
    },
  },
});
```

## Menu

### トランジションのpropsを変える（Update transition props）

`on*`のトランジションのpropsを外しました。代わりに`TransitionProps`を使います。

```diff
 <Menu
-  onEnter={onEnter}
-  onEntered={onEntered}
-  onEntering={onEntering}
-  onExit={onExit}
-  onExited={onExited}
-  onExiting={onExiting}
+  TransitionProps={{
+    onEnter,
+    onEntered,
+    onEntering,
+    onExit,
+    onExited,
+    onExiting,
+  }}
 >
```

:::info
`selectedMenu`のバリアントは、選んだ項目をアンカーと縦方向に揃えなくなりました。
:::

### anchorOrigin.verticalの既定値を変える（Change default anchorOrigin.vertical value）

Material Designのガイドラインに従うため、`anchorOrigin.vertical`の既定値を変えます。

メニューは、アンカーに重ねてではなく、アンカーの下に表示されるようになりました。

以前の振る舞いには、次のように戻せます。

```diff
 <Menu
+  anchorOrigin={{
+    vertical: 'top',
+    horizontal: 'left',
+  }}
```

## MenuItem

### CSSのクラス名を変える（Update CSS class names）

`MenuItem`コンポーネントは、`ListItem`ではなく`ButtonBase`コンポーネントを継承するようになりました。

「MuiListItem-\*」に関わるクラス名を外したので、`ListItem`のテーマを設定しても`MenuItem`には効かなくなりました。

```diff
-<li className="MuiButtonBase-root MuiMenuItem-root MuiListItem-root">
+<li className="MuiButtonBase-root MuiMenuItem-root">
```

### listItemClasses propを置き換える（Replace listItemClasses prop）

`listItemClasses` propを外しました。代わりに`classes`を使います。

```diff
-<MenuItem listItemClasses={{...}}>
+<MenuItem classes={{...}}>
```

[MenuItemのCSSのAPI](/material-ui/api/menu-item/#classes)も読んでください。

## Modal

### disableBackdropClick propを外す（Remove disableBackdropClick prop）

`disableBackdropClick` propは重複しているので外します。

代わりに、`onClose`で`reason === 'backdropClick'`を使います。

```diff
 <Modal
-  disableBackdropClick
-  onClose={handleClose}
+  onClose={(event, reason) => {
+    if (reason !== 'backdropClick') {
+      handleClose(event, reason);
+    }
+  }}
 />
```

### onEscapeKeyDown propを外す（Remove `onEscapeKeyDown` prop）

`onEscapeKeyDown` propは重複しているので外します。

代わりに、`onClose`で`reason === "escapeKeyDown"`を使います。

```diff
 <Modal
-  onEscapeKeyDown={handleEscapeKeyDown}
+  onClose={(event, reason) => {
+    if (reason === 'escapeKeyDown') {
+      handleEscapeKeyDown(event);
+    }
+  }}
 />
```

### onRendered propを外す（Remove `onRendered` prop）

`onRendered` propを外します。

用途に応じて、子要素に[コールバックのref](https://react.dev/learn/manipulating-the-dom-with-refs#how-to-manage-a-list-of-refs-using-a-ref-callback)を使うか、子コンポーネントの中でエフェクトのフックを使います。

## NativeSelect

### selectMenuのスロットを外す（Remove selectMenu slot）

`selectMenu`のスロットを`select`にまとめます。`selectMenu`のスロットは重複していました。

`root`のスロットは、select要素ではなくルート要素に当たるようになりました。

```diff
-<NativeSelect classes={{ root: 'class1', select: 'class2', selectMenu: 'class3' }} />
+<NativeSelect classes={{ select: 'class1 class2 class3' }} />
```

## OutlinedInput

### labelWidth propを置き換える（Replace labelWidth prop）

`labelWidth` propを外します。

いまは`label` propが同じ役割を果たします。outlinedの枠の切れ目を、JavaScriptでの計測ではなくCSSのレイアウトで描きます。

```diff
-<OutlinedInput labelWidth={20} />
+<OutlinedInput label="First Name" />
```

## Paper

### ダークモードでの背景の不透明度を変える（Change dark mode background opacity）

ダークモードでは、エレベーションに応じて背景の不透明度を変えます。

この変更は、Material Designのガイドラインにより沿うために行いました。

テーマで元に戻せます。

```diff
 const theme = createTheme({
   components: {
     MuiPaper: {
+      styleOverrides: { root: { backgroundImage: 'unset' } },
     },
   },
 });
```

## Pagination

### インポートを変える（Update import）

このコンポーネントをlabからcoreに移します。

このコンポーネントは安定したものとして扱われるようになりました。

```diff
-import Pagination from '@mui/lab/Pagination';
-import PaginationItem from '@mui/lab/PaginationItem';
-import { usePagination } from '@mui/lab/Pagination';
+import Pagination from '@mui/material/Pagination';
+import PaginationItem from '@mui/material/PaginationItem';
+import usePagination from '@mui/material/usePagination';
```

### roundをcircularに名前を変える（Rename round to circular）

```diff
-<Pagination shape="round">
-<PaginationItem shape="round">
+<Pagination shape="circular">
+<PaginationItem shape="circular">
```

## Popover

### トランジションのpropsを変える（Update transition props）

`on*`のトランジションのpropsを外しました。

代わりに`TransitionProps`を使います。

```diff
  <Popover
-  onEnter={onEnter}
-  onEntered={onEntered}
-  onEntering={onEntering}
-  onExit={onExit}
-  onExited={onExited}
-  onExiting={onExiting}
+  TransitionProps={{
+    onEnter,
+    onEntered,
+    onEntering,
+    onExit,
+    onExited,
+    onExiting,
+  }}
  >
```

### getContentAnchorEl propを外す（Remove getContentAnchorEl prop）

位置を決める処理を単純にするため、`getContentAnchorEl` propを外しました。

## Popper

### v1からv2に上げる（Upgrade from v1 to v2）

[Popper.js](https://github.com/floating-ui/popper-docs)をv1からv2に上げます。

CSSの接頭辞が変わりました。

```diff
  popper: {
    zIndex: 1,
-  '&[x-placement*="bottom"] .arrow': {
+  '&[data-popper-placement*="bottom"] .arrow': {
```

メソッドの名前が変わりました。

```diff
-popperRef.current.scheduleUpdate()
+popperRef.current.update()
```

```diff
-popperRef.current.update()
+popperRef.current.forceUpdate()
```

ModifiersのAPIは大きく変わったため、ここではすべてを扱えません。

詳しくは[Popper.jsの移行のガイド](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/migration-guide.md)を読んでください。

## Portal

### onRendered propを外す（Remove onRendered prop）

`onRendered` propを外します。

用途に応じて、子要素に[コールバックのref](https://react.dev/learn/manipulating-the-dom-with-refs#how-to-manage-a-list-of-refs-using-a-ref-callback)を使うか、子コンポーネントの中でエフェクトのフックを使います。

## Radio

### color propの既定値を変える（Update default color prop）

Radioの`color` propは、既定で"primary"になりました。

引き続き"secondary"の色を使うには、`secondary`を明示する必要があります。

これにより、RadioがMaterial Designのガイドラインに近づきます。

```diff
-<Radio />
+<Radio color="secondary" />
```

### CSSのクラスを変える（Update CSS classes）

このコンポーネントには、`.MuiIconButton-root`と`.MuiIconButton-label`のクラス名が付かなくなりました。

代わりに`.MuiButtonBase-root`を対象にします。

```diff
- <span class="MuiIconButton-root MuiButtonBase-root MuiRadio-root PrivateSwitchBase-root">
-   <span class="MuiIconButton-label">
-     <input class="PrivateSwitchBase-input">
+ <span class="MuiButtonBase-root MuiRadio-root PrivateSwitchBase-root">
+   <span class="PrivateSwitchBase-input">
```

## Rating

### インポートを変える（Update imports）

このコンポーネントをlabからcoreに移します。

このコンポーネントは安定したものとして扱われるようになりました。

```diff
-import Rating from '@mui/lab/Rating';
+import Rating from '@mui/material/Rating';
```

### 既定の空のアイコンを変える（Change default empty icon）

アクセシビリティを高めるため、既定の空のアイコンを変えます。

独自の`icon` propを渡していて`emptyIcon` propを渡していない場合は、次のように以前の振る舞いに戻せます。

```diff
 <Rating
   icon={customIcon}
+  emptyIcon={null}
 />
```

### visuallyhiddenの名前を変える（Rename visuallyhidden）

名前を揃えるため、`visuallyhidden`を`visuallyHidden`に変えます。

```diff
  <Rating
    classes={{
-    visuallyhidden: 'custom-visually-hidden-classname',
+    visuallyHidden: 'custom-visually-hidden-classname',
    }}
  />
```

## RootRef

### コンポーネントを外す（Remove component）

このコンポーネントは削除されました。

MUIのコンポーネントの元にあるDOMノードへの参照は、`ref` propで得られます。

このコンポーネントは[`ReactDOM.findDOMNode`](https://legacy.reactjs.org/docs/react-dom.html#finddomnode)に頼っていましたが、これは[`React.StrictMode`では非推奨](https://react.dev/reference/react/StrictMode#warning-about-deprecated-finddomnode-usage)です。

:::success
これは[preset-safeのcodemod](/material-ui/migration/migration-v4/#preset-safe)で、アプリケーションが落ちないように仮の`RootRef`コンポーネントを当てることで処理されます。ただし、そのあとの修正が必要です。
:::

```diff
-<RootRef rootRef={ref}>
-  <Button />
-</RootRef>
+<Button ref={ref} />
```

## Select

### 既定のバリアントを変える（Update default variant）

既定のバリアントを`standard`から`outlined`に変えます。

`standard`はMaterial Designのガイドラインから外されました。

`Select`をフォームのコントロールのコンポーネントと組み合わせている場合は、`FormControl`だけを変えれば足ります。Selectはバリアントをコンテキストから受け継ぎます。

:::success
これは[variant-propのcodemod](/material-ui/migration/migration-v4/#variant-prop)で処理されます。このcodemodを実行する前に、説明をよく読んでください。
:::

```diff
-<Select value="Standard" />
-<Select value="Outlined" variant="outlined" />
+<Select value="Standard" variant="standard" />
+<Select value="Outlined" />
```

### labelWidth propを置き換える（Replace labelWidth prop）

`labelWidth` propを外します。

いまは`label` propが同じ役割を果たします。`outlined`のバリアントの枠の切れ目を、JavaScriptでの計測ではなくCSSのレイアウトで描きます。

`TextField`は、これを既定で処理しています。

```diff
-<Select variant="outlined" labelWidth={20} />
+<Select variant="outlined" label="Gender" />
```

### selectMenuのスロットを外す（Remove selectMenu slot）

`selectMenu`のスロットを`select`にまとめます。`selectMenu`のスロットは重複していました。

`root`のスロットは、select要素ではなくルート要素に当たるようになりました。

```diff
-<Select classes={{ root: 'class1', select: 'class2', selectMenu: 'class3' }} />
+<Select classes={{ select: 'class1 class2 class3' }} />
```

### イベントの型を変える（Update event type (TypeScript)）

`onChange`の`event`の型は、`React.ChangeEvent`ではなく`SelectChangeEvent<T>`になりました。

```diff
+ import Select, { SelectChangeEvent } from '@mui/material/Select';

-<Select onChange={(event: React.SyntheticEvent, value: unknown) => {}} />
+<Select onChange={(event: SelectChangeEvent<T>, child: React.ReactNode) => {}} />
```

これは、変更を起こしたイベントの`event.target`を上書きしないようにするために必要でした。
