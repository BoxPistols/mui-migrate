---
title: "テーマのキー：palette.warning"
---

`palette.warning`は、取り消しにくい操作の前の注意や、期限が近いことなど、気付いてほしい状態を示す色です。主に`severity="warning"`のAlertと、`color="warning"`を指定した部品に出ます。この章では、`palette.warning`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.warning}}

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

{{colors palette.warning.main palette.warning.light palette.warning.dark palette.warning.contrastText}}

## どこに出る色か

v9.6.0の部品のソースには、`color`や`severity`のpropと関係なく`palette.warning`を読む部品はありません。この色が出るのは、`severity="warning"`（または`color="warning"`）のAlertと、`color="warning"`を指定した部品です。

{{demo key-palette-warning/WhereItShows}}

Alertは、`severity`で色とアイコンを決めます。`severity="warning"`では、警告の三角のアイコン（`ReportProblemOutlined`）が付きます。`color="warning"`を指定すると、アイコンは`severity`のまま、色だけが`palette.warning`になります。

`color`のpropで`warning`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、ToggleButtonGroup、Typographyです。PaginationとTabsでは選べません。

## `palette.warning.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#ed6c02`、ダークが`#ffa726`（`orange[400]`）です。

ライトの`#ed6c02`は、`orange`の色の段のどれとも一致しません。`createPalette.js`のコメントには、`orange[800]`（`#ef6c00`）に最も近く、白との比が3:1を満たす色とあります。ほかの5つの色のライトの`main`は、どれも色の段の値です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="warning"`のButton、`color="warning"`のChip、Badge、Fabの地の色
- `severity="warning"`のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="warning"`のAlertの地の色（ライトのとき）
- `color="warning"`のLinearProgressのバーと、CheckboxやSwitchの色

## `palette.warning.light`

`main`より明るい色です。既定値は、ライトが`#ff9800`（`orange[500]`）、ダークが`#ffb74d`（`orange[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="warning"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(102, 60, 0)`）、ダークでは60%明るくした色（`rgb(255, 226, 183)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(255, 244, 229)`）、ダークでは90%暗くした色（`rgb(25, 18, 7)`）です

## `palette.warning.dark`

`main`より暗い色です。既定値は、ライトが`#e65100`（`orange[900]`）、ダークが`#f57c00`（`orange[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="warning"`のButtonと、`color="warning"`のFabに、ポインターを乗せたときの地
- `color="warning"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- ダークのときの、`variant="filled"`で`severity="warning"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

## `palette.warning.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="warning"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。

`variant="filled"`のAlertの文字は、`contrastText`を読みません。CSSテーマ変数を使わないときは`main`から同じ決め方で計算し、使うときは`palette.Alert.warningFilledColor`を読みます。既定値では`contrastText`と同じ色になりますが、`contrastText`を渡してもAlertの文字は変わりません。

渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#ed6c02`と白の比は約3.1で、`3`をわずかに上回るので白になります。ダークの`#ffa726`と白の比は約1.9なので、黒の文字になります。

白との比が約3.1なのは、14pxの文字には足りない値です（WCAG 2.1の通常の文字の基準は4.5）。`contrastThreshold: 4.5`にすると、ライトの`palette.warning.contrastText`は`rgba(0, 0, 0, 0.87)`に変わります。このとき、地に重ねた`rgba(0, 0, 0, 0.87)`の文字との比は約6.0です。同じ指定で、`info`の文字も黒に変わりますが、`error`、`success`、`secondary`は白のままです。

{{demo key-palette-warning/ContrastThreshold}}

```ts
const theme = createTheme({
  palette: {
    contrastThreshold: 4.5,
  },
});
```

`contrastThreshold`はすべての色の`contrastText`の計算に効きます。`warning`だけ文字を黒にしたいときは、`contrastText`を直接渡します。

```ts
const theme = createTheme({
  palette: {
    warning: { main: '#ed6c02', contrastText: 'rgba(0, 0, 0, 0.87)' },
  },
});
```

## 変え方

`createTheme()`の`palette.warning`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

```ts
const theme = createTheme({
  palette: {
    warning: { main: '#f9a825' },
  },
});
```

この例では、`light`が`rgb(250, 185, 80)`、`dark`が`rgb(174, 117, 25)`、`contrastText`が`rgba(0, 0, 0, 0.87)`になります。黄色に近い明るい色は白との比が小さいので、文字は黒になります。

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`orange`を渡すと`main`は`#ff9800`になり、白との比が約2.2なので、`contrastText`は黒になります。

```ts
import { orange } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    warning: orange, // mainはorange[500]
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { warning: { main: '#b45309' } } },
    dark: { palette: { warning: { main: '#fbbf24' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.warning.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`237 108 2`です。`rgba(var(--mui-palette-warning-mainChannel) / 0.12)`のように書くと、期限が近いタスクの行に敷く薄い地の色になります。

### `palette.warning.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`255 152 0`です。

### `palette.warning.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`230 81 0`です。

### `palette.warning.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.warning`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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
