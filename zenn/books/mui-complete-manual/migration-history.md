---
title: "移行：v6より前からの移行の早見表"
---

## この章で扱うこと

Material UIのv0.xからv6までの移行の手引きと、Pigment CSS、JSS、日付のピッカーの移行の手引きを、段階ごとに表とコードの例でまとめます。公式のページを全文を訳す代わりに、主な変更・必要なバージョン・codemodのコマンドだけを抜き出しています。全文は各節の最後に置いた原文のリンクで読めます。v7からv9へ上げるときは、この本の「v9へのアップグレード」と「非推奨のAPIからの移行」の章を読んでください。

![見本「WhereToStart」の画面](/images/mui-complete-manual/book/migration-history/WhereToStart.png =700x)

:::details WhereToStart.tsx（コード、69行）
```tsx:WhereToStart.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// いまのバージョンから、どの節（または章）を順に読むか。上の段から順に1段ずつ上げる
type Route = { from: string; steps: string[] };

const routes: Route[] = [
  { from: 'v3', steps: ['v3からv4へ', 'v4からv5へ', 'v5からv6へ', '以下はv6と同じ'] },
  { from: 'v4', steps: ['v4からv5へ', 'v5からv6へ', '以下はv6と同じ'] },
  { from: 'v5', steps: ['v5からv6へ', '以下はv6と同じ'] },
  { from: 'v6', steps: ['章「v7へのアップグレード」', '以下はv7と同じ'] },
  { from: 'v7', steps: ['章「v9へのアップグレード」'] },
];

const Table = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '64px 1fr',
  alignItems: 'center',
  rowGap: theme.spacing(1),
  columnGap: theme.spacing(1.5),
  width: '100%',
}));

const Steps = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(0.5),
}));

const Arrow = styled('span')(({ theme }) => ({ color: theme.palette.text.secondary, fontSize: 14 }));

const Caption = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary, marginTop: theme.spacing(1.5) }));

function StepChip({ label }: { label: string }) {
  if (label.startsWith('以下は')) return <Chip label={label} size="small" variant="outlined" />;
  return <Chip label={label} size="small" color={label.startsWith('章') ? 'primary' : 'default'} />;
}

function RouteRow({ route }: { route: Route }) {
  return (
    <>
      <Chip label={route.from} />
      <Steps>
        {route.steps.map((step, i) => (
          <Steps key={step}>
            {i > 0 ? <Arrow aria-hidden>→</Arrow> : null}
            <StepChip label={step} />
          </Steps>
        ))}
      </Steps>
    </>
  );
}

export default function WhereToStart() {
  return (
    <Box sx={{ width: '100%' }}>
      <Table>
        {routes.map((route) => (
          <RouteRow key={route.from} route={route} />
        ))}
      </Table>
      <Caption>灰色はこの章の節、青はこの本のほかの章。v8は無いので、v7からv9へ上げる。v9で削除された非推奨のAPIの書き換えは、章「非推奨のAPIからの移行」にある。v0.xからv1への移行は、この章の「v0.xからv1へ」の節にある</Caption>
    </Box>
  );
}
```
:::

表の「codemodか手作業か」の列は、原文にcodemodの記載があるものを「codemod」、記載が無いものを「手作業」としています。

## v5からv6へ（Grid v2を含む）

### 必要なバージョン

- React 17.0.0以上（v5と同じ）。React 18以下では、`react-is`を使っている`react`と同じバージョンにそろえる（v6は`react-is@19`を使うため）
- TypeScript 4.7以上（3.5から上がった）。`@types/react`と`@types/react-dom`も上げる
- Node.js 14、Chrome 109、Edge 121、Firefox 115、Safari 15.4（macOSとiOS）
- IE 11への対応は削除。UMDのバンドルも削除
- `@mui/icons-material`、`@mui/system`、`@mui/lab`、`@mui/material-nextjs`、`@mui/styled-engine-sc`、`@mui/utils`は`6.0.0`に上げられる。MUI Xのパッケージ（`@mui/x-data-grid`、`@mui/x-date-pickers`など）は作業のあいだ変えない

