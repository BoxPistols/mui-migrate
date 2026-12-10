---
title: "v3からv4への移行（Migration from v3 to v4）"
original: "Migration from v3 to v4"
---

# v3からv4への移行（Migration from v3 to v4）

<p class="description">v4がリリースされました。</p>

v3のドキュメントを探していますか。[最新のものはこちらにあります](https://mui.com/material-ui/getting-started/versions/)。

:::annot
このページの要点
- Material UIをv3からv4へ上げるときの手順と破壊的変更の一覧です
- Reactの最小バージョンが`react@^16.8.0`に上がり、内部はフックで書かれるようになりました
- すべてのコンポーネントがrefを転送するようになり、`component` propや子に渡すコンポーネントはrefを受け取れる必要があります
- `theme.spacing.unit`は非推奨になり、`theme.spacing()`を使います
- Buttonの`raised`・`flat`・`fab`のバリアントの削除、Typographyのバリアントの名前の変更など、コンポーネントごとの変更があります
:::

:::info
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

:::annot
補足：refの転送は、親から渡されたrefを内側のDOM要素に渡す仕組みです。`component` propに独自のコンポーネントを渡すときの注意は、公式のComposition（コンポーネントの組み合わせ）のページの「Caveat with refs」に書かれています（根拠：公式のCompositionのページ）。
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

  今後は、テーマを使って[Gridのスペーシングの独自の変換関数](/system/spacing/#transformation)を実装できます。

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

この変更は、[TypeScriptのガイド](/material-ui/guides/typescript/#handling-value-and-event-handlers)で詳しく説明しています。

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

- [ButtonBase] `component` propに渡すコンポーネントは、refを受け取れる必要があります。移行の方法は[Compositionのガイド](/material-ui/guides/composition/#caveat-with-refs)で説明しています。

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
- [Dialog] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](/material-ui/guides/composition/#caveat-with-refs)で説明しています。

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

:::annot
補足：ExpansionPanelは、v5でAccordionに名前が変わりました。いまのMaterial UIではAccordionコンポーネントを使います（根拠：公式のBreaking changes in v5, part two: core componentsのページ）。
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

- [Modal] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](/material-ui/guides/composition/#caveat-with-refs)で説明しています。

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

- [Portal] `disablePortal`を使うとき、子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](/material-ui/guides/composition/#caveat-with-refs)で説明しています。

### Slide

- [Slide] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](/material-ui/guides/composition/#caveat-with-refs)で説明しています。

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

- [Tooltip] 子はrefを受け取れる必要があります。移行の方法は[Compositionのガイド](/material-ui/guides/composition/#caveat-with-refs)で説明しています。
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
