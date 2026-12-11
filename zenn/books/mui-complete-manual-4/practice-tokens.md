---
title: "実践：独自の色と値をテーマに足す"
---

Tailwind CSSでは、`@theme`に`--color-brand-500`のような変数を書くと、`bg-brand-500`や`text-brand-500`のクラスが使えるようになります。MUIで同じことをするには、テーマの`palette`に色を足し、TypeScriptの型に色の名前を足し、`color`のpropで使う部品ごとに名前を足します。この章を読むと、`palette.brand`のような独自の色と、角・重なりの順・独自のキーのような独自の値を、型が通る形でテーマに足せるようになります。

## 手続きの全体

独自の色を足して、`<Button color="brand">`と書き、`styled()`の中で`theme.palette.brand.main`を読めるようにするまでの手続きは、次の4つです。

1. `createTheme()`の`palette`（ライトとダークを分けるときは`colorSchemes`の`light`と`dark`）に、`brand`の色のオブジェクトを書く
2. `main`から`light`・`dark`・`contrastText`を作る（`palette.augmentColor()`を使う）
3. TypeScriptの`Palette`と`PaletteOptions`に`brand`を足す
4. `color`のpropで`brand`を選びたい部品ごとに、`ButtonPropsColorOverrides`のような型に`brand`を足す

Tailwind CSSでは1の変数を書くだけでクラスが使えますが、MUIでは2〜4も要ります。2が要るのは、部品が`main`だけでなく`light`・`dark`・`contrastText`も読むためです。3と4は、TypeScriptを使わないプロジェクトでは要りません。

## `palette.brand`を足す

### `augmentColor`で4つの色を作る

既定の`primary`や`error`は、`main`だけを渡しても`light`・`dark`・`contrastText`が計算されます。独自の色は計算されず、渡したオブジェクトがそのまま`palette`に入ります（v9.6.0の`createPalette.js`では、`augmentColor`を通すのは既定の6つの色だけで、ほかのキーは`deepmerge`でそのまま混ぜます）。

そこで、テーマの`palette.augmentColor()`で4つの色を作ってから渡します。公式のドキュメント（https://mui.com/material-ui/customization/palette/#custom-colors ）の手順は、テーマを2回に分けて作る形です。

```tsx
import Button from '@mui/material/Button';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}

// 1回め: tonalOffsetとcontrastThresholdを決める（augmentColorはこの2つで計算する）
const base = createTheme();

// 2回め: 1回めのテーマのaugmentColorで、mainから4つの色を作って足す
export const theme = createTheme(base, {
  palette: {
    brand: base.palette.augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
  },
});

export function SaveButton() {
  return (
    <Button variant="contained" color="brand">
      Save
    </Button>
  );
}
```

`augmentColor`が作る色は次のとおりです。`main`に`#5b3cc4`を渡したときの値を、v9.6.0で出力して確かめました。

| キー | 作り方 | 値 |
| --- | --- | --- |
| `main` | 渡した色 | `#5b3cc4` |
| `light` | `main`を`tonalOffset`（既定値は`0.2`）のぶん明るくする | `rgb(123, 99, 207)` |
| `dark` | `main`を`tonalOffset`の1.5倍のぶん暗くする | `rgb(63, 42, 137)` |
| `contrastText` | `main`と白のコントラスト比が`contrastThreshold`（既定値は`3`）以上なら白 | `#fff` |

計算の決まりは「テーマのキー：paletteの設定と関数」で説明しています。

次の見本は、左が`color="primary"`、右が`color="brand"`です。同じ部品が、足した色で描かれます。

![見本「BrandColor」の画面](/images/mui-complete-manual/book/practice-tokens/BrandColor.png =700x)

:::details BrandColor.tsx（コード、121行）
```tsx:BrandColor.tsx
import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// テーマの型にbrandを足し、colorのpropでbrandを選べる部品にも足す
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Badge' {
  interface BadgePropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Checkbox' {
  interface CheckboxPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Switch' {
  interface SwitchPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/LinearProgress' {
  interface LinearProgressPropsColorOverrides {
    brand: true;
  }
}

// 1回めのテーマのaugmentColorで、mainからlight・dark・contrastTextを作る
const base = createTheme();
const theme = createTheme(base, {
  palette: {
    brand: base.palette.augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
  },
});

const COLORS = ['primary', 'brand'] as const;

// 入れ子のテーマの地と文字の色で囲み、2つの色を左右に並べる箱。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

// 部品を横に並べる行。折り返しと縦の位置はStackのpropsに無いので、ここに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function BrandColor() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {COLORS.map((color) => (
          <Stack key={color} spacing={1.5}>
            <CodeLabel>color=&quot;{color}&quot;</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained" color={color}>
                Save
              </Button>
              <Button variant="outlined" color={color}>
                Cancel
              </Button>
              <Button color={color}>Details</Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1.5} useFlexGap>
              <Chip label="In progress" color={color} />
              <Chip label="Todo" color={color} variant="outlined" />
              <Badge badgeContent={4} color={color}>
                <MailIcon color="action" />
              </Badge>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Checkbox defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Switch defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Notify me' } }} />
            </ControlRow>
            <LinearProgress variant="determinate" value={60} color={color} aria-label="Completed tasks" />
            <Typography color={color}>3 tasks due today</Typography>
          </Stack>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
```
:::