### 主な変更

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| `Unstable_Grid2`のimport | `Grid2`のimport（`@mui/material/Grid2`） | 手作業（Gridのcodemodの前に直す） |
| `Grid2`の`xs={12} sm={6}`、`xsOffset={2}` | `size={{ xs: 12, sm: 6 }}`、`offset={2}` | codemod（`grid-v2-props`） |
| `Grid2`の`xs`（`true`） | `size="grow"` | codemod（`grid-v2-props`） |
| `Grid2`の`disableEqualOverflow` | 削除（親のpaddingの内側に収まる） | 手作業 |
| `Grid2`の項目の間を項目のボックスに含める | CSSの`gap`で空ける | 手作業（レイアウトを確かめる） |
| `<ListItem button />`、`autoFocus`・`disabled`・`selected` | `<ListItemButton />` | codemod（`list-item-button-prop`） |
| `listItemClasses.button`など | `listItemButtonClasses.root`など | 手作業 |
| `@mui/lab`の`LoadingButton` | `@mui/material`の`Button`（v6.4.0から） | 手作業 |
| `theme.palette.mode === 'dark' ? … : …` | `theme.applyStyles('dark', { … })` | codemod（`styled`、`sx-prop`、`theme-v6`） |
| `experimental_extendTheme`、`Experimental_CssVarsProvider` | `extendTheme`、`CssVarsProvider` | 手作業 |
| Typographyの`color`にテーマの関数を渡す | `sx`の`color`に書く（`color`はsystem propでなくなった） | 手作業 |
| AccordionSummaryは見出しで包まれない | `<h3>`で包まれる。v6.3.0からルートは`button`、中身は`span` | 手作業（`slotProps.heading.component`で変更） |
| 縦向きのDividerは`<hr>` | ARIAの属性を持つ`<div>` | 手作業（`hr`を対象にしたCSSを直す） |
| ChipはEscキーでフォーカスが外れる | フォーカスを保つ | 手作業（以前の動きは`onKeyUp`で作る） |
| Autocompleteの`onInputChange`の`reason`は`"input"`、`"reset"`、`"clear"` | 3つはそのままで、`"reset"`にまとめていた場面を分ける`"blur"`、`"selectOption"`、`"removeOption"`が加わる | 手作業 |
| `MuiMediaQueryList`などの型 | `MediaQueryList`などlib.dom.d.tsの型 | 手作業 |
| `styled(Box)`の`component`の型 | `styled('div')`か`as typeof Box` | 手作業 |
| テストの`fireEvent.click(button)` | `await act(async () => fireEvent.mouseDown(button))` | 手作業 |

v6の非推奨の項目は、すぐに直す必要はなく、次のメジャーバージョンで削除されます。

### codemod

```bash
npx @mui/codemod@latest v6.0.0/grid-v2-props <path/to/folder>
npx @mui/codemod@latest v6.0.0/grid-v2-props <path/to/folder> --jscodeshift='--muiBreakpoints=mobile,desktop'
npx @mui/codemod@latest v6.0.0/list-item-button-prop <path/to/folder>
npx @mui/codemod@latest v6.0.0/styled <path/to/folder-or-file>
npx @mui/codemod@latest v6.0.0/sx-prop <path/to/folder-or-file>
npx @mui/codemod@latest v6.0.0/theme-v6 <path/to/theme-file>
```

2行めは、独自のブレークポイントを使うときの書き方です。`theme-v6`は、独自の`styleOverrides`を含むテーマのファイルにだけ実行します。

### 書き換えの例

```diff
-<Grid xs={12} sm={6} xsOffset={2} smOffset={3}>
+<Grid size={{ xs: 12, sm: 6 }} offset={{ xs: 2, sm: 3 }}>
```

