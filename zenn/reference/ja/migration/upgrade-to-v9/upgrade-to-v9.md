---
title: "v9へのアップグレード（Upgrade to v9）"
original: "Upgrade to v9"
---

# v9へのアップグレード（Upgrade to v9）

<p class="description">このガイドでは、Material UI v7からv9へアップグレードする方法を説明します。</p>

:::annot
このページの要点
- 対応するブラウザの最小バージョンが上がりました（Chrome 117、Firefox 121、Safari 17.0など）
- ButtonBaseを元にするコンポーネントに`nativeButton` propが加わり、MenuとMenuList、Tabs、Stepperではキーボードでの移動に合わせて`tabindex`が変わるようになりました
- `GridLegacy`コンポーネントと、`Dialog`と`Modal`の`disableEscapeKeyDown` propが削除されました
- 以前に非推奨になっていた`components`・`componentsProps`・`TransitionComponent`などのpropや、色とサイズを組み合わせたCSSクラスが削除されました。多くはcodemodで書き換えられます
:::

## Material UI v9にアップグレードする理由（Why you should upgrade to Material UI v9）

### アクセシビリティの改善とWebプラットフォームへの準拠（Improved accessibility and platform alignment）

Material UI v9では、主要なコンポーネントのアクセシビリティとセマンティクスの改善を続けています。このリリースには、キーボードでの操作、フォーカスの管理、DOMの構造への更新が含まれており、コンポーネントがWebプラットフォーム、アクセシビリティで期待される動作、現在の支援技術の動作に、より近くそろうようになりました。

### 使い勝手の改善（Quality-of-life improvements）

Material UI v9には、ほかにも次のような使い勝手の改善があります。

- APIの範囲を減らし、ドキュメントを探しやすくするために、非推奨のAPIを削除しました
- `slot`と`slotProps`のAPIの一貫性を高めました
- 現在のブラウザの環境に合わせて、既定の値と動作を改善しました

次のパッケージのいずれかを使っている場合は、それらもv9に対応するバージョンに更新してください。

- `@mui/icons-material`を`9.0.0`に
- `@mui/system`を`9.0.0`に
- `@mui/lab`を最新のv9のbetaリリースに
- `@mui/material-nextjs`を`9.0.0`に
- `@mui/styled-engine`を`9.0.0`に
- `@mui/styled-engine-sc`を`9.0.0`に
- `@mui/utils`を`9.0.0`に

## 対応するブラウザとバージョン（Supported browsers and versions）

v9では、既定のバンドルの対象が変わりました。

<!-- #stable-snapshot -->

