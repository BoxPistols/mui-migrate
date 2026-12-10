---
title: "v9へのアップグレード（Upgrade to v9）"
original: "Upgrade to v9"
---

### ButtonGroupのCSSクラス（ButtonGroup CSS classes）

次の節で説明するとおりにコードを移行するには、下の[button-group-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#button-group-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/button-group-classes <path>
```

次の非推奨の`ButtonGroup`のCSSクラスは削除されました。

- `groupedHorizontal` → `.MuiButtonGroup-horizontal > .MuiButtonGroup-grouped`を使う
- `groupedVertical` → `.MuiButtonGroup-vertical > .MuiButtonGroup-grouped`を使う
- `groupedText` → `.MuiButtonGroup-text > .MuiButtonGroup-grouped`を使う
- `groupedTextHorizontal` → `.MuiButtonGroup-text.MuiButtonGroup-horizontal > .MuiButtonGroup-grouped`を使う
- `groupedTextVertical` → `.MuiButtonGroup-text.MuiButtonGroup-vertical > .MuiButtonGroup-grouped`を使う
- `groupedTextPrimary` → `.MuiButtonGroup-text.MuiButtonGroup-colorPrimary > .MuiButtonGroup-grouped`を使う
- `groupedTextSecondary` → `.MuiButtonGroup-text.MuiButtonGroup-colorSecondary > .MuiButtonGroup-grouped`を使う
- `groupedOutlined` → `.MuiButtonGroup-outlined > .MuiButtonGroup-grouped`を使う
- `groupedOutlinedHorizontal` → `.MuiButtonGroup-outlined.MuiButtonGroup-horizontal > .MuiButtonGroup-grouped`を使う
- `groupedOutlinedVertical` → `.MuiButtonGroup-outlined.MuiButtonGroup-vertical > .MuiButtonGroup-grouped`を使う
- `groupedOutlinedPrimary` → `.MuiButtonGroup-outlined.MuiButtonGroup-colorPrimary > .MuiButtonGroup-grouped`を使う
- `groupedOutlinedSecondary` → `.MuiButtonGroup-outlined.MuiButtonGroup-colorSecondary > .MuiButtonGroup-grouped`を使う
- `groupedContained` → `.MuiButtonGroup-contained > .MuiButtonGroup-grouped`を使う
- `groupedContainedHorizontal` → `.MuiButtonGroup-contained.MuiButtonGroup-horizontal > .MuiButtonGroup-grouped`を使う
- `groupedContainedVertical` → `.MuiButtonGroup-contained.MuiButtonGroup-vertical > .MuiButtonGroup-grouped`を使う
- `groupedContainedPrimary` → `.MuiButtonGroup-contained.MuiButtonGroup-colorPrimary > .MuiButtonGroup-grouped`を使う
- `groupedContainedSecondary` → `.MuiButtonGroup-contained.MuiButtonGroup-colorSecondary > .MuiButtonGroup-grouped`を使う

これらの非推奨のクラス名を、テーマの`styleOverrides`のキーとして使っていた場合は、代わりに`root`の上書きの中で`variants`の配列を使います。

```diff
 const theme = createTheme({
   components: {
     MuiButtonGroup: {
       styleOverrides: {
-        groupedContainedPrimary: { borderColor: 'red' },
+        root: {
+          variants: [
+            {
+              props: { variant: 'contained', color: 'primary' },
+              style: {
+                '& > .MuiButtonGroup-grouped': { borderColor: 'red' },
+              },
+            },
+          ],
+        },
       },
     },
   },
 });
```

### CardHeaderのprops（CardHeader props）

次の節で説明するとおりにコードを移行するには、下の[card-header-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#card-header-props)を使います。

```bash
npx @mui/codemod@latest deprecations/card-header-props <path>
```

次の非推奨のpropsは、`CardHeader`コンポーネントから削除されました。

- `titleTypographyProps` → `slotProps.title`を使う
- `subheaderTypographyProps` → `slotProps.subheader`を使う

```diff
 <CardHeader
-  titleTypographyProps={{ className: 'my-title' }}
-  subheaderTypographyProps={{ className: 'my-subheader' }}
+  slotProps={{ title: { className: 'my-title' }, subheader: { className: 'my-subheader' } }}
 />
```

### Checkboxのprops（Checkbox props）

次の節で説明するとおりにコードを移行するには、下の[checkbox-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#checkbox-props)を使います。

```bash
npx @mui/codemod@latest deprecations/checkbox-props <path>
```

次の非推奨の`Checkbox`のpropsは削除されました。

- `inputProps`：代わりに`slotProps.input`を使う
- `inputRef`：代わりに`slotProps.input.ref`を使う

```diff
 <Checkbox
-  inputProps={{ 'aria-label': 'Checkbox' }}
-  inputRef={ref}
+  slotProps={{ input: { 'aria-label': 'Checkbox', ref } }}
 />
```

### ChipのCSSクラス（Chip CSS classes）

次の節で説明するとおりにコードを移行するには、下の[chip-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#chip-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/chip-classes <path>
```

次の非推奨の`Chip`のCSSクラスは削除されました。

- `clickableColorPrimary` → `.MuiChip-clickable.MuiChip-colorPrimary`を使う
- `clickableColorSecondary` → `.MuiChip-clickable.MuiChip-colorSecondary`を使う
- `deletableColorPrimary` → `.MuiChip-deletable.MuiChip-colorPrimary`を使う
- `deletableColorSecondary` → `.MuiChip-deletable.MuiChip-colorSecondary`を使う
- `outlinedPrimary` → `.MuiChip-outlined.MuiChip-colorPrimary`を使う
- `outlinedSecondary` → `.MuiChip-outlined.MuiChip-colorSecondary`を使う
- `filledPrimary` → `.MuiChip-filled.MuiChip-colorPrimary`を使う
- `filledSecondary` → `.MuiChip-filled.MuiChip-colorSecondary`を使う
- `avatarSmall` → `.MuiChip-sizeSmall > .MuiChip-avatar`を使う
- `avatarMedium` → `.MuiChip-sizeMedium > .MuiChip-avatar`を使う
- `avatarColorPrimary` → `.MuiChip-colorPrimary > .MuiChip-avatar`を使う
- `avatarColorSecondary` → `.MuiChip-colorSecondary > .MuiChip-avatar`を使う
- `iconSmall` → `.MuiChip-sizeSmall > .MuiChip-icon`を使う
- `iconMedium` → `.MuiChip-sizeMedium > .MuiChip-icon`を使う
- `iconColorPrimary` → `.MuiChip-colorPrimary > .MuiChip-icon`を使う
- `iconColorSecondary` → `.MuiChip-colorSecondary > .MuiChip-icon`を使う
- `labelSmall` → `.MuiChip-sizeSmall > .MuiChip-label`を使う
- `labelMedium` → `.MuiChip-sizeMedium > .MuiChip-label`を使う
- `deleteIconSmall` → `.MuiChip-sizeSmall > .MuiChip-deleteIcon`を使う
- `deleteIconMedium` → `.MuiChip-sizeMedium > .MuiChip-deleteIcon`を使う
- `deleteIconColorPrimary` → `.MuiChip-colorPrimary > .MuiChip-deleteIcon`を使う
- `deleteIconColorSecondary` → `.MuiChip-colorSecondary > .MuiChip-deleteIcon`を使う
- `deleteIconOutlinedColorPrimary` → `.MuiChip-outlined.MuiChip-colorPrimary > .MuiChip-deleteIcon`を使う
- `deleteIconOutlinedColorSecondary` → `.MuiChip-outlined.MuiChip-colorSecondary > .MuiChip-deleteIcon`を使う
- `deleteIconFilledColorPrimary` → `.MuiChip-filled.MuiChip-colorPrimary > .MuiChip-deleteIcon`を使う
- `deleteIconFilledColorSecondary` → `.MuiChip-filled.MuiChip-colorSecondary > .MuiChip-deleteIcon`を使う

これらの非推奨のクラス名を、テーマの`styleOverrides`のキーとして使っていた場合は、代わりに`root`の上書きの中で`variants`の配列を使います。子要素を対象にしていたクラス（`avatar`、`icon`、`deleteIcon`）は、それぞれが独立したスタイル付きのスロットではないため、`root`の`variants`の中でCSSの子セレクターを使います。`label`スロットは独立したスタイル付きのコンポーネントなので、`styleOverrides.label`の中で直接`variants`を使えます。

```diff
 const theme = createTheme({
   components: {
     MuiChip: {
       styleOverrides: {
-        clickableColorPrimary: { boxShadow: 'none' },
-        outlinedPrimary: { borderWidth: 2 },
-        filledSecondary: { opacity: 0.9 },
-        avatarColorPrimary: { color: 'white' },
-        iconSmall: { fontSize: 14 },
-        deleteIconColorPrimary: { color: 'red' },
-        labelSmall: { padding: '0 6px' },
+        root: {
+          variants: [
+            { props: { clickable: true, color: 'primary' }, style: { boxShadow: 'none' } },
+            { props: { variant: 'outlined', color: 'primary' }, style: { borderWidth: 2 } },
+            { props: { variant: 'filled', color: 'secondary' }, style: { opacity: 0.9 } },
+            { props: { color: 'primary' }, style: { '& .MuiChip-avatar': { color: 'white' } } },
+            { props: { size: 'small' }, style: { '& .MuiChip-icon': { fontSize: 14 } } },
+            { props: { color: 'primary' }, style: { '& .MuiChip-deleteIcon': { color: 'red' } } },
+          ],
+        },
+        label: {
+          variants: [
+            { props: { size: 'small' }, style: { padding: '0 6px' } },
+          ],
+        },
       },
     },
   },
 });
```

### CircularProgressのCSSクラス（CircularProgress CSS classes）

次の節で説明するとおりにコードを移行するには、下の[circular-progress-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#circular-progress-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/circular-progress-classes <path>
```

次の非推奨の`CircularProgress`のCSSクラスは削除されました。

- `circleDeterminate` → `.MuiCircularProgress-determinate .MuiCircularProgress-circle`を使う
- `circleIndeterminate` → `.MuiCircularProgress-indeterminate .MuiCircularProgress-circle`を使う

これらの非推奨のクラス名を、テーマの`styleOverrides`のキーとして使っていた場合は、代わりに`circle`の上書きの中で`variants`の配列を使います。

```diff
 const theme = createTheme({
   components: {
     MuiCircularProgress: {
       styleOverrides: {
-        circleDeterminate: { strokeDashoffset: '10px' },
-        circleIndeterminate: { animationDuration: '1.4s' },
+        circle: {
+          variants: [
+            {
+              props: { variant: 'determinate' },
+              style: { strokeDashoffset: '10px' },
+            },
+            {
+              props: { variant: 'indeterminate' },
+              style: { animationDuration: '1.4s' },
+            },
+          ],
+        },
       },
     },
   },
 });
```

### DialogのCSSクラス（Dialog CSS classes）

次の節で説明するとおりにコードを移行するには、下の[dialog-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#dialog-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/dialog-classes <path>
```

次の非推奨の`Dialog`のCSSクラスは削除されました。

- `paperScrollPaper` → `.MuiDialog-scrollPaper > .MuiDialog-paper`を使う
- `paperScrollBody` → `.MuiDialog-scrollBody > .MuiDialog-paper`を使う

これらのクラスを`styleOverrides`で使っていた場合は、代わりに`paper`スロットの中で`variants`の配列を使います。

```diff
 const theme = createTheme({
   components: {
     MuiDialog: {
       styleOverrides: {
-        paperScrollPaper: {
-          maxHeight: '80vh',
-        },
-        paperScrollBody: {
-          verticalAlign: 'bottom',
-        },
+        paper: {
+          variants: [
+            {
+              props: { scroll: 'paper' },
+              style: {
+                maxHeight: '80vh',
+              },
+            },
+            {
+              props: { scroll: 'body' },
+              style: {
+                verticalAlign: 'bottom',
+              },
+            },
+          ],
+        },
       },
     },
   },
 });
```

### Dialogのprops（Dialog props）

次の節で説明するとおりにコードを移行するには、下の[dialog-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#dialog-props)を使います。

```bash
npx @mui/codemod@latest deprecations/dialog-props <path>
```

次の非推奨のpropsは、`Dialog`コンポーネントから削除されました。

- `BackdropComponent` → `slots.backdrop`を使う
- `BackdropProps` → `slotProps.backdrop`を使う
- `PaperProps` → `slotProps.paper`を使う
- `TransitionComponent` → `slots.transition`を使う
- `TransitionProps` → `slotProps.transition`を使う

```diff
 <Dialog
-  BackdropComponent={CustomBackdrop}
-  BackdropProps={{ invisible: true }}
-  PaperProps={{ elevation: 3 }}
-  TransitionComponent={CustomTransition}
-  TransitionProps={{ timeout: 500 }}
+  slots={{ backdrop: CustomBackdrop, transition: CustomTransition }}
+  slotProps={{ backdrop: { invisible: true }, paper: { elevation: 3 }, transition: { timeout: 500 } }}
 />
```

### Drawerのprops（Drawer props）

次の節で説明するとおりにコードを移行するには、下の[drawer-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#drawer-props)を使います。

```bash
npx @mui/codemod@latest deprecations/drawer-props <path>
```

次の非推奨のpropsは、`Drawer`コンポーネントから削除されました。

- `BackdropComponent` → `slots.backdrop`を使う
- `BackdropProps` → `slotProps.backdrop`を使う
- `PaperProps` → `slotProps.paper`を使う
- `SlideProps` → `slotProps.transition`を使う
- `TransitionComponent` → `slots.transition`を使う

```diff
 <Drawer
-  BackdropComponent={CustomBackdrop}
-  BackdropProps={{ invisible: true }}
-  PaperProps={{ elevation: 2 }}
-  SlideProps={{ timeout: 500 }}
-  TransitionComponent={CustomTransition}
+  slots={{ backdrop: CustomBackdrop, transition: CustomTransition }}
+  slotProps={{ backdrop: { invisible: true }, paper: { elevation: 2 }, transition: { timeout: 500 } }}
 />
```

### DrawerのCSSクラス（Drawer CSS classes）

次の節で説明するとおりにコードを移行するには、下の[drawer-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#drawer-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/drawer-classes <path>
```

次の非推奨のクラスは削除されました。

- `paperAnchorLeft`：代わりに`.MuiDrawer-anchorLeft`と`.MuiDrawer-paper`を組み合わせる
- `paperAnchorRight`：代わりに`.MuiDrawer-anchorRight`と`.MuiDrawer-paper`を組み合わせる
- `paperAnchorTop`：代わりに`.MuiDrawer-anchorTop`と`.MuiDrawer-paper`を組み合わせる
- `paperAnchorBottom`：代わりに`.MuiDrawer-anchorBottom`と`.MuiDrawer-paper`を組み合わせる
- `paperAnchorDockedLeft`：代わりに`.MuiDrawer-anchorLeft`、`.MuiDrawer-docked`、`.MuiDrawer-paper`を組み合わせる
- `paperAnchorDockedRight`：代わりに`.MuiDrawer-anchorRight`、`.MuiDrawer-docked`、`.MuiDrawer-paper`を組み合わせる
- `paperAnchorDockedTop`：代わりに`.MuiDrawer-anchorTop`、`.MuiDrawer-docked`、`.MuiDrawer-paper`を組み合わせる
- `paperAnchorDockedBottom`：代わりに`.MuiDrawer-anchorBottom`、`.MuiDrawer-docked`、`.MuiDrawer-paper`を組み合わせる

```diff
-.MuiDrawer-paperAnchorLeft
+.MuiDrawer-anchorLeft > .MuiDrawer-paper

-.MuiDrawer-paperAnchorDockedLeft
+.MuiDrawer-anchorLeft.MuiDrawer-docked > .MuiDrawer-paper
```

### Dividerのprops（Divider props）

以下の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#divider-props)を使います。

```bash
npx @mui/codemod@latest deprecations/divider-props <path>
```

非推奨の`Divider`のpropは削除されました。`sx={{ opacity: 0.6 }}`（または任意の不透明度）を使います。

```diff
 <Divider
-  light
+  sx={{ opacity: 0.6 }}
 />
```

### DividerのCSSクラス（Divider CSS classes）

次の非推奨のクラスは削除されました。

- `withChildrenVertical`：代わりに`.MuiDivider-withChildren`と`.MuiDivider-vertical`のクラスを組み合わせる

```diff
-.MuiDivider-withChildrenVertical
+.MuiDivider-withChildren.MuiDivider-vertical
```

### FormControlLabelのprops（FormControlLabel props）

次の節で説明するとおりにコードを移行するには、下の[form-control-label-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#form-control-label-props)を使います。

```bash
npx @mui/codemod@latest deprecations/form-control-label-props <path>
```

次の非推奨のpropは削除されました。

- `componentsProps`：代わりに`slotProps`を使う

```diff
 <FormControlLabel
-  componentsProps={{ typography: { fontWeight: 'bold' } }}
+  slotProps={{ typography: { fontWeight: 'bold' } }}
 />
```

### FilledInputのprops（FilledInput props）

次の節で説明するとおりにコードを移行するには、下の[filled-input-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#filled-input-props)を使います。

```bash
npx @mui/codemod@latest deprecations/filled-input-props <path>
```

次の非推奨の`FilledInput`のpropsは削除されました。

- `components` → 代わりに`slots`を使う
- `componentsProps` → 代わりに`slotProps`を使う

```diff
 <FilledInput
-  components={{ Root: CustomRoot, Input: CustomInput }}
-  componentsProps={{ root: { id: 'root' }, input: { id: 'input' } }}
+  slots={{ root: CustomRoot, input: CustomInput }}
+  slotProps={{ root: { id: 'root' }, input: { id: 'input' } }}
 />
```

### ImageListItemBarのCSSクラス（ImageListItemBar CSS classes）

次の節で説明するとおりにコードを移行するには、下の[image-list-item-bar-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#image-list-item-bar-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/image-list-item-bar-classes <path>
```

次の非推奨の`ImageListItemBar`のCSSクラスは削除されました。

- `titleWrapBelow` → ルートに`.MuiImageListItemBar-positionBelow`が付いた状態で、`.MuiImageListItemBar-titleWrap`を使う
- `titleWrapActionPosLeft` → ルートに`.MuiImageListItemBar-actionPositionLeft`が付いた状態で、`.MuiImageListItemBar-titleWrap`を使う
- `titleWrapActionPosRight` → ルートに`.MuiImageListItemBar-actionPositionRight`が付いた状態で、`.MuiImageListItemBar-titleWrap`を使う
- `actionIconActionPosLeft` → ルートに`.MuiImageListItemBar-actionPositionLeft`が付いた状態で、`.MuiImageListItemBar-actionIcon`を使う

### Inputのprops（Input props）

次の節で説明するとおりにコードを移行するには、下の[input-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#input-props)を使います。

```bash
npx @mui/codemod@latest deprecations/input-props <path>
```

次の非推奨の`Input`のpropsは削除されました。

- `components` → 代わりに`slots`を使う
- `componentsProps` → 代わりに`slotProps`を使う

```diff
 <Input
-  components={{ Root: CustomRoot, Input: CustomInput }}
-  componentsProps={{ root: { id: 'root' }, input: { id: 'input' } }}
+  slots={{ root: CustomRoot, input: CustomInput }}
+  slotProps={{ root: { id: 'root' }, input: { id: 'input' } }}
 />
```

### InputBaseのCSSクラス（InputBase CSS classes）

次の節で説明するとおりにコードを移行するには、下の[input-base-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#input-base-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/input-base-classes <path>
```

次の非推奨の`InputBase`のCSSクラスは削除されました。

- `inputSizeSmall` → `.MuiInputBase-sizeSmall > .MuiInputBase-input`を使う
- `inputMultiline` → `.MuiInputBase-multiline > .MuiInputBase-input`を使う
- `inputAdornedStart` → `.MuiInputBase-adornedStart > .MuiInputBase-input`を使う
- `inputAdornedEnd` → `.MuiInputBase-adornedEnd > .MuiInputBase-input`を使う
- `inputHiddenLabel` → `.MuiInputBase-hiddenLabel > .MuiInputBase-input`を使う

これらの非推奨のクラス名を、テーマの`styleOverrides`のキーとして使っていた場合は、代わりに`root`スロットでクラスのセレクターを組み合わせて使います。

```diff
 import { inputBaseClasses } from '@mui/material/InputBase';

 const theme = createTheme({
   components: {
     MuiInputBase: {
       styleOverrides: {
-        inputSizeSmall: { padding: 1 },
-        inputMultiline: { resize: 'none' },
-        inputAdornedStart: { paddingLeft: 0 },
-        inputAdornedEnd: { paddingRight: 0 },
-        inputHiddenLabel: { paddingTop: 8 },
+        root: {
+          [`&.${inputBaseClasses.sizeSmall} > .${inputBaseClasses.input}`]: { padding: 1 },
+          [`&.${inputBaseClasses.multiline} > .${inputBaseClasses.input}`]: { resize: 'none' },
+          [`&.${inputBaseClasses.adornedStart} > .${inputBaseClasses.input}`]: { paddingLeft: 0 },
+          [`&.${inputBaseClasses.adornedEnd} > .${inputBaseClasses.input}`]: { paddingRight: 0 },
+          [`&.${inputBaseClasses.hiddenLabel} > .${inputBaseClasses.input}`]: { paddingTop: 8 },
+        },
       },
     },
   },
 });
```

### InputBaseのprops（InputBase props）

次の節で説明するとおりにコードを移行するには、下の[input-base-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#input-base-props)を使います。

```bash
npx @mui/codemod@latest deprecations/input-base-props <path>
```

次の非推奨の`InputBase`のpropsは削除されました。

- `components` → 代わりに`slots`を使う
- `componentsProps` → 代わりに`slotProps`を使う

```diff
 <InputBase
-  components={{ Root: CustomRoot, Input: CustomInput }}
-  componentsProps={{ root: { id: 'root' }, input: { id: 'input' } }}
+  slots={{ root: CustomRoot, input: CustomInput }}
+  slotProps={{ root: { id: 'root' }, input: { id: 'input' } }}
 />
```

### LinearProgressのCSSクラス（LinearProgress CSS classes）

次の節で説明するとおりにコードを移行するには、下の[linear-progress-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#linear-progress-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/linear-progress-classes <path>
```

次の非推奨の`LinearProgress`のCSSクラスは削除されました。

- `bar1Buffer` → `.MuiLinearProgress-buffer > .MuiLinearProgress-bar1`を使う
- `bar1Determinate` → `.MuiLinearProgress-determinate > .MuiLinearProgress-bar1`を使う
- `bar1Indeterminate` → `.MuiLinearProgress-indeterminate > .MuiLinearProgress-bar1`を使う
- `bar2Buffer` → `.MuiLinearProgress-buffer > .MuiLinearProgress-bar2`を使う
- `bar2Indeterminate` → `.MuiLinearProgress-indeterminate > .MuiLinearProgress-bar2`を使う
- `barColorPrimary` → `.MuiLinearProgress-colorPrimary > .MuiLinearProgress-bar`を使う
- `barColorSecondary` → `.MuiLinearProgress-colorSecondary > .MuiLinearProgress-bar`を使う
- `dashedColorPrimary` → `.MuiLinearProgress-colorPrimary > .MuiLinearProgress-dashed`を使う
- `dashedColorSecondary` → `.MuiLinearProgress-colorSecondary > .MuiLinearProgress-dashed`を使う

これらの非推奨のクラス名を、テーマの`styleOverrides`のキーとして使っていた場合は、代わりに該当するスロットの上書きの中で`variants`の配列を使います。

```diff
 const theme = createTheme({
   components: {
     MuiLinearProgress: {
       styleOverrides: {
-        bar1Determinate: { transition: 'none' },
-        bar1Indeterminate: { width: 'auto' },
-        bar1Buffer: { zIndex: 1 },
-        barColorPrimary: { backgroundColor: 'red' },
-        dashedColorPrimary: { backgroundSize: '10px 10px' },
+        bar1: {
+          variants: [
+            { props: { variant: 'determinate' }, style: { transition: 'none' } },
+            { props: { variant: 'indeterminate' }, style: { width: 'auto' } },
+            { props: { variant: 'buffer' }, style: { zIndex: 1 } },
+          ],
+        },
+        bar: {
+          variants: [
+            { props: { color: 'primary' }, style: { backgroundColor: 'red' } },
+          ],
+        },
+        dashed: {
+          variants: [
+            { props: { color: 'primary' }, style: { backgroundSize: '10px 10px' } },
+          ],
+        },
       },
     },
   },
 });
```

### ListItemのprops（ListItem props）

次の節で説明するとおりにコードを移行するには、下の[list-item-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#list-item-props)を使います。

```bash
npx @mui/codemod@latest deprecations/list-item-props <path>
```

次の非推奨のpropsは削除されました。

- `components`：代わりに`slots`を使う
- `componentsProps`：代わりに`slotProps`を使う
- `ContainerComponent`：代わりに`component`または`slots.root`を使う
- `ContainerProps`：代わりに`slotProps.root`を使う

```diff
 <ListItem
-  components={{ Root: CustomRoot }}
-  componentsProps={{ root: { className: 'custom' } }}
+  slots={{ root: CustomRoot }}
+  slotProps={{ root: { className: 'custom' } }}
 />
```

テーマの`styleOverrides`のキー`secondaryAction`は、ルートのスロットではなく、`secondaryAction`スロットを対象にするようになりました。

```diff
 const theme = createTheme({
   components: {
     MuiListItem: {
       styleOverrides: {
-        secondaryAction: {
-          [`& .${listItemClasses.secondaryAction}`]: {
-            // styles
-          },
-        },
+        secondaryAction: {
+          // styles applied directly to the secondaryAction slot
+        },
       },
     },
   },
 });
```

### ListItemTextのprops（ListItemText props）

次の節で説明するとおりにコードを移行するには、下の[list-item-text-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#list-item-text-props)を使います。

```bash
npx @mui/codemod@latest deprecations/list-item-text-props <path>
```

次の非推奨のpropsは削除されました。

- `primaryTypographyProps`：代わりに`slotProps.primary`を使う
- `secondaryTypographyProps`：代わりに`slotProps.secondary`を使う

```diff
 <ListItemText
-  primaryTypographyProps={{ variant: 'h6' }}
-  secondaryTypographyProps={{ color: 'textSecondary' }}
+  slotProps={{
+    primary: { variant: 'h6' },
+    secondary: { color: 'textSecondary' },
+  }}
 />
```

### Menuのprops（Menu props）

次の節で説明するとおりにコードを移行するには、下の[menu-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#menu-props)を使います。

```bash
npx @mui/codemod@latest deprecations/menu-props <path>
```

次の非推奨のpropsは削除されました。

- `MenuListProps`：代わりに`slotProps.list`を使う
- `PaperProps`：代わりに`slotProps.paper`を使う
- `TransitionProps`：代わりに`slotProps.transition`を使う

```diff
 <Menu
-  MenuListProps={{ disablePadding: true }}
-  PaperProps={{ elevation: 12 }}
-  TransitionProps={{ timeout: 500 }}
+  slotProps={{
+    list: { disablePadding: true },
+    paper: { elevation: 12 },
+    transition: { timeout: 500 },
+  }}
 />
```

これらのpropsを`Select`の`MenuProps`経由で渡している場合は、同じように更新します。

```diff
 <Select
   MenuProps={{
-    PaperProps: { style: { maxHeight: 200 } },
-    MenuListProps: { disablePadding: true },
-    TransitionProps: { timeout: 500 },
+    slotProps: {
+      paper: { style: { maxHeight: 200 } },
+      list: { disablePadding: true },
+      transition: { timeout: 500 },
+    },
   }}
 />
```

### MobileStepperのprops（MobileStepper props）

次の節で説明するとおりにコードを移行するには、下の[mobile-stepper-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#mobile-stepper-props)を使います。

```bash
npx @mui/codemod@latest deprecations/mobile-stepper-props <path>
```

次の非推奨のpropsは削除されました。

- `LinearProgressProps`：代わりに`slotProps.progress`を使う

```diff
 <MobileStepper
-  LinearProgressProps={{ className: 'progress' }}
+  slotProps={{ progress: { className: 'progress' } }}
 />
```

### Modalのprops（Modal props）

次の節で説明するとおりにコードを移行するには、下の[modal-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#modal-props)を使います。

```bash
npx @mui/codemod@latest deprecations/modal-props <path>
```

次の非推奨のpropsは、`Modal`コンポーネントから削除されました。

- `BackdropComponent` → `slots.backdrop`を使う
- `BackdropProps` → `slotProps.backdrop`を使う
- `components` → `slots`を使う
- `componentsProps` → `slotProps`を使う

```diff
 <Modal
-  BackdropComponent={CustomBackdrop}
-  BackdropProps={{ invisible: true }}
-  components={{ Root: CustomRoot }}
-  componentsProps={{ root: { className: 'custom' } }}
+  slots={{ backdrop: CustomBackdrop, root: CustomRoot }}
+  slotProps={{ backdrop: { invisible: true }, root: { className: 'custom' } }}
 />
```

### OutlinedInputのprops（OutlinedInput props）

次の節で説明するとおりにコードを移行するには、下の[outlined-input-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#outlined-input-props)を使います。

```bash
npx @mui/codemod@latest deprecations/outlined-input-props <path>
```

次の非推奨の`OutlinedInput`のpropsは削除されました。

- `components` → 代わりに`slots`を使う
- `componentsProps` → 代わりに`slotProps`を使う

```diff
 <OutlinedInput
-  components={{ Root: CustomRoot, Input: CustomInput }}
-  componentsProps={{ root: { id: 'root' }, input: { id: 'input' } }}
+  slots={{ root: CustomRoot, input: CustomInput }}
+  slotProps={{ root: { id: 'root' }, input: { id: 'input' } }}
 />
```

### PaginationItemのprops（PaginationItem props）

次の節で説明するとおりにコードを移行するには、下の[pagination-item-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#pagination-item-props)を使います。

```bash
npx @mui/codemod@latest deprecations/pagination-item-props <path>
```

次の非推奨のpropsは削除されました。

- `components`：代わりに`slots`を使う

```diff
 <PaginationItem
-  components={{
-    first: MyFirstIcon,
-    last: MyLastIcon,
-    previous: MyPreviousIcon,
-    next: MyNextIcon,
-  }}
+  slots={{
+    first: MyFirstIcon,
+    last: MyLastIcon,
+    previous: MyPreviousIcon,
+    next: MyNextIcon,
+  }}
 />
```