```diff
 const TaskButton = styled('button')(({ theme }) => ({
-  borderColor: theme.palette.mode === 'dark' ? '#fff' : '#000',
+  borderColor: '#000',
+  ...theme.applyStyles('dark', {
+    borderColor: '#fff',
+  }),
 }));
```

### Grid v2への切り替え

古いGridから新しいGridへの切り替えは、Material UIのバージョンを上げ終えてから行います。新しいGridの名前は、バージョンで違います。

| 使っているバージョン | 古いGrid | 新しいGrid | 大きさのpropsのcodemod |
| --- | --- | --- | --- |
| v5 | `@mui/material/Grid` | `@mui/material/Unstable_Grid2` | 無し（この手順を飛ばす） |
| v6 | `@mui/material/Grid` | `@mui/material/Grid2` | `v6.0.0/grid-v2-props` |
| v7 | `@mui/material/GridLegacy` | `@mui/material/Grid` | `v7.0.0/grid-props` |

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| `<Grid item zeroMinWidth>` | `<Grid>`（すべてのグリッドが項目になる） | 手作業 |
| `xs={6}` | `size={6}` | codemod（v6とv7） |
| 負のマージン | 使わない。v5で同じ動きにするときだけ`disableEqualOverflow`を付ける | 手作業 |
| `direction="column"`、`"column-reverse"` | 使えない | 手作業 |
| `container`が幅いっぱいに広がる | 広がらない。原文は`sx={{ width: '100%' }}`か、親がflexなら`sx={{ flexGrow: 1 }}` | 手作業 |
| `styled(Grid)`や`Grid`を包んだ部品 | codemodの対象外 | 手作業 |

```bash
npx @mui/codemod@latest v7.0.0/grid-props <path/to/folder>
```

codemodは、importを新しいGridに替えてから実行します。

原文: https://mui.com/material-ui/migration/upgrade-to-v6/

原文: https://mui.com/material-ui/migration/upgrade-to-grid-v2/

## Pigment CSSへの移行（任意）

Pigment CSSは、スタイルを実行時でなくビルド時に取り出すスタイルエンジンです。v6から選んで使えます。原文は、開発の初期のアルファの段階にあると書いています。

### 必要なバージョンと条件

- Material UI v7（またはv6）へのアップグレードを済ませておく
- Next.jsのApp Router（webpack v5。Turbopackには未対応）か、Vite
- Viteのプラグインはpnpmで正しく動かない既知の問題があり、npmかyarnを使う
- 入れるパッケージ: `@mui/material-pigment-css`、`@pigment-css/react`、開発用に`@pigment-css/nextjs-plugin`か`@pigment-css/vite-plugin`
- プラグインの設定に`transformLibraries: ['@mui/material']`と、`createTheme({ cssVariables: true })`で作ったテーマを渡し、`@mui/material-pigment-css/styles.css`を読み込む

### 主な変更

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| テーマの`styleOverrides`で`ownerState`のコールバック | `variants`で書く | codemod（`theme-v6`）。消せないものは手作業 |
| テーマの`defaultProps` | `DefaultPropsProvider`に移す | 手作業 |
| `sx`の値が変数で変わる | 値をCSS変数にし、`style`で渡す | codemod（`sx-prop`）の後に手作業 |
| 自作の部品で`sx`をMaterial UIの部品へ渡す | 渡さなくてよい（どのJSXの要素でも`sx`を受け取れる） | 手作業 |
| `@mui/material/styles`の`styled` | `@mui/material-pigment-css`の`styled` | 手作業でimportを替え、codemod（`styled`） |
| `styled`の中でpropsを使う | CSS変数にし、`style`を渡す包む部品を作る | 手作業 |
| `@mui/material`の`Container`・`Grid`・`Stack`・`Hidden` | `@mui/material-pigment-css/Container`など | 手作業 |
| `@mui/material/Box` | `@mui/material-pigment-css/Box`か、HTMLの要素 | 手作業 |
| `@mui/material/styles`の`useTheme` | `@mui/material-pigment-css`の`useTheme`（App Routerではクライアントコンポーネントだけ） | 手作業 |
| `theme.direction` | `RtlProvider`と`useRtl` | 手作業 |
| `next/font`のフォント | `variable`でCSS変数にし、`typography.fontFamily`に`var(...)`を書く | 手作業 |

