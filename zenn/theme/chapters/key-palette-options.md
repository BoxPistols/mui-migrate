---
title: "テーマのキー：paletteの設定と関数"
---

`palette`には、色のほかに、色の決め方を変える設定と、色を計算する関数が入っています。`mode`はライトとダークのどちらの既定値を使うか、`contrastThreshold`と`tonalOffset`は`main`からほかの色を計算するときの基準、`getContrastText`と`augmentColor`はその計算をする関数です。この章では、この5つのキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys palette.mode palette.contrastThreshold palette.tonalOffset palette.getContrastText palette.augmentColor}}

この5つは、CSSテーマ変数を有効にしても、CSS変数になりません。`mode`、`contrastThreshold`、`tonalOffset`は変数を作らないキーとして除かれ、2つの関数は値が文字や数でないためです。

## `palette.mode`

ライトとダークのどちらの配色かを表す値です。`'light'`か`'dark'`で、既定値は`'light'`です。

`createTheme()`は、この値で次のキーの既定値を選びます。

- `palette.text`、`palette.background`、`palette.divider`、`palette.action`の全部
- `palette.primary`、`secondary`、`error`、`warning`、`info`、`success`の色（渡さなかったとき）。たとえば`primary.main`は、ライトでは`blue[700]`、ダークでは`blue[200]`です

部品のスタイルも、この値を見て書き分けています。v9.6.0では、Alert、Button、ButtonGroup、Chip、CssBaseline、FilledInput、Input、InputBase、LinearProgress、OutlinedInput、PaginationItem、Paper、ScopedCssBaseline、Skeleton、SnackbarContent、StepConnector、StepContent、Switch、TableCellのソースが`palette.mode`を読みます。たとえばOutlinedInputの枠は、ライトで`rgba(0, 0, 0, 0.23)`、ダークで`rgba(255, 255, 255, 0.23)`です。ダークのPaperは、`elevation`に応じて白の半透明の層を重ねます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
  },
});
```

`'light'`と`'dark'`のほかの値を渡すと、開発中に`MUI: The palette mode … is not supported.`と表示され、`text`などの既定値が入りません。

CSSテーマ変数を使うときは、`palette.mode`を直接渡さず、`colorSchemes`に配色を並べます。配色ごとに`mode`が決まり、`theme.palette`には既定の配色（`defaultColorScheme`、ふつうは`light`）のパレットが入ります。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: { light: true, dark: true },
});
```

## `palette.contrastThreshold`

`contrastText`を白にするか黒にするかを決める、コントラスト比のしきい値です。既定値は`3`です。

`palette.getContrastText(background)`は、地の色と白（`#fff`）のコントラスト比を計算します。比がこの値以上なら`#fff`を、足りなければ`rgba(0, 0, 0, 0.87)`を返します。`palette.primary`などで`contrastText`を渡さなかったときは、この計算で決まります。

既定の6つの色も`contrastText`を持たずに作られるので、`contrastThreshold`を変えると、既定の色の文字も変わります。たとえば`contrastThreshold: 4.5`にすると、ライトの`warning.main`（`#ed6c02`、白との比が3.12）と`info.main`（`#0288d1`、比が3.86）の文字が黒になります。`7`にすると、ライトの`primary.main`（`#1976d2`、比が4.61）の文字も黒になります。

次の見本は、同じ地の色について、しきい値ごとに`getContrastText()`が選ぶ文字の色を並べたものです。

{{demo key-palette-options/ContrastThreshold}}

```ts
const theme = createTheme({
  palette: {
    contrastThreshold: 4.5,
  },
});
```

:::message
選ばれた文字の色でも地とのコントラスト比が3に届かないときは、開発中に`MUI: The contrast ratio of … falls below the WCAG recommended absolute minimum contrast ratio of 3:1.`と表示されます。しきい値を上げると、白では足りない地に黒の文字が選ばれますが、黒の文字のほうが見やすいとは限りません。公式のドキュメントも、APCAでのコントラストを確かめるよう勧めています。
:::

## `palette.tonalOffset`

`main`から`light`と`dark`を計算するときの、明るさをずらす量です。既定値は`0.2`です。

`palette.primary`などに`main`だけを渡すと、`light`と`dark`は次のように計算されます。

- `light`は、`main`を`tonalOffset`のぶん白に近づけた色（`lighten(main, 0.2)`）
- `dark`は、`main`を`tonalOffset`の1.5倍のぶん黒に近づけた色（`darken(main, 0.3)`）

`{ light: 0.5, dark: 0.1 }`のように、`light`と`dark`で別の量を渡すこともできます。このとき、`dark`の量は1.5倍になりません。

既定の6つの色は`light`と`dark`を持って作られるので、`tonalOffset`を変えても既定の色は変わりません。変わるのは、`main`だけを渡した色と、`augmentColor()`で作る色です。

