---
title: "移行：v6へのアップグレードとGrid v2"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Upgrade to v6](https://mui.com/material-ui/migration/upgrade-to-v6/)
- [Upgrade to Grid v2](https://mui.com/material-ui/migration/upgrade-to-grid-v2/)
:::

# v6へのアップグレード（Upgrade to v6）

このガイドでは、Material UI v5からv6へアップグレードする理由と方法を説明します。

:::message
【この本の注釈】このページの要点
- v6ではビルド時にスタイルを取り出すPigment CSSが選べるようになりましたが、使うかどうかは任意です
- 対応するブラウザとNode.jsの最小バージョンが上がり、IE 11への対応とUMDのバンドルが削除されました
- `Grid2`が実験的な扱いではなくなり、`xs`や`xsOffset`などのpropsが`size`と`offset`にまとめられました
- `ListItem`の`button`などのpropsが削除され、`LoadingButton`の機能は`Button`に入りました
- ライトとダークで別のスタイルを当てるための`theme.applyStyles()`が加わりました
:::

## Material UI v6にアップグレードする理由（Why you should upgrade to Material UI v6）

### React Server Componentへの対応（React Server Component support）

Material UI v6では、Pigment CSSを導入します。Pigment CSSは実行時の処理を持たないCSS-in-JSのスタイルエンジンで、React 19以降でスタイルを書くための、より先を見据えた手段として、Emotionとstyled-componentsを置き換えるものです。Pigment CSSでは、スタイルが実行時ではなくビルド時に取り出されるので、クライアント側での再計算が起きず、React Server Component（RSC）に対応できるようになります。これにより、Material UIを使うアプリのバンドルの大きさも大きく減ります。

v6では、Pigment CSSは使いたい人が選んで有効にするものです。Material UIの今後のメジャーバージョンでは、Pigment CSSが既定のスタイルの手段になる見込みです。任意ではありますが、Material UIのアプリでPigment CSSを試すことをおすすめします。試す場合は、Material UI v6へのアップグレードを終えてから、[Pigment CSSへの移行](https://mui.com/material-ui/migration/migrating-to-pigment-css/)のガイドを参照してください。

### 使い勝手の改善（Quality-of-life improvements）

Material UI v6には、ほかにも次のような使い勝手の改善があります。

- `ThemeProvider`が`CssVarsProvider`のすべての機能に対応しました
- [コンテナークエリ](https://mui.com/material-ui/customization/container-queries/)に対応しました
- 特定のカラーモードにスタイルを足すための[新しいテーマのユーティリティ](#%E3%82%AB%E3%83%A9%E3%83%BC%E3%83%A2%E3%83%BC%E3%83%89%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%83%A6%E3%83%BC%E3%83%86%E3%82%A3%E3%83%AA%E3%83%86%E3%82%A3%EF%BC%88color-mode-theme-utility%EF%BC%89)が加わりました

次のパッケージのいずれかを使っている場合は、それらのバージョンも`"6.0.0"`に変えられます。

- `@mui/icons-material`
- `@mui/system`
- `@mui/lab`
- `@mui/material-nextjs`
- `@mui/styled-engine-sc`
- `@mui/utils`

MUI Xのパッケージは、Material UIと同じバージョンの付け方をしていない点に注意してください。次のパッケージのいずれかを使っている場合は、アップグレードの作業中もそのままにしておきます。

- `@mui/x-data-grid`
- `@mui/x-data-grid-pro`
- `@mui/x-data-grid-premium`
- `@mui/x-date-pickers`
- `@mui/x-date-pickers-pro`
- `@mui/x-charts`
- `@mui/x-tree-view`
- `@mui/x-tree-view-pro`

## 対応するブラウザとバージョン（Supported browsers and versions）

v6では、既定のバンドルの対象が変わりました。

正確なバージョンは、リリースのときにbrowserslistのクエリ`"> 0.5%, last 2 versions, Firefox ESR, not dead, safari >= 15.4, iOS >= 15.4"`から決めて固定します。

- Node.js 14（12から上がりました）
- Chrome 109（90から上がりました）
- Edge 121（91から上がりました）
- Firefox 115（78から上がりました）
- macOSとiOSの両方でSafari 15.4（macOSでは14から、iOSでは12.5から上がりました）
- ほか（[.browserslistrcの`stable`の項目](https://github.com/mui/material-ui/blob/v6.0.0/.browserslistrc#L11)を参照してください）

### IE 11への対応の削除（Removed support for IE 11）

IE 11への対応（legacyのバンドルと、IE 11に関わるすべてのコード）は、v6で完全に削除されました。これにより、Material UIのバンドルが小さくなり、今後の開発もしやすくなります。

IE 11に対応する必要がある場合は、v5の[legacyのバンドル](https://v5.mui.com/material-ui/guides/minimizing-bundle-size/#legacy-bundle)を使えます。ただし、今後は更新も不具合の修正も行われません。

### Reactの最小バージョン（Minimum React version）

対応するReactの最小バージョンはv17.0.0です（v5と同じです）。次のコマンドでプロジェクトを更新してください（`<version>`は使いたいバージョンに置き換えます）。

```bash:npm
npm install react@<version> react-dom@<version>
```

```bash:pnpm
pnpm add react@<version> react-dom@<version>
```

```bash:yarn
yarn add react@<version> react-dom@<version>
```

### React 18以下（React 18 and below）

React 18以下を使っている場合は、`react-is`パッケージのresolutionを設定し、使っている`react`と同じバージョンにそろえる必要があります。

たとえば`react@18.3.1`を使っている場合は、次の手順を行います。

1. `react-is@18.3.1`をインストールします。

```bash:npm
npm install react-is@18.3.1
```

```bash:pnpm
pnpm add react-is@18.3.1
```

```bash:yarn
yarn add react-is@18.3.1
```

2. `package.json`にresolutionsかoverridesを設定します。

```json:npm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json:pnpm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json:yarn
{
  …
  "resolutions": {
    "react-is": "^18.3.1"
  }
}
```

#### これが必要な理由（Why is this needed?）

Material UI v6は`react-is@19`を使っています。`react-is@19`では、Reactの要素を見分ける方法が変わりました。

React 18以下を使っている場合、`react-is`のバージョンが合っていないと、propの型の検査で実行時のエラーが起きることがあります。`react-is`をReactのバージョンに合わせると、このエラーを防げます。

### TypeScriptの最小バージョン（Minimum TypeScript version）

対応するTypeScriptの最小バージョンが、v3.5から4.7に上がりました。

:::message
Material UIは、[DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped)（npmでは`@types`の名前空間で公開されています）が出す型に合わせています。

Material UIのマイナーバージョンでは、対応する最小バージョンを変えません。ただし、DefinitelyTypedが対応する最も古いバージョンより古いTypeScriptは使わないことをおすすめします。
:::

プロジェクトに次のパッケージが含まれている場合は、それらを更新する必要があります。

- `@types/react`
- `@types/react-dom`

:::message alert
次の手順に進む前に、アプリがエラー無く動き続けていることを確かめ、変更をコミットしてください。
:::

## 破壊的変更（Breaking changes）

Material UI v6は、v5からアップグレードするときの破壊的変更が少なくなるように作られています。主な変更は、対応するブラウザの更新、Node.jsのバージョンの引き上げ、UMDのバンドルの削除です。これらの更新で、Material UIのパッケージは2.5MB小さくなりました。これはv5での全体の大きさの25%近くにあたります。

破壊的変更の大部分には、対応するcodemodを用意しています。

:::message
この一覧は作成の途中です。新しい破壊的変更が入るたびに更新されます。
:::

### UMDのバンドルの削除（UMD bundle removed）

React 19でUMDのビルドが削除されたのに合わせて、Material UIもUMDのバンドルを削除しました。これにより、`@mui/material`パッケージは2.5MB、つまりパッケージ全体の25%小さくなりました。詳しくは[Package Phobia](https://packagephobia.com/result?p=@mui/material)を参照してください。

ほかのインストールの方法は、[インストールのドキュメント](https://mui.com/material-ui/getting-started/installation/)を参照してください。

### Accordion

#### 見出しで囲まれたSummary（Summary wrapped in a heading）

[W3CのAccordionパターンの標準](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)に沿うように、Accordion Summaryは既定で`<h3>`の見出しの要素に囲まれるようになりました。この変更は、以前のDOMの構造やCSSの詳細度に頼ったカスタマイズに影響することがあります。また、既定の見出しの要素が、ページにある既存の見出しの構造とぶつかることもあります。

スタイルやDOMの操作が以前の構造に依存している場合は、新しい見出しの要素に合わせて更新する必要があります。既定の見出しの要素が既存の構造とぶつかる場合は、`slotProps.heading.component` propで見出しの要素を変えられます。

<!-- allow-external-ref -->

```jsx
<Accordion slotProps={{ heading: { component: 'h4' } }}>
  <AccordionSummary
    expandIcon={<ExpandMoreIcon />}
    aria-controls="panel1-content"
    id="panel1-header"
  >
    Accordion
  </AccordionSummary>
  <AccordionDetails>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
    lacus ex, sit amet blandit leo lobortis eget.
  </AccordionDetails>
</Accordion>
```

#### ボタンとしてのSummary（v6.3.0から）（Summary as a button (from v6.3.0)）

- 上で示した見出しで囲む変更によって不正なHTMLになっていたのを直すため、Accordion SummaryのHTMLの構造が更新されました。
  - ルート要素が`button`になりました。
  - Summaryの中身とアイコンのラッパーは`span`としてレンダーされます。
- `AccordionSummary`の中の以前の`div`要素にスタイルを当てていた場合は、スタイルを更新してください。また、文字に`Typography`を使っていた場合、`Typography`は既定で`p`タグをレンダーするので、`span`に替えてください。[Accordionのデモ](https://mui.com/material-ui/react-accordion/)にあるように、`component` propでHTMLのタグを替えられます（`<Typography component="span" />`）。

### Autocomplete

Autocompleteコンポーネントの`onInputChange`コールバックの引数`reason`に、3つの新しい値が加わりました。これらの値は、以前は`"reset"`でまとめて扱っていた3つの場面を、より細かく分けて扱えるようにするものです。

- `"blur"`：`"reset"`に似ていますが、フォーカスが入力欄から外れたときに起きます。`clearOnBlur`が`true`である必要があります。
- `"selectOption"`：選択肢が選ばれたあとに入力値が変わったときに起きます。
- `"removeOption"`：複数選択のモードで、対応する選択肢が選ばれた結果としてチップが取り除かれたときに起きます。

これらは、既存の`"input"`、`"reset"`、`"clear"`の値に加えて使えます。

### Chip

以前のバージョンでは、利用者が`esc`キーを押すとChipコンポーネントのフォーカスが外れていました。これは、ほかのボタンのようなコンポーネントの動きと違っていました。v6では、Chipは期待どおりにフォーカスを保つようになりました。

以前の動きを保つには、次のように独自の`onKeyUp`ハンドラーを足します。

```js
import * as React from 'react';
import Chip from '@mui/material/Chip';

export default function ChipExample() {
  const chipRef = React.useRef(null);
  const keyUpHandler = (event) => {
    if (event.key === 'Escape' && chipRef.current) {
      chipRef.current.blur();
    }
  };
  return (
    <Chip
      label="Chip Outlined"
      variant="outlined"
      ref={chipRef}
      onKeyUp={keyUpHandler}
    />
  );
}
```

### Divider

縦向きで使うとき、Dividerは[WAI-ARIAの仕様](https://www.w3.org/TR/wai-aria-1.2/#separator)に沿うように、`<hr>`ではなく、対応するアクセシビリティの属性を持つ`<div>`をレンダーするようになりました。CSSで`hr`タグを対象にしている場合は、スタイルを調整する必要があるかもしれません。

```diff
-import Divider from '@mui/material/Divider';
+import Divider, { dividerClasses } from '@mui/material/Divider';

 const Main = styled.main({
-  '& hr': {
+  [`& .${dividerClasses.root}`]: {
     marginTop: '16px',
   },
 });
```

### Grid2

`Grid2`（以前の`Unstable_Grid2`）が更新され、安定したAPIになりました。

- テーマのブレークポイントにちなんで名付けられていた、以前の大きさのprops（`xs`、`sm`、`md`、...）とオフセットのprops（`xsOffset`、`smOffset`、`mdOffset`、...）は、`size`と`offset`のpropsに置き換えられました。
- スペーシングの仕組みが作り直され、CSSの`gap`プロパティを使うようになりました。

これにより、次の節で説明する破壊的変更があります。

:::message
【この本の注釈】補足：v7では、ここで扱う`Grid2`が`Grid`という名前に変わり、以前の`Grid`は`GridLegacy`になりました（根拠：公式のv7へのアップグレードのページ）。
:::

#### Unstableの接頭辞の削除（Unstable prefix removed）

`Grid2`コンポーネントのAPIが安定したので、インポートに`Unstable_`の接頭辞が付かなくなりました。

```diff
-import { Unstable_Grid2 as Grid2 } from '@mui/material';
+import { Grid2 } from '@mui/material';
```

```diff
-import Grid from '@mui/material/Unstable_Grid2';
+import Grid from '@mui/material/Grid2';
```

#### 大きさとオフセットのpropsの名前の変更（Size and offset props renamed）

v5では、大きさとオフセットのpropsは、テーマのブレークポイントに対応する名前になっていました。既定のテーマでは次のとおりです。

- 大きさ：`xs`、`sm`、`md`、`lg`、`xl`
- オフセット：`xsOffset`、`smOffset`、`mdOffset`、`lgOffset`、`xlOffset`

v6では、これらのpropsは`size`と`offset`に名前が変わります。

```diff
 <Grid
-  xs={12}
-  sm={6}
-  xsOffset={2}
-  smOffset={3}
+  size={{ xs: 12, sm: 6 }}
+  offset={{ xs: 2, sm: 3 }}
 >
```

大きさやオフセットがすべてのブレークポイントで同じなら、1つの値で書けます。

```diff
-<Grid xs={6} xsOffset={2}>
+<Grid size={6} offset={2}>
```

また、`size` propの`true`の値は、`"grow"`に名前が変わりました。

```diff
-<Grid xs>
+<Grid size="grow">
```

プロジェクトを新しい`size`と`offset`のpropsに移すには、次のcodemodを使います。

```bash
npx @mui/codemod@latest v6.0.0/grid-v2-props <path/to/folder>
```

:::message alert
codemodを実行する前に、インポートを`@mui/material/Unstable_Grid2`から`@mui/material/Grid2`に直しておく必要があります。
:::

##### 独自のブレークポイントを使う場合（Using custom breakpoints）

上で説明した使い方は、独自のブレークポイントにも当てはまります。

```diff
-<Grid mobile={12} mobileOffset={2} desktop={6} desktopOffset={4}>
+<Grid size={{ mobile: 12, desktop: 6 }} offset={{ mobile: 2, desktop: 4 }}>
```

独自のブレークポイントでも、ブレークポイントを引数で渡せば同じcodemodを使えます。

```bash
npx @mui/codemod@latest v6.0.0/grid-v2-props <path/to/folder> --jscodeshift='--muiBreakpoints=mobile,desktop'
```

#### disableEqualOverflow propの削除（disableEqualOverflow prop removed）

v5では、Gridが親からはみ出していました。v6では、Gridは親のpaddingの内側に正しく収まります。

![v6でGridが親からはみ出さなくなった変更の前と後。](https://mui.com/static/material-ui/migration-v5/grid-overflow-change.png)

これにより、`disableEqualOverflow` propは要らなくなりました。

```diff
-<Grid disableEqualOverflow>
+<Grid>
```

#### Gridの項目のスペーシングの変更（Grid item spacing change）

v5では、Gridの項目のボックスにスペーシングが含まれていました。v6では、[CSSのgapプロパティ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)を使うことで、Gridの項目のボックスにスペーシングが含まれなくなりました。

項目の位置は変わらない点に注意してください。

![Gridの項目のボックスにスペーシングが含まれなくなった変更の前と後。](https://mui.com/static/material-ui/migration-v5/grid-spacing-change.png)

:::message alert
これらの更新で、アプリのレイアウトが思わぬ形で変わることがあります。それでも、新しいほうが予測しやすく現代的なので、以前の形を再現しようとするより、この新しい動きに合わせることを強くおすすめします。
:::

#### コンテナーの幅（Container width）

更新されたGridコンポーネントは、既定ではコンテナーの幅いっぱいには広がりません。グリッドを幅いっぱいに広げたい場合は、`sx` propを使えます。

```diff
-<Grid container>
+<Grid container sx={{ width: '100%' }}>

 // alternatively, if the Grid's parent is a flex container:
-<Grid container>
+<Grid container sx={{ flexGrow: 1 }}>
```

### ListItem

v5で非推奨になっていた`ListItem`のprops、`autoFocus`、`button`、`disabled`、`selected`が削除されました。`button` propの代わりには、`ListItemButton`を使ってください。削除されたほかのpropsも、`ListItemButton`コンポーネントで使えます。

```diff
-<ListItem button />
+<ListItemButton />
```

プロジェクトを`ListItemButton`コンポーネントに移すには、次のcodemodを使います。

```bash
npx @mui/codemod@latest v6.0.0/list-item-button-prop <path/to/folder>
```

`ListItem`がこれらのpropsに対応しなくなったので、これらのpropsに関わるクラス名も削除されました。代わりに`listItemButtonClasses`オブジェクトを使ってください。

```diff
-import { listItemClasses } from '@mui/material/ListItem';
+import { listItemButtonClasses } from '@mui/material/ListItemButton';

-listItemClasses.button
+listItemButtonClasses.root

-listItemClasses.focusVisible
+listItemButtonClasses.focusVisible

-listItemClasses.disabled
+listItemButtonClasses.disabled

-listItemClasses.selected
+listItemButtonClasses.selected
```

### 読み込み中の状態を持つButton（Button with Loading State）

`@mui/material`のv6.4.0から、Labの`LoadingButton`は削除されました。読み込み中の機能は、標準の`Button`コンポーネントに含まれるようになりました。インポートを次のように更新してください。

```diff
-import { LoadingButton } from '@mui/lab';
+import { Button } from '@mui/material';
```

```diff
-import LoadingButton from '@mui/lab/LoadingButton';
+import Button from '@mui/material/Button';
```

詳しくは、[Material UIの`Button`のドキュメント](https://mui.com/material-ui/react-button/)の[Loadingの節](https://mui.com/material-ui/react-button/#loading-2)を参照してください。

### Typography

`Typography`コンポーネントの`color` propは、[system prop](https://mui.com/system/properties/)ではなくなりました。代わりに`sx` propを使えます。

```diff
-<Typography color={(theme) => theme.palette.primary.main}>
+<Typography sx={{ color: (theme) => theme.palette.primary.main }}>
```

:::message
system propsは非推奨になり、`sx` propを使うことになりました。詳しくは[移行のガイド](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/#system-props)を確認してください。
:::

テーマのいくつかの色には、今も`color` propで直接指定できます。使える色の一覧は、[TypographyコンポーネントのAPIのページ](https://mui.com/material-ui/api/typography/#typography-prop-color)を確認してください。

```jsx
<Typography color="textSecondary">Secondary text</Typography>
```

### useMediaQueryの型（useMediaQuery types）

次の非推奨の型は、v6で削除されました。

- `MuiMediaQueryList`：代わりに`MediaQueryList`（lib.dom.d.tsにあります）を使ってください。
- `MuiMediaQueryListEvent`：代わりに`MediaQueryListEvent`（lib.dom.d.tsにあります）を使ってください。
- `MuiMediaQueryListListener`：代わりに`(event: MediaQueryListEvent) => void`を使ってください。

## テストに影響する破壊的変更（Breaking changes affecting testing）

### リップルの効果（Ripple effect）

v6では、リップルの効果の性能が改善されました。そのため、リップルの効果を持つコンポーネントを扱うテストを更新する必要があるかもしれません。`@testing-library/react`の`fireEvent`で利用者の操作を再現している場合は、Reactの警告を避けるために、それを`act`と`await`で包む必要があります。

```diff
- fireEvent.click(button);
+ await act(async () => fireEvent.mouseDown(button));
```

この変更の影響を受けるコンポーネントは次のとおりです。

- すべてのボタン
- Checkbox
- Chip
- Radio Group
- Switch
- Tabs

## 型に影響する破壊的変更（Breaking changes affecting types）

### Box

`component` propは、すでに`Box`の型に含まれているので、`BoxOwnProps`から削除されました。`Box`コンポーネントに`styled`関数を使っている場合は、コードに影響することがあります。その場合は、`Box`の代わりに`div`要素を使ってください。

```diff
-const StyledBox = styled(Box)`
+const StyledDiv = styled('div')`
   color: white;
 `;
```

これで、最終的な結果は同じになります。これでうまくいかない場合は、`styled`が返す値を`typeof Box`に型変換することもできます。

```diff
 const StyledBox = styled(Box)`
   color: white;
-`;
+` as typeof Box;
```

## 安定したAPI（Stabilized APIs）

### CssVarsProviderとextendTheme（CssVarsProvider and extendTheme）

`CssVarsProvider`と`extendTheme`のAPIが安定しました。v5ですでに使っている場合は、experimentalの接頭辞を外せます。

```diff
-import { experimental_extendTheme as extendTheme, Experimental_CssVarsProvider as CssVarsProvider } from '@mui/material/styles';
+import { extendTheme, CssVarsProvider } from '@mui/material/styles';
```

これらのAPIの使い方について詳しくは、[CSSのテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)を参照してください。

### カラーモードのためのテーマのユーティリティ（Color mode theme utility）

Material UI v6では、特定のカラーモードにスタイルを足すための新しいユーティリティ`theme.applyStyles()`を導入します。これは、ライトやダークのスタイルを当てるときに`theme.palette.mode`を使う書き方を置き換えるためのものです。

```diff
 const MyComponent = styled('button')(({ theme }) => ({
   padding: '0.5rem 1rem',
   border: '1px solid,
-  borderColor: theme.palette.mode === 'dark' ? '#fff' : '#000',
+  borderColor: '#000',
+  ...theme.applyStyles('dark', {
+    borderColor: '#fff',
+  })
 }))
```

:::message
【この本の注釈】補足：上のコードの`border: '1px solid,`は、原文でも閉じの引用符が欠けています。そのまま写すと構文のエラーになるので、`'1px solid'`と読み替えてください。
:::

プロジェクトを`theme.applyStyles()`に移すには、次のcodemodを使います。

```bash
npx @mui/codemod@latest v6.0.0/styled <path/to/folder-or-file>
npx @mui/codemod@latest v6.0.0/sx-prop <path/to/folder-or-file>
npx @mui/codemod@latest v6.0.0/theme-v6 <path/to/theme-file>
```

:::message
独自のテーマがある場合は、独自の`styleOverrides`を含むファイルに対して`v6.0.0/theme-v6`を実行してください。そうでなければ、このcodemodは無視してかまいません。
:::

## 非推奨（Deprecations）

Material UI v6を使うために、非推奨の項目をすぐに片付ける必要はありません。

[非推奨のページ](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/)を確認しながら、自分のペースで進められます。これらの非推奨の項目は、次のメジャーバージョンで削除されます。

## Pigment CSSとの統合（任意）（Pigment CSS integration (optional)）

アプリをv6にアップグレードし終えたら、RSCへの対応とバンドルの縮小のために、[Pigment CSSへの移行](https://mui.com/material-ui/migration/migrating-to-pigment-css/)を始められます。

# Grid v2へのアップグレード（Upgrade to Grid v2）

このガイドでは、GridLegacyコンポーネントからGridコンポーネントへ移る方法と理由を説明します。

:::message
【この本の注釈】このページの要点
- v7では、以前のGridが`GridLegacy`に、新しいGridが`Grid`になりました（v6では`Grid2`、v5では`Unstable_Grid2`）
- 新しいGridでは`item`と`zeroMinWidth`のpropsが無くなり、すべてのグリッドがアイテムとして扱われます
- v6からは、ブレークポイントごとの大きさを`size` propにまとめて書き、`true`は`"grow"`になりました
- `direction="column"`には対応せず、既定ではコンテナーの幅いっぱいに広がりません
:::

## Gridコンポーネントのバージョン（Grid component versions）

Material UI v7では、GridLegacyコンポーネントは非推奨になり、Gridに置き換わりました。Gridには、いくつもの新しい機能と、開発のしやすさの大きな改善があります。このガイドでは、GridLegacyからGridへアップグレードする方法を説明し、Material UI v5、v6、v7それぞれの詳細も含めます。

## アップグレードする理由（Why you should upgrade）

Gridには、GridLegacyと比べて次の改善があります。

- CSS変数を使い、クラスのセレクターによるCSSの詳細度をなくしました。好きなスタイルを`sx` propで制御できます
- `item` propを指定しなくても、すべてのグリッドがアイテムとして扱われます
- [オフセットの機能](https://mui.com/material-ui/react-grid/#offset)で、配置をより柔軟に決められます
- [入れ子のグリッド](https://mui.com/material-ui/react-grid/#nested-grid)に、深さの制限がなくなりました
- 実装に負のマージンを使わないので、はみ出しません

## アップグレードの方法（How to upgrade）

### 前提条件（Prerequisites）

このアップグレードを進める前に、次のことを確かめてください。

- Material UI v5以降を使っていること
- Material UIのバージョンを上げている途中なら、先にそのアップグレードを終えること

### 1. インポートを更新する（1. Update the import）

使っているMaterial UIのバージョンに応じて、インポートを次のように更新する必要があります。

```diff:v7
 // The legacy Grid component is named GridLegacy
-import Grid from '@mui/material/GridLegacy';

 // The updated Grid component is named Grid
+import Grid from '@mui/material/Grid';

```

```diff:v6
 // The legacy Grid component is named Grid
-import Grid from '@mui/material/Grid';

 // The updated Grid component is named Grid2
+import Grid from '@mui/material/Grid2';
```

```diff:v5
 // The legacy Grid component is named Grid
-import Grid from '@mui/material/Grid';

 // The updated Grid component is named Unstable_Grid2
+import Grid from '@mui/material/Unstable_Grid2';
```

### 2. 以前のpropsを外す（2. Remove legacy props）

新しいGridでは、`item`と`zeroMinWidth`のpropsは削除されました。これらは外しても問題ありません。

```diff
-<Grid item zeroMinWidth>
+<Grid>
```

### 3. 大きさのpropsを更新する（3. Update the size props）

:::message alert
Material UI v5を使っている場合は、この手順を飛ばしてください。
:::

GridLegacyコンポーネントでは、大きさのpropsの名前はテーマのブレークポイントに対応していました。既定のテーマでは`xs`、`sm`、`md`、`lg`、`xl`です。

Material UI v6からは、新しいGridでこれらのpropsは`size`という名前に変わりました。

```diff
 <Grid
-  xs={12}
-  sm={6}
+  size={{ xs: 12, sm: 6 }}
 >
```

すべてのブレークポイントで大きさが同じなら、1つの値で書けます。

```diff
-<Grid xs={6}>
+<Grid size={6}>
```

また、大きさのpropsの`true`という値は、`"grow"`に名前が変わりました。

```diff
-<Grid xs>
+<Grid size="grow">
```

大きさのpropsを更新するには、次のcodemodを使えます。

```bash:v7
npx @mui/codemod@latest v7.0.0/grid-props <path/to/folder>
```

```bash:v6
npx @mui/codemod@latest v6.0.0/grid-v2-props <path/to/folder>
```

```text:v5
Skip this step if you're using Material UI v5.
```

:::message alert
このcodemodを使う前に、[インポートを更新](#1.-%E3%82%A4%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%88%E3%82%92%E6%9B%B4%E6%96%B0%E3%81%99%E3%82%8B%EF%BC%881.-update-the-import%EF%BC%89)しておく必要があります。
:::

### 4. 以前の負のマージンを選ぶ（4. Opt in to legacy negative margins）

:::message alert
Material UI v6かv7を使っている場合は、この手順を飛ばしてください。
:::

Material UI v5を使っていて、GridLegacyと同じように負のマージンを当てたい場合は、グリッドのコンテナーに`disableEqualOverflow={true}`を指定します。すべてのグリッドに当てるには、テーマに既定のpropsを足します。

```js
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

const theme = createTheme({
  components: {
    MuiGrid2: {
      defaultProps: {
        // all grids under this theme will apply
        // negative margin on the top and left sides.
        disableEqualOverflow: true,
      },
    },
  },
});

function Demo() {
  return (
    <ThemeProvider theme={theme}>
      <Grid container>...grids</Grid>
    </ThemeProvider>
  );
}
```

## よくある問題（Common issues）

### 列の方向（Column direction）

`direction="column"`や`direction="column-reverse"`は使えません。これらの値でGridLegacyを使ったレイアウトは、新しいGridに切り替えると崩れることがあります。縦のレイアウトが必要な場合は、[Gridのドキュメント](https://mui.com/material-ui/react-grid/#column-direction)の手順に従ってください。

### コンテナーの幅（Container width）

新しいGridコンポーネントは、既定ではコンテナーの幅いっぱいには広がりません。幅いっぱいに広げる必要がある場合は、`sx` propを使えます。

```diff
-<GridLegacy container>
+<Grid container sx={{ width: '100%' }}>

 // alternatively, if the Grid's parent is a flex container:
-<GridLegacy container>
+<Grid container sx={{ flexGrow: 1 }}>
```

### ラップしたGridコンポーネントはcodemodの対象にならない（Codemod not covering wrapped Grid components）

用意したcodemodは、ほかのコンポーネントで包んだGridコンポーネントや、styledでスタイルを当てたGridコンポーネントを対象にしません。

```jsx
// The codemod won't cover StyledGrid
const StyledGrid = styled(Grid)({
  // styles
});

// The codemod won't cover WrappedGrid
const WrappedGrid = (props) => <Grid {...props} />;
```

これらのコンポーネントは、手で更新する必要があります。

## ドキュメントのページ（Documentation pages）

- Grid:
  - [ドキュメント](https://mui.com/material-ui/react-grid/)
  - [API](https://mui.com/material-ui/api/grid/)