`@mui/material-pigment-css/Grid`は、項目の間を`margin`でなくCSSの`gap`で空けます。TypeScriptでは、`@mui/material-pigment-css`の`ThemeArgs`を`Theme`で広げる宣言を足します。

### codemod

```bash
npx @mui/codemod@latest v6.0.0/theme-v6 next.config.mjs
npx @mui/codemod@latest v6.0.0/sx-prop path/to/folder
npx @mui/codemod@latest v6.0.0/styled path/to/folder
```

### 書き換えの例

```diff
-import { styled, useTheme } from '@mui/material/styles';
+import { styled, useTheme } from '@mui/material-pigment-css';
-import Stack from '@mui/material/Stack';
+import Stack from '@mui/material-pigment-css/Stack';
```

原文: https://mui.com/material-ui/migration/migrating-to-pigment-css/

## v4からv5へ

公式の手引きは5つのページ（はじめに、スタイルとテーマの変更、コンポーネントの変更、JSSからの移行、トラブルシューティング）に分かれています。この節は、JSSからの移行の手引きを除く4つをまとめます。JSSは次の節で扱います。

### 必要なバージョン

- React 17.0.0以上（16.8.0から上がった）。古いときは先にMaterial UIをv4.11.2、Reactを17.0.0に上げる
- TypeScript 3.5以上（3.2から上がった）。`react-scripts`、`@types/react`、`@types/react-dom`も上げる
- Node 12、Chrome 90、Edge 91、Firefox 78、Safari 14（macOS）と12.5（iOS）
- IE 11には対応しない
- 先に、アプリの根元とテストに`ThemeProvider`を置き、`useStyles`を`ThemeProvider`の外で呼ばない
- 入れるパッケージ: `@mui/material`、`@mui/styles`、`@emotion/react`、`@emotion/styled`。使っていれば`@mui/lab`と`@mui/icons-material`

### 主な変更：スタイルとテーマ

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| `@material-ui/core`などの`@material-ui/*` | `@mui/material`などの`@mui/*` | 手作業（古いパッケージを外す作業は`preset-safe`が行う） |
| 既定のスタイルの仕組みはJSS | Emotion。JSSと併用するときは`StyledEngineProvider`の`injectFirst` | 手作業（CSSの挿入順の調整はcodemod） |
| `createMuiTheme` | `createTheme` | codemod |
| テーマの`props`と`overrides` | `components`の下の`defaultProps`と`styleOverrides` | 手作業（`adaptV4Theme`で少しずつ移せる。`adaptV4Theme`を足す部分はcodemod） |
| `theme.spacing(2)`は`16` | `'16px'` | codemod |
| `theme.palette.type` | `theme.palette.mode` | codemod |
| `styleOverrides`の`'&$focused'`、`'& $notchedOutline'` | `'&.Mui-focused'`、`'& .MuiOutlinedInput-notchedOutline'` | 手作業 |
| JSSの配列で書く値 | 文字列（`'5px 8px 6px'`） | 手作業 |
| `@mui/material/styles`の`makeStyles`・`withStyles`・`createStyles`など | 非推奨の`@mui/styles`から読み込む | codemod |
| `fade()` | `alpha()` | codemod |
| `@mui/material/colors/red` | `import { red } from '@mui/material/colors'` | codemod |
| `theme.mixins.gutters()` | `paddingLeft`と`paddingRight`を書く | 手作業 |
| `info`・`success`・`warning`の既定の色 | AAのコントラスト比を満たす色（`success.main`は`green[800]`など） | 手作業（見た目を確かめる） |
| `theme.palette.text.hint` | 削除。要るときは自分で足す | 手作業 |
| Boxなどの`gridGap`・`gridRowGap`・`gridColumnGap` | `gap`・`rowGap`・`columnGap` | codemod |
| refを転送しないクラスコンポーネントを`component`に渡す | 対応しない | 手作業 |