{{demo key-palette-options/TonalOffset}}

```ts
const theme = createTheme({
  palette: {
    tonalOffset: { light: 0.4, dark: 0.15 },
    primary: { main: '#1976d2' },
  },
});
```

`light`か`dark`を自分で渡した色は、渡したキーが計算されません。色のオブジェクト（`@mui/material/colors`の`teal`など）を渡したときも、`light`には`300`、`dark`には`700`の段（`secondary`だけは`A200`と`A700`）が使われ、`tonalOffset`は使われません。

## `palette.getContrastText`

地の色を受け取り、その上に置く文字の色を返す関数です。`contrastThreshold`の説明のとおりに、`#fff`か`rgba(0, 0, 0, 0.87)`を返します。

```ts
const theme = createTheme();

theme.palette.getContrastText('#00897b'); // '#fff'
theme.palette.getContrastText('#ffeb3b'); // 'rgba(0, 0, 0, 0.87)'
```

v9.6.0の部品では、次のところに使われます。

- `color="default"`のAppBarの文字。地の`grey.100`（ダークは`grey.900`）から決めます（CSSテーマ変数を使わないとき）
- `color="default"`のFabの文字。地の`grey.300`から決めます（CSSテーマ変数を使わないとき）
- SnackbarContentの文字。地の色から決めます
- `variant="filled"`のAlertの文字。地の`main`から決めます（CSSテーマ変数を使うときは、`palette.Alert.errorFilledColor`などを作るときに使います）

`createTheme()`の`palette`に`getContrastText`を渡すと、`theme.palette.getContrastText`は渡した関数に置き換わり、上の部品はその関数を使います。ただし、`palette.primary.contrastText`などの計算と`augmentColor()`は、置き換える前の関数を使い続けます。

```ts
const theme = createTheme({
  palette: {
    // theme.palette.getContrastTextを呼ぶところだけが、この関数を使う
    getContrastText: (background) => (background === '#f5f5f5' ? '#1c2430' : '#fff'),
  },
});
```

## `palette.augmentColor`

`main`だけの色から、`light`、`dark`、`contrastText`を足した色のオブジェクトを作る関数です。`palette.primary`などの既定の色も、この関数で作られています。計算には、同じテーマの`tonalOffset`と`contrastThreshold`が使われます。

引数は1つのオブジェクトです。

| キー | 意味 |
| --- | --- |
| `color` | 元の色。`{ main: '#00897b' }`のような色か、`teal`のような段を持つ色のオブジェクト |
| `name` | エラーの文に出す名前（省略できる） |
| `mainShade` | `main`が無いときに`main`にする段。既定値は`500` |
| `lightShade` | `light`が無いときに`light`にする段。既定値は`300` |
| `darkShade` | `dark`が無いときに`dark`にする段。既定値は`700` |

`main`も`mainShade`の段も無いときは、`MUI: The color provided to augmentColor(color) is invalid.`というエラーになります。

```ts
const theme = createTheme();

theme.palette.augmentColor({ color: { main: '#00897b' } });
// { main: '#00897b', light: 'rgb(51, 160, 149)', dark: 'rgb(0, 95, 86)', contrastText: '#fff' }
```

独自の色をパレットに足すときに使います。テーマを2回に分けて作り、1回目のテーマの`augmentColor`で色を作ります。TypeScriptでは、`Palette`と`PaletteOptions`に色の名前を足し、使う部品の`color`のpropにも足します。

```tsx
import Button from '@mui/material/Button';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    review: Palette['primary'];
  }
  interface PaletteOptions {
    review?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    review: true;
  }
}

let theme = createTheme({
  palette: { tonalOffset: 0.25 },
});

theme = createTheme(theme, {
  palette: {
    review: theme.palette.augmentColor({ color: { main: '#6a1b9a' }, name: 'review' }),
  },
});

<Button color="review" variant="contained">
  Request review
</Button>;
```

## 型

```ts
type PaletteMode = 'light' | 'dark';

type PaletteTonalOffset = number | { light: number; dark: number };

interface PaletteAugmentColorOptions {
  color: PaletteColorOptions;
  mainShade?: number | string;
  lightShade?: number | string;
  darkShade?: number | string;
  name?: number | string;
}

interface Palette {
  mode: PaletteMode;
  contrastThreshold: number;
  tonalOffset: PaletteTonalOffset;
  getContrastText: (background: string) => string;
  augmentColor: (options: PaletteAugmentColorOptions) => PaletteColor;
  // ほかのキーは省略
}
```

`createTheme()`に渡す`PaletteOptions`には、`mode`、`contrastThreshold`、`tonalOffset`、`getContrastText`があり、どれも省けます。`augmentColor`は`PaletteOptions`にありません。
