---
title: "移行：非推奨のAPIからの移行（2/3）Drawer"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/)
:::

## Drawer

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#drawer-props)を使います。

```bash
npx @mui/codemod@latest deprecations/drawer-props <path>
```

### BackdropProps

Drawerの`BackdropProps` propは非推奨になりました。代わりに`slotProps.backdrop`を使います。

```diff
 <Drawer
-  BackdropProps={backdropProps}
+  slotProps={{ backdrop: backdropProps }}
 />
```

### PaperProps

Drawerの`PaperProps` propは非推奨になりました。代わりに`slotProps.paper`を使います。

```diff
 <Drawer
-  PaperProps={paperProps}
+  slotProps={{ paper: paperProps }}
 />
```

### SlideProps

Drawerの`SlideProps` propは非推奨になりました。代わりに`slotProps.transition`を使います。

```diff
 <Drawer
-  SlideProps={slideProps}
+  slotProps={{ transition: slideProps }}
 />
```

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#drawer-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/drawer-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

次のpropsを組み合わせたCSSクラスは非推奨になりました。

- `paper`と`anchor`
- `paper`、`anchor`、`docked`

移行の方法は次のとおりです。

```diff
-.MuiDrawer-paperAnchorBottom
+.MuiDrawer-anchorBottom > .MuiDrawer-paper
-.MuiDrawer-paperAnchorLeft
+.MuiDrawer-anchorLeft > .MuiDrawer-paper
-.MuiDrawer-paperAnchorRight
+.MuiDrawer-anchorRight > .MuiDrawer-paper
-.MuiDrawer-paperAnchorTop
+.MuiDrawer-anchorTop > .MuiDrawer-paper
-.MuiDrawer-paperAnchorDockedBottom
+.MuiDrawer-docked.MuiDrawer-anchorBottom > .MuiDrawer-paper
-.MuiDrawer-paperAnchorDockedLeft
+.MuiDrawer-docked.MuiDrawer-anchorLeft > .MuiDrawer-paper
-.MuiDrawer-paperAnchorDockedRight
+.MuiDrawer-docked.MuiDrawer-anchorRight > .MuiDrawer-paper
-.MuiDrawer-paperAnchorDockedTop
+.MuiDrawer-docked.MuiDrawer-anchorTop > .MuiDrawer-paper
```