### 主な変更：コンポーネントとテーマの値

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| TextField・Select・FormControlの既定は`standard` | 既定は`outlined` | codemod（`variant-prop`が、指定の無い箇所に`variant="standard"`を付けてv4の見た目を保つ） |
| Linkの`underline`の既定は`"hover"` | 既定は`"always"` | codemod（`link-underline-hover`が、指定の無い箇所に`underline="hover"`を付けてv4の見た目を保つ） |
| `<Button color="default">` | `<Button>`（既定は`primary`） | codemod |
| `ExpansionPanel`、`ExpansionPanelSummary`など | `Accordion`、`AccordionSummary`など | codemod |
| `GridList`、`GridListTile` | `ImageList`、`ImageListItem` | codemod（名前）。`spacing`は`gap`、`cellHeight`は`rowHeight`に手作業 |
| `@mui/lab`のAlert・Autocomplete・AvatarGroup・Pagination・Rating・Skeleton・SpeedDial・ToggleButton | `@mui/material`から読み込む | codemod |
| `circle`・`rect`・`round`などの値 | `circular`・`rectangular`など | codemod |
| Gridの`justify` | `justifyContent` | codemod |
| Dialog・Menu・Popover・Snackbarの`onEnter`などの`on*` | `TransitionProps={{ onEnter, … }}` | codemod |
| Dialog・Modalの`disableBackdropClick` | `onClose`で`reason !== 'backdropClick'`を見る | codemod |
| TextFieldの`rowsMax`、`rows`と`maxRows`の組み合わせ | `maxRows`、`minRows` | codemod |
| `<Tooltip interactive>` | 既定でインタラクティブ。以前の動きは`disableInteractive` | 手作業 |
| `Hidden` | 非推奨。`sx`の`display`か`useMediaQuery` | `preset-safe`が仮の部品を当てる。そのあと手作業 |
| Boxの`clone`、子に関数を渡す書き方 | 子の部品に直接書くか`component` | 手作業 |
| `theme.breakpoints.down('sm')` | `theme.breakpoints.down('md')`（キーを1段上げる。`between`の終わりも同じ） | codemod |
| ブレークポイント`md: 960`、`lg: 1280`、`xl: 1920` | `md: 900`、`lg: 1200`、`xl: 1536` | 手作業（以前の値は`breakpoints.values`で戻せる） |
| `theme.breakpoints.width('md')` | `theme.breakpoints.values.md` | codemod |
| 背景の既定の色 | ライト`#fff`、ダーク`#121212` | 手作業（見た目を確かめる） |

### つまずいたとき（トラブルシューティング）

| 症状 | 原因 | 対処 |
| --- | --- | --- |
| 移行後にスタイルが崩れる | `StyledEngineProvider`の設定、または依存に`@material-ui/core`が残っている | `npm ls @material-ui/core`で調べ、依存するパッケージを上げる |
| Storybook v6.xを使っている | Storybookが最新のEmotionを使わない | `.storybook/main.js`で最新のEmotionを使わせる |
| StorybookのDocsのタブが空になる | `.storybook/preview.js`の設定 | `.storybook/preview.js`を直す |
| `Cannot read property scrollTop of null` | Fade・Grow・Slide・Zoomの子がDOMにrefを渡していない | 子を要素で包むか`React.forwardRef`を使う |
| `palette`や`spacing`が`DefaultTheme`に無いという型のエラー | `@mui/styles`の`DefaultTheme`がコアの`Theme`を知らない | `declare module '@mui/styles/defaultTheme'`で`Theme`を継ぐ |
| Jestで`Unexpected token 'export'` | `@mui/material/colors/red`の深いimport | `optimal-imports`のcodemodか、`@mui/material/colors`から読み込む |
| `Cannot read property 'drawer' of undefined`、`reading 'pxToRem'` | `ThemeProvider`の外で`useStyles`を呼んでいる、または`styled`の読み込み元が違う | `ThemeProvider`の下の部品で呼び、`styled`は`@mui/material/styles`から読み込む |

