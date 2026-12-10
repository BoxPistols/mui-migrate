---
title: "v5の破壊的変更 その2：コアコンポーネント（Breaking changes in v5, part two: core components）"
original: "Breaking changes in v5, part two: core components"
---

# v5の破壊的変更 その2：コアコンポーネント（Breaking changes in v5, part two: core components）

<p class="description">このページは、Material UI v5で入った破壊的変更と、v4からの移行の方法をまとめた参照用のガイドです。このパートでは、コンポーネントに関わる変更を扱います。</p>

:::annot
このページの要点
- コンポーネントごとに、v5で変わったprops・クラス名・テーマの上書きのキーと、その直し方を挙げています
- `@mui/lab`にあったAlert、Autocomplete、AvatarGroupなどは`@mui/material`に移り、読み込み元を書き換えます
- `circle`は`circular`、`rectangle`は`rectangular`のように、値の名前がそろえられました
- Boxの`clone`と、子に関数を渡すレンダーpropは無くなり、`sx`か`component`で書きます
- 原文の見出しに✅の付いた変更（Update importなど）はcodemodで自動的に直せます
:::

## Material UI v5への移行（Material UI v5 migration）

1. [はじめに](/material-ui/migration/migration-v4/)
2. [破壊的変更 その1：スタイルとテーマ](/material-ui/migration/v5-style-changes/)
3. 破壊的変更 その2：コンポーネント（このページ）
4. [JSSからの移行](/material-ui/migration/migrating-from-jss/)
5. [トラブルシューティング](/material-ui/migration/troubleshooting/)

## 破壊的変更 その2（Breaking changes, part two）

