---
title: "v5の破壊的変更 その2：コアのコンポーネント（Breaking changes in v5, part two: core components）"
original: "Breaking changes in v5, part two: core components"
---

## Skeleton

### インポートを更新する［codemod対応］（Update import）

コンポーネントをlabからコアへ移します。

このコンポーネントは安定したものになりました。

```diff
-import Skeleton from '@mui/lab/Skeleton';
+import Skeleton from '@mui/material/Skeleton';
```

### circleとrectの名前を変える［codemod対応］（Rename circle and rect）

一貫性のために、`circle`を`circular`に、`rect`を`rectangular`に名前を変えます。

```diff
-<Skeleton variant="circle" />
-<Skeleton variant="rect" />
-<Skeleton classes={{ circle: 'custom-circle-classname', rect: 'custom-rect-classname',  }} />
+<Skeleton variant="circular" />
+<Skeleton variant="rectangular" />
+<Skeleton classes={{ circular: 'custom-circle-classname', rectangular: 'custom-rect-classname',  }} />
```

## Slider

### イベントの型を更新する（Update event type (TypeScript)）

`onChange`の`event`の型は、`React.ChangeEvent`ではなく`React.SyntheticEvent`になりました。

```diff
-<Slider onChange={(event: React.SyntheticEvent, value: unknown) => {}} />
+<Slider onChange={(event: Event, value: unknown) => {}} />
```

これは、変更のきっかけになったイベントの`event.target`を上書きしないようにするために必要でした。

:::annot
補足：本文は`React.SyntheticEvent`になったと書いていますが、差分の例の変更後は`Event`です。v9.6.0の型でも、Sliderの`onChange`の1つめの引数はDOMの`Event`で、3つめの引数に`activeThumb`があります（根拠：MUI v9.6.0の型のSlider/Slider.d.ts）。
:::

### ValueLabelComponentとThumbComponentのpropsを置き換える（Replace ValueLabelComponent and ThumbComponent props）

`ValueLabelComponent`と`ThumbComponent`のpropsは、`components` propの一部になりました。

```diff
  <Slider
-  ValueLabelComponent={CustomValueLabel}
-  ThumbComponent={CustomThumb}
+  components={{
+    ValueLabel: CustomValueLabel,
+    Thumb: CustomThumb,
+  }}
  />
```

### CSSを作り直す（Refactor CSS）