### codemod

```bash
npx @mui/codemod@latest v5.0.0/preset-safe <path>
npx @mui/codemod@latest v5.0.0/variant-prop <path>
npx @mui/codemod@latest v5.0.0/link-underline-hover <path>
npx @mui/codemod@latest v5.0.0/optimal-imports <path>
```

`preset-safe`は1つのフォルダにつき1回だけ実行します。テーマの既定で`variant: 'outlined'`を指定しているときは`variant-prop`を、`underline: 'always'`を指定しているときは`link-underline-hover`を実行しません。codemodを1つ実行するたびに、アプリが動くことを確かめてコミットします。

### 書き換えの例

```diff
-import { createMuiTheme } from '@material-ui/core/styles';
+import { createTheme } from '@mui/material/styles';

-const theme = createMuiTheme({
-  props: { MuiButton: { disableRipple: true } },
-  overrides: { MuiButton: { root: { padding: 0 } } },
-});
+const theme = createTheme({
+  components: {
+    MuiButton: {
+      defaultProps: { disableRipple: true },
+      styleOverrides: { root: { padding: 0 } },
+    },
+  },
+});
```

原文: https://mui.com/material-ui/migration/migration-v4/

原文: https://mui.com/material-ui/migration/v5-style-changes/

原文: https://mui.com/material-ui/migration/v5-component-changes/

原文: https://mui.com/material-ui/migration/troubleshooting/

## JSSからstyledとtss-reactへ

v5に上げたあとも、`makeStyles`や`withStyles`（`@mui/styles`）は使い続けられます。公式は、ほかの作業を終えてから少しずつ移すことを勧め、2つの方法のうち`styled`か`sx`を使う方法を勧めています。

### 方法の比べ方

| 方法 | 移す先 | codemod | 注意 |
| --- | --- | --- | --- |
| 1（勧められている） | `@mui/material/styles`の`styled`、または`sx` | `v5.0.0/jss-to-styled` | codemodの結果はCSSの詳細度が上がる。少しのファイルで試してから進める |
| 2 | tss-reactの`makeStyles`と`withStyles`（`tss-react/mui`） | `v5.0.0/jss-to-tss-react` | MUIが保守していない。styled-componentsをエンジンにしていると動かない |

### tss-reactへ移すときの変更

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| `makeStyles((theme) => …)` | `makeStyles()((theme) => …)` | codemod |
| `const classes = useStyles()` | `const { classes } = useStyles()` | codemod |
| `'&:hover $child'` | ``[`&:hover .${classes.child}`]`` | codemod（関数が返すスタイルの中は手作業） |
| `clsx(…)` | `cx(…)` | codemod（引数の並べ替えは手作業のことがある） |
| `withStyles(styles)(Button)` | `withStyles(Button, styles)` | 手作業 |

codemodを実行したら、「TODO jss-to-tss-react codemod」を検索して、処理できなかった箇所を直します。すべて移したら`@mui/styles`を外します。`@emotion/styled`は`@mui/material`のpeer dependencyなので残します。

### codemod

```bash
npx @mui/codemod@latest v5.0.0/jss-to-styled <path>
npx @mui/codemod@latest v5.0.0/jss-to-tss-react <path>
```

### 書き換えの例

1つのファイルの中で、役目ごとに`styled`の部品を分ける書き方です。codemodの結果と違い、CSSの詳細度は上がりません。

```diff
-import makeStyles from '@mui/styles/makeStyles';
+import { styled } from '@mui/material/styles';

-const useStyles = makeStyles((theme) => ({
-  root: { display: 'flex', alignItems: 'center', background: theme.palette.grey[50] },
-  label: { color: theme.palette.primary.main },
-}));
+const Root = styled('div')(({ theme }) => ({
+  display: 'flex',
+  alignItems: 'center',
+  background: theme.palette.grey[50],
+}));
+
+const Label = styled('span')(({ theme }) => ({
+  color: theme.palette.primary.main,
+}));

 function Status({ label }) {
-  const classes = useStyles();
   return (
-    <div className={classes.root}>
-      <span className={classes.label}>{label}</span>
-    </div>
+    <Root>
+      <Label>{label}</Label>
+    </Root>
   );
 }
```