```diff
 import { drawerClasses } from '@mui/material/Drawer';

 MuiDrawer: {
   styleOverrides: {
     root: {
-      [`.${drawerClasses.paperAnchorBottom}`]: {
+      [`&.${drawerClasses.anchorBottom} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
-      [`.${drawerClasses.paperAnchorLeft}`]: {
+      [`&.${drawerClasses.anchorLeft} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
-      [`.${drawerClasses.paperAnchorRight}`]: {
+      [`&.${drawerClasses.anchorRight} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
-      [`.${drawerClasses.paperAnchorTop}`]: {
+      [`&.${drawerClasses.anchorTop} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
-      [`.${drawerClasses.paperAnchorDockedBottom}`]: {
+      [`&.${drawerClasses.docked}.${drawerClasses.anchorBottom} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
-      [`.${drawerClasses.paperAnchorDockedLeft}`]: {
+      [`&.${drawerClasses.docked}.${drawerClasses.anchorLeft} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
-      [`.${drawerClasses.paperAnchorDockedRight}`]: {
+      [`&.${drawerClasses.docked}.${drawerClasses.anchorRight} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
-      [`.${drawerClasses.paperAnchorDockedTop}`]: {
+      [`&.${drawerClasses.docked}.${drawerClasses.anchorTop} > .${drawerClasses.paper}`]: {
         color: 'red',
       },
     },
   },
 },
```

## FilledInput

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#filled-input-props)を使います。

```bash
npx @mui/codemod@latest deprecations/filled-input-props <path>
```

### components

FilledInputの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <FilledInput
-  components={{ Input: CustomInput, Root: CustomRoot }}
+  slots={{ input: CustomInput, root: CustomRoot }}
 />
```

### componentsProps

FilledInputの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <FilledInput
-  componentsProps={{ input: { id: 'test-input-id', root: { id: 'test-root-id' } } }}
+  slotProps={{ input: { id: 'test-input-id', root: { id: 'test-root-id' } } }}
 />
```

## FormControlLabel

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#form-control-label-props)を使います。

```bash
npx @mui/codemod@latest deprecations/form-control-label-props <path>
```

### componentsProps

FormControlLabelの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <FormControlLabel
-  componentsProps={{ typography: typographyProps }}
+  slotProps={{ typography: typographyProps }}
 />
```

## Input

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#input-props)を使います。

```bash
npx @mui/codemod@latest deprecations/input-props <path>
```

### components

Inputの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <Input
-  components={{ Input: CustomInput, Root: CustomRoot }}
+  slots={{ input: CustomInput, root: CustomRoot }}
 />
```

### componentsProps

Inputの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <Input
-  componentsProps={{ input: { id: 'test-input-id', root: { id: 'test-root-id' } } }}
+  slotProps={{ input: { id: 'test-input-id', root: { id: 'test-root-id' } } }}
 />
```

## InputBase

次の節で説明するとおりにコードを移行するには、下の[input-base-props-codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#input-base-props)と[input-base-classes-codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#input-base-classes)の2つのcodemodを使います。

```bash
npx @mui/codemod@latest deprecations/input-base-props <path>
npx @mui/codemod@latest deprecations/input-base-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`input`クラスと、ほかのprops（`size`、`type`、`multiline`、`adornedStart`、`adornedEnd`、`hiddenLabel`）を組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
-.MuiInputBase-root .MuiInputBase-inputSizeSmall
+.MuiInputBase-root.MuiInputBase-sizeSmall > .MuiInputBase-input
-.MuiInputBase-root .MuiInputBase-inputMultiline
+.MuiInputBase-root.MuiInputBase-multiline > .MuiInputBase-input
-.MuiInputBase-root .MuiInputBase-inputAdornedStart
+.MuiInputBase-root.MuiInputBase-adornedStart > .MuiInputBase-input
-.MuiInputBase-root .MuiInputBase-inputAdornedEnd
+.MuiInputBase-root.MuiInputBase-adornedEnd > .MuiInputBase-input
-.MuiInputBase-root .MuiInputBase-inputHiddenLabel
+.MuiInputBase-root.MuiInputBase-hiddenLabel > .MuiInputBase-input
```

```diff
 import { inputBaseClasses } from '@mui/material/InputBase';

 MuiInputBase: {
   styleOverrides: {
     root: {
-      [`& .${inputBaseClasses.inputSizeSmall}`]: {
+      [`&.${inputBaseClasses.sizeSmall} > .${inputBaseClasses.input}`]: {
         color: 'red',
       },
-      [`& .${inputBaseClasses.inputMultiline}`]: {
+      [`&.${inputBaseClasses.multiline} > .${inputBaseClasses.input}`]: {
         color: 'red',
       },
-      [`& .${inputBaseClasses.inputAdornedStart}`]: {
+      [`&.${inputBaseClasses.adornedStart} > .${inputBaseClasses.input}`]: {
         color: 'red',
       },
-      [`& .${inputBaseClasses.inputAdornedEnd}`]: {
+      [`&.${inputBaseClasses.adornedEnd} > .${inputBaseClasses.input}`]: {
         color: 'red',
       },
-      [`& .${inputBaseClasses.inputHiddenLabel}`]: {
+      [`&.${inputBaseClasses.hiddenLabel} > .${inputBaseClasses.input}`]: {
         color: 'red',
       },
     },
   },
 },
```

### components

InputBaseの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <InputBase
-  components={{ Input: CustomInput, Root: CustomRoot }}
+  slots={{ input: CustomInput, root: CustomRoot }}
 />
```

### componentsProps

InputBaseの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <Input
-  componentsProps={{ input: { id: 'test-input-id' }, root: { id: 'test-root-id' } }}
+  slotProps={{ input: { id: 'test-input-id' }, root: { id: 'test-root-id' } }}
 />
```

### disableInjectingGlobalStyles

InputBaseの`disableInjectingGlobalStyles` propは非推奨になりました。自動入力（auto-fill）のキーフレームは入力欄のスタイルと一緒に挿入されるようになり、入力欄ごとのスタイルシートが作られなくなったため、このpropで避ける必要がなくなりました。このpropを削除し、あわせて、このpropを使うときに必要だった自動入力のキーフレームの`GlobalStyles`も削除します。

```diff
 const theme = createTheme({
   components: {
     MuiInputBase: {
-      defaultProps: {
-        disableInjectingGlobalStyles: true,
-      },
     },
   },
 });

 <ThemeProvider theme={theme}>
-  <GlobalStyles
-    styles={{
-      '@keyframes mui-auto-fill': { from: { animationName: 'mui-auto-fill' } },
-      '@keyframes mui-auto-fill-cancel': {
-        from: { animationName: 'mui-auto-fill-cancel' },
-      },
-    }}
-  />
   ...
 </ThemeProvider>
```

## ListItem

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#list-item-props)を使います。

```bash
npx @mui/codemod@latest deprecations/list-item-props <path>
```

### components

ListItemの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <ListItem
-  components={{ Root: CustomRoot }}
+  slots={{ root: CustomRoot }}
 />
```

### componentsProps

ListItemの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <ListItem
-  componentsProps={{ root: { id: 'root-id' } }}
+  slotProps={{ root: { id: 'root-id' } }}
 />
```

### ContainerComponent

ListItemの`ContainerComponent` propは非推奨になりました。代わりに`slots.root`か`component`を使います。

```diff
 <ListItem
-  ContainerComponent={CustomContainer}
+  slots={{ root: CustomContainer }}
 />
```

### ContainerProps

ListItemの`ContainerProps` propは非推奨になりました。代わりに`slotProps.root`を使います。

```diff
 <ListItem
-  ContainerProps={{ id: 'container-id' }}
+  slotProps={{ root: { id: 'container-id' } }}
 />
```

## ListItemSecondaryAction

### 非推奨のコンポーネント（Deprecated component）

ListItemSecondaryActionコンポーネントは非推奨になりました。代わりにListItemコンポーネントの`secondaryAction` propを使います。

```diff
 <ListItem
+  secondaryAction={
+    <IconButton aria-label="Leave a comment">
+      <CommentIcon />
+    </IconButton>
+  }
   disablePadding
 >
   <ListItemButton>
     <ListItemText primary="John Doe" />
   </ListItemButton>
-  <ListItemSecondaryAction>
-    <IconButton aria-label="Leave a comment">
-      <CommentIcon />
-    </IconButton>
-  </ListItemSecondaryAction>
 </ListItem>
```

## ListItemText

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#list-item-text-props)を使います。

```bash
npx @mui/codemod@latest deprecations/list-item-text-props <path>
```

### primaryTypographyProps

ListItemTextの`primaryTypographyProps` propは非推奨になりました。代わりに`slotProps.primary`を使います。

```diff
 <ListItemText
-  primaryTypographyProps={primaryTypographyProps}
+  slotProps={{ primary: primaryTypographyProps }}
 />
```

### secondaryTypographyProps

ListItemTextの`secondaryTypographyProps` propは非推奨になりました。代わりに`slotProps.secondary`を使います。

```diff
 <ListItemText
-  secondaryTypographyProps={secondaryTypographyProps}
+  slotProps={{ secondary: secondaryTypographyProps }}
 />
```

## ImageListItemBar

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#image-list-item-bar-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/image-list-item-bar-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

次のpropとクラスを組み合わせたCSSクラスは非推奨になりました。

- `position` propと`titleWrap`クラス
- `actionPosition` propと`titleWrap`クラス
- `actionPosition` propと`actionIcon`クラス

移行の方法は次のとおりです。

```diff
-.MuiImageListItemBar-titleWrapBelow
+.MuiImageListItemBar-positionBelow > .MuiImageListItemBar-titleWrap
-.MuiImageListItemBar-titleWrapActionPosLeft
+.MuiImageListItemBar-actionPositionLeft > .MuiImageListItemBar-titleWrap
-.MuiImageListItemBar-titleWrapActionPosRight
+.MuiImageListItemBar-actionPositionRight > .MuiImageListItemBar-titleWrap
-.MuiImageListItemBar-actionIconActionPosLeft
+.MuiImageListItemBar-actionPositionLeft > .MuiImageListItemBar-actionIcon
```

```diff
 import { imageListItemBarClasses } from '@mui/material/ImageListItemBar';

 MuiImageListItemBar: {
   styleOverrides: {
     root: {
-      [`& .${imageListItemBarClasses.titleWrapBelow}`]: {
+      [`&.${imageListItemBarClasses.positionBelow} > .${imageListItemBarClasses.titleWrap}`]: {
         color: 'red',
       },
-      [`& .${imageListItemBarClasses.titleWrapActionPosLeft}`]: {
+      [`&.${imageListItemBarClasses.actionPositionLeft} > .${imageListItemBarClasses.titleWrap}`]: {
         color: 'red',
       },
-      [`& .${imageListItemBarClasses.titleWrapActionPosRight}`]: {
+      [`&.${imageListItemBarClasses.actionPositionRight} > .${imageListItemBarClasses.titleWrap}`]: {
         color: 'red',
       },
-      [`& .${imageListItemBarClasses.actionIconActionPosLeft}`]: {
+      [`&.${imageListItemBarClasses.actionPositionLeft} > .${imageListItemBarClasses.actionIcon}`]: {
         color: 'red',
       },
     },
   },
 },
```

## LinearProgress

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#linear-progress-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/linear-progress-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`variant` propと`color` propの値を組み合わせたCSSクラスは非推奨になりました。

移行の方法は次のとおりです。

```diff
-.MuiLinearProgress-bar1Buffer
+.MuiLinearProgress-buffer > .MuiLinearProgress-bar1
-.MuiLinearProgress-bar1Determinate
+.MuiLinearProgress-determinate > .MuiLinearProgress-bar1
-.MuiLinearProgress-bar1Indeterminate
+.MuiLinearProgress-indeterminate > .MuiLinearProgress-bar1
-.MuiLinearProgress-bar2Buffer
+.MuiLinearProgress-buffer > .MuiLinearProgress-bar2
-.MuiLinearProgress-bar2Indeterminate
+.MuiLinearProgress-indeterminate > .MuiLinearProgress-bar2
-.MuiLinearProgress-barColorPrimary
+.MuiLinearProgress-colorPrimary > .MuiLinearProgress-bar
-.MuiLinearProgress-barColorSecondary
+.MuiLinearProgress-colorSecondary > .MuiLinearProgress-bar
-.MuiLinearProgress-dashedColorPrimary
+.MuiLinearProgress-colorPrimary > .MuiLinearProgress-dashed
-.MuiLinearProgress-dashedColorSecondary
+.MuiLinearProgress-colorSecondary > .MuiLinearProgress-dashed
```

```diff
 import { linearProgressClasses } from '@mui/material/LinearProgress';

 MuiLinearProgress: {
   styleOverrides: {
     root: {
-      [`&.${linearProgressClasses.bar1Buffer}`]: {},
+      [`&.${linearProgressClasses.buffer} > .${linearProgressClasses.bar1}`]: {},
-      [`&.${linearProgressClasses.bar1Determinate}`]: {},
+      [`&.${linearProgressClasses.determinate} > .${linearProgressClasses.bar1}`]: {},
-      [`&.${linearProgressClasses.bar1Indeterminate}`]: {},
+      [`&.${linearProgressClasses.indeterminate} > .${linearProgressClasses.bar1}`]: {},
-      [`&.${linearProgressClasses.bar2Buffer}`]: {},
+      [`&.${linearProgressClasses.buffer} > .${linearProgressClasses.bar2}`]: {},
-      [`&.${linearProgressClasses.bar2Indeterminate}`]: {},
+      [`&.${linearProgressClasses.indeterminate} > .${linearProgressClasses.bar2}`]: {},
-      [`&.${linearProgressClasses.barColorPrimary}`]: {},
+      [`&.${linearProgressClasses.colorPrimary} > .${linearProgressClasses.bar}`]: {},
-      [`&.${linearProgressClasses.barColorSecondary}`]: {},
+      [`&.${linearProgressClasses.colorSecondary} > .${linearProgressClasses.bar}`]: {},
-      [`&.${linearProgressClasses.dashedColorPrimary}`]: {},
+      [`&.${linearProgressClasses.colorPrimary} > .${linearProgressClasses.dashed}`]: {},
-      [`&.${linearProgressClasses.dashedColorSecondary}`]: {},
+      [`&.${linearProgressClasses.colorSecondary} > .${linearProgressClasses.dashed}`]: {},
     },
   },
 }
```

## Menu

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#menu-props)を使います。

```bash
npx @mui/codemod@latest deprecations/menu-props <path>
```

### MenuListProps

Menuの`MenuListProps` propは非推奨になりました。代わりに`slotProps.list`を使います。

```diff
 <Menu
-  MenuListProps={menuListProps}
+  slotProps={{ list: menuListProps }}
 >
```

### TransitionProps

Menuの`TransitionProps` propは非推奨になりました。代わりに`slotProps.transition`を使います。

```diff
 <Menu
-  TransitionProps={transitionProps}
+  slotProps={{ transition: transitionProps }}
 >
```

## MobileStepper

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#mobile-stepper-props)を使います。

```bash
npx @mui/codemod@latest deprecations/mobile-stepper-props <path>
```

### LinearProgressProps

MobileStepperの`LinearProgressProps` propは非推奨になりました。代わりに`slotProps.progress`を使います。

```diff
 <MobileStepper
-  LinearProgressProps={{ color: 'primary' }}
+  slotProps={{ progress: { color: 'primary' } }}
 />
```

## Modal

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#modal-props)を使います。

```bash
npx @mui/codemod@latest deprecations/modal-props <path>
```

### components

Modalの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <Modal
-  components={{ Root: CustomRoot, Backdrop: CustomBackdrop }}
+  slots={{ root: CustomRoot, backdrop: CustomBackdrop }}
 >
```

### componentsProps

Modalの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <Modal
-  componentsProps={{ root: { id: 'root-id' }, backdrop: { id: 'backdrop-id' } }}
+  slotProps={{ root: { id: 'root-id' }, backdrop: { id: 'backdrop-id' } }}
 >
```

### BackdropProps

Modalの`BackdropProps` propは非推奨になりました。代わりに`slotProps.backdrop`を使います。

```diff
 <Modal
-  BackdropProps={{ timeout: 500 }}
+  slotProps={{ backdrop: { timeout: 500 } }}
 >
```

### BackdropComponent

Modalの`BackdropComponent` propは非推奨になりました。代わりに`slots.backdrop`を使います。

```diff
 <Modal
-  BackdropComponent={Backdrop}
+  slots={{ backdrop: Backdrop }}
 >
```

## OutlinedInput

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#outlined-input-props)を使います。

```bash
npx @mui/codemod@latest deprecations/outlined-input-props <path>
```

### components

OutlinedInputの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <OutlinedInput
-  components={{ Input: CustomInput, Root: CustomRoot }}
+  slots={{ input: CustomInput, root: CustomRoot }}
 />
```

### componentsProps

OutlinedInputの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <OutlinedInput
-  componentsProps={{ input: { id: 'test-input-id', root: { id: 'test-root-id' } } }}
+  slotProps={{ input: { id: 'test-input-id', root: { id: 'test-root-id' } } }}
 />
```

## PaginationItem

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#pagination-item-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/pagination-item-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`variant` propと`color` propの値を組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
-.MuiPaginationItem-textPrimary
+.MuiPaginationItem-text.MuiPaginationItem-colorPrimary
-.MuiPaginationItem-outlinedPrimary
+.MuiPaginationItem-outlined.MuiPaginationItem-colorPrimary
-.MuiPaginationItem-textSecondary
+.MuiPaginationItem-text.MuiPaginationItem-colorSecondary
-.MuiPaginationItem-outlinedSecondary
+.MuiPaginationItem-outlined.MuiPaginationItem-colorSecondary
```

```diff
 import { paginationItemClasses } from '@mui/material/PaginationItem';

 MuiPaginationItem: {
   styleOverrides: {
     root: {
-      [`&.${paginationItemClasses.textPrimary}`]: {
+      [`&.${paginationItemClasses.text}.${paginationItemClasses.colorPrimary}`]: {
         color: 'red',
       },
-      [`&.${paginationItemClasses.outlinedPrimary}`]: {
+      [`&.${paginationItemClasses.outlined}.${paginationItemClasses.colorPrimary}`]: {
         color: 'red',
       },
-      [`&.${paginationItemClasses.textSecondary}`]: {
+      [`&.${paginationItemClasses.text}.${paginationItemClasses.colorSecondary}`]: {
         color: 'red',
       },
-      [`&.${paginationItemClasses.outlinedSecondary}`]: {
+      [`&.${paginationItemClasses.outlined}.${paginationItemClasses.colorSecondary}`]: {
         color: 'red',
       },
     },
   },
 },
```

### components

PaginationItemsの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <PaginationItems
-  components={{ first: FirstIcon, last: LastIcon, previous: PreviousIcons, next: NextIcon }}
+  slots={{ first: FirstIcon, last: LastIcon, previous: PreviousIcons, next: NextIcon }}
 />
```

## Popover

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#popover-props)を使います。

```bash
npx @mui/codemod@latest deprecations/popover-props <path>
```

### BackdropComponent

Popoverの`BackdropComponent` propは非推奨になりました。代わりに`slots.backdrop`を使います。

```diff
 <Popover
-  BackdropComponent={Backdrop}
+  slots={{ backdrop: Backdrop }}
 >
```

### BackdropProps

Popoverの`BackdropProps` propは非推奨になりました。代わりに`slotProps.backdrop`を使います。

```diff
 <Popover
-  BackdropProps={{ timeout: 500 }}
+  slotProps={{ backdrop: { timeout: 500 } }}
 >
```

### PaperProps

Popoverの`PaperProps` propは非推奨になりました。代わりに`slotProps.paper`を使います。

```diff
 <Popover
-  PaperProps={{ id: 'paper-id' }}
+  slotProps={{ paper: { id: 'paper-id' } }}
 >
```

### TransitionComponent

Popoverの`TransitionComponent` propは非推奨になりました。代わりに`slots.transition`を使います。

```diff
 <Popover
-  TransitionComponent={Transition}
+  slots={{ transition: Transition }}
 >
```

### TransitionProps

Popoverの`TransitionProps` propは非推奨になりました。代わりに`slotProps.transition`を使います。

```diff
 <Popover
-  TransitionProps={{ timeout: 500 }}
+  slotProps={{ transition: { timeout: 500 } }}
 >
```

## Popper

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#popper-props)を使います。

```bash
npx @mui/codemod@latest deprecations/popper-props <path>
```

### components

Popperの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <Popper
-  components={{ Root: CustomRoot }}
+  slots={{ root: CustomRoot }}
 />
```

### componentsProps

Popperの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <Popper
-  componentsProps={{ root: { id: 'root-id' } }}
+  slotProps={{ root: { id: 'root-id' } }}
 />
```

## Rating

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#rating-props)を使います。

```bash
npx @mui/codemod@latest deprecations/rating-props <path>
```

### IconContainerComponent

Ratingの`IconContainerComponent` propは非推奨になりました。代わりに`slotProps.icon.component`を使います。

```diff
 <Rating
-  IconContainerComponent={CustomIconContainer}
+  slotProps={{ icon: { component: CustomIconContainer }}}
 />
```

## Select

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#select-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/select-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`icon`クラスと`variant` propを組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
- .MuiSelect-iconFilled
+ .MuiSelect-filled ~ .MuiSelect-icon
- .MuiSelect-iconOutlined
+ .MuiSelect-outlined ~ .MuiSelect-icon
- .MuiSelect-iconStandard
+ .MuiSelect-standard ~ .MuiSelect-icon
```

```diff
 import { selectClasses } from '@mui/material/Select';

 MuiSelect: {
   styleOverrides: {
     root: {
-      [`& .${selectClasses.iconFilled}`]: {
+      [`& .${selectClasses.filled} ~ .${selectClasses.icon}`]: {
         color: 'red',
        },
-      [`& .${selectClasses.iconOutlined}`]: {
+      [`& .${selectClasses.outlined} ~ .${selectClasses.icon}`]: {
         color: 'red',
        },
-      [`& .${selectClasses.iconStandard}`]: {
+      [`& .${selectClasses.standard} ~ .${selectClasses.icon}`]: {
         color: 'red',
        },
     },
   },
 },
```

## Slider

次の節で説明するとおりにコードを移行するには、下の[slider-props-codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#slider-props)と[slider-classes-codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#slider-classes)の2つのcodemodを使います。

```bash
npx @mui/codemod@latest deprecations/slider-props <path>
npx @mui/codemod@latest deprecations/slider-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`color` propの値を組み合わせたCSSクラスと、`size` propの値を組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
-.MuiSlider-root .MuiSlider-thumbSizeSmall
+.MuiSlider-root.MuiSlider-sizeSmall > .MuiSlider-thumb
-.MuiSlider-root .MuiSlider-thumbSizeMedium
+.MuiSlider-root.MuiSlider-sizeMedium > .MuiSlider-thumb
-.MuiSlider-root .MuiSlider-thumbColorPrimary
+.MuiSlider-root.MuiSlider-colorPrimary > .MuiSlider-thumb
-.MuiSlider-root .MuiSlider-thumbColorSecondary
+.MuiSlider-root.MuiSlider-colorSecondary > .MuiSlider-thumb
-.MuiSlider-root .MuiSlider-thumbColorError
+.MuiSlider-root.MuiSlider-colorError > .MuiSlider-thumb
-.MuiSlider-root .MuiSlider-thumbColorInfo
+.MuiSlider-root.MuiSlider-colorInfo > .MuiSlider-thumb
-.MuiSlider-root .MuiSlider-thumbColorSuccess
+.MuiSlider-root.MuiSlider-colorSuccess > .MuiSlider-thumb
-.MuiSlider-root .MuiSlider-thumbColorWarning
+.MuiSlider-root.MuiSlider-colorWarning > .MuiSlider-thumb
```

```diff
 import { sliderClasses } from '@mui/material/Slider';

 MuiSlider: {
   styleOverrides: {
     root: {
-      [`& .${sliderClasses.thumbSizeSmall}`]: {
+      [`&.${sliderClasses.sizeSmall} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
-      [`& .${sliderClasses.thumbSizeMedium}`]: {
+      [`&.${sliderClasses.sizeMedium} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
-      [`& .${sliderClasses.thumbColorPrimary}`]: {
+      [`&.${sliderClasses.colorPrimary} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
-      [`& .${sliderClasses.thumbColorSecondary}`]: {
+      [`&.${sliderClasses.colorSecondary} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
-      [`& .${sliderClasses.thumbColorError}`]: {
+      [`&.${sliderClasses.colorError} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
-      [`& .${sliderClasses.thumbColorInfo}`]: {
+      [`& .${sliderClasses.colorInfo} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
-      [`& .${sliderClasses.thumbColorSuccess}`]: {
+      [`&.${sliderClasses.colorSuccess} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
-      [`& .${sliderClasses.thumbColorWarning}`]: {
+      [`&.${sliderClasses.colorWarning} > .${sliderClasses.thumb}`]: {
         color: 'red',
       },
     },
   },
 },
```

### components

Sliderの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <Slider
-  components={{ Track: CustomTrack }}
+  slots={{ track: CustomTrack }}
 />
```

### componentsProps

Sliderの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <Slider
-  componentsProps={{ track: { id: 'track-id' } }}
+  slotProps={{ track: { id: 'track-id' } }}
 />
```

## SwipeableDrawer

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#drawer-props)を使います。

```bash
npx @mui/codemod@latest deprecations/drawer-props <path>
```

### BackdropProps

SwipeableDrawerの`BackdropProps` propは非推奨になりました。代わりに`slotProps.backdrop`を使います。

```diff
 <SwipeableDrawer
-  BackdropProps={backdropProps}
+  slotProps={{ backdrop: backdropProps }}
 />
```

### PaperProps

SwipeableDrawerの`PaperProps` propは非推奨になりました。代わりに`slotProps.paper`を使います。

```diff
 <SwipeableDrawer
-  PaperProps={paperProps}
+  slotProps={{ paper: paperProps }}
 />
```

### SlideProps

SwipeableDrawerの`SlideProps` propは非推奨になりました。代わりに`slotProps.transition`を使います。

```diff
 <SwipeableDrawer
-  SlideProps={slideProps}
+  slotProps={{ transition: slideProps }}
 />
```

## ToggleButtonGroup

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#toggle-button-group-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/toggle-button-group-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`orientation` propの値と`grouped` CSSクラスを組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
-.MuiToggleButtonGroup-root .MuiToggleButtonGroup-groupedHorizontal
+.MuiToggleButtonGroup-root.MuiToggleButtonGroup-horizontal > .MuiToggleButtonGroup-grouped
-.MuiToggleButtonGroup-root .MuiToggleButtonGroup-groupedVertical
+.MuiToggleButtonGroup-root.MuiToggleButtonGroup-vertical > .MuiToggleButtonGroup-grouped
```

```diff
 import { toggleButtonGroupClasses } from '@mui/material/ToggleButtonGroup';

 MuiButtonGroup: {
   styleOverrides: {
     root: {
-      [`& .${toggleButtonGroupClasses.groupedHorizontal}`]: {
+      [`&.${toggleButtonGroupClasses.horizontal} > .${toggleButtonGroupClasses.grouped}`]: {
          color: 'red',
        },
-      [`& .${toggleButtonGroupClasses.groupedVertical}`]: {
+      [`&.${toggleButtonGroupClasses.vertical} > .${toggleButtonGroupClasses.grouped}`]: {
          color: 'red',
       },
     },
   },
 },
```

## Tabs

次の節で説明するとおりにコードを移行するには、下の[tab-props-codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#tabs-props)と[tab-classes-codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#tabs-classes)の2つのcodemodを使います。

```bash
npx @mui/codemod@latest deprecations/tabs-classes <path>
npx @mui/codemod@latest deprecations/tabs-props <path>
```

### flexContainerとflexContainerVerticalのクラス（flexContainer and flexContainerVertical classes）

`flexContainer`クラスは非推奨になりました。代わりに`list`を使います。`vertical` propの値と`flexContainer` CSSクラスを組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
-.MuiTabs-flexContainer
+.MuiTabs-list
-.MuiTabs-flexContainerVertical
+.MuiTabs-list.MuiTabs-vertical
```

```diff
 import { tabsClasses } from '@mui/material/Tabs';

 MuiButtonGroup: {
   styleOverrides: {
     root: {
-      [`& .${tabsClasses.flexContainer}`]: {
+      [`& .${tabsClasses.list}`]: {
          color: 'red',
        },
-      [`& .${tabsClasses.flexContainerVertical}`]: {
+      [`& .${tabsClasses.list}.${tabsClasses.vertical}`]: {
          color: 'red',
       },
     },
   },
 },
```

### ScrollButtonComponent

Tabsの`ScrollButtonComponent` propは非推奨になりました。代わりに`slots.scrollButtons`を使います。

```diff
 <Tabs
-  ScrollButtonComponent={ScrollButtonComponent}
+  slots={{ scrollButtons: ScrollButtonComponent }}
 />
```

### TabScrollButtonProps

Tabsの`TabScrollButtonProps` propは非推奨になりました。代わりに`slotProps.scrollButtons`を使います。

```diff
 <Tabs
-  TabScrollButtonProps={TabScrollButtonProps}
+  slotProps={{ scrollButtons: TabScrollButtonProps }}
 />
```

### TabIndicatorProps

Tabsの`TabIndicatorProps` propは非推奨になりました。代わりに`slotProps.indicator`を使います。

```diff
 <Tabs
-  TabIndicatorProps={TabIndicatorProps}
+  slotProps={{ indicator: TabIndicatorProps }}
 />
```

### slots.StartScrollButtonIcon

Tabsの`slots.StartScrollButtonIcon` propは非推奨になりました。代わりに`slots.startScrollButtonIcon`（キャメルケース）を使います。

```diff
 <Tabs
-  slots={{ StartScrollButtonIcon: StartScrollButtonIcon }}
+  slots={{ startScrollButtonIcon: StartScrollButtonIcon }}
 />
```

### slots.EndScrollButtonIcon

Tabsの`slots.EndScrollButtonIcon` propは非推奨になりました。代わりに`slots.endScrollButtonIcon`（キャメルケース）を使います。

```diff
 <Tabs
-  slots={{ EndScrollButtonIcon: EndScrollButtonIcon }}
+  slots={{ endScrollButtonIcon: EndScrollButtonIcon }}
 />
```

## Tab

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#tab-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/tab-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`iconWrapper`クラスは削除されました。

移行の方法は次のとおりです。

```diff
- .MuiTab-iconWrapper
+ .MuiTab-icon
```

```diff
 import { tabClasses } from '@mui/material/Tab';

 MuiTab: {
   styleOverrides: {
     root: {
-      [`& .${tabClasses.iconWrapper}`]: {
+      [`& .${tabClasses.icon}`]: {
         color: 'red',
       },
     },
   },
 },
```

## TableSortLabel

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#table-sort-label-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/table-sort-label-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`direction` propと`icon` propを組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
-.MuiTableSortLabel-iconDirectionDesc
+.MuiTableSortLabel-directionDesc > .MuiTableSortLabel-icon
-.MuiTableSortLabel-iconDirectionAsc
+.MuiTableSortLabel-directionAsc > .MuiTableSortLabel-icon
```

```diff
 import { tableSortLabelClasses } from '@mui/material/TableSortLabel';

 MuiTableSortLabel: {
   styleOverrides: {
     root: {
-      [`& .${tableSortLabelClasses.iconDirectionDesc}`]: {
+      [`&.${tableSortLabelClasses.directionDesc} > .${tableSortLabelClasses.icon}`]: {
         color: 'red',
       },
-      [`& .${tableSortLabelClasses.iconDirectionAsc}`]: {
+      [`&.${tableSortLabelClasses.directionAsc} > .${tableSortLabelClasses.icon}`]: {
         color: 'red',
       },
     },
   },
 },
```

## TextField

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#text-field-props)を使います。

```bash
npx @mui/codemod@latest deprecations/text-field-props <path>
```

### \*Props props

TextFieldのスロット用のprops（`*Props`）はすべて非推奨になりました。代わりに`slotProps`の対応する項目を使います。

```diff
 <TextField
-  InputProps={CustomInputProps}
-  inputProps={CustomHtmlInputProps}
-  SelectProps={CustomSelectProps}
-  InputLabelProps={CustomInputLabelProps}
-  FormHelperTextProps={CustomFormHelperTextProps}
+  slotProps={{
+    input: CustomInputProps
+    htmlInput: CustomHtmlInputProps
+    select: CustomSelectProps
+    inputLabel: CustomInputLabelProps
+    formHelperText: CustomFormHelperTextProps
+  }}
 />
```

## Tooltip

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#tooltip-props)を使います。

```bash
npx @mui/codemod@latest deprecations/tooltip-props <path>
```

### components

Tooltipの`components` propは非推奨になりました。代わりに`slots`を使います。

```diff
 <Tooltip
-  components={{ Arrow: CustomArrow }}
+  slots={{ arrow: CustomArrow }}
 />
```

### componentsProps

Tooltipの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <Tooltip
-  componentsProps={{ arrow: { id: 'arrow-id' } }}
+  slotProps={{ arrow: { id: 'arrow-id' } }}
 />
```

### \*Component props

Tooltipのスロット用のprops（`*Component`）はすべて非推奨になりました。代わりに`slots`の対応する項目を使います。

```diff
 <Tooltip
-  PopperComponent={CustomPopperComponent}
-  TransitionComponent={CustomTransitionComponent}
+  slots={{
+    popper: CustomPopperComponent,
+    transition: CustomTransitionComponent,
+  }}
 />
```

### \*Props props

Tooltipのスロット用のprops（`*Props`）はすべて非推奨になりました。代わりに`slotProps`の対応する項目を使います。

```diff
 <Tooltip
-  PopperProps={CustomPopperProps}
-  TransitionProps={CustomTransitionProps}
+  slotProps={{
+    popper: CustomPopperProps,
+    transition: CustomTransitionProps,
+  }}
 />
```

## Typography

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#typography-props)を使います。

```bash
npx @mui/codemod@latest deprecations/typography-props <path>
```

### paragraph

Typographyの`paragraph` propは非推奨になりました。Typographyで`p`をレンダーしたいときは、`component="p"`を渡します。

```diff
 <Typography
   variant="subtitle1"
-  paragraph
+  component="p"
 />
```

Typographyは既定で`p`をレンダーするので、バリアントを明示して渡していないときは`component="p"`を渡す必要はありません。Typographyの既定のバリアントは`body1`で、`body1`と`body2`のバリアントは`p`をレンダーするため、これらのバリアントを使うときも`component="p"`を渡す必要はありません。

`paragraph`を使ったときに要素へ自動で付いていた`16px`のmargin-bottomは、これからは自分で扱う必要があります。`paragraph` propを取り除くcodemodは、Typographyコンポーネントに`sx={{ marginBottom: '16px' }}`を足します。
