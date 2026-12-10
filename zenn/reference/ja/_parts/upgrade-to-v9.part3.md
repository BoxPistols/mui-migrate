---
title: "v9へのアップグレード（Upgrade to v9）"
original: "Upgrade to v9"
---

### PaginationItemのCSSクラス（PaginationItem CSS classes）

次の節で説明するとおりにコードを移行するには、下の[pagination-item-classes codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#pagination-item-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/pagination-item-classes <path>
```

次の非推奨のクラスは削除されました。

- `textPrimary`：代わりに`.MuiPaginationItem-text`クラスと`.MuiPaginationItem-colorPrimary`クラスを組み合わせます
- `textSecondary`：代わりに`.MuiPaginationItem-text`クラスと`.MuiPaginationItem-colorSecondary`クラスを組み合わせます
- `outlinedPrimary`：代わりに`.MuiPaginationItem-outlined`クラスと`.MuiPaginationItem-colorPrimary`クラスを組み合わせます
- `outlinedSecondary`：代わりに`.MuiPaginationItem-outlined`クラスと`.MuiPaginationItem-colorSecondary`クラスを組み合わせます

```diff
-.MuiPaginationItem-textPrimary
+.MuiPaginationItem-text.MuiPaginationItem-colorPrimary

-.MuiPaginationItem-outlinedPrimary
+.MuiPaginationItem-outlined.MuiPaginationItem-colorPrimary
```

### Popperのprops（Popper props）

次の節で説明するとおりにコードを移行するには、下の[popper-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#popper-props)を使います。

```bash
npx @mui/codemod@latest deprecations/popper-props <path>
```

次の非推奨のpropsは削除されました。

- `components`：代わりに`slots`を使います
- `componentsProps`：代わりに`slotProps`を使います

```diff
 <Popper
-  components={{ Root: CustomRoot }}
-  componentsProps={{ root: { className: 'custom' } }}
+  slots={{ root: CustomRoot }}
+  slotProps={{ root: { className: 'custom' } }}
 />
```

### Popoverのprops（Popover props）

次の節で説明するとおりにコードを移行するには、下の[popover-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#popover-props)を使います。

```bash
npx @mui/codemod@latest deprecations/popover-props <path>
```

次の非推奨のpropsは削除されました。

- `BackdropComponent`：代わりに`slots.backdrop`を使います
- `BackdropProps`：代わりに`slotProps.backdrop`を使います
- `PaperProps`：代わりに`slotProps.paper`を使います
- `TransitionComponent`：代わりに`slots.transition`を使います
- `TransitionProps`：代わりに`slotProps.transition`を使います

```diff
 <Popover
-  BackdropComponent={CustomBackdrop}
-  BackdropProps={{ invisible: true }}
-  PaperProps={{ elevation: 12 }}
-  TransitionComponent={CustomTransition}
-  TransitionProps={{ timeout: 500 }}
+  slots={{ backdrop: CustomBackdrop, transition: CustomTransition }}
+  slotProps={{
+    backdrop: { invisible: true },
+    paper: { elevation: 12 },
+    transition: { timeout: 500 },
+  }}
 />
```

### Radioのprops（Radio props）

次の節で説明するとおりにコードを移行するには、下の[radio-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#radio-props)を使います。

```bash
npx @mui/codemod@latest deprecations/radio-props <path>
```

`Radio`の次の非推奨のpropsは削除されました。

- `inputProps`：代わりに`slotProps.input`を使います
- `inputRef`：代わりに`slotProps.input.ref`を使います

```diff
 <Radio
-  inputProps={{ 'aria-label': 'Radio' }}
-  inputRef={ref}
+  slotProps={{ input: { 'aria-label': 'Radio', ref } }}
 />
```

### Ratingのprops（Rating props）

次の節で説明するとおりにコードを移行するには、下の[rating-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#rating-props)を使います。

```bash
npx @mui/codemod@latest deprecations/rating-props <path>
```

次の非推奨のpropは削除されました。

- `IconContainerComponent`：代わりに`slotProps.icon.component`を使います

```diff
 <Rating
-  IconContainerComponent={CustomIconContainer}
+  slotProps={{ icon: { component: CustomIconContainer } }}
 />
```

### SelectのCSSクラス（Select CSS classes）

次の節で説明するとおりにコードを移行するには、下の[select-classes codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#select-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/select-classes <path>
```

`Select`の次の非推奨のCSSクラスは削除されました。

- `iconFilled` → `.MuiSelect-filled ~ .MuiSelect-icon`を使います
- `iconOutlined` → `.MuiSelect-outlined ~ .MuiSelect-icon`を使います
- `iconStandard` → `.MuiSelect-standard ~ .MuiSelect-icon`を使います

これらの非推奨のクラス名をテーマの`styleOverrides`で使っていた場合は、代わりに`root`の上書きの中で兄弟セレクターを使います。

```diff
 import { selectClasses } from '@mui/material/Select';

 const theme = createTheme({
   components: {
     MuiSelect: {
       styleOverrides: {
         root: {
-          [`& .${selectClasses.iconFilled}`]: {
+          [`& .${selectClasses.filled} ~ .${selectClasses.icon}`]: {
             color: 'red',
           },
-          [`& .${selectClasses.iconOutlined}`]: {
+          [`& .${selectClasses.outlined} ~ .${selectClasses.icon}`]: {
             color: 'red',
           },
-          [`& .${selectClasses.iconStandard}`]: {
+          [`& .${selectClasses.standard} ~ .${selectClasses.icon}`]: {
             color: 'red',
           },
         },
       },
     },
   },
 });
```

### Sliderのprops（Slider props）

次の節で説明するとおりにコードを移行するには、下の[slider-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#slider-props)を使います。

```bash
npx @mui/codemod@latest deprecations/slider-props <path>
```

次の非推奨のpropsは、`Slider`コンポーネントから削除されました。

- `components`：代わりに`slots`を使います
- `componentsProps`：代わりに`slotProps`を使います

```diff
 <Slider
-  components={{ Track: CustomTrack }}
-  componentsProps={{ track: { testid: 'test-id' } }}
+  slots={{ track: CustomTrack }}
+  slotProps={{ track: { testid: 'test-id' } }}
 />
```

### SliderのCSSクラス（Slider CSS classes）

次の節で説明するとおりにコードを移行するには、下の[slider-classes codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#slider-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/slider-classes <path>
```

次の非推奨のクラスは削除されました。

- `thumbColorPrimary`：代わりに`.MuiSlider-colorPrimary > .MuiSlider-thumb`を使います
- `thumbColorSecondary`：代わりに`.MuiSlider-colorSecondary > .MuiSlider-thumb`を使います
- `thumbColorError`：代わりに`.MuiSlider-colorError > .MuiSlider-thumb`を使います
- `thumbColorInfo`：代わりに`.MuiSlider-colorInfo > .MuiSlider-thumb`を使います
- `thumbColorSuccess`：代わりに`.MuiSlider-colorSuccess > .MuiSlider-thumb`を使います
- `thumbColorWarning`：代わりに`.MuiSlider-colorWarning > .MuiSlider-thumb`を使います
- `thumbSizeSmall`：代わりに`.MuiSlider-sizeSmall > .MuiSlider-thumb`を使います

```diff
-.MuiSlider-thumbColorPrimary
+.MuiSlider-colorPrimary > .MuiSlider-thumb

-.MuiSlider-thumbColorSecondary
+.MuiSlider-colorSecondary > .MuiSlider-thumb

-.MuiSlider-thumbSizeSmall
+.MuiSlider-sizeSmall > .MuiSlider-thumb
```

### Snackbarのprops（Snackbar props）

次の節で説明するとおりにコードを移行するには、下の[snackbar-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#snackbar-props)を使います。

```bash
npx @mui/codemod@latest deprecations/snackbar-props <path>
```

`Snackbar`の次の非推奨のpropsは削除されました。

- `ClickAwayListenerProps`：代わりに`slotProps.clickAwayListener`を使います
- `ContentProps`：代わりに`slotProps.content`を使います
- `TransitionComponent`：代わりに`slots.transition`を使います
- `TransitionProps`：代わりに`slotProps.transition`を使います

```diff
 <Snackbar
-  ClickAwayListenerProps={CustomClickAwayListenerProps}
-  ContentProps={CustomContentProps}
-  TransitionComponent={CustomTransition}
-  TransitionProps={CustomTransitionProps}
+  slots={{ transition: CustomTransition }}
+  slotProps={{
+    clickAwayListener: CustomClickAwayListenerProps,
+    content: CustomContentProps,
+    transition: CustomTransitionProps,
+  }}
 />
```

### StepConnectorのCSSクラス（StepConnector CSS classes）

次の節で説明するとおりにコードを移行するには、下の[step-connector-classes codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#step-connector-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/step-connector-classes <path>
```

`StepConnector`の次の非推奨のCSSクラスは削除されました。

- `lineHorizontal` → `.MuiStepConnector-horizontal .MuiStepConnector-line`を使います
- `lineVertical` → `.MuiStepConnector-vertical .MuiStepConnector-line`を使います

これらの非推奨のクラス名をテーマの`styleOverrides`のキーとして使っていた場合は、代わりに`line`の上書きの中で`variants`の配列を使います。

```diff
 const theme = createTheme({
   components: {
     MuiStepConnector: {
       styleOverrides: {
-        lineHorizontal: { borderTopWidth: 3 },
-        lineVertical: { borderLeftWidth: 3 },
+        line: {
+          variants: [
+            { props: { orientation: 'horizontal' }, style: { borderTopWidth: 3 } },
+            { props: { orientation: 'vertical' }, style: { borderLeftWidth: 3 } },
+          ],
+        },
       },
     },
   },
 });
```

### StepContentのprops（StepContent props）

次の節で説明するとおりにコードを移行するには、下の[step-content-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#step-content-props)を使います。

```bash
npx @mui/codemod@latest deprecations/step-content-props <path>
```

`StepContent`の次の非推奨のpropsは削除されました。

- `TransitionComponent` → 代わりに`slots.transition`を使います
- `TransitionProps` → 代わりに`slotProps.transition`を使います

```diff
 <StepContent
-  TransitionComponent={CustomTransition}
-  TransitionProps={{ unmountOnExit: true }}
+  slots={{ transition: CustomTransition }}
+  slotProps={{ transition: { unmountOnExit: true } }}
 />
```

### StepLabelのprops（StepLabel props）

次の節で説明するとおりにコードを移行するには、下の[step-label-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#step-label-props)を使います。

```bash
npx @mui/codemod@latest deprecations/step-label-props <path>
```

`StepLabel`の次の非推奨のpropsは削除されました。

- `componentsProps` → 代わりに`slotProps`を使います
- `StepIconComponent` → 代わりに`slots.stepIcon`を使います
- `StepIconProps` → 代わりに`slotProps.stepIcon`を使います

```diff
 <StepLabel
-  StepIconComponent={CustomIcon}
-  StepIconProps={{ error: true }}
-  componentsProps={{ label: { className: 'my-label' } }}
+  slots={{ stepIcon: CustomIcon }}
+  slotProps={{ stepIcon: { error: true }, label: { className: 'my-label' } }}
 />
```

### SpeedDialのprops（SpeedDial props）

次の節で説明するとおりにコードを移行するには、下の[speed-dial-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#speed-dial-props)を使います。

```bash
npx @mui/codemod@latest deprecations/speed-dial-props <path>
```

`SpeedDial`の非推奨のpropsは削除されました。代わりに`slots`と`slotProps`のpropsを使います。

```diff
 <SpeedDial
-  TransitionComponent={CustomTransition}
-  TransitionProps={{ timeout: 500 }}
+  slots={{ transition: CustomTransition }}
+  slotProps={{ transition: { timeout: 500 } }}
 >
```

### SpeedDialActionのprops（SpeedDialAction props）

次の節で説明するとおりにコードを移行するには、下の[speed-dial-action-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#speed-dial-action-props)を使います。

```bash
npx @mui/codemod@latest deprecations/speed-dial-action-props <path>
```

`SpeedDialAction`の非推奨のpropsは削除されました。代わりに`slotProps` propを使います。

```diff
 <SpeedDialAction
-  FabProps={{ size: 'large' }}
-  tooltipTitle="Add"
-  tooltipPlacement="right"
-  tooltipOpen
-  TooltipClasses={{ tooltip: 'custom' }}
+  slotProps={{
+    fab: { size: 'large' },
+    tooltip: {
+      title: 'Add',
+      placement: 'right',
+      open: true,
+      classes: { tooltip: 'custom' },
+    },
```

### Switchのprops（Switch props）

次の節で説明するとおりにコードを移行するには、下の[switch-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#switch-props)を使います。

```bash
npx @mui/codemod@latest deprecations/switch-props <path>
```

`Switch`の次の非推奨のpropsは削除されました。

- `inputProps`：代わりに`slotProps.input`を使います
- `inputRef`：代わりに`slotProps.input.ref`を使います

```diff
 <Switch
-  inputProps={{ 'aria-label': 'Switch' }}
-  inputRef={ref}
+  slotProps={{ input: { 'aria-label': 'Switch', ref } }}
 />
```

### SwipeableDrawerのprops（SwipeableDrawer props）

次の節で説明するとおりにコードを移行するには、下の[drawer-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#drawer-props)を使います。

```bash
npx @mui/codemod@latest deprecations/drawer-props <path>
```

次の非推奨のpropsは、`SwipeableDrawer`コンポーネントから削除されました。

- `BackdropComponent` → `slots.backdrop`を使います
- `BackdropProps` → `slotProps.backdrop`を使います
- `SwipeAreaProps` → `slotProps.swipeArea`を使います

```diff
 <SwipeableDrawer
-  BackdropComponent={CustomBackdrop}
-  BackdropProps={{ invisible: true }}
-  SwipeAreaProps={{ className: 'custom' }}
+  slots={{ backdrop: CustomBackdrop }}
+  slotProps={{ backdrop: { invisible: true }, swipeArea: { className: 'custom' } }}
 />
```

### TablePaginationのprops（TablePagination props）

次の節で説明するとおりにコードを移行するには、下の[table-pagination-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#table-pagination-props)を使います。

```bash
npx @mui/codemod@latest deprecations/table-pagination-props <path>
```

次の非推奨のpropsは削除されました。

- `backIconButtonProps`：代わりに`slotProps.actions.previousButton`を使います
- `nextIconButtonProps`：代わりに`slotProps.actions.nextButton`を使います
- `SelectProps`：代わりに`slotProps.select`を使います

```diff
 <TablePagination
-  backIconButtonProps={{ disabled: true }}
-  nextIconButtonProps={{ disabled: true }}
-  SelectProps={{ variant: 'outlined' }}
+  slotProps={{
+    actions: {
+      previousButton: { disabled: true },
+      nextButton: { disabled: true },
+    },
+    select: { variant: 'outlined' },
+  }}
 />
```

### TableSortLabelのCSSクラス（TableSortLabel CSS classes）

次の節で説明するとおりにコードを移行するには、下の[table-sort-label-classes codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#table-sort-label-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/table-sort-label-classes <path>
```

次の非推奨のクラスは削除されました。

- `iconDirectionDesc`：代わりに`.MuiTableSortLabel-directionDesc`クラスと`.MuiTableSortLabel-icon`クラスを組み合わせます
- `iconDirectionAsc`：代わりに`.MuiTableSortLabel-directionAsc`クラスと`.MuiTableSortLabel-icon`クラスを組み合わせます

```diff
-.MuiTableSortLabel-iconDirectionDesc
+.MuiTableSortLabel-directionDesc > .MuiTableSortLabel-icon

-.MuiTableSortLabel-iconDirectionAsc
+.MuiTableSortLabel-directionAsc > .MuiTableSortLabel-icon
```

これらの非推奨のクラス名をテーマの`styleOverrides`のキーとして使っていた場合は、代わりに`icon`の上書きの中で`variants`の配列を使います。

```diff
 const theme = createTheme({
   components: {
     MuiTableSortLabel: {
       styleOverrides: {
-        iconDirectionDesc: { opacity: 1 },
-        iconDirectionAsc: { opacity: 1 },
+        icon: {
+          variants: [
+            { props: { direction: 'desc' }, style: { opacity: 1 } },
+            { props: { direction: 'asc' }, style: { opacity: 1 } },
+          ],
+        },
       },
     },
   },
 });
```

### Tabsのprops（Tabs props）

次の節で説明するとおりにコードを移行するには、下の[tabs-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#tabs-props)を使います。

```bash
npx @mui/codemod@latest deprecations/tabs-props <path>
```

次の非推奨のpropsは削除されました。

- `ScrollButtonComponent`：代わりに`slots.scrollButtons`を使います
- `TabIndicatorProps`：代わりに`slotProps.indicator`を使います
- `TabScrollButtonProps`：代わりに`slotProps.scrollButtons`を使います
- `slots.StartScrollButtonIcon`：代わりに`slots.startScrollButtonIcon`を使います
- `slots.EndScrollButtonIcon`：代わりに`slots.endScrollButtonIcon`を使います

```diff
 <Tabs
-  ScrollButtonComponent={CustomScrollButton}
-  TabIndicatorProps={{ style: { backgroundColor: 'green' } }}
-  TabScrollButtonProps={{ disableRipple: true }}
+  slots={{ scrollButtons: CustomScrollButton }}
+  slotProps={{
+    indicator: { style: { backgroundColor: 'green' } },
+    scrollButtons: { disableRipple: true },
+  }}
 />
```

```diff
 <Tabs
-  slots={{ StartScrollButtonIcon: CustomIcon, EndScrollButtonIcon: CustomIcon2 }}
+  slots={{ startScrollButtonIcon: CustomIcon, endScrollButtonIcon: CustomIcon2 }}
 />
```

### TabのCSSクラス（Tab CSS classes）

次の節で説明するとおりにコードを移行するには、下の[tab-classes codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#tab-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/tab-classes <path>
```

次の非推奨のクラスは削除されました。

- `iconWrapper`：代わりに`icon`クラスを使います

```diff
-.MuiTab-iconWrapper
+.MuiTab-icon
```

### TabsのCSSクラス（Tabs CSS classes）

次の非推奨のクラスは削除されました。

- `flexContainer`：代わりに`list`クラスを使います
- `flexContainerVertical`：代わりに`list`クラスと`vertical`クラスを組み合わせます

```diff
-.MuiTabs-flexContainer
+.MuiTabs-list

-.MuiTabs-flexContainerVertical
+.MuiTabs-list.MuiTabs-vertical
```

### ToggleButtonGroupのCSSクラス（ToggleButtonGroup CSS classes）

次の節で説明するとおりにコードを移行するには、下の[toggle-button-group-classes codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#toggle-button-group-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/toggle-button-group-classes <path>
```

`ToggleButtonGroup`の次の非推奨のCSSクラスは削除されました。

- `groupedHorizontal` → `.MuiToggleButtonGroup-horizontal > .MuiToggleButtonGroup-grouped`を使います
- `groupedVertical` → `.MuiToggleButtonGroup-vertical > .MuiToggleButtonGroup-grouped`を使います

これらの非推奨のクラス名をテーマの`styleOverrides`のキーとして使っていた場合は、代わりに`grouped`の上書きの中で`variants`の配列を使います。

```diff
 const theme = createTheme({
   components: {
     MuiToggleButtonGroup: {
       styleOverrides: {
-        groupedHorizontal: { borderRadius: 0 },
-        groupedVertical: { borderRadius: 0 },
+        grouped: {
+          variants: [
+            { props: { orientation: 'horizontal' }, style: { borderRadius: 0 } },
+            { props: { orientation: 'vertical' }, style: { borderRadius: 0 } },
+          ],
+        },
       },
     },
   },
 });
```

### TextFieldのprops（TextField props）

次の節で説明するとおりにコードを移行するには、下の[text-field-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#text-field-props)を使います。

```bash
npx @mui/codemod@latest deprecations/text-field-props <path>
```

次の非推奨のpropsは、`TextField`コンポーネントから削除されました。

- `InputProps` → `slotProps.input`を使います
- `inputProps` → `slotProps.htmlInput`を使います
- `SelectProps` → `slotProps.select`を使います
- `InputLabelProps` → `slotProps.inputLabel`を使います
- `FormHelperTextProps` → `slotProps.formHelperText`を使います

```diff
 <TextField
-  InputProps={CustomInputProps}
-  inputProps={CustomHtmlInputProps}
-  SelectProps={CustomSelectProps}
-  InputLabelProps={CustomInputLabelProps}
-  FormHelperTextProps={CustomFormHelperTextProps}
+  slotProps={{
+    input: CustomInputProps,
+    htmlInput: CustomHtmlInputProps,
+    select: CustomSelectProps,
+    inputLabel: CustomInputLabelProps,
+    formHelperText: CustomFormHelperTextProps,
+  }}
 />
```

次の節で説明するとおりにコードを移行するには、下の[autocomplete-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#autocomplete-props)を使います。

```bash
npx @mui/codemod@latest deprecations/autocomplete-props <path>
```

`Autocomplete`から`TextField`をレンダーしている場合は、新しい`TextField`のAPIに合わせて、`params`の形も変わりました。

```diff
 <Autocomplete
   renderInput={(params) => (
     <TextField
       {...params}
-      inputProps={{
-        ...params.inputProps,
-        autoComplete: 'new-password',
+      slotProps={{
+        ...params.slotProps,
+        htmlInput: {
+          ...params.slotProps.htmlInput,
+          autoComplete: 'new-password',
+        },
       }}
     />
   )}
```

### Tooltipのprops（Tooltip props）

次の節で説明するとおりにコードを移行するには、下の[tooltip-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#tooltip-props)を使います。

```bash
npx @mui/codemod@latest deprecations/tooltip-props <path>
```

次の非推奨のpropsは、`Tooltip`コンポーネントから削除されました。

- `components` → `slots`を使います
- `componentsProps` → `slotProps`を使います
- `PopperComponent` → `slots.popper`を使います
- `PopperProps` → `slotProps.popper`を使います
- `TransitionComponent` → `slots.transition`を使います
- `TransitionProps` → `slotProps.transition`を使います

```diff
 <Tooltip
   title="Hello World"
-  components={{ Popper: CustomPopper, Tooltip: CustomTooltip, Transition: CustomTransition, Arrow: CustomArrow }}
-  componentsProps={{ popper: { placement: 'top' }, tooltip: { className: 'custom' }, arrow: { className: 'arrow' } }}
-  PopperComponent={CustomPopper}
-  PopperProps={{ disablePortal: true }}
-  TransitionComponent={CustomTransition}
-  TransitionProps={{ timeout: 500 }}
+  slots={{ popper: CustomPopper, tooltip: CustomTooltip, transition: CustomTransition, arrow: CustomArrow }}
+  slotProps={{
+    popper: { placement: 'top', disablePortal: true },
+    tooltip: { className: 'custom' },
+    transition: { timeout: 500 },
+    arrow: { className: 'arrow' },
+  }}
 />
```

### TypographyのCSSクラス（Typography CSS classes）

非推奨の`paragraph` CSSクラスは削除されました。代わりに、CSSの`.MuiTypography-root:where(p)`を使って、段落の要素に独自のスタイルを当てます。

```diff
-.MuiTypography-paragraph {
-  margin-bottom: 16px;
-}
+.MuiTypography-root:where(p) {
+  margin-bottom: 16px;
+}
```

### Typographyのprops（Typography props）

次の節で説明するとおりにコードを移行するには、下の[typography-props codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#typography-props)を使います。

```bash
npx @mui/codemod@latest deprecations/typography-props <path>
```

次の非推奨のpropsは、`Typography`コンポーネントから削除されました。

- `paragraph` → 代わりに`sx` propを使って下の余白を足します

```diff
-<Typography paragraph />
+<Typography sx={{ marginBottom: '16px' }} />
```

### System props

次の節で説明するとおりにコードを移行するには、下の[system-props codemod](https://github.com/mui/material-ui/blob/master/packages/mui-codemod/README.md#system-props)を使います。

```bash
npx @mui/codemod@latest v9.0.0/system-props <path/to/folder>
```

importの検出を通さずに、移行するJSXのタグを追加で指定するには、`--jsx`を使います。

```bash
npx @mui/codemod@latest v9.0.0/system-props <path/to/folder> -- --jsx=Box,Typography,Stack,Link,Grid,DialogContentText
```

これは、自動でimportするプラグイン（たとえば`unplugin-auto-import`）を使っていて、Material UIのコンポーネントをimport文を書かずに使えるプロジェクトで役に立ちます。

非推奨のSystem propsは、次のコンポーネントから削除されました。

- `Box`
- `DialogContentText`
- `Grid`
- `Link`
- `Stack`
- `Typography`
- `TimelineContent`
- `TimelineOppositeContent`

```diff
-<Box mt={2} color="primary.main" />
+<Box sx={{ mt: 2, color: 'primary.main' }} />

-<DialogContentText mt={2} color="text.secondary" />
+<DialogContentText sx={{ mt: 2, color: 'text.secondary' }} />

-<Grid mt={2} mr={1} />
+<Grid sx={{ mt: 2, mr: 1 }} />

-<Link mt={2} color="text.secondary" />
+<Link sx={{ mt: 2, color: 'text.secondary' }} />

-<Stack mt={2} alignItems="center" />
+<Stack sx={{ mt: 2, alignItems: 'center' }} />

-<Typography mt={2} fontWeight="bold" />
+<Typography sx={{ mt: 2, fontWeight: 'bold' }} />

-<TimelineContent mt={2} color="text.secondary" />
+<TimelineContent sx={{ mt: 2, color: 'text.secondary' }} />

-<TimelineOppositeContent mt={2} color="text.secondary" />
+<TimelineOppositeContent sx={{ mt: 2, color: 'text.secondary' }} />
```

これにより、`color`などのpropsが、`component` propでレンダーされる要素へ渡されずにコンポーネントに使われてしまう問題も直ります。

```jsx
// `color` is now correctly forwarded to Button
<Grid component={Button} color="secondary" variant="contained">
  hello
</Grid>
```