原文: https://mui.com/material-ui/migration/migrating-from-jss/

## v3からv4へ

### 必要なバージョン

- React 16.8.0以上（16.3.0から上がった。内部はフックで書かれる）
- `@material-ui/core`を`^4.0.0`に。`@material-ui/styles`を使っていれば`^4.0.0`に
- JSS v10（v9と後方互換でない。`react-jss`を外すと解決することがある）
- Node 8（Node 6への対応をやめた）

### 主な変更

原文にcodemodの記載があるのは`theme.spacing`の移行だけです（codemodのREADMEの`theme-spacing-api`の項。コマンドは原文に無い）。

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| `theme.spacing.unit * 12` | `theme.spacing(12)` | 移行の補助ツールあり |
| MUIの部品が内部で`React.forwardRef`を使うようになった | `component`や子に渡す自作の部品は、refを受け取れる必要がある | 手作業 |
| `withTheme()(DeepChildRaw)` | `withTheme(DeepChildRaw)` | 手作業 |
| `convertHexToRgb` | `hexToRgb`（`@material-ui/core/styles`） | 手作業 |
| `theme.palette.augmentColor(background)`で書き換える | 戻り値を使う | 手作業 |
| `typography.useNextVariants: true` | 削除してよい | 手作業 |
| Gridの`spacing`は`0, 8, 16, …, 40` | `0`から`10` | 手作業 |
| `@material-ui/lab`のContainer・Slider | `@material-ui/core`から読み込む | 手作業 |
| `<Button variant="raised">`、`"flat"` | `variant="contained"`、`"text"` | 手作業 |
| `<Button variant="fab">`、`"extendedFab"` | `<Fab />`、`<Fab variant="extended" />` | 手作業 |
| CardActions・DialogActionsの`disableActionSpacing` | `disableSpacing` | 手作業 |
| `<Divider inset />` | `<Divider variant="inset" />` | 手作業 |
| `<Tabs fullWidth scrollable />` | `<Tabs variant="scrollable" />` | 手作業 |
| `<TableCell numeric>`、`padding="dense"` | `align="right"`、`size="small"` | 手作業 |
| SvgIconの`nativeColor` | `htmlColor` | 手作業 |
| InputLabelの`FormLabelClasses` | `classes` | 手作業 |
| Switchのクラス`icon`・`bar` | `thumb`・`track` | 手作業 |
| Typographyの`headlineMapping`、`color="default"` | `variantMapping`、`color="initial"` | 手作業 |
| 入力の部品の`value`の型 | `unknown` | 手作業 |
| UMDの`window['material-ui']` | `MaterialUI` | 手作業 |

Typographyのバリアントの名前は次のように替わりました。既定のバリアントも`body2`から`body1`に替わっています。

| v3 | v4 |
| --- | --- |
| `display4`、`display3`、`display2`、`display1` | `h1`、`h2`、`h3`、`h4` |
| `headline`、`title` | `h5`、`h6` |
| `subheading` | `subtitle1` |
| `body2` | `body1` |
| `body1`（既定） | `body2` |

### 書き換えの例

```diff
 label: {
   [theme.breakpoints.up('sm')]: {
-    paddingTop: theme.spacing.unit * 12,
+    paddingTop: theme.spacing(12),
   },
 },
```

原文: https://mui.com/material-ui/migration/migration-v3/

## v0.xからv1へ

### 進め方

1. v1.x（`@material-ui/core`）をv0.x（`material-ui`）と並べて入れる
2. 移行の補助ツール（`mui-codemod`）を実行する。SVGのアイコンのimportなどが書き換わる
3. 独自のテーマがあれば、v1.xの`MuiThemeProvider`とv0.xの`MuiThemeProvider`を入れ子にして両方の部品を使う
4. 部品を1つずつ移す

