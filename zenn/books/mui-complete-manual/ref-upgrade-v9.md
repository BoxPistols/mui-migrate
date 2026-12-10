---
title: "移行：v9へのアップグレード（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Upgrade to v9](https://mui.com/material-ui/migration/upgrade-to-v9/)
:::

# v9へのアップグレード（Upgrade to v9）

このガイドでは、Material UI v7からv9へアップグレードする方法を説明します。

:::message
【この本の注釈】このページの要点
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

詳しくは[Grid v2の移行ガイド](https://mui.com/material-ui/migration/upgrade-to-grid-v2/)を見てください。

`MuiGridLegacy`は、テーマの`components`の型（`ComponentsProps`、`ComponentsOverrides`、`ComponentsVariants`）からも削除されました。

### Grid

#### `direction="column"`と`direction="column-reverse"`の削除（`direction="column"` and `direction="column-reverse"` removed）

`Grid`コンポーネントは、`direction="column"`と`direction="column-reverse"`を受け付けなくなりました。これらの値は以前のバージョンでも実際には対応しておらず、今回TypeScriptの型とpropの検証から削除されました。

`Grid`は、レイアウトを行ではなく列に分けるためのものです。縦に積み重ねるには、代わりに[`Stack`](https://mui.com/material-ui/react-stack/)コンポーネントを使ってください（必要であれば`Grid`のアイテムの中で使います）。詳しくは[Gridの列方向の制限](https://mui.com/material-ui/react-grid/#column-direction)を見てください。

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
- `PeopleOutline`には、同じデザインの置き換え先がありません。最も近いのは`PeopleOutlineOutlined`です。以前のデザインを保つには、v7からSVGのパスを写し、[`createSvgIcon`](https://mui.com/material-ui/icons/#createsvgicon)で独自のアイコンを作ってください。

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
