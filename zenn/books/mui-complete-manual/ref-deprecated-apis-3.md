---
title: "移行：非推奨のAPIからの移行（3/3）StepLabel"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/)
:::

## StepLabel

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#step-label-props)を使います。

```bash
npx @mui/codemod@latest deprecations/step-label-props <path>
```

### componentsProps

StepLabelの`componentsProps` propは非推奨になりました。代わりに`slotProps`を使います。

```diff
 <StepLabel
-  componentsProps={{ label: labelProps }}
+  slotProps={{ label: labelProps }}
 />
```

### StepIconComponent

StepLabelの`StepIconComponent` propは非推奨になりました。代わりに`slots.stepIcon`を使います。

```diff
 <StepLabel
-  StepIconComponent={StepIconComponent}
+  slots={{ stepIcon: StepIconComponent }}
 />
```

### StepIconProps

StepLabelの`StepIconProps` propは非推奨になりました。代わりに`slotProps.stepIcon`を使います。

```diff
 <StepLabel
-  StepIconProps={StepIconProps}
+  slotProps={{ stepIcon: StepIconProps }}
 />
```

## StepConnector

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#step-connector-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/step-connector-classes <path>
```

### 合成されたCSSクラス（Composed CSS classes）

`line` CSSクラスと`orientation` propの値を組み合わせたCSSクラスは削除されました。

移行の方法は次のとおりです。

```diff
-.MuiStepConnector-lineHorizontal
+.MuiStepConnector-horizontal > .MuiStepConnector-line
-.MuiStepConnector-lineVertical
+.MuiStepConnector-vertical > .MuiStepConnector-line
```

```diff
 import { stepConnectorClasses } from '@mui/material/StepConnector';

 MuiStepConnector: {
   styleOverrides: {
     root: {
-      [`& .${stepConnectorClasses.lineHorizontal}`]: {
+      [`&.${stepConnectorClasses.horizontal} > .${stepConnectorClasses.line}`]: {
         color: 'red',
       },
-      [`& .${stepConnectorClasses.lineVertical}`]: {
+      [`&.${stepConnectorClasses.vertical} > .${stepConnectorClasses.line}`]: {
         color: 'red',
       },
     },
   },
 },
```

## StepContent

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#step-content-props)を使います。

```bash
npx @mui/codemod@latest deprecations/step-content-props <path>
```

### TransitionComponent

StepContentの`TransitionComponent` propは非推奨になりました。代わりに`slots.transition`を使います。

```diff
 <StepContent
-  TransitionComponent={CustomTransition}
+  slots={{ transition: CustomTransition }}
 />
```

### TransitionProps

StepContentの`TransitionProps` propは非推奨になりました。代わりに`slotProps.transition`を使います。

```diff
 <StepContent
-  TransitionProps={{ unmountOnExit: true }}
+  slotProps={{ transition: { unmountOnExit: true } }}
 />
```

## SpeedDial

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#speed-dial-props)を使います。

```bash
npx @mui/codemod@latest deprecations/speed-dial-props <path>
```

### TransitionComponent

SpeedDialの`TransitionComponent` propは非推奨になりました。代わりに`slots.transition`を使います。

```diff
 <SpeedDial
-  TransitionComponent={CustomTransition}
+  slots={{ transition: CustomTransition }}
```

### TransitionProps

SpeedDialの`TransitionProps` propは非推奨になりました。代わりに`slotProps.transition`を使います。

```diff
 <SpeedDial
-  TransitionProps={{ unmountOnExit: true }}
+  slotProps={{ transition: { unmountOnExit: true } }}
 />
```

## SpeedDialAction

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#speed-dial-action-props)を使います。

```bash
npx @mui/codemod@latest deprecations/speed-dial-action-props <path>
```

### FabProps

SpeedDialActionの`FabProps` propは非推奨になりました。代わりに`slotProps.fab`を使います。

```diff
 <SpeedDialAction
-  FabProps={CustomFabProps}
+  slotProps={{ fab: CustomFabProps }}
```

### TooltipClasses

SpeedDialActionの`TooltipClasses` propは非推奨になりました。代わりに`slotProps.tooltip.classes`を使います。

```diff
 <SpeedDialAction
-  TooltipClasses={{ tooltip: 'foo' }}
+  slotProps={{ tooltip: { classes: { tooltip: 'foo' } } }}
 />
```

### tooltipPlacement

SpeedDialActionの`tooltipPlacement` propは非推奨になりました。代わりに`slotProps.tooltip.placement`を使います。

```diff
 <SpeedDialAction
-  tooltipPlacement="top"
+  slotProps={{ tooltip: { placement: 'top' } }}
 />
```

### tooltipTitle

SpeedDialActionの`tooltipTitle` propは非推奨になりました。代わりに`slotProps.tooltip.title`を使います。

```diff
 <SpeedDialAction
-  tooltipTitle="foo"
+  slotProps={{ tooltip: { title: 'foo' } }}
 />
```

### tooltipOpen

SpeedDialActionの`tooltipOpen` propは非推奨になりました。代わりに`slotProps.tooltip.open`を使います。

```diff
 <SpeedDialAction
-  tooltipOpen
+  slotProps={{ tooltip: { open: true } }}
 />
```