最新の[Material Designのガイドライン](https://m2.material.io/components/sliders)に合わせ、独自のスタイルを直感的に当てられるように、CSSを作り直しました。[ドキュメントを見る](/material-ui/react-slider/)。

<a href="/material-ui/react-slider/#continuous-sliders"><img width="247" alt="" src="https://user-images.githubusercontent.com/3165635/121884800-a8808600-cd13-11eb-8cdf-e25de8f1ba73.png" style="margin: auto"></a>

[`size="small"` prop](/material-ui/react-slider/#sizes)を使うと、スライダーの密度をv4に近づけて下げられます。

## Snackbar

### 既定の位置を更新する（Update default positioning）

大きな画面では、通知が左下に表示されるようになりました。

このほうが、Gmail、Google Keep、material.ioなどの動きに近くなります。

v4の動きに戻すには、次のようにします。

```diff
-<Snackbar />
+<Snackbar anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
```

### トランジションのpropsを更新する［codemod対応］（Update transition props）

`on*`のトランジションのpropsは削除されました。

代わりに`TransitionProps`を使います。

```diff
 <Snackbar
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

## SpeedDial

### インポートを更新する［codemod対応］（Update import）

コンポーネントをlabからコアへ移します。

このコンポーネントは安定したものになりました。

```diff
-import SpeedDial from '@mui/lab/SpeedDial';
-import SpeedDialAction from '@mui/lab/SpeedDialAction';
-import SpeedDialIcon from '@mui/lab/SpeedDialIcon';
+import SpeedDial from '@mui/material/SpeedDial';
+import SpeedDialAction from '@mui/material/SpeedDialAction';
+import SpeedDialIcon from '@mui/material/SpeedDialIcon';
```

## Stepper

### コンポーネントの構造を更新する（Update component structure）

ルートのコンポーネントの`Paper`は`<div>`に置き換わりました。

`Stepper`はエレベーションを持たなくなり、`Paper`のpropsも引き継がなくなりました。この変更は、コンポーネントを組み合わせて使うことを促すためのものです。

```diff
+<Paper square elevation={2}>
-  <Stepper elevation={2}>
+  <Stepper>
      <Step>
        <StepLabel>Hello world</StepLabel>
      </Step>
    </Stepper>
+<Paper>
```

### 組み込みのパディングを外す（Remove built-in padding）

組み込みの24pxのパディングは削除されました。

これまでどおりにするには、次のように足します。

```diff
-<Stepper>
+<Stepper style={{ padding: 24 }}>
    <Step>
      <StepLabel>Hello world</StepLabel>
    </Step>
  </Stepper>
```

## SvgIcon

### fontSize="default"を外す（Remove fontSize="default"）

一貫性のために、`fontSize`の既定値は`default`から`medium`に変わりました。

まれなことですが、`default`の値を使っていた場合は、そのpropを外せます。

```diff
-<SvgIcon fontSize="default">
+<SvgIcon>
   <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
 </SvgIcon>
```

## Switch

### onChangeの2つめの引数を外す（Remove second onChange argument）

`onChange`の2つめの引数は非推奨になりました。

チェックの状態は`event.target.checked`から取り出せます。

```diff
 function MySwitch() {
-  const handleChange = (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => {
+  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
+    const checked = event.target.checked;
   };

   return <Switch onChange={handleChange} />;
 }
```

### color propの既定値を更新する（Update default color prop）

`color` propの既定値は"primary"になりました。

"secondary"の色を使い続けるには、`secondary`を明示する必要があります。

これで、`Switch`がMaterial Designのガイドラインに近づきます。

```diff
-<Switch />
+<Switch color="secondary" />
```

### CSSのクラスを更新する（Update CSS classes）

このコンポーネントには、`.MuiIconButton-root`と`.MuiIconButton-label`がなくなりました。

代わりに`.MuiButtonBase-root`を対象にします。

```diff
  <span class="MuiSwitch-root">
-  <span class="MuiIconButton-root MuiButtonBase-root MuiSwitch-switchBase PrivateSwitchBase-root">
-    <span class="MuiIconButton-label">
-      <input class="MuiSwitch-input PrivateSwitchBase-input">
+  <span class="MuiButtonBase-root MuiSwitch-switchBase PrivateSwitchBase-root">
+    <span class="MuiSwitch-input PrivateSwitchBase-input">
```

## Table

### padding propの既定値の名前を変える（Rename default padding prop value）

`padding` propの`default`という値を、`normal`に名前を変えます。

```diff
-<Table padding="default" />
-<TableCell padding="default" />
+<Table padding="normal" />
+<TableCell padding="normal" />
```

## TablePagination

### getItemAriaLabel propでラベルをカスタマイズする（Customize labels with getItemAriaLabel prop）

テーブルのページ送りの操作のラベルは、`getItemAriaLabel` propでカスタマイズする必要があります。

これで、`Pagination`コンポーネントとの一貫性が高まります。

```diff
  <TablePagination
-  backIconButtonText="Back"
-  nextIconButtonText="Next"
+  getItemAriaLabel={…}
```

### onChangeRowsPerPageとonChangePageの名前を変える［codemod対応］（Rename onChangeRowsPerPage and onChangePage）

APIの一貫性のために、`onChangeRowsPerPage`を`onRowsPerPageChange`に、`onChangePage`を`onPageChange`に名前を変えます。

```diff
  <TablePagination
-  onChangeRowsPerPage={()=>{}}
-  onChangePage={()=>{}}
+  onRowsPerPageChange={()=>{}}
+  onPageChange={()=>{}}
```

### ラベルのクラスを分ける（Separate label classes）

テーブルのページ送りのラベルごとに、別のクラスを使います。

```diff
  <TablePagination
-  classes={{ caption: 'foo' }}
+  classes={{ selectLabel: 'foo', displayedRows: 'foo' }}
  />
```

### inputに付けた独自のクラスをselectに移す（Move custom class on input to select）

`input`に付けた独自のクラスを`select`に移します。

`input`のキーは別の要素に当たるようになりました。

```diff
  <TablePagination
-  classes={{ input: 'foo' }}
+  classes={{ select: 'foo' }}
  />
```

## Tabs

### indicatorColorとtextColorのpropの既定値を更新する（Update default indicatorColor and textColor prop values）

`indicatorColor`と`textColor`のpropの既定値を"primary"に変えます。

これは、Material Designでいちばん多い使い方に合わせるためです。

v4の色のスタイルを保ちたい場合は、次のように、それぞれ`"secondary"`と`"inherit"`を使います。

```diff
-<Tabs />
+<Tabs indicatorColor="secondary" textColor="inherit" />
```

### イベントの型を更新する（Update event type (TypeScript)）

`onChange`の`event`の型は、`React.ChangeEvent`ではなく`React.SyntheticEvent`になりました。

```diff
-<Tabs onChange={(event: React.ChangeEvent<{}>, value: unknown) => {}} />
+<Tabs onChange={(event: React.SyntheticEvent, value: unknown) => {}} />
```

### スクロールボタンの新しいpropsを足す［codemod対応］（Add new scroll button props）

スクロールボタンを制御するAPIは、2つのpropsに分かれました。

- `scrollButtons` propは、使える幅に応じて、スクロールボタンをいつ表示するかを制御します。
- `allowScrollButtonsMobile` propは、モバイルでスクロールボタンを一律に隠すCSSのメディアクエリを外します。

```diff
-<Tabs scrollButtons="on" />
-<Tabs scrollButtons="desktop" />
-<Tabs scrollButtons="off" />
+<Tabs scrollButtons allowScrollButtonsMobile />
+<Tabs scrollButtons />
+<Tabs scrollButtons={false} />
```

## Tab

### minWidthとmaxWidthの既定値を更新する（Update default minWidth and maxWidth）

[Material Designの仕様](https://m2.material.io/components/tabs#specs)に合わせて、最小と最大の幅の既定値を変えました。

- `minWidth`は72pxから90pxに変わりました。
- `maxWidth`は264pxから360pxに変わりました。

### spanとwrapperを外す（Remove span and wrapper）

子要素を包んでいた`span`要素は削除されました。`wrapper`のclassKeyも削除されました。

この変更の詳しい内容は、[このGitHubのプルリクエスト](https://github.com/mui/material-ui/pull/26926)にあります。

```diff
  <button class="MuiTab-root">
-  <span class="MuiTab-wrapper">
      {icon}
      {label}
-  </span>
  </button>
```

## TextField

### 既定のバリアントを更新する［codemod対応］（Update default variant）

既定のバリアントを`standard`から`outlined`に変えます。

`standard`はMaterial Designのガイドラインから削除されました。

:::success
これは[variant-propのcodemod](/material-ui/migration/migration-v4/#variant-prop)で処理されます。このcodemodを実行する前に、詳しい説明を読んでください。
:::

```diff
-<TextField value="Standard" />
-<TextField value="Outlined" variant="outlined" />
+<TextField value="Standard" variant="standard" />
+<TextField value="Outlined" />
```

### rowsMaxの名前を変える［codemod対応］（Rename rowsMax）

HTMLの属性との一貫性のために、`rowsMax` propを`maxRows`に名前を変えます。

```diff
-<TextField rowsMax={6}>
+<TextField maxRows={6}>
```

### rowsをminRowsに置き換える［codemod対応］（Replace rows with minRows）

高さを動的に変えられるように、`rows` propを`minRows`に名前を変えます。

次の場合は、`minRows` propを使う必要があります。

```diff
-<TextField rows={2} maxRows={5} />
+<TextField minRows={2} maxRows={5} />
```

### inputRef propではなくrefを転送する（Forward ref instead of inputRef prop）

独自の`inputComponent`でのrefの転送の決まりが変わりました。

コンポーネントは、`inputRef` propではなく`ref` propを転送する必要があります。

```diff
-function NumberFormatCustom(props) {
-  const { inputRef, onChange, ...other } = props;
+const NumberFormatCustom = React.forwardRef(function NumberFormatCustom(
+  props,
+  ref,
+) {
  const { onChange, ...other } = props;

  return (
    <NumberFormat
      {...other}
-     getInputRef={inputRef}
+     getInputRef={ref}
```

### marginDenseとinputMarginDenseのクラスの名前を変える（Rename marginDense and inputMarginDense classes）

propに合わせて、`marginDense`と`inputMarginDense`のクラスを`sizeSmall`と`inputSizeSmall`に名前を変えます。

```diff
-<Input margin="dense" />
+<Input size="small" />
```

### InputAdornmentのposition propを更新する（Update InputAdornment position prop）

InputAdornmentの`position` propを、`start`か`end`に設定します。

`startAdornment` propの値として使う場合は`start`を使います。`endAdornment` propの値として使う場合は`end`を使います。

```diff
-<TextField startAdornment={<InputAdornment>kg</InputAdornment>} />
-<TextField endAdornment={<InputAdornment>kg</InputAdornment>} />
+<TextField startAdornment={<InputAdornment position="start">kg</InputAdornment>} />
+<TextField endAdornment={<InputAdornment position="end">kg</InputAdornment>} />
```

## TextareaAutosize

### rowsをminRowsに置き換える［codemod対応］（Replace rows with minRows）

`rows` propを外し、代わりに`minRows` propを使います。

この変更は、propの動きを分かりやすくするためのものです。

```diff
-<TextareaAutosize rows={2} />
+<TextareaAutosize minRows={2} />
```

### rowsMaxの名前を変える［codemod対応］（Rename rowsMax）

HTMLの属性との一貫性のために、`rowsMax` propを`maxRows`に名前を変えます。

```diff
-<TextareaAutosize rowsMax={6}>
+<TextareaAutosize maxRows={6}>
```

### rowsMinの名前を変える［codemod対応］（Rename rowsMin）

HTMLの属性との一貫性のために、`rowsMin` propを`minRows`に名前を変えます。

```diff
-<TextareaAutosize rowsMin={1}>
+<TextareaAutosize minRows={1}>
```

## ToggleButton

### インポートを更新する［codemod対応］（Update import）

コンポーネントをlabからコアへ移します。

このコンポーネントは安定したものになりました。

```diff
-import ToggleButton from '@mui/lab/ToggleButton';
-import ToggleButtonGroup from '@mui/lab/ToggleButtonGroup';
+import ToggleButton from '@mui/material/ToggleButton';
+import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
```

### spanとlabelを外す（Remove span and label）

子要素を包んでいた`span`要素は削除されました。`label`のclassKeyも削除されました。

この変更の詳しい内容は、[このGitHubのプルリクエスト](https://github.com/mui/material-ui/pull/27111)にあります。

```diff
  <button class="MuiToggleButton-root">
-  <span class="MuiToggleButton-label">
      {children}
-  </span>
  </button>
```

## Tooltip

### 既定でインタラクティブにする（Interactive by default）

ツールチップは、既定でインタラクティブになりました。

これまでの既定の動きは、[WCAG 2.1の達成基準1.4.3（「hoverable」）](https://www.w3.org/TR/WCAG21/#content-on-hover-or-focus)を満たしていませんでした。

新しい既定値に合わせて、propの名前は`disableInteractive`に変わりました。

v4の動きに戻したい場合は、次の差分を当てます。

```diff
-<Tooltip>
+<Tooltip disableInteractive>

 # Interactive tooltips no longer need the `interactive` prop.
-<Tooltip interactive>
+<Tooltip>
```

## Typography

### srOnlyのバリアントを外す（Remove srOnly variant）

`srOnly`のバリアントを削除します。

代わりに、`visuallyHidden`のユーティリティを`sx` propと組み合わせて使えます。

```diff
+import { visuallyHidden } from '@mui/utils';

-<Typography variant="srOnly">Create a user</Typography>
+<span style={visuallyHidden}>Create a user</span>
```

### 色とstyleOverridesのキーを外す（Remove color and style override keys）

次のクラスとstyleOverridesのキーは削除されました。

"colorInherit"、"colorPrimary"、"colorSecondary"、"colorTextPrimary"、"colorTextSecondary"、"colorError"、"displayInline"、"displayBlock"。

これらのpropsは、`Typography`コンポーネント自体ではなく、MUISystemの一部として扱われるようになりました。

それでも上書きを足したい場合は、[`styleOverrides`の値としてのコールバック](https://v5.mui.com/material-ui/customization/theme-components/#overrides-based-on-props)を使えます。

たとえば、次のようにします。

```diff
 const theme = createTheme({
   components: {
     MuiTypography: {
-      styleOverrides: {
-        colorSecondary: {
-          marginTop: '20px',
-        },
-      },
+      styleOverrides: ({ ownerState }) => ({
+        ...ownerState.color === 'secondary' && {
+          marginTop: '20px',
+        },
+      }),
     },
   },
 });
```

## Theme

### 既定の背景色（Default background colors）

既定の背景色は、ライトモードで`#fff`、ダークモードで`#121212`になりました。

これはMaterial Designのガイドラインに合わせたものです。

### ブレークポイントの動き［codemod対応］（Breakpoint behavior）

ブレークポイントは、[範囲](https://v4.mui.com/customization/breakpoints/#default-breakpoints)ではなく値として扱われるようになりました。

`down(key)`の動きは、1つ上のブレークポイントではなく、対応するブレークポイントの値より下（その値を含まない）のメディアクエリを定義するように変わりました。

`between(start, end)`も、実際の開始の値（含む）から終了の値（含まない）までのメディアクエリを定義するように更新されました。

`down()`のブレークポイントのユーティリティを使っている場合は、ブレークポイントのキーを1段上に更新する必要があります。

`between(start, end)`を使っている場合も、終了のブレークポイントを1段上に更新する必要があります。

必要な変更の例を次に示します。

```diff
-theme.breakpoints.down('sm') // '@media (max-width:959.95px)' - [0, sm + 1) => [0, md)
+theme.breakpoints.down('md') // '@media (max-width:959.95px)' - [0, md)
```

```diff
-theme.breakpoints.between('sm', 'md') // '@media (min-width:600px) and (max-width:1279.95px)' - [sm, md + 1) => [0, lg)
+theme.breakpoints.between('sm', 'lg') // '@media (min-width:600px) and (max-width:1279.95px)' - [0, lg)
```

```diff
-theme.breakpoints.between('sm', 'xl') // '@media (min-width:600px)'
+theme.breakpoints.up('sm') // '@media (min-width:600px)'
```

`Hidden`コンポーネントを使っている場合も、同じように変更します。

```diff
-<Hidden smDown>{...}</Hidden> // '@media (min-width:600px)'
+<Hidden mdDown>{...}</Hidden> // '@media (min-width:600px)'
```

### ブレークポイントの大きさ（Breakpoint sizes）

よくある使い方とMaterial Designのガイドラインによく合うように、既定のブレークポイントを変えました。

この変更の詳しい内容は、[このGitHubのissue](https://github.com/mui/material-ui/issues/21902)にあります。

```diff
 {
   xs: 0,
   sm: 600,
-  md: 960,
+  md: 900,
-  lg: 1280,
+  lg: 1200,
-  xl: 1920,
+  xl: 1536,
 }
```

以前のブレークポイントの値を使いたい場合は、次のコードを使います。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
});
```

### theme.breakpoints.widthを置き換える［codemod対応］（Replace theme.breakpoints.width）

`theme.breakpoints.width`のユーティリティは、ほかと重複していたため削除されました。

同じ値を得るには`theme.breakpoints.values`を使います。

```diff
-theme.breakpoints.width('md')
+theme.breakpoints.values.md
```

### theme.palette.augmentColorヘルパーを更新する（Update theme.palette.augmentColor helper）

`theme.palette.augmentColor`ヘルパーの引数の形が変わりました。

```diff
-theme.palette.augmentColor(red);
+theme.palette.augmentColor({ color: red, name: 'brand' });
```

### theme.typography.roundヘルパーを外す（Remove theme.typography.round helper）

`theme.typography.round`ヘルパーは、使われなくなったため削除されました。

必要な場合は、次の関数を使います。

```js
function round(value) {
  return Math.round(value * 1e5) / 1e5;
}
```

## @mui/types

### 書き出しているOmitの型の名前を変える（Rename the exported Omit type）

このモジュールは`DistributiveOmit`という名前になりました。

この変更で、TypeScript v3.5で入った組み込みの`Omit`ヘルパーとの混同がなくなります。

組み込みの`Omit`は、似ていますが分配的（distributive）ではありません。そのため、ユニオン型に使ったときに違いが出ます。[詳しくは、このStack Overflowの回答を見てください](https://stackoverflow.com/questions/57103834/omit-a-property-from-all-interfaces-in-a-union-but-keep-the-union-structure/57103940#57103940)。

```diff
-import { Omit } from '@mui/types';
+import { DistributiveOmit } from '@mui/types';
```
