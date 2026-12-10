---
title: "テーマのキー：paletteの設定と関数"
---

`palette`には、色のほかに、色の決め方を変える設定と、色を計算する関数が入っています。`mode`はライトとダークのどちらの既定値を使うか、`contrastThreshold`と`tonalOffset`は`main`からほかの色を計算するときの基準、`getContrastText`と`augmentColor`はその計算をする関数です。この章では、この5つのキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.mode` | `light` | `dark` | なし |
| `palette.contrastThreshold` | `3` | ライトと同じ | なし |
| `palette.tonalOffset` | `0.2` | ライトと同じ | なし |
| `palette.getContrastText` | 関数 | 関数 | なし |
| `palette.augmentColor` | 関数 | 関数 | なし |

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

```html-embed
<div class="mui-demo"><div class="x0"><div><h6 class="x1">contrastThreshold: 3</h6><div class="x2"><div class="x3">#1976d2<br>4.61</div><div class="x4">#ed6c02<br>3.12</div><div class="x5">#2e7d32<br>5.12</div><div class="x6">#9c27b0<br>6.29</div><div class="x7">#0288d1<br>3.86</div><div class="x8">#00897b<br>4.32</div></div></div><div><h6 class="x1">contrastThreshold: 4.5</h6><div class="x2"><div class="x3">#1976d2<br>4.61</div><div class="x9">#ed6c02<br>3.12</div><div class="x5">#2e7d32<br>5.12</div><div class="x6">#9c27b0<br>6.29</div><div class="xa">#0288d1<br>3.86</div><div class="xb">#00897b<br>4.32</div></div></div><div><h6 class="x1">contrastThreshold: 7</h6><div class="x2"><div class="xc">#1976d2<br>4.61</div><div class="x9">#ed6c02<br>3.12</div><div class="xd">#2e7d32<br>5.12</div><div class="xe">#9c27b0<br>6.29</div><div class="xa">#0288d1<br>3.86</div><div class="xb">#00897b<br>4.32</div></div></div><p class="xf">The second line is the contrast ratio against white.</p></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2{display:flex}.x0{flex-direction:column;width:100%;max-width:560px}.x2{flex-direction:row;gap:var(--mui-spacing);flex-wrap:wrap}.x1,.xf{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x1{font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;margin-bottom:var(--mui-spacing)}.xf{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.x3,.xc,.x4,.x9,.x5,.xd,.x6,.xe,.x7,.xa,.x8,.xb{width:84px;padding-left:var(--mui-spacing);padding-right:var(--mui-spacing);padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing);border-radius:var(--mui-shape-borderRadius);font-size:13px;line-height:1.4}.x3,.xc{background-color:#1976d2}.x3{color:#fff}.xc{color:rgba(0,0,0,0.87)}.x4,.x9{background-color:#ed6c02}.x4{color:#fff}.x9{color:rgba(0,0,0,0.87)}.x5,.xd{background-color:#2e7d32}.x5{color:#fff}.xd{color:rgba(0,0,0,0.87)}.x6,.xe{background-color:#9c27b0}.x6{color:#fff}.xe{color:rgba(0,0,0,0.87)}.x7,.xa{background-color:#0288d1}.x7{color:#fff}.xa{color:rgba(0,0,0,0.87)}.x8,.xb{background-color:#00897b}.x8{color:#fff}.xb{color:rgba(0,0,0,0.87)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

```tsx:ContrastThreshold.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, getContrastRatio } from '@mui/material/styles';

// しきい値だけを変えたテーマを3つ作り、同じ地の色でgetContrastText()の答えを比べる
const THRESHOLDS = [3, 4.5, 7];
const THEMES = THRESHOLDS.map((contrastThreshold) => createTheme({ palette: { contrastThreshold } }));
const BACKGROUNDS = ['#1976d2', '#ed6c02', '#2e7d32', '#9c27b0', '#0288d1', '#00897b'];

export default function ContrastThreshold() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {THEMES.map((theme, index) => (
        <Box key={THRESHOLDS[index]}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            contrastThreshold: {THRESHOLDS[index]}
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {BACKGROUNDS.map((background) => (
              <Box
                key={background}
                sx={{
                  width: 84,
                  px: 1,
                  py: 1,
                  borderRadius: 1,
                  fontSize: 13,
                  lineHeight: 1.4,
                  bgcolor: background,
                  color: theme.palette.getContrastText(background),
                }}
              >
                {background}
                <br />
                {getContrastRatio(background, '#fff').toFixed(2)}
              </Box>
            ))}
          </Stack>
        </Box>
      ))}
      <Typography variant="body2" color="textSecondary">
        The second line is the contrast ratio against white.
      </Typography>
    </Stack>
  );
}
```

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