### 部品が読む色のキー

`color`のpropを持つ部品は、`palette`の中で`main`が文字の値になっているものを順に読み、色ごとのスタイルを作ります。部品によっては、`main`のほかに`light`・`dark`・`contrastText`も文字の値で持っている色だけを読みます。足りない色は、`color`に渡しても何のスタイルも当たりません。`augmentColor`で作った色は4つとも持っているので、どの部品でも使えます。

v9.6.0のソースで、部品が求めるキーを確かめた結果です。

| 部品 | `main`のほかに要るキー |
| --- | --- |
| Alert | `standard`と`outlined`は`light`、`filled`は`dark` |
| AppBar | `contrastText` |
| Badge | `contrastText` |
| ButtonGroup | `variant="contained"`の区切りの線は`dark` |
| Chip | 地の色は`contrastText`、押せるものと消せるものは`dark` |
| Fab | `dark`と`contrastText` |
| PaginationItem | `variant="text"`は`dark`と`contrastText`、`variant="outlined"`は`light` |
| Switch | `light` |
| Button、Checkbox、CircularProgress、FilledInput、FormLabel、Icon、IconButton、Input、LinearProgress、Link、OutlinedInput、Radio、Slider、ToggleButton、Typography | `main`だけ |

### ライトとダークの両方に書く

CSSテーマ変数を有効にして、ライトとダークで別の色にするときは、`colorSchemes`の`light`と`dark`のそれぞれの`palette`に書きます。`augmentColor`は、どの配色のテーマから取り出しても同じ計算をします（v9.6.0の`createPalette.js`の`augmentColor`は`mode`を読みません）。既定のテーマから1つ取り出して、両方に使えます。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

// tonalOffsetやcontrastThresholdを変えているときは、同じ値を渡したテーマから取り出す
const { augmentColor } = createTheme().palette;

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        brand: augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
      },
    },
    dark: {
      palette: {
        brand: augmentColor({ color: { main: '#b39ddb' }, name: 'brand' }),
      },
    },
  },
});
```

ダークの`contrastText`は`rgba(0, 0, 0, 0.87)`になります。`#b39ddb`は明るい色なので、白の文字とのコントラスト比が`3`に届かないためです。

次の見本は、同じ部品を、左はライトのテーマ、右はダークのテーマで描いたものです。下の表は、それぞれのテーマの`brand`の4つの値です。

![見本「BrandLightDark」の画面](/images/mui-complete-manual/book/practice-tokens/BrandLightDark.png =700x)

:::details BrandLightDark.tsx（コード、140行）
```tsx:BrandLightDark.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';
import { Fragment } from 'react';

// テーマの型にbrandを足す（同じ宣言は、ほかのデモにもある）
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}

// augmentColorは配色に関係なく同じ計算をするので、1つのテーマの関数を両方に使える
const { augmentColor } = createTheme().palette;

const light = createTheme({
  palette: { mode: 'light', brand: augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }) },
});
const dark = createTheme({
  palette: { mode: 'dark', brand: augmentColor({ color: { main: '#b39ddb' }, name: 'brand' }) },
});

const SHADES = ['light', 'main', 'dark', 'contrastText'] as const;
type Shade = (typeof SHADES)[number];

// 色の値の横に置く四角の1辺
const SWATCH_SIZE = 16;

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地と文字の色で囲む箱。入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

// brandの4つの色の名前と値を、2列に並べる一覧
const ShadeList = styled('dl')(({ theme }) => ({
  margin: 0,
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(0.5),
}));

const ShadeName = styled('dt')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

const ShadeValue = styled('dd')(({ theme }) => ({
  ...theme.typography.caption,
  margin: 0,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  fontFamily: 'monospace',
}));

// 色の見本の四角。地の色は、shadeごとにテーマのpalette.brandから読む。
// shadeは見た目のためだけのpropsなので、divには渡さない
const Swatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  width: SWATCH_SIZE,
  height: SWATCH_SIZE,
  // shape.borderRadiusは数か文字。sxのborderRadius: 0.5と同じ計算にする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.brand[shade] },
  })),
}));

function Column({ theme }: { theme: Theme }) {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={1.5}>
        <CodeLabel>mode: {theme.palette.mode}</CodeLabel>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="brand">
            Save
          </Button>
          <Button variant="outlined" color="brand">
            Cancel
          </Button>
          <Chip label="In progress" color="brand" />
        </Stack>
        <ShadeList>
          {SHADES.map((shade) => (
            <Fragment key={shade}>
              <ShadeName>brand.{shade}</ShadeName>
              <ShadeValue>
                <Swatch shade={shade} />
                {theme.palette.brand[shade]}
              </ShadeValue>
            </Fragment>
          ))}
        </ShadeList>
      </Surface>
    </ThemeProvider>
  );
}

export default function BrandLightDark() {
  return (
    <Columns>
      <Column theme={light} />
      <Column theme={dark} />
    </Columns>
  );
}
```
:::

