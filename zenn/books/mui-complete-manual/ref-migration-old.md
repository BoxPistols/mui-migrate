---
title: "移行：v3以前からの移行と、日付の部品の移行"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Migration from v3 to v4](https://mui.com/material-ui/migration/migration-v3/)
- [Migration from v0.x to v1](https://mui.com/material-ui/migration/migration-v0x/)
- [Migration from @material-ui/pickers](https://mui.com/material-ui/migration/pickers-migration/)
:::

# v3からv4への移行（Migration from v3 to v4）

v4がリリースされました。

v3のドキュメントを探していますか。[最新のものはこちらにあります](https://mui.com/material-ui/getting-started/versions/)。

:::message
【この本の注釈】このページの要点
- Material UIをv3からv4へ上げるときの手順と破壊的変更の一覧です
- Reactの最小バージョンが`react@^16.8.0`に上がり、内部はフックで書かれるようになりました
- すべてのコンポーネントがrefを転送するようになり、`component` propや子に渡すコンポーネントはrefを受け取れる必要があります
- `theme.spacing.unit`は非推奨になり、`theme.spacing()`を使います
- Buttonの`raised`・`flat`・`fab`のバリアントの削除、Typographyのバリアントの名前の変更など、コンポーネントごとの変更があります
:::

:::message
この文書は作成中です。サイトを上げたときに、ここに書かれていないことに出会いましたか。[GitHubで変更を加えてください](https://github.com/mui/material-ui/blob/HEAD/docs/data/material/migration/migration-v3/migration-v3.md)。
:::

## はじめに（Introduction）

これは、サイトをMaterial UI v3からv4へ上げるための参考資料です。ここでは多くのことを扱っていますが、サイトによっては、すべてを行う必要はないでしょう。v4ですぐに作業を始められるよう、わかりやすく、できるだけ順を追った説明にするよう努めます。

## 移行する理由（Why you should migrate）

このページで扱うのは、v3からv4へ移行する「方法」です。「理由」は[Mediumのリリースのブログ記事](https://mui.com/blog/material-ui-v4-is-out/)で説明しています。

## 依存関係を更新する（Updating your dependencies）

最初に行うのは、依存関係の更新です。

### Material UIのバージョンを上げる（Update Material UI version）

`package.json`を更新して、Material UIの最新のバージョンを使うようにします。

```json
"dependencies": {
  "@material-ui/core": "^4.0.0"
}
```

または次を実行します。

```bash
npm install @material-ui/core

or

yarn add @material-ui/core
```

### Reactのバージョンを上げる（Update React version）

Reactの最小バージョンが`react@^16.3.0`から`react@^16.8.0`に上がりました。これにより、[フック](https://react.dev/reference/react/hooks)を使えるようになりました（クラスのAPIはもう使っていません）。

### Material UI Stylesのバージョンを上げる（Update Material UI Styles version）

v3で`@material-ui/styles`を使っていた場合は、`package.json`を更新して、Material UI Stylesの最新のバージョンを使うようにします。

```json
"dependencies": {
  "@material-ui/styles": "^4.0.0"
}
```

または次を実行します。

```bash
npm install @material-ui/styles

or

yarn add @material-ui/styles
```

## 破壊的変更への対応（Handling breaking changes）

### コア（Core）

- すべてのコンポーネントがrefを転送するようになりました。これは`React.forwardRef()`で実装しています。そのため、内部のコンポーネントのツリーと表示名が変わり、浅いレンダーのテストやスナップショットのテストが壊れることがあります。`innerRef`は、インスタンスへのref（内側のコンポーネントが関数コンポーネントの場合は何も返さない）ではなく、ルートのコンポーネントへのrefを返すようになります。ルートのコンポーネントは、それぞれのAPIのドキュメントに書かれています。

:::message
【この本の注釈】補足：refの転送は、親から渡されたrefを内側のDOM要素に渡す仕組みです。`component` propに独自のコンポーネントを渡すときの注意は、公式のComposition（コンポーネントの組み合わせ）のページの「Caveat with refs」に書かれています（根拠：公式のCompositionのページ）。
:::

### スタイル（Styles）

- Material UIはJSS v10に依存します。JSS v10はv9と後方互換ではありません。環境にJSS v9が入っていないことを確かめてください（`package.json`から`react-jss`を取り除くと解決することがあります）。StylesProviderコンポーネントがJssProviderコンポーネントに代わります。
- `withTheme()`の最初のオプションの引数を取り除きます（最初の引数は、将来のオプションのために取っておいたものでしたが、使われることはありませんでした）。

  これで[emotionのAPI](https://emotion.sh/docs/introduction)と[styled-componentsのAPI](https://styled-components.com)に合わせた形になります。

  ```diff
  -const DeepChild = withTheme()(DeepChildRaw);
  +const DeepChild = withTheme(DeepChildRaw);
  ```

- `convertHexToRGB`の名前を`hexToRgb`に変えます。

  ```diff
  -import { convertHexToRgb } from '@material-ui/core/styles/colorManipulator';
  +import { hexToRgb } from '@material-ui/core/styles';
  ```

- [keyframesのAPI](https://cssinjs.org/jss-syntax/#keyframes-animation)の範囲を限定します。コードに次の変更を加えてください。アニメーションの処理を切り離すのに役立ちます。

  ```diff
    rippleVisible: {
      opacity: 0.3,
  -   animation: 'mui-ripple-enter 100ms cubic-bezier(0.4, 0, 0.2, 1)',
  +   animation: '$mui-ripple-enter 100ms cubic-bezier(0.4, 0, 0.2, 1)',
    },
    '@keyframes mui-ripple-enter': {
      '0%': {
        opacity: 0.1,
      },
      '100%': {
        opacity: 0.3,
      },
    },
  ```

### テーマ（Theme）

- `theme.palette.augmentColor()`メソッドは、入力の色を書き換える副作用を持たなくなりました。正しく使うには、戻り値を使う必要があります。

  ```diff
  -const background = { main: color };
  -theme.palette.augmentColor(background);
  +const background = theme.palette.augmentColor({ main: color });

   console.log({ background });
  ```

- テーマを作るときの、次のバリアントの指定は取り除いてかまいません。

  ```diff
   typography: {
  -  useNextVariants: true,
   },
  ```

- `theme.spacing.unit`の使い方は非推奨になりました。新しいAPIを使えます。

  ```diff
   label: {
     [theme.breakpoints.up('sm')]: {
  -    paddingTop: theme.spacing.unit * 12,
  +    paddingTop: theme.spacing(12),
     },
   }
  ```

  ヒント：引数は2つ以上渡せます。`theme.spacing(1, 2) // = '8px 16px'`。

  プロジェクトで[移行の補助ツール](https://github.com/mui/material-ui/tree/master/packages/mui-codemod/README.md#theme-spacing-api)を使うと、移行を楽に進められます。

### レイアウト（Layout）

- [Grid] 任意のスペーシングの値に対応し、8ずつ頭の中で数える必要をなくすため、スペーシングのAPIを変えます。

  ```diff
    /**
     * Defines the space between the type `item` component.
     * It can only be used on a type `container` component.
     */
  -  spacing: PropTypes.oneOf([0, 8, 16, 24, 32, 40]),
  +  spacing: PropTypes.oneOf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
  ```

  今後は、テーマを使って[Gridのスペーシングの独自の変換関数](https://mui.com/system/spacing/#transformation)を実装できます。

- [Container] `@material-ui/lab`から`@material-ui/core`に移りました。

  ```diff
  -import Container from '@material-ui/lab/Container';
  +import Container from '@material-ui/core/Container';
  ```

### TypeScript

#### `value`の型（`value` type）

入力のコンポーネントの`value` propの型を`unknown`にそろえました。対象は`InputBase`、`NativeSelect`、`OutlinedInput`、`Radio`、`RadioGroup`、`Select`、`SelectInput`、`Switch`、`TextArea`、`TextField`です。

```diff
 function MySelect({ children }) {
-  const handleChange = (event: any, value: string) => {
+  const handleChange = (event: any, value: unknown) => {
     // handle value
   };

   return <Select onChange={handleChange}>{children}</Select>
 }
```

この変更は、[TypeScriptのガイド](https://mui.com/material-ui/guides/typescript/#handling-value-and-event-handlers)で詳しく説明しています。

### Button

- [Button] 非推奨だったボタンのバリアント（flat、raised、fab）を取り除きます。

  ```diff
  -<Button variant="raised" />
  +<Button variant="contained" />
  ```

  ```diff
  -<Button variant="flat" />
  +<Button variant="text" />
  ```

  ```diff
  -import Button from '@material-ui/core/Button';
  -<Button variant="fab" />
  +import Fab from '@material-ui/core/Fab';
  +<Fab />
  ```

  ```diff
  -import Button from '@material-ui/core/Button';
  -<Button variant="extendedFab" />
  +import Fab from '@material-ui/core/Fab';
  +<Fab variant="extended" />
  ```

- [ButtonBase] `component` propに渡すコンポーネントは、refを受け取れる必要があります。移行の方法は[Compositionのガイド](https://mui.com/material-ui/guides/composition/#caveat-with-refs)で説明しています。

  これは`BottomNavigationAction`、`Button`、`CardActionArea`、`Checkbox`、`ExpansionPanelSummary`、`Fab`、`IconButton`、`MenuItem`、`Radio`、`StepButton`、`Tab`、`TableSortLabel`にも当てはまります。`button` propがtrueの場合の`ListItem`も同じです。

### Card

- [CardActions] `disableActionSpacing` propの名前を`disableSpacing`に変えます。
- [CardActions] `disableActionSpacing`のCSSクラスを取り除きます。
- [CardActions] `action`のCSSクラスの名前を`spacing`に変えます。

### ClickAwayListener

- [ClickAwayListener] react-event-listenerのpropsを外に見せないようにします。

### Dialog

- [DialogActions] `disableActionSpacing` propの名前を`disableSpacing`に変えます。
- [DialogActions] `action`のCSSクラスの名前を`spacing`に変えます。
- [DialogContentText] タイポグラフィのバリアントに、`subtitle1`ではなく`body1`を使います。
- [Dialog] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](https://mui.com/material-ui/guides/composition/#caveat-with-refs)で説明しています。

### Divider

- [Divider] 非推奨だった`inset` propを取り除きます。

  ```diff
  -<Divider inset />
  +<Divider variant="inset" />
  ```

### ExpansionPanel

- [ExpansionPanelActions] `action`のCSSクラスの名前を`spacing`に変えます。
- [ExpansionPanel] `disabled`と`expanded`のスタイルのルールのCSSの詳細度を上げます。
- [ExpansionPanel] `CollapseProps` propの名前を`TransitionProps`に変えます。

:::message
【この本の注釈】補足：ExpansionPanelは、v5でAccordionに名前が変わりました。いまのMaterial UIではAccordionコンポーネントを使います（根拠：公式のBreaking changes in v5, part two: core componentsのページ）。
:::

### List

- [List] 仕様に合わせて、リストのコンポーネントを作り直します。
  - アバターを使うときは`ListItemAvatar`コンポーネントが必要です。
  - 左にチェックボックスを置くときは`ListItemIcon`コンポーネントが必要です。
  - アイコンのボタンには`edge`プロパティを設定します。

- [List] `dense`は、`List`要素の上下のパディングを減らさなくなりました。
- [ListItem] `disabled`と`focusVisible`のスタイルのルールのCSSの詳細度を上げます。

### Menu

- [MenuItem] MenuItemの固定の高さを取り除きます。高さは、パディングとline-heightからブラウザが計算します。

### Modal

- [Modal] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](https://mui.com/material-ui/guides/composition/#caveat-with-refs)で説明しています。

  これは`Dialog`と`Popover`にも当てはまります。

- [Modal] ModalコンポーネントのクラスによるカスタマイズのAPIを取り除きます（単独で使う場合、バンドルのサイズが74%減ります）。
- [Modal] event.defaultPreventedは無視されるようになりました。新しい処理では、Escキーを押したときのkeydownのイベントで`event.preventDefault()`が呼ばれても、Modalを閉じます。`event.preventDefault()`は、チェックボックスをクリックしてチェックを付ける、ボタンを押してフォームを送信する、テキストの入力欄で左の矢印キーを押してカーソルを動かす、といった既定の動作を止めるためのものです。こうした既定の動作を持つのは、特定のHTML要素だけです。モーダルの`onClose`イベントを起こしたくない場合は、`event.stopPropagation()`を使ってください。

### Paper

- [Paper] 既定のエレベーションを下げます。Paperの既定のエレベーションを、CardとExpansion Panelに合わせて変えます。

  ```diff
  -<Paper />
  +<Paper elevation={2} />
  ```

  これは`ExpansionPanel`にも影響します。

### Portal

- [Portal] `disablePortal`を使うとき、子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](https://mui.com/material-ui/guides/composition/#caveat-with-refs)で説明しています。

### Slide

- [Slide] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](https://mui.com/material-ui/guides/composition/#caveat-with-refs)で説明しています。

### Slider

- [Slider] `@material-ui/lab`から`@material-ui/core`に移ります。

  ```diff
  -import Slider from '@material-ui/lab/Slider'
  +import Slider from '@material-ui/core/Slider'
  ```

### Switch

- [Switch] スタイルを上書きしやすくするため、実装を作り直します。クラスの名前を、仕様の用語に合わせて変えます。

  ```diff
  -icon
  -bar
  +thumb
  +track
  ```

### Snackbar

- [Snackbar] 新しい仕様に合わせます。
  - 寸法を変えます
  - 既定のトランジションを`Slide`から`Grow`に変えます。

### SvgIcon

- [SvgIcon] nativeColorの名前をhtmlColorに変えます。Reactは、HTMLの`for`属性で同じ問題を解決するために、propの名前を`htmlFor`にしました。この変更も同じ考え方に従っています。

  ```diff
  -<AddIcon nativeColor="#fff" />
  +<AddIcon htmlColor="#fff" />
  ```

### Tabs

- [Tab] わかりやすくするため、`labelContainer`、`label`、`labelWrapped`のクラスのキーを取り除きます。これにより、間にあった2つのDOM要素を取り除けました。独自のスタイルは`root`のクラスのキーに移せるはずです。

  ![簡単になったタブの項目のDOM構造](https://user-images.githubusercontent.com/3165635/53287870-53a35500-3782-11e9-9431-2d1a14a41be0.png)

- [Tabs] 非推奨だったfullWidthとscrollableのpropsを取り除きます。

  ```diff
  -<Tabs fullWidth scrollable />
  +<Tabs variant="scrollable" />
  ```

### Table

- [TableCell] 非推奨だった`numeric`プロパティを取り除きます。

  ```diff
  -<TableCell numeric>{row.calories}</TableCell>
  +<TableCell align="right">{row.calories}</TableCell>
  ```

- [TableRow] 高さを固定するCSSのプロパティを取り除きます。セルの高さは、パディングとline-heightからブラウザが計算します。
- [TableCell] `dense`のモードを別のプロパティに移します。

  ```diff
  -<TableCell padding="dense" />
  +<TableCell size="small" />
  ```

- [TablePagination] このコンポーネントは、正しくないプロパティの組み合わせ（`page`、`count`、`rowsPerPage`）を直そうとしなくなりました。代わりに警告を出します。

### TextField

- [InputLabel] InputLabelコンポーネントのCSSのAPIを使って、FormLabelコンポーネントのすべてのスタイルを上書きできるはずです。`FormLabelClasses`プロパティは取り除かれました。

  ```diff
   <InputLabel
  -  FormLabelClasses={{ asterisk: 'bar' }}
  +  classes={{ asterisk: 'bar' }}
   >
     Foo
   </InputLabel>
  ```

- [InputBase] 既定のボックスのサイズの計算方法を変えます。いまは次のCSSを使います。

  ```css
  box-sizing: border-box;
  ```

  これで`fullWidth` propの問題が解決します。

- [InputBase] `InputBase`から`inputType`クラスを取り除きます。

### Tooltip

- [Tooltip] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](https://mui.com/material-ui/guides/composition/#caveat-with-refs)で説明しています。
- [Tooltip] どんなフォーカスでも表示するのではなく、focus-visibleのフォーカスのときだけ表示します。

### Typography

- [Typography] 非推奨だったタイポグラフィのバリアントを取り除きます。次のように置き換えると移行できます。
  - display4 => h1
  - display3 => h2
  - display2 => h3
  - display1 => h4
  - headline => h5
  - title => h6
  - subheading => subtitle1
  - body2 => body1
  - body1 (default) => body2 (default)
- [Typography] 決め打ちだった、タイポグラフィの既定のスタイルの`display: block`を取り除きます。新しい`display?: 'initial' | 'inline' | 'block';`プロパティを使えます。
- [Typography] 目的により合うよう、`headlineMapping`プロパティの名前を`variantMapping`に変えます。

  ```diff
  -<Typography headlineMapping={headlineMapping}>
  +<Typography variantMapping={variantMapping}>
  ```

- [Typography] 既定のバリアントを`body2`から`body1`に変えます。既定のフォントサイズは、14pxより16pxのほうが適しています。Bootstrap、material.io、そしてこのドキュメントも、既定のフォントサイズに16pxを使っています。Ant Designのように14pxにするのは、中国語の利用者が異なる文字を使うことを考えれば理解できます。日本語では、既定のフォントサイズに12pxが推奨されています。
- [Typography] タイポグラフィのバリアントから既定の色を取り除きます。色はほとんどの場合、親から継承するべきです。それがウェブの既定の動作です。
- [Typography] [このスレッド](https://github.com/mui/material-ui/issues/13028)の考え方に従い、`color="default"`の名前を`color="initial"`に変えます。「default」という語は意味が曖昧なので、使うのを避けるべきです。

### Node

- [Node 6への対応をやめます](https://github.com/nodejs/Release/blob/eb91c94681ea968a69bf4a4fe85c656ed44263b3/README.md#release-schedule)。Node 8に上げてください。

### UMD

- この変更で、CDNからMaterial UIを使いやすくなります。

  ```diff
   const {
     Button,
     TextField,
  -} = window['material-ui'];
  +} = MaterialUI;
  ```

  これはほかのReactのプロジェクトと同じ形です。
  - material-ui => MaterialUI
  - react-dom => ReactDOM
  - prop-types => PropTypes

# v0.xからv1への移行（Migration from v0.x to v1）

v1がリリースされました。2年分の取り組みの成果を活かしてください。

:::message
【この本の注釈】このページの要点
- v1ではAPIが大きく変わりましたが、中心となる考え方は変わっていません
- 移行は、v1.xをv0.xと並べて入れ、codemodを実行し、コンポーネントを1つずつ置き換える順で進めます
- FlatButtonはButtonに、RaisedButtonは`variant="contained"`のButtonに、ToggleはSwitchになるなど、名前とpropsが変わったコンポーネントがあります
- v1のパッケージ名は`@material-ui/core`です。いまのMaterial UIは`@mui/material`で配布されています
:::

## よくある質問（FAQ）

### APIがまるで違います。1.0はまったく別物で、基本から学び直す必要があり、移行は事実上できないということですか（Woah - the API is way different! Does that mean 1.0 is completely different, I'll have to learn the basics all over again, and migrating will be practically impossible?）

良い質問です。答えは「いいえ」です。中心となる考え方は変わっていません。APIの柔軟性は高くなりましたが、その代わりに、コンポーネントがより低水準になり、隠してくれる複雑さが減っています。

### これほど大きな変更をした理由は何ですか（What motivated such a large change?）

Material UIは[4年前](https://github.com/mui/material-ui/commit/28b768913b75752ecf9b6bb32766e27c241dbc46)に始まりました。それ以来エコシステムは大きく変わり、私たちも多くを学びました。[@nathanmarks](https://github.com/nathanmarks/)が、その知見を活かして長年の課題を解決するために、Material UIを土台から作り直すという大きな仕事を始めました。主な変更を挙げます。

- CSS-in-JSを使った新しいスタイルの仕組み（[カスタマイズ](https://mui.com/material-ui/customization/how-to-customize/)の自由度が上がり、性能も良くなった）
- テーマの新しい扱い方（入れ子にできる、単独で成り立つ、など）
- [Next.js](https://github.com/vercel/next.js)による、非常に速いドキュメント
- [テストの網羅率](https://mui.com/material-ui/guides/testing/)の大幅な向上（99%以上、主要なブラウザすべてで実行、[ビジュアルリグレッションテスト](https://app.argos-ci.com/mui/material-ui/builds)）
- [サーバーサイドレンダリング](https://mui.com/material-ui/guides/server-rendering/)への完全な対応
- 幅広い[対応ブラウザ](https://mui.com/material-ui/getting-started/supported-platforms/)

:::message
【この本の注釈】補足：v1でスタイルの仕組みとして導入されたCSS-in-JSは、その後のバージョンで変わっています。いまのMaterial UIは既定でEmotionを使ってスタイルを当てます（根拠：公式のInstallationのページ）。
:::

### 移行はどこから始めればよいですか（Where should I start in a migration?）

1. まず、Material UIのv1.xを、v0.xと並べてインストールします。

yarnの場合。

```bash
yarn add material-ui
yarn add @material-ui/core
```

npmの場合。

```bash
npm install material-ui
npm install @material-ui/core
```

次に、次のようにします。

```js
import FlatButton from 'material-ui/FlatButton'; // v0.x
import Button from '@material-ui/core/Button'; // v1.x
```

2. プロジェクトで[移行の補助ツール](https://github.com/mui/material-ui/tree/master/packages/mui-codemod)を実行します。
3. v1.xでは`MuiThemeProvider`は必須ではありません。ただし独自のテーマがある場合は、次のようにして、v0.xとv1.xのコンポーネントを同時に使えます。

```jsx
import * as React from 'react';
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles'; // v1.x
import { MuiThemeProvider as V0MuiThemeProvider } from 'material-ui';
import getMuiTheme from 'material-ui/styles/getMuiTheme';

const theme = createMuiTheme({/* theme for v1.x */});
const themeV0 = getMuiTheme({/* theme for v0.x */});

function App() {
  return (
    <MuiThemeProvider theme={theme}>
      <V0MuiThemeProvider muiTheme={themeV0}>{/*Components*/}</V0MuiThemeProvider>
    </MuiThemeProvider>
  );
}

export default App;
```

4. そのあとは、コンポーネントを1つずつ移行していけます。

## コンポーネント（Components）

### Autocomplete

Material UIは、この問題を解くための高水準のAPIを提供していません。[Reactのコミュニティが作った解決策](https://mui.com/material-ui/react-autocomplete/)を調べてみてください。

今後、単純な用途に対応する簡単なコンポーネントを提供することを検討します：[#9997](https://github.com/mui/material-ui/issues/9997)。

:::message
【この本の注釈】補足：いまのMaterial UIには、`@mui/material`の中にAutocompleteコンポーネントがあります（根拠：公式のAutocompleteのページ）。
:::

### Svg Icon

プロジェクトで[移行の補助ツール](https://github.com/mui/material-ui/tree/master/packages/mui-codemod)を実行します。

次のような変更が加えられます。

```diff
-import AddIcon from 'material-ui/svg-icons/Add';
+import AddIcon from '@mui/icons-material/Add';

 <AddIcon />
```

### Flat Button

```diff
-import FlatButton from 'material-ui/FlatButton';
+import Button from '@material-ui/core/Button';

-<FlatButton />
+<Button />
```

### Raised Button

RaisedButtonの移行の方法。

```diff
-import RaisedButton from 'material-ui/RaisedButton';
+import Button from '@material-ui/core/Button';

-<RaisedButton />
+<Button variant="contained" />
```

### Subheader

```diff
-import Subheader from 'material-ui/Subheader';
+import ListSubheader from '@material-ui/core/ListSubheader';

-<Subheader>Sub Heading</Subheader>
+<ListSubheader>Sub Heading</ListSubheader>
```

### Toggle

```diff
-import Toggle from 'material-ui/Toggle';
+import Switch from '@material-ui/core/Switch';

-<Toggle
-  toggled={this.state.checkedA}
-  onToggle={this.handleToggle}
-/>
+<Switch
+  checked={this.state.checkedA}
+  onChange={this.handleSwitch}
+/>
```

### Menu Item

```diff
-import MenuItem from 'material-ui/MenuItem';
+import MenuItem from '@material-ui/core/MenuItem';

-<MenuItem primaryText="Profile" />
+<MenuItem>Profile</MenuItem>
```

### Font Icon

```diff
-import FontIcon from 'material-ui/FontIcon';
+import Icon from '@material-ui/core/Icon';

-<FontIcon>home</FontIcon>
+<Icon>home</Icon>
```

### Circular Progress

```diff
-import CircularProgress from 'material-ui/CircularProgress';
+import CircularProgress from '@material-ui/core/CircularProgress';

-<CircularProgress mode="indeterminate" />
+<CircularProgress variant="indeterminate" />
```

### Drop Down Menu

```diff
-import DropDownMenu from 'material-ui/DropDownMenu';
+import Select from '@material-ui/core/Select';

-<DropDownMenu></DropDownMenu>
+<Select value={this.state.value}></Select>
```

# @material-ui/pickersからの移行（Migration from @material-ui/pickers）

`@material-ui/pickers`は`@mui/lab`に移りました。

:::message
【この本の注釈】このページの要点
- `@mui/lab`の日付と時刻のピッカーは`v5.0.0-alpha.30`から`v5.0.0-alpha.89`までにだけあり、安定したバージョンは`@mui/x-date-pickers`です
- `keyboard`のピッカーは無くなり、デスクトップとモバイルの表示はインポートするコンポーネントで分けます
- `MuiPickersUtilsProvider`は`LocalizationProvider`に置き換わり、`renderInput` propが必須になりました
- 状態の管理の仕組みは作り直されたので、フォームとの組み合わせを入念に確かめます
:::

:::message
このガイドは、`@mui/lab`の日付と時刻のピッカーを使う必要がある場合にだけ使ってください。

これらのコンポーネントは、labの中で、`v5.0.0-alpha.30`から`v5.0.0-alpha.89`まで（両端を含む）のアルファのバージョンとして使えます。新しい機能や不具合の修正は入らず、Material UIのパッケージの今後のメジャーリリースとも互換性がありません。

これらのコンポーネントの安定したバージョンを使いたい場合は、新しい[MUI Xのパッケージ](https://mui.com/x/react-date-pickers/)である`@mui/x-date-pickers`と`@mui/x-date-pickers-pro`を確かめてください。

`@mui/lab`から`@mui/x-date-pickers`へ移るには、専用の[移行ガイド](https://mui.com/x/migration/migration-pickers-lab/)に従ってください。
:::

:::message alert
日付のピッカーのコンポーネントは書き直されました。ほとんどの部分でロジックを一から書き直したため、変更の一覧をすべて保つことはできません。ここでは、変わったものの中で最も大事な考え方の概要を示します。アップグレードするなら、コードベースでピッカーを使っている箇所を1つずつ見て、1つずつ書き直すのがいちばん簡単かもしれません。1つ直すごとに、テストを実行するのを忘れないでください。
:::

このガイドは、ピッカーのv3.2.10から変わった中心の考え方の概要です。

## インストール（Installation）

`@mui/lab`パッケージがまだ入っていなければ、インストールする必要があります。注意：`v5.0.0-alpha.30`から`v5.0.0-alpha.89`まで（両端を含む）のバージョンを入れていることを確かめてください。

:::message alert
`v5.0.0-alpha.90`からは、ピッカーは`@mui/lab`にありません。最新のピッカーのコンポーネントを使うには、このページの最初にある情報を参照してください。
:::

## インポート（Imports）

ピッカーの`keyboard`のバージョンは公開されなくなりました。モバイルとデスクトップのすべてのピッカーが、アクセシビリティのためにキーボードでの入力に対応しています。

```diff
-import { KeyboardDatePicker } from '@material-ui/pickers';
+import DatePicker from '@mui/lab/DatePicker';

-<KeyboardDatePicker />
+<DatePicker />
```

また、`variant` propを渡す代わりに、別々のインポートに分かれました。そのため、デスクトップのピッカーだけを使っていれば、バンドルに`Dialog`は含まれません。

- `<DesktopDatePicker />`：デスクトップの表示だけ
- `<MobileDatePicker />`：モバイルの表示だけ
- `<DatePicker />`：利用者の「ポインター」の設定に応じて、モバイルかデスクトップの表示
- `<StaticDatePicker />`：入力欄やほかのラッパーを持たない、ピッカーの表示だけ

```diff
-import { DatePicker } from '@material-ui/pickers';
+import DesktopDatePicker from '@mui/lab/DesktopDatePicker';

-<DatePicker variant="inline" />
+<DesktopDatePicker />
```

同じ決まりが`TimePicker`にも当てはまります（`<DesktopTimePicker>`と`<MobileTimePicker />`）。

## MuiPickersUtilsProvider

`MuiPickersUtilsProvider`は削除され、`LocalizationProvider`に置き換わりました。また、date-ioのアダプターを手でインストールする必要もなくなりました。必要なものはすべて`lab`に含まれています。

変更前：

```js
import AdapterDateFns from '@date-io/date-fns';
import { MuiPickersUtilsProvider } from '@material-ui/pickers';
```

変更後：

```jsx
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      ...
    </LocalizationProvider>
  )
);
```

## 入力欄のレンダー（Render input）

必須の`renderInput` propを新しく入れました。これで、Material UI以外のテキストフィールドの入力コンポーネントを使いやすくなります。

```jsx
<DatePicker renderInput={(props) => <TextField {...props} />} />
<TimePicker renderInput={(props) => <TextField {...props} />} />
```

以前は、propsは`<TextField />`コンポーネントに展開されていました。これからは、新しい`renderInput` propを使ってそれらを渡す必要があります。

```diff
 <DatePicker
-  label="Date"
-  helperText="Something"
+  renderInput={props => <TextField label="Date" helperText="Something" /> }
 />
```

## 状態の管理（State management）

ピッカーの状態と値を管理するロジックは、一から書き直しました。ピッカーは、日付のピッカーの各ビューでの操作が終わるたびに、`onChange` propを呼ぶようになりました。`onError`のハンドラーもまったく別のものになりました。フォームとの組み合わせの問題は見つけにくいことがあるので、フォームと組み合わせたピッカーは念入りに確かめてください。

## マスクは必須ではない（No required mask）

マスクは必須ではなくなりました。また、渡したマスクが正しくない場合、ピッカーはマスクを無視し、任意の入力を受け付けます。

```jsx
<DatePicker
  mask="mm"
  value={new Date()}
  onChange={console.log}
  renderInput={(props) => (
    <TextField {...props} helperText="invalid mask" />
  )}
/>

<DatePicker
  value={new Date()}
  onChange={console.log}
  renderInput={(props) => (
    <TextField {...props} helperText="valid mask" />
  )}
/>
```

## ほかにも多くの変更（And many more）

```diff
 <DatePicker
-  format="DD-MM-YYYY"
+  inputFormat="DD-MM-YYYY"
```

変更は多いので、注意して進め、テストとビルドが通ることを確かめてください。日付のピッカーを高度な使い方をしている場合は、書き直すほうが簡単なことが多いでしょう。

:::message
ピッカーのコンポーネントの書き直しを考えているなら、最新の[MUI Xのパッケージ](https://mui.com/x/react-date-pickers/)を使うことを検討してください。
:::

このガイドを改善できるところに気づいたら、プルリクエストを開いてください。
