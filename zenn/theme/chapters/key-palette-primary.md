---
title: "テーマのキー：palette.primary"
---

`palette.primary`は、画面の主な操作に使う色です。`color`を指定しないButtonやCheckboxは、この色で描かれます。この章では、`palette.primary`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.primary}}

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

{{colors palette.primary.main palette.primary.light palette.primary.dark palette.primary.contrastText}}

## どこに出る色か

次の見本は、`color`を指定していない部品と、`color="primary"`を指定した部品です。青いところが`palette.primary`の色です。

{{demo key-palette-primary/WhereItShows}}

`color`のpropで色を選べる部品は、`palette`の中の色（`main`を持つもの）を順に読んで、色ごとのスタイルを作ります。v9.6.0でこの作り方をしている部品は、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FilledInput、FormLabel、Icon、IconButton、Input、LinearProgress、Link、OutlinedInput、PaginationItem、Radio、Slider、SvgIcon、Switch、ToggleButton、Typographyです。これらの部品の`color`の既定値が`primary`のとき、`palette.primary`を変えると見た目が変わります。

`color`のpropに関係なく、いつも`palette.primary`を使う部品もあります。選択中のTabの文字とTabsの下線、選択中のMenuItemとListItemButtonの地、選択中のTableRowの地、選択中のAutocompleteの候補の地、選択中のBottomNavigationActionの文字、進行中と完了のStepIcon、MobileStepperの現在位置の点、`color="primary"`のListSubheaderです。

## `palette.primary.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#1976d2`（`blue[700]`）、ダークが`#90caf9`（`blue[200]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`のButtonとFabの地の色
- `variant="outlined"`と`variant="text"`のButtonの文字の色。`outlined`の枠は、この色を半分の濃さにした色です
- 選択したCheckbox、Radioと、SwitchとSliderのつまみの色
- フォーカスしたTextFieldの枠とラベルの色
- Linkの文字の色
- 選択中のMenuItemやListItemButtonの地。この色に`palette.action.selectedOpacity`の濃さを掛けた色です

自分の部品では、`styled()`の中で`theme.vars.palette.primary.main`（CSSテーマ変数を使わないテーマでは`theme.palette.primary.main`）と読みます。1か所だけの調整では、`sx`に`color: 'primary.main'`や`bgcolor: 'primary.main'`と書けます。

## `palette.primary.light`

`main`より明るい色です。既定値は、ライトが`#42a5f5`（`blue[400]`）、ダークが`#e3f2fd`（`blue[50]`）です。

部品のスタイルでは、ほとんど使われません。v9.6.0の部品のソースで各色の`light`を読むのはAlertだけです（CSSテーマ変数を使わないとき、`standard`の地と文字、`outlined`の枠と文字を`light`から計算します）。画面の中で`main`より弱く見せたい地や枠に、自分の部品（`styled()`）や`sx`から使うための色と考えるとよいです。

## `palette.primary.dark`

`main`より暗い色です。既定値は、ライトが`#1565c0`（`blue[800]`）、ダークが`#42a5f5`（`blue[400]`）です。

`variant="contained"`のButtonにポインターを乗せたときの地の色が、この色です。`color="primary"`のChipの中に置いたAvatarの地にも使われます。

## `palette.primary.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`variant="contained"`のButton、`color="primary"`のChip、Fab、Badge、AppBarの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比を計算して決まります。比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。

:::message
既定の`contrastThreshold`の`3`は、WCAG 2.1の大きい文字の基準です。通常の大きさの文字の基準は`4.5`なので、Buttonの文字（14px、太さ500）を基準に合わせたいときは、`contrastThreshold: 4.5`を指定します。
:::

## 3つの色と文字の色の関係

次の見本は、`light`、`main`、`dark`を地に、`contrastText`を文字に使った箱です。見本の`ShadeSwatch`は、`styled()`の中で`theme.vars.palette.primary.light`のように読んでいます。1か所だけの調整では、`sx`に`bgcolor: 'primary.light'`のように、キーをそのまま書けます。

{{demo key-palette-primary/Shades}}

## 変え方

`createTheme()`の`palette.primary`に、`main`だけを渡すのが基本です。`light`、`dark`、`contrastText`は`main`から計算されます。

- `light`は、`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色です
- `dark`は、`main`を`tonalOffset`の1.5倍（既定値では`0.3`）のぶん暗くした色です
- `contrastText`は、上の「`palette.primary.contrastText`」の決め方で決まります

{{demo key-palette-primary/CustomPrimary}}

計算された色が合わないときは、`light`、`dark`、`contrastText`も自分で渡します。渡したキーは計算されません。

```ts
const theme = createTheme({
  palette: {
    primary: {
      main: '#00695c',
      light: '#4db6ac',
      dark: '#004d40',
      contrastText: '#fff',
    },
  },
});
```

MUIの色のオブジェクト（`@mui/material/colors`）を、そのまま渡すこともできます。このとき、`main`には`500`、`light`には`300`、`dark`には`700`の色が使われます。

```ts
import { teal } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: teal,
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.primary.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`25 118 210`です。`rgba(var(--mui-palette-primary-mainChannel) / 0.5)`のように書くと、`main`を半分の濃さにした色になります。

### `palette.primary.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`66 165 245`です。

### `palette.primary.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`21 101 192`です。

### `palette.primary.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

:::message
v9では、半透明の色を作るには`theme.alpha()`を使うのが簡単です。`theme.alpha((theme.vars || theme).palette.primary.main, 0.5)`と書くと、CSSテーマ変数の有無にかかわらず同じ色になります。
:::

## 型

`palette.primary`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`だけが必須の形（`SimplePaletteColorOptions`）か、`@mui/material/colors`の色のオブジェクト（`ColorPartial`）のどちらかです。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

interface SimplePaletteColorOptions {
  light?: string;
  main: string;
  dark?: string;
  contrastText?: string;
}
```