Material UI v5には、v4からの破壊的変更がいくつもあります。その多くは、[移行の主なガイド](/material-ui/migration/migration-v4/)で説明している[codemod](/material-ui/migration/migration-v4/#run-codemods)で自動的に解決できます。

このドキュメントでは、v5でのコンポーネントに関わる破壊的変更をすべて挙げ、それぞれへの対処の仕方を説明します。

まだであれば、移行を続ける前に[v5の破壊的変更 その1：スタイルとテーマ](/material-ui/migration/v5-style-changes/)を必ず確認してください。

:::warning
codemodで処理される破壊的変更には、画面の右側の目次で✅の印が付いています。

移行の主なガイドの手順に従ってすでにcodemodを実行していれば、これらの項目についてはそれ以上の対応は要りません。

それ以外の変更は、すべて手で対応する必要があります。
:::

コアコンポーネントはスタイルのエンジンにEmotionを使うので、Emotionが使うpropsは横取りされません。次のコードの`as`は、`SomeOtherComponent`には渡りません。

```jsx
<MuiComponent component={SomeOtherComponent} as="button" />
```

## AccordionSummary

### `expandIcon`の名前を`expandIconWrapper`に変える（Rename `expandIcon` to `expandIconWrapper`）

この要素がアイコンそれ自体ではなく、アイコンを包むラッパーであることを分かりやすくするための変更です。

CSSのクラス名とテーマの上書きを、これに合わせて書き換えます。

```diff
-'.MuiAccordionSummary-expandIcon': {
+'.MuiAccordionSummary-expandIconWrapper': {
```

```diff
 createTheme({
   components: {
     MuiAccordionSummary: {
       styleOverrides: {
-        expandIcon: {
+        expandIconWrapper: {
          // ...
         },
       },
     },
   },
 });
```

## AppBar

### z-indexの問題を直す（Fix z-index issues）

positionがstaticとrelativeのときは、z-indexを外しました。重ね合わせのコンテキストが作られることと、それによる描画の問題を避けるためです。

### ダークモードでのcolor propを置き換える（Replace color prop for dark mode）

`color` propは、ダークモードでは効かなくなりました。[Material Designのガイドライン](https://m2.material.io/design/color/dark-theme.html)に従い、アプリバーはエレベーションに応じた背景色を使います。v4の動きに戻すには`enableColorOnDark`を使います。

```jsx
<AppBar enableColorOnDark />
```

## Alert

### 読み込み元を変える［codemod対応］（Update import）

コンポーネントをlabからcoreに移しました。このコンポーネントは安定したものになりました。

```diff
-import Alert from '@mui/lab/Alert';
-import AlertTitle from '@mui/lab/AlertTitle';
+import Alert from '@mui/material/Alert';
+import AlertTitle from '@mui/material/AlertTitle';
```

## Autocomplete

### 読み込み元を変える［codemod対応］（Update import）

コンポーネントをlabからcoreに移しました。このコンポーネントは安定したものになりました。

```diff
-import Autocomplete from '@mui/lab/Autocomplete';
-import useAutocomplete  from '@mui/lab/useAutocomplete';
+import Autocomplete from '@mui/material/Autocomplete';
+import useAutocomplete from '@mui/material/useAutocomplete';
```

### debug propを外す（Remove debug prop）

`debug` propを外しました。代わりの、より簡単な方法がいくつかあります。`open={true}`、Chromeの開発者ツールの[「Emulate focused」](https://x.com/sulco/status/1305841873945272321)、React devtoolsでのpropの書き換えです。

### `renderOption`を書き換える（Update `renderOption`）

`renderOption`は、選択肢のDOMの構造を全部返すようになりました。これでカスタマイズがしやすくなります。この変更には、次のように対応できます。

```diff
 <Autocomplete
-  renderOption={(option, { selected }) => (
-    <React.Fragment>
+  renderOption={(props, option, { selected }) => (
+    <li {...props}>
       <Checkbox
         icon={icon}
         checkedIcon={checkedIcon}
         style={{ marginRight: 8 }}
         checked={selected}
       />
       {option.title}
-    </React.Fragment>
+    </li>
   )}
 />
```

### `closeIcon`の名前を`clearIcon`に変える［codemod対応］（Rename `closeIcon` to `clearIcon`）

紛らわしさを避けるため、`closeIcon` propの名前を`clearIcon`に変えました。

```diff
-<Autocomplete closeIcon={defaultClearIcon} />
+<Autocomplete clearIcon={defaultClearIcon} />
```

### reasonの引数の値の名前を変える（Rename reason arguments）

`onChange`と`onClose`のreasonの引数の次の値は、表記をそろえるために名前が変わりました。

1. `create-option`は`createOption`に
2. `select-option`は`selectOption`に
3. `remove-option`は`removeOption`に

`[data-focus="true"]`を使うCSSのルールは、`.Mui-focused`を使うように変えます。フォーカスのある選択肢に`data-focus`の属性は付かなくなり、代わりにグローバルなクラス名が使われます。

```diff
-'.MuiAutocomplete-option[data-focus="true"]': {
+'.MuiAutocomplete-option.Mui-focused': {
```

### getOptionSelectedの名前を変える［codemod対応］（Rename getOptionSelected）

役割をより正しく表すため、`getOptionSelected`の名前を`isOptionEqualToValue`に変えました。

```diff
 <Autocomplete
-  getOptionSelected={(option, value) => option.title === value.title}
+  isOptionEqualToValue={(option, value) => option.title === value.title}
```

## Avatar

### circleの名前を変える［codemod対応］（Rename circle）

表記をそろえるため、`circle`の名前を`circular`に変えました。

```diff
-<Avatar variant="circle">
-<Avatar classes={{ circle: 'className' }}>
+<Avatar variant="circular">
+<Avatar classes={{ circular: 'className' }}>
```

`circular`は既定値なので、variant propは消してかまいません。

```diff
-<Avatar variant="circle">
+<Avatar>
```

### AvatarGroupの読み込み元を変える［codemod対応］（Update AvatarGroup import）

AvatarGroupをlabからcoreに移しました。

```diff
-import AvatarGroup from '@mui/lab/AvatarGroup';
+import AvatarGroup from '@mui/material/AvatarGroup';
```

## Badge

### circleとrectangleの名前を変える［codemod対応］（Rename circle and rectangle）

表記をそろえるため、`circle`の名前を`circular`に、`rectangle`の名前を`rectangular`に変えました。

```diff
-<Badge overlap="circle">
-<Badge overlap="rectangle">
+<Badge overlap="circular">
+<Badge overlap="rectangular">
```

```diff
 <Badge classes={{
-  anchorOriginTopRightRectangle: 'className',
-  anchorOriginBottomRightRectangle: 'className',
-  anchorOriginTopLeftRectangle: 'className',
-  anchorOriginBottomLeftRectangle: 'className',
-  anchorOriginTopRightCircle: 'className',
-  anchorOriginBottomRightCircle: 'className',
-  anchorOriginTopLeftCircle: 'className',
+  anchorOriginTopRightRectangular: 'className',
+  anchorOriginBottomRightRectangular: 'className',
+  anchorOriginTopLeftRectangular: 'className',
+  anchorOriginBottomLeftRectangular: 'className',
+  anchorOriginTopRightCircular: 'className',
+  anchorOriginBottomRightCircular: 'className',
+  anchorOriginTopLeftCircular: 'className',
 }}>
```

## BottomNavigation

### イベントの型を変える（TypeScript）（Update event type (TypeScript)）

`onChange`の`event`の型は、`React.ChangeEvent`ではなく`React.SyntheticEvent`になりました。

```diff
-<BottomNavigation onChange={(event: React.ChangeEvent<{}>) => {}} />
+<BottomNavigation onChange={(event: React.SyntheticEvent) => {}} />
```

## BottomNavigationAction

### spanとwrapperを外す（Remove span and wrapper）

childrenを包んでいた`span`要素を外しました。`wrapper`のクラスキーも外しました。

この変更の詳しいことは、[このGitHubのプルリクエスト](https://github.com/mui/material-ui/pull/26923)で確かめられます。

```diff
 <button class="MuiBottomNavigationAction-root">
-  <span class="MuiBottomNavigationAction-wrapper">
     {icon}
     <span class="MuiBottomNavigationAction-label">
       {label}
     </span>
-  </span>
 </button>
```

## Box

### borderRadius propの値を変える［codemod対応］（Update borderRadius prop value）

システムprop`borderRadius`の値の変換が変わりました。

数値を受け取ると、その値に`theme.shape.borderRadius`の値を掛けます。

pxの値をそのまま指定するには、文字列を使います。

```diff
-<Box borderRadius="borderRadius">
+<Box borderRadius={1}>
```

```diff
-<Box borderRadius={16}>
+<Box borderRadius="16px">
```

### sxのAPIを使う［codemod対応］（Apply sx API）

v5では、Boxのシステムpropsの代わりに、`sx` propを使うAPIも選べます。

このAPIの[得失](/system/getting-started/usage/#api-tradeoff)は、MUI Systemのドキュメントで詳しく説明しています。

```jsx
<Box border="1px dashed grey" p={[2, 3, 4]} m={2}>
<Box sx={{ border: "1px dashed grey", p: [2, 3, 4], m: 2 }}>
```

### CSSのプロパティの名前を変える［codemod対応］（Rename CSS properties）

次のプロパティは、CSSの仕様で非推奨のCSSプロパティとされているため、名前を変えました。

1. `gridGap`は`gap`に
2. `gridColumnGap`は`columnGap`に
3. `gridRowGap`は`rowGap`に

```diff
-<Box gridGap={1}>
-<Box gridColumnGap={2}>
-<Box gridRowGap={3}>
+<Box gap={1}>
+<Box columnGap={2}>
+<Box rowGap={3}>
```

:::info
システムのgridの関数は、v4ではドキュメントに書かれていませんでした。
:::

### clone propを外す（Remove clone prop）

子がMaterial UIのコンポーネントであれば、子に直接`sx` propを当てれば同じ動きになるため、`clone` propは外しました。

```diff
-<Box sx={{ border: '1px dashed grey' }} clone>
-  <Button>Save</Button>
-</Box>
+<Button sx={{ border: '1px dashed grey' }}>Save</Button>
```

### レンダーpropを`sx`に置き換える（Replace render prop with `sx`）

子がMaterial UIのコンポーネントであれば、子に直接`sx` propを当てれば同じ動きになるため、レンダーpropを渡す機能は外しました。

```diff
-<Box sx={{ border: '1px dashed grey' }}>
-  {(props) => <Button {...props}>Save</Button>}
-</Box>
+<Button sx={{ border: '1px dashed grey' }}>Save</Button>
```

Material UIのコンポーネントでなければ、`component` propを使います。

```diff
-<Box sx={{ border: '1px dashed grey' }}>
-  {(props) => <button {...props}>Save</button>}
-</Box>
+<Box component="button" sx={{ border: '1px dashed grey' }}>Save</Box>
```

## Button

### 既定のcolor propを外す［codemod対応］（Remove default color prop）

ボタンの`color` propの既定は"primary"になり、"default"は無くなりました。これでボタンはMaterial Designのガイドラインに近づき、APIも簡単になります。

```diff
-<Button color="default">
+<Button>
```

:::info
v4の`default`の色を使い続けたいときは、v5でそれを動かす方法を、この[CodeSandboxのデモ](https://codesandbox.io/p/sandbox/mimic-v4-button-default-color-bklx8?file=/src/Demo.tsx)で確かめてください。
:::

### spanとlabelを外す（Remove span and label）

childrenを包んでいた`span`要素を外しました。`label`のクラスキーも外しました。

この変更の詳しいことは、[このGitHubのプルリクエスト](https://github.com/mui/material-ui/pull/26666)で確かめられます。この要素は、以前はiOSのために必要でした。

```diff
 <button class="MuiButton-root">
-  <span class="MuiButton-label">
     children
-  </span>
 </button>
```

## Chip

### defaultの名前をfilledに変える［codemod対応］（Rename default to filled）

表記をそろえるため、`default`のバリアントの名前を`filled`に変えました。

`filled`は既定値なので、variant propは消してかまいません。

```diff
-<Chip variant="default">
+<Chip>
```

## Checkbox

### 既定を"primary"にする（Set to "primary" by default）

チェックボックスのcolor propの既定は"primary"になりました。"secondary"の色を使い続けるには、`secondary`をはっきり指定する必要があります。これでチェックボックスはMaterial Designのガイドラインに近づきます。

```diff
-<Checkbox />
+<Checkbox color="secondary" />
```

### CSSのクラス名を変える（Update CSS class names）

このコンポーネントには、`.MuiIconButton-root`と`.MuiIconButton-label`のクラス名が付かなくなりました。

代わりに`.MuiButtonBase-root`を対象にします。

```diff
-<span class="MuiIconButton-root MuiButtonBase-root MuiCheckbox-root PrivateSwitchBase-root">
-  <span class="MuiIconButton-label">
-    <input class="PrivateSwitchBase-input">
+<span class="MuiButtonBase-root MuiCheckbox-root PrivateSwitchBase-root">
+  <span class="PrivateSwitchBase-input">
```

## CircularProgress

### staticの名前をdeterminateに変える［codemod対応］（Rename static to determinate）

`static`のバリアントの名前を`determinate`に変え、以前の`determinate`の見た目は`static`の見た目に置き換えました。

これはMaterial Designの例外で、仕様から外されたものでした。

```diff
-<CircularProgress variant="static" classes={{ static: 'className' }} />
+<CircularProgress variant="determinate" classes={{ determinate: 'className' }} />
```

:::error
以前に`determinate`をカスタマイズしていた場合、そのカスタマイズはおそらくもう正しく働きません。消してください。
:::

## Collapse

### collapsedHeight propの名前を変える［codemod対応］（Rename collapsedHeight prop）

横方向にも対応するため、`collapsedHeight` propの名前を`collapsedSize`に変えました。

```diff
-<Collapse collapsedHeight={40}>
+<Collapse collapsedSize={40}>
```

ほかのコンポーネントの決まりに合わせるため、`classes.container`のキーを変えました。

```diff
-<Collapse classes={{ container: 'collapse' }}>
+<Collapse classes={{ root: 'collapse' }}>
```

## CssBaseline

### styled-engineに移す（Update styled-engine）

このコンポーネントは、`jss`ではなく`@mui/styled-engine`（`emotion`か`styled-components`）を使うように移されました。

このコンポーネントのスタイルの上書きを定義するときは、`@global`のキーを外します。JavaScriptのオブジェクトの書き方に代えて、CSSのテンプレートの書き方を使うこともできます。

```diff
 const theme = createTheme({
   components: {
     MuiCssBaseline: {
-      styleOverrides: {
-        '@global': {
-          html: {
-            WebkitFontSmoothing: 'auto',
-          },
-        },
-      },
+      styleOverrides: `
+        html {
+          -webkit-font-smoothing: auto;
+        }
+      `
     },
   },
 });
```

### bodyの文字の大きさを変える（Update body font size）

`body`の文字の大きさは、`theme.typography.body2`（`0.875rem`）から`theme.typography.body1`（`1rem`）に変わりました。以前の大きさに戻すには、テーマで上書きします。

```js
const theme = createMuiTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontSize: '0.875rem',
          lineHeight: 1.43,
          letterSpacing: '0.01071em',
        },
      },
    },
  },
});
```

## Dialog

### トランジションのpropsを変える［codemod対応］（Update transition props）

`on*`のトランジションのpropsは無くなりました。代わりに`TransitionProps`を使います。

```diff
  <Dialog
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

### disableBackdropClick propを外す［codemod対応］（Remove disableBackdropClick prop）

`disableBackdropClick` propは冗長なので外しました。

代わりに、`reason === 'backdropClick'`のときは`onClose`からの閉じるイベントを無視します。

```diff
  <Dialog
-  disableBackdropClick
-  onClose={handleClose}
+  onClose={(event, reason) => {
+    if (reason !== 'backdropClick') {
+      handleClose(event, reason);
+    }
+  }}
  />
```

### withMobileDialogコンポーネントを外す（Remove withMobileDialog component）

高階コンポーネントの`withMobileDialog`を外しました。

:::warning
これは[preset-safeのcodemod](/material-ui/migration/migration-v4/#preset-safe)で、アプリが落ちないように決め打ちの関数を当てることで処理されます。ただし、さらに手で直す必要があります。
:::

フックのAPIを使うと、より簡単で柔軟に書けます。

```diff
-import withMobileDialog from '@mui/material/withMobileDialog';
+import { useTheme, useMediaQuery } from '@mui/material';

 function ResponsiveDialog(props) {
-  const { fullScreen } = props;
+  const theme = useTheme();
+  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
   const [open, setOpen] = React.useState(false);

 // ...

-export default withMobileDialog()(ResponsiveDialog);
+export default ResponsiveDialog;
```

### disableTypography propを外す［codemod対応］（Remove disableTypography prop）

DialogTitleのDOMの構造を平らにし、`disableTypography` propを外しました。

```diff
-<DialogTitle disableTypography>
-  <Typography variant="h4" component="h2">
+<DialogTitle>
+  <Typography variant="h4" component="span">
      My header
   </Typography>
```

## Divider

### background-colorをborder-colorに置き換える（Replace background-color with border-color）

`background-color`ではなく`border-color`を使います。拡大・縮小された画面で高さがまちまちになるのを防ぐためです。

境界線の色をカスタマイズしていた場合は、上書きしているCSSのプロパティを書き換える必要があります。

```diff
 .MuiDivider-root {
-  background-color: #f00;
+  border-color: #f00;
 }
```

### "vertical"の向きで"middle"のバリアントに対応する（Support "middle" variant with "vertical" orientation）

v4では、`orientation="vertical"`と`variant="middle"`を使うと、コンポーネントに左右`16px`のマージンが付いていました。v5では、コンポーネントに固定の余白を持たせないため、このマージンを外しました。

:::info
以前のマージンの値を使いたいときは、次のコードでテーマに設定できます。[CodeSandboxのデモ](https://codesandbox.io/p/sandbox/v5-migration-vertical-alignment-middle-divider-45vepj?file=/src/index.tsx)の例を見てください。
:::

```diff
 const theme = createTheme({
  components: {
   MuiDivider: {
+     styleOverrides: {
+       root: ({ ownerState, theme }) => ({
+         ...(ownerState.orientation === 'vertical' && ownerState.variant === 'middle' && {
+           marginLeft: theme.spacing(2),
+           marginRight: theme.spacing(2),
+         }),
+       })
+     }
    },
  },
 });
```

## ExpansionPanel

### コンポーネントの名前を変える［codemod対応］（Rename components）

より一般的な名前の付け方に合わせるため、`ExpansionPanel`のコンポーネントの名前を`Accordion`に変えました。

```diff
-import ExpansionPanel from '@mui/material/ExpansionPanel';
-import ExpansionPanelSummary from '@mui/material/ExpansionPanelSummary';
-import ExpansionPanelDetails from '@mui/material/ExpansionPanelDetails';
-import ExpansionPanelActions from '@mui/material/ExpansionPanelActions';
+import Accordion from '@mui/material/Accordion';
+import AccordionSummary from '@mui/material/AccordionSummary';
+import AccordionDetails from '@mui/material/AccordionDetails';
+import AccordionActions from '@mui/material/AccordionActions';

-<ExpansionPanel>
+<Accordion>
-  <ExpansionPanelSummary>
+  <AccordionSummary>
      <Typography>Location</Typography>
      <Typography>Select trip destination</Typography>
-  </ExpansionPanelSummary>
+  </AccordionSummary>
-  <ExpansionPanelDetails>
+  <AccordionDetails>
      <Chip label="Barbados" onDelete={() => {}} />
      <Typography variant="caption">Select your destination of choice</Typography>
-  </ExpansionPanelDetails>
+  </AccordionDetails>
    <Divider />
-  <ExpansionPanelActions>
+  <AccordionActions>
      <Button size="small">Cancel</Button>
      <Button size="small">Save</Button>
-  </ExpansionPanelActions>
+  </AccordionActions>
-</ExpansionPanel>
+</Accordion>
```

### イベントの型を変える（TypeScript）（Update event type (TypeScript)）

`onChange`の`event`の型は、`React.ChangeEvent`ではなく`React.SyntheticEvent`になりました。

```diff
-<Accordion onChange={(event: React.ChangeEvent<{}>, expanded: boolean) => {}} />
+<Accordion onChange={(event: React.SyntheticEvent, expanded: boolean) => {}} />
```

## ExpansionPanelDetails

### display: flexを外す（Remove display: flex）

`AccordionDetails`（以前の`ExpansionPanelDetails`）から`display: flex`を外しました。決めつけが強すぎたためで、ほとんどの開発者は`display: block`を期待しています。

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

### roundをcircularに名前を変える［codemod対応］（Rename round to circular）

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

### 既定のバリアントを変える［codemod対応］（Update default variant）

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

### justify propの名前を変える［codemod対応］（Rename justify prop）

CSSのプロパティの名前に揃えるため、`justify` propを`justifyContent`に変えます。

```diff
-<Grid justify="center">
+<Grid justifyContent="center">
```

### alignとjustifyのpropsとクラスを外す［codemod対応］（Remove align and justify props and classes）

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

### GridListコンポーネントの名前を変える［codemod対応］（Rename GridList component）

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

### size propを変える［codemod対応］（Update size prop）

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

### underline propの既定値を変える［codemod対応］（Update default underline prop）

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

### トランジションのpropsを変える［codemod対応］（Update transition props）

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

### disableBackdropClick propを外す［codemod対応］（Remove disableBackdropClick prop）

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

### onEscapeKeyDown propを外す［codemod対応］（Remove `onEscapeKeyDown` prop）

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

### インポートを変える［codemod対応］（Update import）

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

### roundをcircularに名前を変える［codemod対応］（Rename round to circular）

```diff
-<Pagination shape="round">
-<PaginationItem shape="round">
+<Pagination shape="circular">
+<PaginationItem shape="circular">
```

## Popover

### トランジションのpropsを変える［codemod対応］（Update transition props）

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

### インポートを変える［codemod対応］（Update imports）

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

### 既定のバリアントを変える［codemod対応］（Update default variant）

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
