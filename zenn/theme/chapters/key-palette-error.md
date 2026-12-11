---
title: "テーマのキー：palette.error"
---

`palette.error`は、入力の誤りや失敗した操作を示す色です。ほかの色と違い、`color`のpropを指定しなくても、入力欄に`error`を付けると、その枠やラベルや補足の文字がこの色になります。この章では、`palette.error`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.error}}

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

{{colors palette.error.main palette.error.light palette.error.dark palette.error.contrastText}}

## どこに出る色か

### `error`のpropで出るところ

次の見本は、どの部品にも`color`を指定していません。TextFieldの`error`、FormControlの`error`、StepLabelの`error`だけで、赤い部分が`palette.error.main`になります。

この章の見本は、入力欄のラベルを枠の外の上に置くテーマで描いています（設定は「MUIリセット：入力欄のラベルを枠の外に置く」）。そのため、`<TextField label="…" />`と書いたラベルが、入力欄の上に出ます。

{{demo key-palette-error/ErrorFields}}

v9.6.0で、`color`のpropと関係なく`palette.error.main`を読む部品は次のとおりです。どれも、エラーの状態（`Mui-error`のクラスが付いたとき）だけこの色になります。

| 部品 | エラーのときにこの色になるところ |
| --- | --- |
| OutlinedInput（`variant="outlined"`のTextField） | 枠の線 |
| FilledInput（`variant="filled"`のTextField） | 下線（ふだんの細い線と、フォーカス中の太い線の両方） |
| Input（`variant="standard"`のTextField） | 下線（ふだんの細い線と、フォーカス中の太い線の両方） |
| FormLabel（TextFieldのラベル） | ラベルの文字と、必須の印（`*`） |
| FormHelperText（TextFieldの`helperText`） | 補足の文字 |
| FormControlLabel | 必須の印（`*`）。ラベルの文字は変わりません |
| StepLabel | ラベルの文字 |
| StepIcon | アイコン。`error`のときは番号の丸ではなく、警告の三角のアイコンになります |

TextFieldの`error`は、中のFormControlを通して、入力欄、ラベル、補足の文字に同じ状態を伝えます。FormControlLabelには`error`のpropが無いので、上の見本のように`<FormControl error>`で囲みます。

必須の印（`*`）は、ふだんはラベルと同じ色で、エラーのときだけ`palette.error.main`になります。印の色を常に赤くしたいときは、テーマの`components.MuiFormLabel.styleOverrides.asterisk`で指定します。

```ts
const theme = createTheme({
  components: {
    MuiFormLabel: {
      styleOverrides: {
        asterisk: ({ theme }) => ({ color: (theme.vars || theme).palette.error.main }),
      },
    },
  },
});
```

### `color`のpropで出るところ

`color="error"`を指定した部品と、`severity="error"`のAlertにも出ます。

{{demo key-palette-error/ErrorColorProp}}

`color`のpropで`error`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、ToggleButtonGroup、Typographyです。PaginationとTabsでは選べません。

## `palette.error.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#d32f2f`（`red[700]`）、ダークが`#f44336`（`red[500]`）です。

上の表のエラーの状態の色のほかに、次のところに出ます。

- `variant="contained"`で`color="error"`のButton、`color="error"`のChip、Badge、Fabの地の色
- `severity="error"`のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="error"`のAlertの地の色（ライトのとき）

## `palette.error.light`

`main`より明るい色です。既定値は、ライトが`#ef5350`（`red[400]`）、ダークが`#e57373`（`red[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="error"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線は、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(95, 33, 32)`）、ダークでは60%明るくした色（`rgb(244, 199, 199)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(253, 237, 237)`）、ダークでは90%暗くした色（`rgb(22, 11, 11)`）です

## `palette.error.dark`

`main`より暗い色です。既定値は、ライトが`#c62828`（`red[800]`）、ダークが`#d32f2f`（`red[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="error"`のButtonと、`color="error"`のFabに、ポインターを乗せたときの地
- `color="error"`の`filled`のChipのうち、押せるものにポインターを乗せたときとフォーカスしたとき、削除できるものにフォーカスしたときの地
- ダークのときの、`variant="filled"`で`severity="error"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

## `palette.error.contrastText`

`main`の上に置く文字の色です。既定値は、ライトとダークのどちらも`#fff`です。

`color="error"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。

`variant="filled"`のAlertの文字は、`contrastText`を読みません。CSSテーマ変数を使わないときは`main`から同じ決め方で計算し、使うときは`palette.Alert.errorFilledColor`を読みます。既定値では`contrastText`と同じ色になりますが、`contrastText`を渡してもAlertの文字は変わりません。

渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ほかの色はダークで`main`が明るい段になり、文字が黒に変わりますが、`error`のダークの`main`（`#f44336`）は白との比が約3.7で、`3`を上回ります。そのため、`palette.error.contrastText`はダークでも白です。`contrastThreshold: 4.5`にしても、ライトの`#d32f2f`は白との比が約5.0なので白のままです。

## 変え方

`createTheme()`の`palette.error`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色になります。入力欄の枠、ラベル、補足の文字、Alertの色が、まとめて変わります。

次の見本は、テーマを入れ子にしているので、ラベルを枠の外の上に置く設定が届きません。入力欄は、FormControlの中にFormLabelとOutlinedInputとFormHelperTextを並べて、画面のコードで組んでいます。`error`はFormControlに付けます。

{{demo key-palette-error/CustomError}}

```ts
const theme = createTheme({
  palette: {
    error: { main: '#b3261e' },
  },
});
```

この例では、`light`が`rgb(194, 81, 75)`、`dark`が`rgb(125, 26, 21)`、`contrastText`が`#fff`になります。

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`red`を渡すと`main`は`#f44336`になり、既定のライトの`#d32f2f`（`red[700]`）より明るくなります。

```ts
import { red } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    error: red, // mainはred[500]
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { error: { main: '#b3261e' } } },
    dark: { palette: { error: { main: '#f2b8b5' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.error.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`211 47 47`です。`rgba(var(--mui-palette-error-mainChannel) / 0.08)`のように書くと、エラーの行に敷く薄い地の色になります。

### `palette.error.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`239 83 80`です。

### `palette.error.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`198 40 40`です。

### `palette.error.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.error`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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