`dark`の`palette`に`brand`を書かなかったときは、ダークの配色でもライトの値が使われます。v9.6.0で`colorSchemeSelector: 'class'`のテーマを出力すると、ライトの値は`:root, .light`のセレクターに、ダークの値は`.dark`のセレクターに書かれます。`.dark`に`--mui-palette-brand-main`が無いと、`:root`に書かれたライトの値がそのまま効きます。

`createTheme(base, { palette: { brand } })`のように、2つめ以降の引数に`palette`を渡したときは、その色は既定の配色（`defaultColorScheme`、既定値は`light`）にだけ入ります（v9.6.0の`createThemeWithVars.js`）。ダークにも足すときは、上のように`colorSchemes`に書きます。

### CSSテーマ変数がどう作られるか

CSSテーマ変数を有効にしたテーマでは、`palette`の中で値がオブジェクトのキーについて、`main`・`light`・`dark`・`contrastText`があればCSS変数が作られます。独自の色も同じです。`main`などの4つには、赤・緑・青の数を並べた`Channel`の変数も足されます。

| CSS変数 | ライトの値 | ダークの値 |
| --- | --- | --- |
| `--mui-palette-brand-main` | `#5b3cc4` | `#b39ddb` |
| `--mui-palette-brand-light` | `rgb(123, 99, 207)` | `rgb(194, 176, 226)` |
| `--mui-palette-brand-dark` | `rgb(63, 42, 137)` | `rgb(125, 109, 153)` |
| `--mui-palette-brand-contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` |
| `--mui-palette-brand-mainChannel` | `91 60 196` | `179 157 219` |
| `--mui-palette-brand-lightChannel` | `123 99 207` | `194 176 226` |
| `--mui-palette-brand-darkChannel` | `63 42 137` | `125 109 153` |
| `--mui-palette-brand-contrastTextChannel` | `255 255 255` | `0 0 0` |

テーマの`theme.vars.palette.brand.main`は、`'var(--mui-palette-brand-main, #5b3cc4)'`という文字です。`styled()`の中で`(theme.vars ?? theme).palette.brand.main`と書くと、CSSテーマ変数の有無にかかわらず同じ書き方で使えます。

### `sx`で`'brand.main'`と書ける理由

足した色を、部品の`color`のpropのほかで使うときは、書く場所を使い分けます。どの画面でも同じにする見た目はテーマの`styleOverrides`に、1つの画面で繰り返す見た目は`styled()`の部品に書き、色は`theme.palette.brand.main`で読みます。名前を書き違えると型の誤りになります。

```tsx
import { styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

// タスクの件数のラベル。一覧の行ごとに繰り返し使う
export const TaskCount = styled('span')(({ theme }) => ({
  padding: theme.spacing(0.25, 1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.brand.main,
  color: (theme.vars ?? theme).palette.brand.contrastText,
}));
```

1か所だけの調整は、`sx`に`'brand.main'`という名前で書けます。`sx`の`color`・`bgcolor`・`borderColor`は、`@mui/system`の`defaultSxConfig`で`themeKey: 'palette'`を持ちます。書いた文字を点で区切り、`palette`の中をたどって値を探します。CSSテーマ変数を有効にしたテーマでは、先に`theme.vars`の中を探します。

```tsx
import Box from '@mui/material/Box';

export function BrandBox() {
  // CSSテーマ変数なし: background-color: #5b3cc4
  // CSSテーマ変数あり: background-color: var(--mui-palette-brand-main, #5b3cc4)
  return <Box sx={{ bgcolor: 'brand.main', color: 'brand.contrastText' }} />;
}
```

`palette`に`brand`が無いテーマで`'brand.main'`と書くと、値が見つからず、`brand.main`という文字がそのままCSSになります（色にならないので当たりません）。`sx`の文字は型で確かめられないので、名前の書き違いに気をつけてください。同じ指定を2か所以上に書くようになったら、上の`styled()`の形に移します。