- Chrome 117（109から引き上げ）
- Edge 121
- Firefox 121（115から引き上げ）
- macOSとiOSの両方でSafari 17.0（15.4から引き上げ）
- ほか（[.browserslistrcの`stable`の項目](https://github.com/mui/material-ui/blob/master/.browserslistrc#L9)を見てください）

## 破壊的変更（Breaking changes）

v9は新しいメジャーリリースなので、公開APIに影響する変更がいくつか含まれています。Material UI v7からv9へ移行するために必要な手順を、以下で説明します。

### Autocomplete

#### 右クリックでのリストボックスの開閉（Listbox toggle on right click）

入力欄を右クリックしても、リストボックスは開いたり閉じたりしなくなりました。左クリックで開閉する動作は変わりません。

#### freeSoloに関わる型の変更（freeSolo type related changes）

`freeSolo`が`true`のとき、次のように変わります。

- `getOptionLabel` propは、引数の`option`に`string`を受け取ります
- `isOptionEqualToValue` propは、引数の`value`に`string`を受け取ります

```diff
- isOptionEqualToValue?: (option: Value, value: Value) => boolean;
+ isOptionEqualToValue?: (
+  option: Value,
+  value: AutocompleteValueOrFreeSoloValueMapping<Value, FreeSolo>,
+ ) => boolean;
```

```diff
- getOptionLabel?: (option: Value | AutocompleteFreeSoloValueMapping<FreeSolo>) => string;
+ getOptionLabel?: (option: AutocompleteValueOrFreeSoloValueMapping<Value, FreeSolo>) => string;
```

参考までに、型の定義は次のとおりです。

```ts
type AutocompleteFreeSoloValueMapping<FreeSolo> = FreeSolo extends true
  ? string
  : never;

type AutocompleteValueOrFreeSoloValueMapping<Value, FreeSolo> = FreeSolo extends true
  ? Value | string
  : Value;
```

### Backdrop

Backdropコンポーネントは、既定ではRootスロットに`aria-hidden="true"`属性を付けなくなりました。

### ButtonBase

#### EnterキーとSpaceキーからのクリックイベントの伝播（Click event propagation from Enter and Spacebar）

ButtonBase、またはButtonBaseを元に組み立てたコンポーネントの上でEnterキーやSpaceキーを押したとき、クリックイベントが祖先の要素へバブリングするようになりました。

また、`onClick` propに渡される`event`は、ButtonBaseのキーボードのハンドラーが受け取った`KeyboardEvent`ではなく、`MouseEvent`になりました。これは期待される動作に合わせたものです。

#### ネイティブでないボタンが無効のときのイベントハンドラー（Event handlers on disabled non-native buttons）

ButtonBaseが`<span>`のようなネイティブでない要素をレンダーしている場合、コンポーネントが無効のときは、キーボードとクリックのイベントハンドラーが実行されなくなりました。

#### ネイティブのbutton要素を操作できない要素に置き換える場合（Replacing native button elements with non-interactive elements）

`nativeButton` propは、`<ButtonBase>`とボタンのようなすべてのコンポーネントで使えます。このpropによって、ハイドレーションの前、例えばサーバーサイドレンダリングのときにも、正しいHTMLの属性でレンダーされるようになります。

ボタンのようなコンポーネントの`component` propにReactのコンポーネントを渡し、既定でレンダーされる要素を次のように置き換える場合は、このpropを指定してください。

- ネイティブの`<button>`から、`<div>`のような操作できない要素へ置き換える場合
- `<div>`のようなボタンでない要素から、ネイティブの`<button>`へ置き換える場合

```jsx
const CustomButton = React.forwardRef(function CustomButton(props, ref) {
  return <div ref={ref} {...props} />;
})

<Button component={CustomButton} nativeButton={false}>
  OK
</Button>
```

`nativeButton` propを指定すべきところで省いている場合や、実際にレンダーされた要素がpropの値と合っていない場合は、開発モードで警告が出ます。

このpropは、`<ButtonBase>`、`<Button>`、`<Fab>`、`<IconButton>`、`<ListItemButton>`、`<MenuItem>`、`<StepButton>`、`<Tab>`、`<ToggleButton>`、`<AccordionSummary>`、`<BottomNavigationAction>`、`<CardActionArea>`、`<TableSortLabel>`、`<PaginationItem>`で使えます。

### DialogとModal（Dialog & Modal）

`disableEscapeKeyDown` propは削除されました。同じ動作は、`onClose`の引数`reason`の値を確かめることで実現できます。

```diff
  const [open, setOpen] = React.useState(true);
- const handleClose = () => {
-   setOpen(false);
- };
+ const handleClose = (_event: React.SyntheticEvent<unknown>, reason: string) => {
+   if (reason !== 'escapeKeyDown') {
+     setOpen(false);
+   }
+ };
  return (
-  <Dialog open={open} disableEscapeKeyDown onClose={handleClose}>
+  <Dialog open={open} onClose={handleClose}>
    {/* ... */}
  </Dialog>
  );
```

`Modal`にも同じことが当てはまります。

### GridLegacy

`GridLegacy`コンポーネントは削除されました。代わりに`Grid`コンポーネントを使ってください。

APIの主な違いは次のとおりです。

- `item` propは不要になりました。
- `xs`、`sm`、`md`、`lg`、`xl`のpropsは、`size` propに置き換えられました。

```diff
-import Grid from '@mui/material/GridLegacy';
+import Grid from '@mui/material/Grid';

 <Grid container spacing={2}>
-  <Grid item xs={12} sm={6}>
+  <Grid size={{ xs: 12, sm: 6 }}>
     ...
   </Grid>
 </Grid>
```

詳しくは[Grid v2の移行ガイド](/material-ui/migration/upgrade-to-grid-v2/)を見てください。

`MuiGridLegacy`は、テーマの`components`の型（`ComponentsProps`、`ComponentsOverrides`、`ComponentsVariants`）からも削除されました。

### Grid

#### `direction="column"`と`direction="column-reverse"`の削除（`direction="column"` and `direction="column-reverse"` removed）

`Grid`コンポーネントは、`direction="column"`と`direction="column-reverse"`を受け付けなくなりました。これらの値は以前のバージョンでも実際には対応しておらず、今回TypeScriptの型とpropの検証から削除されました。

`Grid`は、レイアウトを行ではなく列に分けるためのものです。縦に積み重ねるには、代わりに[`Stack`](/material-ui/react-stack/)コンポーネントを使ってください（必要であれば`Grid`のアイテムの中で使います）。詳しくは[Gridの列方向の制限](/material-ui/react-grid/#column-direction)を見てください。

```diff
-import Grid from '@mui/material/Grid';
+import Stack from '@mui/material/Stack';

-<Grid container direction="column" spacing={2}>
-  <Grid size={12}>First item</Grid>
-  <Grid size={12}>Second item</Grid>
-</Grid>
+<Stack spacing={2}>
+  <div>First item</div>
+  <div>Second item</div>
+</Stack>
```

横方向に列を分ける必要がまだある場合は、`direction="row"`（既定）または`direction="row-reverse"`で`Grid`を使い続けてください。

### List

`ListItemIcon`の既定のmin-widthは、メニューのアイテムとそろえるために`36px`（以前は`56px`）に変わり、固定の数値ではなく`theme.spacing`を使うようになりました。

### Material Icons

名前が`Outline`（「d」が無い形）で終わる、古いアイコンのエクスポート23個が削除されました。`<Name>Outlined`は元のアイコンのOutlinedテーマなので、名前に「d」を足しても同じアイコンになるとは限りません。例えば、`ErrorOutline`は輪郭だけの円ですが、`ErrorOutlined`は塗りつぶした円です。

同じ見た目を保つには、削除されたエクスポートの名前の末尾に`Outlined`を足します。

```diff
-import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
+import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
```

これは、`AddCircleOutline`、`ChatBubbleOutline`、`CheckCircleOutline`、`DeleteOutline`、`DoneOutline`、`ErrorOutline`、`HelpOutline`、`MailOutline`、`PauseCircleOutline`、`PersonOutline`、`PieChartOutline`、`PlayCircleOutline`、`RemoveCircleOutline`、`StarOutline`、`WorkOutline`に当てはまります。

`DriveFileMoveOutline`、`InfoOutline`、`LabelImportantOutline`、`LightbulbOutline`、`LockOutline`、`WorkspacesOutline`には`OutlineOutlined`の形が無いので、`Outline`を`Outlined`に置き換えてください。

```diff
-import InfoOutlineIcon from '@mui/icons-material/InfoOutline';
+import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
```

これらは削除されたアイコンと同じ見た目です。ただし`DriveFileMoveOutlined`だけは、フォルダのタブの部分が塗りつぶしではなく輪郭だけになります。

次の2つのアイコンは、別の置き換えが必要です。

- `ModeEditOutline`は塗りつぶした鉛筆だったので、`ModeEdit`に置き換えます。
- `PeopleOutline`には、同じデザインの置き換え先がありません。最も近いのは`PeopleOutlineOutlined`です。以前のデザインを保つには、v7からSVGのパスを写し、[`createSvgIcon`](/material-ui/icons/#createsvgicon)で独自のアイコンを作ってください。

これらのアイコンのテーマ違い（例えば`InfoOutlineRounded`、`DeleteOutlineSharp`）は影響を受けず、引き続き使えます。

### MenuとMenuList（Menu and MenuList）

`variant="selectedMenu"`を使っている場合、矢印キー、Home / End、文字キーで移動すると、各メニューアイテムの`tabindex`属性が変わるようになりました。以前は、キーボードで移動するとDOMのフォーカスは移りましたが、フォーカスされたアイテムの`tabindex`は更新されませんでした。現在は、DOMのフォーカスを移すとともに、フォーカスされた要素に`tabindex="0"`を付けます。一度にフォーカスできる`MenuItem`を1つだけにするため、それまでフォーカスされていた要素の`tabindex`は`-1`に更新されます。

この変更は、`variant="selectedMenu"`を指定した`Menu`と`MenuList`の両方に当てはまります。

`MenuList`の`autoFocus` propは、`List`コンポーネントに`tabindex="0"`を付けなくなりました。常に`-1`のままです。

`MenuItem`を`Menu`または`MenuList`の外でレンダーすると、エラーが投げられるようになりました。

キーボードでの移動が、`React.Fragment`の中にある`MenuItem`にも対応しました。

`ListSubheader`や`Divider`のような、操作できない独自のメニューの中身で、メニューのフォーカスの管理から外すために`muiSkipListHighlight`を指定する必要はなくなりました。

`role="menuitem"`を指定していても`MenuItem`コンポーネントを包んでいない独自の子要素は、`Menu`と`MenuList`の中では使えなくなりました。

### Slider

`Slider`コンポーネントは、マウスイベントではなくポインターイベントを使うようになりました。以前は`onMouseDown={(event) => event.preventDefault()}`でドラッグの開始を取り消せました。現在は、代わりに`onPointerDown`を使う必要があります。

### Stepper、Step、StepButton（Stepper, Step and StepButton）

`Stepper`と`Step`のマークアップは、セマンティクスを改善するために変わりました。

- `Stepper`は`<div>`ではなく`<ol>`要素を返します。
- `Step`は`<div>`ではなく`<li>`要素を返します。

`Stepper`コンポーネントは、子孫に`StepButton`があるとき、キーボードでの移動に対応するようになりました。移動はロービングタブインデックスとして実装され、矢印キーとHome、Endに対応します。一度にフォーカスできる`StepButton`は、`tabindex="0"`を持つ1つだけで、ほかはすべて`tabindex="-1"`になります。矢印キーやHome / Endで選択が変わると、`tabindex`の値も更新されます。

子孫に`StepButton`がある`Stepper`のマークアップは、この動作に合わせてさらに変わりました。これらの変更は、上で説明したタグの変更に加えて当てはまります。

`Stepper`には次の変更があります。

- `role`が`tablist`になります。
- `aria-orientation`が付きます。値は`orientation` propに応じて`horizontal`か`vertical`になります。

`StepButton`には次の変更があります。

- `role`が`tab`になります。
- `aria-current`が`aria-selected`に変わります。値は、ステップが選択されているときは`true`、それ以外は`false`です。
- `aria-setsize`が付きます。値はステップの総数です。
- `aria-posinset`が付きます。値はリストの中でのステップの位置で、1から数えます。

### TablePaginationの数値が既定で整形される（TablePagination numbers are formatted by default）

`TablePagination`のページ送りの数値は、ロケールに応じて`Intl.NumberFormat`で整形されるようになりました。例えば`103177`は、`en-US`では`103,177`、`de-DE`では`103.177`と表示されます。

数値の整形をやめるには、独自の`labelDisplayedRows`関数を渡します。

```jsx
<TablePagination
  labelDisplayedRows={({ from, to, count }) =>
    `${from}–${to} of ${count !== -1 ? count : `more than ${to}`}`
  }
/>
```

ロケールを使っている場合は、次のようにします。

```jsx
import { enUS } from '@mui/material/locale';

const theme = createTheme(
  {
    palette: {
      primary: { main: '#1976d2' },
    },
  },
  enUS,
  {
    components: {
      MuiTablePagination: {
        defaultProps: {
          labelDisplayedRows: ({ from, to, count }) =>
            `${from}–${to} of ${count !== -1 ? count : `more than ${to}`}`,
        },
      },
    },
  },
);
```

### Tabs

矢印キーやHome / Endで移動すると、各タブの`tabindex`属性が変わるようになりました。以前は、キーボードで移動するとDOMのフォーカスは移りましたが、フォーカスされた`Tab`の`tabindex`は更新されませんでした。現在は、DOMのフォーカスを移すとともに、フォーカスされた`Tab`に`tabindex="0"`を付けます。一度にフォーカスできる`Tab`を1つだけにするため、ほかのタブは`tabindex="-1"`になります。

`Tab`を選択したときは、これまでどおりフォーカスと`tabindex`が更新されます。

`Tabs`の中に置かれていない`Tab`は、エラーを投げるようになりました。

### TextField

`<TextField select />`を指定して`<Select>`をレンダーする場合、内部の`<InputLabel>`はネイティブの`<label>`要素ではなく`<div>`をレンダーします。単独で使う`<InputLabel>`には影響しません。

### Theme

`MuiTouchRipple`は、テーマの`components`の型（`ComponentsProps`、`ComponentsOverrides`、`ComponentsVariants`）から削除されました。TouchRippleはv5から内部のコンポーネントで、テーマの上書きや既定のpropsを読み込んだことは一度もなかったため、これらの型は誤解を招くものでした。

テーマで`MuiTouchRipple`を使っていた場合は、それを削除し、代わりに`MuiTouchRipple-*`のクラス名を使うグローバルなCSSを書いてください。

```diff
 const theme = createTheme({
   components: {
-    MuiTouchRipple: {
-      styleOverrides: {
-        root: { color: 'red' },
-      },
-    },
+    MuiButtonBase: {
+      styleOverrides: {
+        root: {
+          '& .MuiTouchRipple-root': { color: 'red' },
+        },
+      },
+    },
   },
 });
```

### jsdomへの対応（jsdom support）

テスト環境でのコンポーネントの動作を改善し、より安定するようにしました。`process.env.NODE_ENV === 'test'`を使っていた箇所は、コードの意図をより正確に表せるところでは、機能の検出かユーザーエージェントの判定に置き換えました。この変更はほとんどの利用者には影響しないはずですが、CIで意図しない変化が起きることがあります。例えば、[jsdom](https://github.com/jsdom/jsdom)や[happy-dom](https://github.com/capricorn86/happy-dom)のような、レイアウトに対応していないDOMの環境を、ユーザーエージェントの判定で自動的に見分けるようにコードを更新しました。

## 削除された非推奨のAPI（破壊的変更）（Deprecated APIs removed (Breaking)）

以前に非推奨になっていたAPIは、v9で削除されました。

### Accordionのprops（Accordion props）

次の節で説明するとおりにコードを移行するには、下の[accordion-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#accordion-props)を使います。

```bash
npx @mui/codemod@latest deprecations/accordion-props <path>
```

次の非推奨のpropsが、`Accordion`コンポーネントから削除されました。

- `TransitionComponent` → `slots.transition`を使います
- `TransitionProps` → `slotProps.transition`を使います

```diff
 <Accordion
-  TransitionComponent={CustomTransition}
-  TransitionProps={{ unmountOnExit: true }}
+  slots={{ transition: CustomTransition }}
+  slotProps={{ transition: { unmountOnExit: true } }}
 >
```

### AccordionSummaryのCSSクラス（AccordionSummary CSS classes）

次の節で説明するとおりにコードを移行するには、下の[accordion-summary-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#accordion-summary-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/accordion-summary-classes <path>
```

非推奨の`AccordionSummary`のCSSクラス`contentGutters`は削除されました。代わりに、`.MuiAccordionSummary-gutters`と`.MuiAccordionSummary-content`のクラスを組み合わせて使ってください。

```diff
-.MuiAccordionSummary-contentGutters {
+.MuiAccordionSummary-gutters .MuiAccordionSummary-content {
   margin: 20px 0;
 }
```

### AlertのCSSクラス（Alert CSS classes）

次の節で説明するとおりにコードを移行するには、下の[alert-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#alert-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/alert-classes <path>
```

次の非推奨の`Alert`のCSSクラスが削除されました。

- `standardSuccess` → `.MuiAlert-standard.MuiAlert-colorSuccess`を使います
- `standardInfo` → `.MuiAlert-standard.MuiAlert-colorInfo`を使います
- `standardWarning` → `.MuiAlert-standard.MuiAlert-colorWarning`を使います
- `standardError` → `.MuiAlert-standard.MuiAlert-colorError`を使います
- `outlinedSuccess` → `.MuiAlert-outlined.MuiAlert-colorSuccess`を使います
- `outlinedInfo` → `.MuiAlert-outlined.MuiAlert-colorInfo`を使います
- `outlinedWarning` → `.MuiAlert-outlined.MuiAlert-colorWarning`を使います
- `outlinedError` → `.MuiAlert-outlined.MuiAlert-colorError`を使います
- `filledSuccess` → `.MuiAlert-filled.MuiAlert-colorSuccess`を使います
- `filledInfo` → `.MuiAlert-filled.MuiAlert-colorInfo`を使います
- `filledWarning` → `.MuiAlert-filled.MuiAlert-colorWarning`を使います
- `filledError` → `.MuiAlert-filled.MuiAlert-colorError`を使います

これらの非推奨のクラス名をテーマの`styleOverrides`のキーとして使っていた場合は、代わりに`root`の上書きの中で`variants`の配列を使ってください。

```diff
 const theme = createTheme({
   components: {
     MuiAlert: {
       styleOverrides: {
-        standardSuccess: { color: 'green' },
-        standardInfo: { color: 'blue' },
-        standardWarning: { color: 'orange' },
-        standardError: { color: 'red' },
-        outlinedSuccess: { borderColor: 'green' },
-        outlinedInfo: { borderColor: 'blue' },
-        outlinedWarning: { borderColor: 'orange' },
-        outlinedError: { borderColor: 'red' },
-        filledSuccess: { backgroundColor: 'green' },
-        filledInfo: { backgroundColor: 'blue' },
-        filledWarning: { backgroundColor: 'orange' },
-        filledError: { backgroundColor: 'red' },
+        root: {
+          variants: [
+            { props: { variant: 'standard', color: 'success' }, style: { color: 'green' } },
+            { props: { variant: 'standard', color: 'info' }, style: { color: 'blue' } },
+            { props: { variant: 'standard', color: 'warning' }, style: { color: 'orange' } },
+            { props: { variant: 'standard', color: 'error' }, style: { color: 'red' } },
+            { props: { variant: 'outlined', color: 'success' }, style: { borderColor: 'green' } },
+            { props: { variant: 'outlined', color: 'info' }, style: { borderColor: 'blue' } },
+            { props: { variant: 'outlined', color: 'warning' }, style: { borderColor: 'orange' } },
+            { props: { variant: 'outlined', color: 'error' }, style: { borderColor: 'red' } },
+            { props: { variant: 'filled', color: 'success' }, style: { backgroundColor: 'green' } },
+            { props: { variant: 'filled', color: 'info' }, style: { backgroundColor: 'blue' } },
+            { props: { variant: 'filled', color: 'warning' }, style: { backgroundColor: 'orange' } },
+            { props: { variant: 'filled', color: 'error' }, style: { backgroundColor: 'red' } },
+          ],
+        },
       },
     },
   },
 });
```

### Alertのprops（Alert props）

次の節で説明するとおりにコードを移行するには、下の[alert-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#alert-props)を使います。

```bash
npx @mui/codemod@latest deprecations/alert-props <path>
```

次の非推奨のpropsが、`Alert`コンポーネントから削除されました。

- `components` → `slots`を使います
- `componentsProps` → `slotProps`を使います

```diff
 <Alert
   onClose={handleClose}
-  components={{ CloseIcon: MyCloseIcon, CloseButton: MyCloseButton }}
-  componentsProps={{ closeButton: { size: 'large' }, closeIcon: { fontSize: 'small' } }}
+  slots={{ closeIcon: MyCloseIcon, closeButton: MyCloseButton }}
+  slotProps={{ closeButton: { size: 'large' }, closeIcon: { fontSize: 'small' } }}
 />
```

### Avatarのprops（Avatar props）

次の節で説明するとおりにコードを移行するには、下の[avatar-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#avatar-props)を使います。

```bash
npx @mui/codemod@latest deprecations/avatar-props <path>
```

次の非推奨のpropsが、`Avatar`コンポーネントから削除されました。

- `imgProps` → `slotProps.img`を使います

```diff
-<Avatar imgProps={{ crossOrigin: 'anonymous', referrerPolicy: 'no-referrer' }} />
+<Avatar slotProps={{ img: { crossOrigin: 'anonymous', referrerPolicy: 'no-referrer' } }} />
```

### AvatarGroupのprops（AvatarGroup props）

次の節で説明するとおりにコードを移行するには、下の[avatar-group-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#avatar-group-props)を使います。

```bash
npx @mui/codemod@latest deprecations/avatar-group-props <path>
```

次の非推奨のpropsが、`AvatarGroup`コンポーネントから削除されました。

- `componentsProps` → `slotProps`を使います（`additionalAvatar`のキーは`surplus`に名前が変わりました）

```diff
-<AvatarGroup componentsProps={{ additionalAvatar: { className: 'my-class' } }}>
+<AvatarGroup slotProps={{ surplus: { className: 'my-class' } }}>
```

すでに`componentsProps`で`surplus`のキーを使っていた場合は、それを`slotProps`に移してください。

```diff
-<AvatarGroup componentsProps={{ surplus: { className: 'my-class' } }}>
+<AvatarGroup slotProps={{ surplus: { className: 'my-class' } }}>
```

### Autocompleteのprops（Autocomplete props）

次の節で説明するとおりにコードを移行するには、下の[autocomplete-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#autocomplete-props)を使います。

```bash
npx @mui/codemod@latest deprecations/autocomplete-props <path>
```

次の非推奨のpropsが、`Autocomplete`コンポーネントから削除されました。

- `ChipProps` → `slotProps.chip`を使います
- `componentsProps` → `slotProps`を使います
- `ListboxComponent` → `slots.listbox`を使います
- `ListboxProps` → `slotProps.listbox`を使います
- `PaperComponent` → `slots.paper`を使います
- `PopperComponent` → `slots.popper`を使います
- `renderTags` → `renderValue`を使います

```diff
 <Autocomplete
   multiple
   options={options}
   renderInput={(params) => <TextField {...params} />}
-  ChipProps={{ size: 'small' }}
-  componentsProps={{
-    clearIndicator: { size: 'large' },
-    paper: { elevation: 2 },
-    popper: { placement: 'bottom-end' },
-    popupIndicator: { size: 'large' },
-  }}
-  ListboxComponent={CustomListbox}
-  ListboxProps={{ style: { maxHeight: 200 }, ref }}
-  PaperComponent={CustomPaper}
-  PopperComponent={(props) => {
-    const { disablePortal, anchorEl, open, ...other } = props;
-    return <Box {...other} />;
-  }}
-  renderTags={(value, getTagProps, ownerState) =>
-    value.map((option, index) => (
-      <Chip label={option.label} {...getTagProps({ index })} />
-    ))
-  }
+  slots={{
+    listbox: CustomListbox,
+    paper: CustomPaper,
+    popper: (props) => {
+      const { disablePortal, anchorEl, open, ...other } = props;
+      return <Box {...other} />;
+    },
+  }}
+  slotProps={{
+    chip: { size: 'small' },
+    clearIndicator: { size: 'large' },
+    listbox: { style: { maxHeight: 200 }, ref },
+    paper: { elevation: 2 },
+    popper: { placement: 'bottom-end' },
+    popupIndicator: { size: 'large' },
+  }}
+  renderValue={(value, getItemProps, ownerState) =>
+    value.map((option, index) => (
+      <Chip label={option.label} {...getItemProps({ index })} />
+    ))
+  }
 />
```

---

### useAutocompleteのフィールド（useAutocomplete fields）

次の節で説明するとおりにコードを移行するには、下の[autocomplete-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#autocomplete-props)を使います。

```bash
npx @mui/codemod@latest deprecations/autocomplete-props <path>
```

次の非推奨のメンバーが、`useAutocomplete`フックの戻り値から削除されました。

- `getTagProps` → `getItemProps`を使います
- `focusedTag` → `focusedItem`を使います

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

### Backdropのprops（Backdrop props）

次の節で説明するとおりにコードを移行するには、下の[backdrop-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#backdrop-props)を使います。

```bash
npx @mui/codemod@latest deprecations/backdrop-props <path>
```

次の非推奨の`Backdrop`のpropsが削除されました。

- `components`：代わりに`slots`を使います
- `componentsProps`：代わりに`slotProps`を使います
- `TransitionComponent`：代わりに`slots.transition`を使います

```diff
 <Backdrop
-  components={{ Root: CustomRoot }}
-  componentsProps={{ root: { className: 'my-class' } }}
-  TransitionComponent={CustomTransition}
+  slots={{ root: CustomRoot, transition: CustomTransition }}
+  slotProps={{ root: { className: 'my-class' } }}
```

### Badgeのprops（Badge props）

次の節で説明するとおりにコードを移行するには、下の[badge-propsのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#badge-props)を使います。

```bash
npx @mui/codemod@latest deprecations/badge-props <path>
```

次の非推奨のpropsが、`Badge`コンポーネントから削除されました。

- `components` → `slots`を使います
- `componentsProps` → `slotProps`を使います

```diff
 <Badge
-  components={{ Root: CustomRoot, Badge: CustomBadge }}
-  componentsProps={{ root: { className: 'my-root' }, badge: { className: 'my-badge' } }}
+  slots={{ root: CustomRoot, badge: CustomBadge }}
+  slotProps={{ root: { className: 'my-root' }, badge: { className: 'my-badge' } }}
 />
```

### ButtonのCSSクラス（Button CSS classes）

次の節で説明するとおりにコードを移行するには、下の[button-classesのcodemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#button-classes)を使います。

```bash
npx @mui/codemod@latest deprecations/button-classes <path>
```

次の非推奨の`Button`のCSSクラスが削除されました。

- `textInherit` → `.MuiButton-text.MuiButton-colorInherit`を使います
- `textPrimary` → `.MuiButton-text.MuiButton-colorPrimary`を使います
- `textSecondary` → `.MuiButton-text.MuiButton-colorSecondary`を使います
- `textSuccess` → `.MuiButton-text.MuiButton-colorSuccess`を使います
- `textError` → `.MuiButton-text.MuiButton-colorError`を使います
- `textInfo` → `.MuiButton-text.MuiButton-colorInfo`を使います
- `textWarning` → `.MuiButton-text.MuiButton-colorWarning`を使います
- `outlinedInherit` → `.MuiButton-outlined.MuiButton-colorInherit`を使います
- `outlinedPrimary` → `.MuiButton-outlined.MuiButton-colorPrimary`を使います
- `outlinedSecondary` → `.MuiButton-outlined.MuiButton-colorSecondary`を使います
- `outlinedSuccess` → `.MuiButton-outlined.MuiButton-colorSuccess`を使います
- `outlinedError` → `.MuiButton-outlined.MuiButton-colorError`を使います
- `outlinedInfo` → `.MuiButton-outlined.MuiButton-colorInfo`を使います
- `outlinedWarning` → `.MuiButton-outlined.MuiButton-colorWarning`を使います
- `containedInherit` → `.MuiButton-contained.MuiButton-colorInherit`を使います
- `containedPrimary` → `.MuiButton-contained.MuiButton-colorPrimary`を使います
- `containedSecondary` → `.MuiButton-contained.MuiButton-colorSecondary`を使います
- `containedSuccess` → `.MuiButton-contained.MuiButton-colorSuccess`を使います
- `containedError` → `.MuiButton-contained.MuiButton-colorError`を使います
- `containedInfo` → `.MuiButton-contained.MuiButton-colorInfo`を使います
- `containedWarning` → `.MuiButton-contained.MuiButton-colorWarning`を使います
- `textSizeSmall` → `.MuiButton-text.MuiButton-sizeSmall`を使います
- `textSizeMedium` → `.MuiButton-text.MuiButton-sizeMedium`を使います
- `textSizeLarge` → `.MuiButton-text.MuiButton-sizeLarge`を使います
- `outlinedSizeSmall` → `.MuiButton-outlined.MuiButton-sizeSmall`を使います
- `outlinedSizeMedium` → `.MuiButton-outlined.MuiButton-sizeMedium`を使います
- `outlinedSizeLarge` → `.MuiButton-outlined.MuiButton-sizeLarge`を使います
- `containedSizeSmall` → `.MuiButton-contained.MuiButton-sizeSmall`を使います
- `containedSizeMedium` → `.MuiButton-contained.MuiButton-sizeMedium`を使います
- `containedSizeLarge` → `.MuiButton-contained.MuiButton-sizeLarge`を使います
- `iconSizeSmall` → `.MuiButton-root.MuiButton-sizeSmall > .MuiButton-icon`を使います
- `iconSizeMedium` → `.MuiButton-root.MuiButton-sizeMedium > .MuiButton-icon`を使います
- `iconSizeLarge` → `.MuiButton-root.MuiButton-sizeLarge > .MuiButton-icon`を使います

これらの非推奨のクラス名をテーマの`styleOverrides`のキーとして使っていた場合は、代わりに`root`の上書きの中で`variants`の配列を使ってください。

```diff
 const theme = createTheme({
   components: {
     MuiButton: {
       styleOverrides: {
-        textInherit: { color: 'inherit' },
-        textPrimary: { color: 'blue' },
-        textSecondary: { color: 'purple' },
-        textSuccess: { color: 'green' },
-        textError: { color: 'red' },
-        textInfo: { color: 'cyan' },
-        textWarning: { color: 'orange' },
-        outlinedInherit: { borderColor: 'inherit' },
-        outlinedPrimary: { borderColor: 'blue' },
-        outlinedSecondary: { borderColor: 'purple' },
-        outlinedSuccess: { borderColor: 'green' },
-        outlinedError: { borderColor: 'red' },
-        outlinedInfo: { borderColor: 'cyan' },
-        outlinedWarning: { borderColor: 'orange' },
-        containedInherit: { backgroundColor: 'inherit' },
-        containedPrimary: { backgroundColor: 'blue' },
-        containedSecondary: { backgroundColor: 'purple' },
-        containedSuccess: { backgroundColor: 'green' },
-        containedError: { backgroundColor: 'red' },
-        containedInfo: { backgroundColor: 'cyan' },
-        containedWarning: { backgroundColor: 'orange' },
-        textSizeSmall: { fontSize: '0.75rem' },
-        textSizeMedium: { fontSize: '0.875rem' },
-        textSizeLarge: { fontSize: '1rem' },
-        outlinedSizeSmall: { fontSize: '0.75rem' },
-        outlinedSizeMedium: { fontSize: '0.875rem' },
-        outlinedSizeLarge: { fontSize: '1rem' },
-        containedSizeSmall: { fontSize: '0.75rem' },
-        containedSizeMedium: { fontSize: '0.875rem' },
-        containedSizeLarge: { fontSize: '1rem' },
-        iconSizeSmall: { fontSize: '18px' },
-        iconSizeMedium: { fontSize: '20px' },
-        iconSizeLarge: { fontSize: '22px' },
+        root: {
+          variants: [
+            { props: { variant: 'text', color: 'inherit' }, style: { color: 'inherit' } },
+            { props: { variant: 'text', color: 'primary' }, style: { color: 'blue' } },
+            { props: { variant: 'text', color: 'secondary' }, style: { color: 'purple' } },
+            { props: { variant: 'text', color: 'success' }, style: { color: 'green' } },
+            { props: { variant: 'text', color: 'error' }, style: { color: 'red' } },
+            { props: { variant: 'text', color: 'info' }, style: { color: 'cyan' } },
+            { props: { variant: 'text', color: 'warning' }, style: { color: 'orange' } },
+            { props: { variant: 'outlined', color: 'inherit' }, style: { borderColor: 'inherit' } },
+            { props: { variant: 'outlined', color: 'primary' }, style: { borderColor: 'blue' } },
+            { props: { variant: 'outlined', color: 'secondary' }, style: { borderColor: 'purple' } },
+            { props: { variant: 'outlined', color: 'success' }, style: { borderColor: 'green' } },
+            { props: { variant: 'outlined', color: 'error' }, style: { borderColor: 'red' } },
+            { props: { variant: 'outlined', color: 'info' }, style: { borderColor: 'cyan' } },
+            { props: { variant: 'outlined', color: 'warning' }, style: { borderColor: 'orange' } },
+            { props: { variant: 'contained', color: 'inherit' }, style: { backgroundColor: 'inherit' } },
+            { props: { variant: 'contained', color: 'primary' }, style: { backgroundColor: 'blue' } },
+            { props: { variant: 'contained', color: 'secondary' }, style: { backgroundColor: 'purple' } },
+            { props: { variant: 'contained', color: 'success' }, style: { backgroundColor: 'green' } },
+            { props: { variant: 'contained', color: 'error' }, style: { backgroundColor: 'red' } },
+            { props: { variant: 'contained', color: 'info' }, style: { backgroundColor: 'cyan' } },
+            { props: { variant: 'contained', color: 'warning' }, style: { backgroundColor: 'orange' } },
+            { props: { variant: 'text', size: 'small' }, style: { fontSize: '0.75rem' } },
+            { props: { variant: 'text', size: 'medium' }, style: { fontSize: '0.875rem' } },
+            { props: { variant: 'text', size: 'large' }, style: { fontSize: '1rem' } },
+            { props: { variant: 'outlined', size: 'small' }, style: { fontSize: '0.75rem' } },
+            { props: { variant: 'outlined', size: 'medium' }, style: { fontSize: '0.875rem' } },
+            { props: { variant: 'outlined', size: 'large' }, style: { fontSize: '1rem' } },
+            { props: { variant: 'contained', size: 'small' }, style: { fontSize: '0.75rem' } },
+            { props: { variant: 'contained', size: 'medium' }, style: { fontSize: '0.875rem' } },
+            { props: { variant: 'contained', size: 'large' }, style: { fontSize: '1rem' } },
+            { props: { size: 'small' }, style: { '& .MuiButton-icon': { fontSize: '18px' } } },
+            { props: { size: 'medium' }, style: { '& .MuiButton-icon': { fontSize: '20px' } } },
+            { props: { size: 'large' }, style: { '& .MuiButton-icon': { fontSize: '22px' } } },
+          ],
+        },
       },
     },
   },
 });
```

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