いまのMaterial UIは`@mui/material`で配布されています。

### 主な変更

| 変更前（v0.x） | 変更後（v1） | codemodか手作業か |
| --- | --- | --- |
| `material-ui/svg-icons/Add` | `@mui/icons-material/Add` | 移行の補助ツール |
| `FlatButton` | `Button` | 手作業 |
| `RaisedButton` | `<Button variant="contained" />` | 手作業 |
| `Subheader` | `ListSubheader` | 手作業 |
| `<Toggle toggled onToggle>` | `<Switch checked onChange>` | 手作業 |
| `<MenuItem primaryText="Profile" />` | `<MenuItem>Profile</MenuItem>` | 手作業 |
| `FontIcon` | `Icon` | 手作業 |
| `<CircularProgress mode="indeterminate" />` | `<CircularProgress variant="indeterminate" />` | 手作業 |
| `DropDownMenu` | `<Select value={…}>` | 手作業 |
| Autocomplete | 当時は高水準の部品が無かった（いまは`@mui/material`にある） | 手作業 |

### 書き換えの例

```diff
-import RaisedButton from 'material-ui/RaisedButton';
+import Button from '@material-ui/core/Button';

-<RaisedButton />
+<Button variant="contained" />
```

原文: https://mui.com/material-ui/migration/migration-v0x/

## 日付と時刻のピッカー（@material-ui/pickers）

`@material-ui/pickers`（v3.2.10）から`@mui/lab`のピッカーへの移行です。`@mui/lab`のピッカーは`v5.0.0-alpha.30`から`v5.0.0-alpha.89`までにだけあり、新しい機能も不具合の修正も入りません。安定したものは`@mui/x-date-pickers`と`@mui/x-date-pickers-pro`で、`@mui/lab`からの移行はMUI Xの移行ガイド（https://mui.com/x/migration/migration-pickers-lab/ ）にあります。

### 必要なバージョン

- `@mui/lab`の`v5.0.0-alpha.30`から`v5.0.0-alpha.89`まで（`v5.0.0-alpha.90`からはピッカーが無い）
- date-ioのアダプターを別に入れる必要は無い（`@mui/lab`に含まれる）

### 主な変更

ロジックがほぼ書き直されたので、原文は、使っている箇所を1つずつ書き直し、そのたびにテストを実行するよう勧めています。

| 変更前 | 変更後 | codemodか手作業か |
| --- | --- | --- |
| `KeyboardDatePicker` | `DatePicker`（どのピッカーもキーボードで入力できる） | 手作業 |
| `<DatePicker variant="inline" />` | `DesktopDatePicker`。ほかに`MobileDatePicker`・`StaticDatePicker` | 手作業 |
| `MuiPickersUtilsProvider`と`@date-io/date-fns` | `LocalizationProvider`と`@mui/lab/AdapterDateFns` | 手作業 |
| `label`などのpropsをピッカーに書く | 必須の`renderInput`で`TextField`に渡す | 手作業 |
| `format` | `inputFormat` | 手作業 |
| マスクは必須 | 必須でない。正しくないマスクは無視される | 手作業 |
| `onChange`の呼ばれ方、`onError` | 各ビューの操作が終わるたびに`onChange`が呼ばれる。`onError`は別物 | 手作業（フォームとの組み合わせを確かめる） |

### 書き換えの例

```diff
-import { KeyboardDatePicker } from '@material-ui/pickers';
+import DatePicker from '@mui/lab/DatePicker';

-<KeyboardDatePicker label="Date" helperText="Something" />
+<DatePicker renderInput={(props) => <TextField {...props} label="Date" helperText="Something" />} />
```

原文の差分と同じく、書き換わる箇所だけの断片です。`value`と`onChange`、`TextField`のimportは省いています。

原文: https://mui.com/material-ui/migration/pickers-migration/