### CSSテーマ変数を有効にしたときに、部品ごとに足す色

CSSテーマ変数を有効にしたテーマでは、4つの部品が、`palette`の中の部品ごとの色（`palette.LinearProgress.primaryBg`など）を読みます。これらは既定の色の分しか作られません。LinearProgress・Slider・Switchは6つの色（`primary`・`secondary`・`error`・`warning`・`info`・`success`）、Alertは`severity`に使う4つの色（`error`・`warning`・`info`・`success`）の分です。独自の色では値が無く、次のスタイルが当たりません。

| 部品 | 読むキー | 当たらなくなるところ |
| --- | --- | --- |
| LinearProgress | `palette.LinearProgress.brandBg` | 進み具合のバーの地（まだ進んでいない部分） |
| Slider | `palette.Slider.brandTrack` | `track="inverted"`のときの線 |
| Switch | `palette.Switch.brandDisabledColor` | 押せない状態で入になっているつまみ |
| Alert | `palette.Alert.brandColor`、`brandStandardBg`、`brandIconColor`、`brandFilledBg`、`brandFilledColor` | 文字・地・アイコンの色 |

CSSテーマ変数を使わないテーマでは、これらの部品は`palette.brand`から色を計算するので、足す必要はありません。

足すときは、`colorSchemes`の各配色の`palette`に、既定の色と同じ計算で値を書きます。次の計算は、v9.6.0の`createThemeWithVars.js`が既定の色に使っているものと同じです。

```ts
import { createTheme, darken, lighten, type PaletteColor } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
  interface PaletteLinearProgress {
    brandBg: string;
  }
  interface PaletteSlider {
    brandTrack: string;
  }
  interface PaletteSwitch {
    brandDisabledColor: string;
  }
  interface PaletteAlert {
    brandColor: string;
    brandStandardBg: string;
    brandIconColor: string;
    brandFilledBg: string;
    brandFilledColor: string;
  }
}

const { augmentColor, getContrastText } = createTheme().palette;

const brandLight = augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' });
const brandDark = augmentColor({ color: { main: '#b39ddb' }, name: 'brand' });

// 既定の色と同じ計算で、部品ごとの色を作る
function lightTokens(color: PaletteColor) {
  return {
    LinearProgress: { brandBg: lighten(color.main, 0.62) },
    Slider: { brandTrack: lighten(color.main, 0.62) },
    Switch: { brandDisabledColor: lighten(color.main, 0.62) },
    Alert: {
      brandColor: darken(color.light, 0.6),
      brandStandardBg: lighten(color.light, 0.9),
      brandIconColor: color.main,
      brandFilledBg: color.main,
      brandFilledColor: getContrastText(color.main),
    },
  };
}

function darkTokens(color: PaletteColor) {
  return {
    LinearProgress: { brandBg: darken(color.main, 0.5) },
    Slider: { brandTrack: darken(color.main, 0.5) },
    Switch: { brandDisabledColor: darken(color.main, 0.55) },
    Alert: {
      brandColor: lighten(color.light, 0.6),
      brandStandardBg: darken(color.light, 0.9),
      brandIconColor: color.main,
      brandFilledBg: color.dark,
      brandFilledColor: getContrastText(color.dark),
    },
  };
}

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: { palette: { brand: brandLight, ...lightTokens(brandLight) } },
    dark: { palette: { brand: brandDark, ...darkTokens(brandDark) } },
  },
});
```

`palette.LinearProgress`などは、書いたキーだけが既定の値に混ぜられます。既定の`primaryBg`などは消えません。

## TypeScriptの宣言

### テーマの型

`palette`に足した色は、`Palette`（作られたテーマの型）と`PaletteOptions`（`createTheme()`に渡す型）の両方に足します。`Palette`に足さないと`theme.palette.brand`が型の誤りになり、`PaletteOptions`に足さないと`createTheme()`に渡すところで型の誤りになります。

```ts
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
```

`Palette['primary']`は`PaletteColor`（`light`・`main`・`dark`・`contrastText`）で、`PaletteOptions['primary']`は`PaletteColorOptions`（`main`だけが必須の形か、`50`〜`A700`の段を持つ形）です。

### 部品ごとの宣言

`color`のpropで独自の色を選べるようにするには、部品ごとに`PropsColorOverrides`の型に色の名前を足します。名前は部品ごとに違い、宣言する場所（`declare module`の後ろの文字）も部品ごとに違います。

