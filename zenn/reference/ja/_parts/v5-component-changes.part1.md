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

### 読み込み元を変える（Update import）

コンポーネントをlabからcoreに移しました。このコンポーネントは安定したものになりました。

```diff
-import Alert from '@mui/lab/Alert';
-import AlertTitle from '@mui/lab/AlertTitle';
+import Alert from '@mui/material/Alert';
+import AlertTitle from '@mui/material/AlertTitle';
```

## Autocomplete

### 読み込み元を変える（Update import）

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

### `closeIcon`の名前を`clearIcon`に変える（Rename `closeIcon` to `clearIcon`）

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

### getOptionSelectedの名前を変える（Rename getOptionSelected）

役割をより正しく表すため、`getOptionSelected`の名前を`isOptionEqualToValue`に変えました。

```diff
 <Autocomplete
-  getOptionSelected={(option, value) => option.title === value.title}
+  isOptionEqualToValue={(option, value) => option.title === value.title}
```

## Avatar

### circleの名前を変える（Rename circle）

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

### AvatarGroupの読み込み元を変える（Update AvatarGroup import）

AvatarGroupをlabからcoreに移しました。

```diff
-import AvatarGroup from '@mui/lab/AvatarGroup';
+import AvatarGroup from '@mui/material/AvatarGroup';
```

## Badge

### circleとrectangleの名前を変える（Rename circle and rectangle）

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

### borderRadius propの値を変える（Update borderRadius prop value）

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

### sxのAPIを使う（Apply sx API）

v5では、Boxのシステムpropsの代わりに、`sx` propを使うAPIも選べます。

このAPIの[得失](/system/getting-started/usage/#api-tradeoff)は、MUI Systemのドキュメントで詳しく説明しています。

```jsx
<Box border="1px dashed grey" p={[2, 3, 4]} m={2}>
<Box sx={{ border: "1px dashed grey", p: [2, 3, 4], m: 2 }}>
```

### CSSのプロパティの名前を変える（Rename CSS properties）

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

### 既定のcolor propを外す（Remove default color prop）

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

### defaultの名前をfilledに変える（Rename default to filled）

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

### staticの名前をdeterminateに変える（Rename static to determinate）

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

### collapsedHeight propの名前を変える（Rename collapsedHeight prop）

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

### トランジションのpropsを変える（Update transition props）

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

### disableBackdropClick propを外す（Remove disableBackdropClick prop）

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

### disableTypography propを外す（Remove disableTypography prop）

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

### コンポーネントの名前を変える（Rename components）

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