```html-embed
<div class="mui-demo"><div class="x0"><div><h6 class="x1">tonalOffset: 0.1</h6><div class="x2"><div class="x3">light<br>rgb(48, 131, 214)</div><div class="x4">main<br>#1976d2</div><div class="x5">dark<br>rgb(21, 100, 178)</div></div></div><div><h6 class="x1">tonalOffset: 0.2</h6><div class="x2"><div class="x6">light<br>rgb(71, 145, 219)</div><div class="x4">main<br>#1976d2</div><div class="x7">dark<br>rgb(17, 82, 147)</div></div></div><div><h6 class="x1">tonalOffset: 0.4</h6><div class="x2"><div class="x8">light<br>rgb(117, 172, 228)</div><div class="x4">main<br>#1976d2</div><div class="x9">dark<br>rgb(9, 47, 83)</div></div></div><div><h6 class="x1">tonalOffset: {"light":0.5,"dark":0.1}</h6><div class="x2"><div class="xa">light<br>rgb(140, 186, 232)</div><div class="x4">main<br>#1976d2</div><div class="xb">dark<br>rgb(22, 106, 189)</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2{display:flex}.x0{flex-direction:column;width:100%;max-width:560px}.x2{flex-direction:row;gap:var(--mui-spacing);flex-wrap:wrap}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;margin-bottom:var(--mui-spacing)}.x3,.x4,.x5,.x6,.x7,.x8,.x9,.xa,.xb{width:150px;padding-left:calc(1.5 * var(--mui-spacing));padding-right:calc(1.5 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing);border-radius:var(--mui-shape-borderRadius);font-size:13px;line-height:1.4}.x3{background-color:rgb(48,131,214);color:#fff}.x4{background-color:#1976d2;color:#fff}.x5{background-color:rgb(21,100,178);color:#fff}.x6{background-color:rgb(71,145,219);color:#fff}.x7{background-color:rgb(17,82,147);color:#fff}.x8{background-color:rgb(117,172,228);color:rgba(0,0,0,0.87)}.x9{background-color:rgb(9,47,83);color:#fff}.xa{background-color:rgb(140,186,232);color:rgba(0,0,0,0.87)}.xb{background-color:rgb(22,106,189);color:#fff}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

```tsx:TonalOffset.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';
import type { Palette } from '@mui/material/styles';

// mainだけを渡し、lightとdarkをtonalOffsetから計算させる
const OFFSETS: Palette['tonalOffset'][] = [0.1, 0.2, 0.4, { light: 0.5, dark: 0.1 }];
const SHADES = ['light', 'main', 'dark'] as const;

export default function TonalOffset() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {OFFSETS.map((tonalOffset) => {
        const { palette } = createTheme({ palette: { tonalOffset, primary: { main: '#1976d2' } } });
        const { primary } = palette;
        const label = typeof tonalOffset === 'number' ? String(tonalOffset) : JSON.stringify(tonalOffset);
        return (
          <Box key={label}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              tonalOffset: {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              {SHADES.map((shade) => (
                <Box
                  key={shade}
                  sx={{
                    width: 150,
                    px: 1.5,
                    py: 1,
                    borderRadius: 1,
                    fontSize: 13,
                    lineHeight: 1.4,
                    bgcolor: primary[shade],
                    // 明るくしたlightでも読めるように、文字の色は地ごとに決める
                    color: palette.getContrastText(primary[shade]),
                  }}
                >
                  {shade}
                  <br />
                  {primary[shade]}
                </Box>
              ))}
            </Stack>
          </Box>
        );
      })}
    </Stack>
  );
}
```

```ts
const theme = createTheme({
  palette: {
    tonalOffset: { light: 0.4, dark: 0.15 },
    primary: { main: '#1976d2' },
  },
});
```

`light`か`dark`を自分で渡した色は、渡したキーが計算されません。色のオブジェクト（`@mui/material/colors`の`teal`など）を渡したときも、`light`には`300`、`dark`には`700`の段が使われ、`tonalOffset`は使われません。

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