| `color`のprop | 広げる型 | `declare module` |
| --- | --- | --- |
| Alert | `AlertPropsColorOverrides` | `'@mui/material/Alert'` |
| AppBar | `AppBarPropsColorOverrides` | `'@mui/material/AppBar'` |
| Badge | `BadgePropsColorOverrides` | `'@mui/material/Badge'` |
| Button | `ButtonPropsColorOverrides` | `'@mui/material/Button'` |
| ButtonGroup | `ButtonGroupPropsColorOverrides` | `'@mui/material/ButtonGroup'` |
| Checkbox | `CheckboxPropsColorOverrides` | `'@mui/material/Checkbox'` |
| Chip | `ChipPropsColorOverrides` | `'@mui/material/Chip'` |
| CircularProgress | `CircularProgressPropsColorOverrides` | `'@mui/material/CircularProgress'` |
| Fab | `FabPropsColorOverrides` | `'@mui/material/Fab'` |
| FormControl | `FormControlPropsColorOverrides` | `'@mui/material/FormControl'` |
| FormLabel | `FormLabelPropsColorOverrides` | `'@mui/material/FormLabel'` |
| Icon | `IconPropsColorOverrides` | `'@mui/material/Icon'` |
| IconButton | `IconButtonPropsColorOverrides` | `'@mui/material/IconButton'` |
| InputBase、Input、FilledInput、OutlinedInput | `InputBasePropsColorOverrides` | `'@mui/material/InputBase'` |
| LinearProgress | `LinearProgressPropsColorOverrides` | `'@mui/material/LinearProgress'` |
| Pagination | `PaginationPropsColorOverrides` | `'@mui/material/Pagination'` |
| PaginationItem | `PaginationItemPropsColorOverrides` | `'@mui/material/PaginationItem'` |
| Radio | `RadioPropsColorOverrides` | `'@mui/material/Radio'` |
| Slider | `SliderPropsColorOverrides` | `'@mui/material/Slider'` |
| SvgIcon（`@mui/icons-material`のアイコンを含む） | `SvgIconPropsColorOverrides` | `'@mui/material/SvgIcon'` |
| Switch | `SwitchPropsColorOverrides` | `'@mui/material/Switch'` |
| TextField | `TextFieldPropsColorOverrides` | `'@mui/material/TextField'` |
| ToggleButton | `ToggleButtonPropsColorOverrides` | `'@mui/material/ToggleButton'` |
| ToggleButtonGroup | `ToggleButtonGroupPropsColorOverrides` | `'@mui/material/ToggleButtonGroup'` |
| Typography、Link | `TypographyPropsColorOverrides` | `'@mui/material/Typography'` |

v9.6.0の型には`CardPropsColorOverrides`もありますが、宣言の上に「使われていない」というコメントがあり、Cardに`color`のpropはありません。

Typographyの`color`の型は、色の名前のほかに任意の文字も受け取ります（`string & {}`）。そのため`<Typography color="brand">`は、宣言しなくても型が通ります。色が当たるのは、Typographyのスタイルが`palette`の色ごとに作る`color`の値（`main`を持つ色の名前）と、`textPrimary`・`textSecondary`・`textDisabled`だけです。`color="brand.dark"`のような点つきの値は、型は通りますが色は当たりません。`brand`の`dark`を使うときは、1か所だけなら`sx={{ color: 'brand.dark' }}`と書き、繰り返すなら`styled(Typography)`の中で`theme.palette.brand.dark`を読みます。

### 全部をまとめた宣言

よく使う部品に`brand`を足す宣言をまとめると、次のようになります。プロジェクトに1つ、`theme.d.ts`のような名前のファイルを作って置きます。先頭の`import '@mui/material/styles';`は2つの役割を持ちます。1つは、このファイルをモジュールにすることです。`import`か`export`の文が1つも無いファイルでは、`declare module`がモジュールの拡張でなく新しいモジュールの宣言になり、MUIの型が見えなくなります。もう1つは、拡張する先のモジュールを型の確かめの対象に入れることです。プロジェクトのどのファイルからも読み込まれていないモジュールを拡張すると、TypeScript 5.9では「Invalid module name in augmentation」という誤りになります（この本の確かめで、宣言のファイルだけを型の確かめにかけたときに出ました）。`@mui/material/Button`などは、部品を使うファイルが読み込んでいれば足りますが、まだ使っていない部品の宣言を書くときは、同じように`import '@mui/material/Button';`も書きます。

```ts
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/IconButton' {
  interface IconButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Badge' {
  interface BadgePropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Checkbox' {
  interface CheckboxPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Radio' {
  interface RadioPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Switch' {
  interface SwitchPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/TextField' {
  interface TextFieldPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/LinearProgress' {
  interface LinearProgressPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/CircularProgress' {
  interface CircularProgressPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/SvgIcon' {
  interface SvgIconPropsColorOverrides {
    brand: true;
  }
}
```

## 色の段を持たせる

Tailwind CSSの色は、`brand-50`から`brand-950`までの段で選びます。MUIの色のオブジェクトにも、`50`〜`900`のキーを持たせられます（MUIの`@mui/material/colors`の色は、`50`〜`900`と`A100`・`A200`・`A400`・`A700`を持ちます）。

