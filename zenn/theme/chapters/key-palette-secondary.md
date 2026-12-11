---
title: "テーマのキー：palette.secondary"
---

`palette.secondary`は、主な操作と区別したい2つ目の操作や印に使う色です。`palette.primary`と違い、`color`を指定しない部品がこの色で描かれることはありません。この章では、`palette.secondary`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.secondary}}

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

{{colors palette.secondary.main palette.secondary.light palette.secondary.dark palette.secondary.contrastText}}

## どこに出る色か

`palette.secondary`は、部品のpropで`secondary`を選んだときだけ使われます。次の見本では、どの部品にも`color="secondary"`などを指定しています。

{{demo key-palette-secondary/WhereItShows}}

`color`のpropで`secondary`を選べる部品は、Alertを除き、`color`で色を選べる部品のすべてです（Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormLabel、Icon、IconButton、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、Typographyなど）。Alertの`color`の型は`success`、`info`、`warning`、`error`の4つで、`secondary`は入っていません。

一方で、次のpropは`primary`と`secondary`の2つしか選べません。error、warning、info、successの色は使えないので、2つ目の色が要るときは`secondary`を使います。

- Tabsの`indicatorColor`と`textColor`（`textColor`は`inherit`も選べます。Tabsが中のTabに渡します）
- PaginationとPaginationItemの`color`（このほかに`standard`も選べます）

## `palette.secondary.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#9c27b0`（`purple[500]`）、ダークが`#ce93d8`（`purple[200]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="secondary"`のButtonとFabの地の色
- `indicatorColor="secondary"`のTabsの下線の色
- `textColor="secondary"`のTabsで、選択中のTabの文字の色。選択していないTabは`palette.text.secondary`です
- `color="secondary"`のPaginationで、選択中のページの地の色
- `color="secondary"`のCheckbox、Radio、Switch、Sliderの色と、TextFieldのフォーカス中の枠とラベルの色

自分の部品では、`styled()`の中で`theme.vars.palette.secondary.main`と読みます。1か所だけの調整では、`sx`に`color: 'secondary.main'`や`bgcolor: 'secondary.main'`と書けます。Typographyの`color="secondary"`もこの色です。`palette.text.secondary`（補助の文字の灰色）とは別の値なので、灰色の文字にしたいときは`color="textSecondary"`か`sx={{ color: 'text.secondary' }}`と書きます。

## `palette.secondary.light`

`main`より明るい色です。既定値は、ライトが`#ba68c8`（`purple[300]`）、ダークが`#f3e5f5`（`purple[50]`）です。

v9.6.0の部品で各色の`light`を読むのはAlertだけで、Alertの`color`の型には`secondary`がありません。そのため、型の通るコードで`palette.secondary.light`が部品の見た目に出ることはありません。自分の部品（`styled()`の中の`theme.vars.palette.secondary.light`）や、`sx`の`bgcolor: 'secondary.light'`から使うための色です。

## `palette.secondary.dark`

`main`より暗い色です。既定値は、ライトが`#7b1fa2`（`purple[700]`）、ダークが`#ab47bc`（`purple[400]`）です。

次のところに出ます。

- `color="secondary"`のChipの中に置いたAvatarの地。文字は`palette.secondary.contrastText`です（上の見本の「AK」）
- `variant="contained"`で`color="secondary"`のButton、`color="secondary"`のFabとPaginationItem（選択中）に、ポインターを乗せたときの地
- `color="secondary"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- `variant="contained"`で`color="secondary"`のButtonGroupの、Buttonの間の区切りの線

## `palette.secondary.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="secondary"`のButton（`contained`）、Chip、Fab、Badge、AppBar、選択中のPaginationItemの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。既定の`main`と白の比は、ライトの`#9c27b0`で約6.3、ダークの`#ce93d8`で約2.4なので、ライトは白、ダークは黒の文字になります。

## 変え方

`createTheme()`の`palette.secondary`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色になります。

```ts
const theme = createTheme({
  palette: {
    secondary: { main: '#00838f' },
  },
});
```

この例では、`light`が`rgb(51, 155, 165)`、`dark`が`rgb(0, 91, 100)`、`contrastText`が`#fff`になります。

### 色のオブジェクトを渡すとき

`@mui/material/colors`の色のオブジェクトをそのまま渡すと、`secondary`は`primary`と違う段を使います。`createPalette.js`は、`secondary`にだけ`mainShade: 'A400'`、`lightShade: 'A200'`、`darkShade: 'A700'`を指定しています。ほかの5つの色は`500`、`300`、`700`です。

| 渡した色 | `main` | `light` | `dark` |
| --- | --- | --- | --- |
| `primary: purple` | `purple[500]`（`#9c27b0`） | `purple[300]`（`#ba68c8`） | `purple[700]`（`#7b1fa2`） |
| `secondary: purple` | `purple.A400`（`#d500f9`） | `purple.A200`（`#e040fb`） | `purple.A700`（`#aa00ff`） |

{{demo key-palette-secondary/ColorObject}}

```ts
import { purple } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    secondary: purple, // mainはpurple.A400になる
  },
});
```

`A`の付く段は彩度が高いので、`primary`と同じ色のオブジェクトを渡しても、`secondary`のほうが鮮やかな色になります。`500`の段を使いたいときは、`main: purple[500]`のように`main`を渡します。`main`を渡すと、`A400`は使われません。渡した色のオブジェクトの段（`50`から`A700`まで）は、そのまま`theme.palette.secondary`の下に残ります。

:::message
公式のパレットの説明には、既定のパレットでは`secondary`に`A`の付く段を使っているとあります。v9.6.0の既定値（`getDefaultSecondary()`）は`purple[500]`、`purple[300]`、`purple[700]`で、`A`の付かない段です。`A`の付く段が使われるのは、上のように色のオブジェクトを渡したときです。
:::

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { secondary: { main: '#00838f' } } },
    dark: { palette: { secondary: { main: '#80deea' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.secondary.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`156 39 176`です。`rgba(var(--mui-palette-secondary-mainChannel) / 0.12)`のように書くと、`main`を薄くした地の色になります。

### `palette.secondary.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`186 104 200`です。

### `palette.secondary.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`123 31 162`です。

### `palette.secondary.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.secondary`の型は、`palette.primary`と同じ`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクト（`ColorPartial`）を受け取ります。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

type PaletteColorOptions = SimplePaletteColorOptions | ColorPartial;
```
