---
title: "テーマのキー：palette.success"
---

`palette.success`は、操作が終わったことや、うまくいったことを示す色です。Alertの`severity`の既定値が`success`なので、`severity`を指定しないAlertはこの色で描かれます。この章では、`palette.success`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.success}}

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

{{colors palette.success.main palette.success.light palette.success.dark palette.success.contrastText}}

## どこに出る色か

`palette.success`を、propを指定しなくても使う部品はAlertだけです。`Alert.js`は`severity = 'success'`を既定値にしているので、`<Alert>`とだけ書くと、緑の色とチェックのアイコン（`SuccessOutlined`）で描かれます。ほかの部品では、`color="success"`を指定したときだけこの色になります。

{{demo key-palette-success/WhereItShows}}

上の見本の3つのAlertには、どれも`severity`を書いていません。エラーや注意を出すつもりで`severity`を書き忘れると、緑の知らせとして表示されます。

`color`のpropで`success`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、ToggleButtonGroup、Typographyです。PaginationとTabsでは選べません。

## `palette.success.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#2e7d32`（`green[800]`）、ダークが`#66bb6a`（`green[400]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="success"`のButton、`color="success"`のChip、Badge、Fabの地の色
- `severity="success"`（既定）のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="success"`のAlertの地の色（ライトのとき）
- `color="success"`のSwitch、Checkbox、LinearProgress、CircularProgressの色

## `palette.success.light`

`main`より明るい色です。既定値は、ライトが`#4caf50`（`green[500]`）、ダークが`#81c784`（`green[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="success"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(30, 70, 32)`）、ダークでは60%明るくした色（`rgb(204, 232, 205)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(237, 247, 237)`）、ダークでは90%暗くした色（`rgb(12, 19, 13)`）です

## `palette.success.dark`

`main`より暗い色です。既定値は、ライトが`#1b5e20`（`green[900]`）、ダークが`#388e3c`（`green[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="success"`のButtonと、`color="success"`のFabに、ポインターを乗せたときの地
- `color="success"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- ダークのときの、`variant="filled"`で`severity="success"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

ダークの`filled`のAlertの文字の色は、CSSテーマ変数を使うかどうかで変わります。CSSテーマ変数を使うときは`dark`（`#388e3c`）から計算して`#fff`、使わないときは`main`（`#66bb6a`）から計算して`rgba(0, 0, 0, 0.87)`です。地はどちらも`#388e3c`です。

## `palette.success.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="success"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#2e7d32`と白の比は約5.1なので、`contrastThreshold: 4.5`にしても白のままです。ダークの`#66bb6a`と白の比は約2.4なので、黒の文字になります。

既定のライトの`main`は`green[800]`です。色の段の中央の`green[500]`（`#4caf50`）を`main`にすると、白との比が約2.8で`3`に届かず、`contrastText`は黒になります。

## 変え方

`createTheme()`の`palette.success`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

{{demo key-palette-success/CustomSuccess}}

```ts
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});
```

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`green`を渡すと`main`は`#4caf50`になり、上のとおり`contrastText`は黒になります。

```ts
import { green } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    success: green, // mainはgreen[500]、contrastTextはrgba(0, 0, 0, 0.87)
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { success: { main: '#00796b' } } },
    dark: { palette: { success: { main: '#4db6ac' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.success.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`46 125 50`です。`rgba(var(--mui-palette-success-mainChannel) / 0.12)`のように書くと、完了したタスクの行に敷く薄い地の色になります。

### `palette.success.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`76 175 80`です。

### `palette.success.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`27 94 32`です。

### `palette.success.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.success`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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