段を持つオブジェクトを`augmentColor`に渡すと、`main`が無ければ`500`が`main`に、`light`が無ければ`300`が`light`に、`dark`が無ければ`700`が`dark`になります（`augmentColor`の引数の`mainShade`・`lightShade`・`darkShade`の既定値）。段から計算せずに、そのまま使われます。

```ts
import { createTheme, type Color } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    // 段のキーも型で読めるようにする
    brand: Palette['primary'] & Partial<Color>;
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

const BRAND = {
  50: '#f3f0fc',
  100: '#e2dbf8',
  200: '#c6b7f1',
  300: '#a68fe8',
  400: '#8565dc',
  500: '#6a45d0',
  600: '#5b3cc4',
  700: '#4a30a3',
  800: '#3a2680',
  900: '#2b1c5e',
};

const { augmentColor } = createTheme().palette;

export const theme = createTheme({
  palette: {
    // mainを600にする。lightは300、darkは700になる
    brand: augmentColor({ color: { ...BRAND, main: BRAND[600] }, name: 'brand' }),
  },
});

theme.palette.brand[100]; // '#e2dbf8'
```

`styled()`の中では、`theme.palette.brand[100]`のように段を読みます。CSSテーマ変数を有効にしたテーマでは、段ごとに`--mui-palette-brand-100`のような変数も作られ、`theme.vars.palette.brand[100]`は`'var(--mui-palette-brand-100, #e2dbf8)'`という文字になります。段には`Channel`の変数は作られません。1か所だけの調整なら、`sx`に`'brand.100'`のように段の名前をそのまま書けます。

次の見本は、段の色の四角と、段を組み合わせた状態のラベルです。どちらも`styled()`の部品で、段ごと・状態ごとの色を`variants`に並べています。

![見本「BrandShades」の画面](/images/mui-complete-manual/book/practice-tokens/BrandShades.png =700x)

:::details BrandShades.tsx（コード、123行）
```tsx:BrandShades.tsx
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled, type Palette, type Theme } from '@mui/material/styles';

// テーマの型にbrandを足す（同じ宣言は、ほかのデモにもある）
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}

// Tailwind CSSのbrand-50〜brand-900のような段を、palette.brandの50〜900に置く
const BRAND = {
  50: '#f3f0fc',
  100: '#e2dbf8',
  200: '#c6b7f1',
  300: '#a68fe8',
  400: '#8565dc',
  500: '#6a45d0',
  600: '#5b3cc4',
  700: '#4a30a3',
  800: '#3a2680',
  900: '#2b1c5e',
};

// mainが無いときは500がmainに、300がlightに、700がdarkになる。ここではmainを600にする
const { augmentColor } = createTheme().palette;
const theme = createTheme({
  palette: {
    brand: augmentColor({ color: { ...BRAND, main: BRAND[600] }, name: 'brand' }),
  },
});

type Step = keyof typeof BRAND;
// Object.keysは文字を返すので、数に戻してBRANDのキーの型に合わせる
const STEPS = Object.keys(BRAND).map(Number) as Step[];

// ほかのデモと共通の型の宣言（Palette['primary']）には段のキーが無いので、段を読むところで型を足す。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
type BrandWithSteps = Palette['brand'] & Record<Step, string>;
const brandOf = (theme: Theme) => (theme.vars ?? theme).palette.brand as BrandWithSteps;

type Status = 'todo' | 'doing' | 'done' | 'blocked';

// 段の色の四角の高さ
const SWATCH_HEIGHT = 40;

// 入れ子のテーマの地と文字の色で囲む箱
const Surface = styled(Stack)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 10個の段を横に並べる
const ShadeScale = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(10, minmax(0, 1fr))',
  gap: theme.spacing(0.5),
}));

// 段の色の四角。地の色は、段ごとにテーマのpalette.brandから読む。
// stepは見た目のためだけのpropsなので、divには渡さない
const Swatch = styled('div', { shouldForwardProp: (prop) => prop !== 'step' })<{ step: Step }>(({ theme }) => ({
  height: SWATCH_HEIGHT,
  // shape.borderRadiusは数か文字。sxのborderRadius: 0.5と同じ計算にする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
  variants: STEPS.map((step) => ({
    props: { step },
    style: { backgroundColor: brandOf(theme)[step] },
  })),
}));

const StepLabel = styled('div')(({ theme }) => ({
  ...theme.typography.caption,
  marginTop: theme.spacing(0.5),
  fontFamily: 'monospace',
  textAlign: 'center',
}));

// 状態のラベル。地と文字に使う段の組み合わせを、状態ごとにvariantsで決める
const StatusLabel = styled('div', { shouldForwardProp: (prop) => prop !== 'status' })<{ status: Status }>(({ theme }) => {
  const brand = brandOf(theme);
  return {
    ...theme.typography.body2,
    paddingInline: theme.spacing(1),
    paddingBlock: theme.spacing(0.25),
    borderRadius: theme.shape.borderRadius,
    variants: [
      { props: { status: 'todo' }, style: { backgroundColor: brand[50], color: brand[800] } },
      { props: { status: 'doing' }, style: { backgroundColor: brand[100], color: brand[900] } },
      { props: { status: 'done' }, style: { backgroundColor: brand.main, color: brand.contrastText } },
      { props: { status: 'blocked' }, style: { border: '1px solid', borderColor: brand[300], color: brand[700] } },
    ],
  };
});

export default function BrandShades() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <ShadeScale>
          {STEPS.map((step) => (
            <div key={step}>
              <Swatch step={step} />
              <StepLabel>{step}</StepLabel>
            </div>
          ))}
        </ShadeScale>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <StatusLabel status="todo">Todo</StatusLabel>
          <StatusLabel status="doing">In progress</StatusLabel>
          <StatusLabel status="done">Done</StatusLabel>
          <StatusLabel status="blocked">Blocked</StatusLabel>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

見本のコードは、段を読むところで型を足しています（`BrandWithSteps`）。この本の見本は型の宣言を共有していて、ほかの見本の宣言（`Palette['primary']`）に段のキーが無いためです。自分のプロジェクトでは、上の例のように宣言のほうに`Partial<Color>`を足せば、この型は要りません。

`Partial<Color>`の`Color`は`A100`〜`A700`も持つ型です。段を自分で決めた名前だけにしたいときは、`{ 50: string; 100: string; … }`のように型を書きます。

## 無彩色を足す

ボタンやラベルを、色を付けずに灰色で描きたいことがあります。既定のテーマでは、Buttonは`color="inherit"`、Chipは`color="default"`で灰色になりますが、`inherit`のButtonの文字は親の文字の色を、`contained`の地は`palette.grey`の値を使います（ライトは`grey[300]`、ダークは`grey[800]`）。ほかの色と同じ形で使える灰色が欲しいときは、`neutral`のような名前で色を足します。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}

const { augmentColor } = createTheme().palette;

export const theme = createTheme({
  palette: {
    neutral: augmentColor({ color: { main: '#475569' }, name: 'neutral' }),
  },
});
```

次の見本は、左が既定の灰色（Buttonは`color="inherit"`、Chipは`color="default"`）、右が`color="neutral"`です。

![見本「NeutralColor」の画面](/images/mui-complete-manual/book/practice-tokens/NeutralColor.png =700x)

:::details NeutralColor.tsx（コード、88行）
```tsx:NeutralColor.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// テーマの型にneutralを足し、ButtonとChipのcolorでも選べるようにする
declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}

// 無彩色に近い灰色をmainにする。light・dark・contrastTextはaugmentColorが作る
const { augmentColor } = createTheme().palette;
const theme = createTheme({
  palette: {
    neutral: augmentColor({ color: { main: '#475569' }, name: 'neutral' }),
  },
});

const ROWS = [
  { label: 'color="inherit" / default', color: undefined },
  { label: 'color="neutral"', color: 'neutral' as const },
];

// 入れ子のテーマの地と文字の色で囲み、2つの色を左右に並べる箱。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

// 部品を横に並べる行。折り返しと縦の位置はStackのpropsに無いので、ここに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function NeutralColor() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {ROWS.map(({ label, color }) => (
          <Stack key={label} spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained" color={color ?? 'inherit'}>
                Archive
              </Button>
              <Button variant="outlined" color={color ?? 'inherit'}>
                Snooze
              </Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Chip label="Backlog" color={color ?? 'default'} />
              <Chip label="Someday" color={color ?? 'default'} variant="outlined" />
            </ControlRow>
          </Stack>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
```
:::

## 色のほかの値を足す

色のほかにも、テーマに独自の値を足せます。どれも、値を`createTheme()`に書く手続きと、型を広げる手続きの2つです。

### 角の丸み

`shape`には、`borderRadius`のほかのキーを足せます。型は`Shape`と`ShapeOptions`の両方を広げます（「テーマのキー：shape」）。

```tsx
import Box from '@mui/material/Box';
import { createTheme, styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusLg: number;
  }
  interface ShapeOptions {
    borderRadiusLg?: number;
  }
}

export const theme = createTheme({
  shape: { borderRadiusLg: 12 },
});

// 繰り返し使う見た目は、styledの部品でテーマから読む。数はそのままpxになる
export const TaskCard = styled('div')(({ theme }) => ({
  borderRadius: theme.shape.borderRadiusLg,
}));

export function Notice() {
  // 1か所だけの調整はsxで書く。sxのborderRadiusは名前を読み替えず、数は倍にするので、
  // 関数でテーマから読んで単位を付ける
  return <Box sx={(theme) => ({ borderRadius: `${theme.shape.borderRadiusLg}px` })} />;
}
```

`styled()`の中では、`theme.shape.borderRadiusLg`の数がそのままpxの値になります。`sx`の`borderRadius`は、数を`shape.borderRadius`の倍にするだけで、名前を`shape`の中から探しません。v9.6.0で`borderRadius: 'borderRadiusLg'`を出力すると、そのまま`borderRadius: 'borderRadiusLg'`という無効なCSSになります。CSSテーマ変数を有効にしたテーマでは、`--mui-shape-borderRadiusLg`（値は`12px`）が作られ、`theme.vars.shape.borderRadiusLg`は`'var(--mui-shape-borderRadiusLg, 12px)'`です。

### 重なりの順

`zIndex`にキーを足すと、`styled()`の中で`theme.zIndex.taskPanel`と読めます。

```tsx
import { createTheme, styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface ZIndex {
    taskPanel: number;
  }
}

export const theme = createTheme({
  // drawer（1200）より上、modal（1300）より下に置く
  zIndex: { taskPanel: 1250 },
});

export const TaskPanel = styled('aside')(({ theme }) => ({
  position: 'fixed',
  zIndex: theme.zIndex.taskPanel,
}));
```

1か所だけの調整なら、`sx={{ zIndex: 'taskPanel' }}`のように、`sx`の`zIndex`に名前で書けます。`sx`の`zIndex`は`themeKey: 'zIndex'`を持つので、名前が`zIndex`の中から探されます。

`createTheme()`に渡す型の`ZIndexOptions`は`Partial<ZIndex>`なので、`ZIndex`だけを広げれば両方に効きます。既定の値の並びは「テーマのキー：zIndex」にあります。

### 文字のバリアント

`typography`に独自のバリアントを足す手続き（`TypographyVariants`・`TypographyVariantsOptions`・`TypographyPropsVariantOverrides`の3つの型を広げる）は、「テーマのキー：typographyのbutton・caption・overline・inherit」で説明しています。足したバリアントは、`<Typography variant="バリアントの名前">`で使います。Typographyでない要素に当てるときは、`styled()`の中で`...theme.typography.バリアントの名前`と広げます（1か所だけなら、`sx`の`typography: 'バリアントの名前'`でも書けます）。

### 余白の単位

`spacing`は関数で、`palette`のように名前の付いたキーを足して`sx`から使う形ではありません。余白の段を選びたいときは、数の配列を渡して添字で選ぶか、「実践：Tailwindの書き方との対応」の方法で単位を決めます（「テーマのキー：spacing」）。

`spacing`に文字も受け取る関数を渡すと、`theme.spacing('sm')`のように名前で呼べます。v9.6.0の`@mui/system`には、この名前を型に登録するための`SpacingKeyOverrides`があります。ただし型だけの仕組みで、名前を値に直す関数は自分で書きます。`sx`の`p: 'sm'`は`theme.spacing()`を通らず、`padding: sm`のまま出るので、名前で書けるのは`styled()`の中などで`theme.spacing()`を呼ぶところだけです。

### 独自のキー

`palette`や`shape`の外に、`status`のような独自のキーを足すこともできます。型は`Theme`と`ThemeOptions`の両方を広げます。公式のドキュメント（https://mui.com/material-ui/customization/theming/#custom-variables ）の例と同じ形です。

```tsx
import { createTheme, styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    status: {
      overdue: string;
    };
  }
  interface ThemeOptions {
    status?: {
      overdue?: string;
    };
  }
}

export const theme = createTheme({
  status: { overdue: '#c62828' },
});

export const DueDate = styled('span')(({ theme }) => ({
  color: theme.status.overdue,
}));
```

CSSテーマ変数を有効にしたテーマでは、独自のキーにもCSS変数が作られます。v9.6.0で`status: { overdue: '#c62828' }`を渡すと、`--mui-status-overdue`が`:root`に書かれ、`theme.vars.status.overdue`は`'var(--mui-status-overdue, #c62828)'`になります。ただし`theme.vars`の型（`ThemeVars`）には`status`が無いので、TypeScriptでは`theme.status.overdue`を使います。

独自のキーは、上の例のように`styled()`の中で`theme.status.overdue`と読みます。`sx`の名前では読めないので、1か所だけ`sx`で使うときは、`sx={(theme) => ({ color: theme.status.overdue })}`のように関数で書きます。色であれば、`palette`に足すほうが`sx`の名前と部品の`color`の両方で使えます。
