---
title: "テーマのキー：mixins・direction・components"
---

この章では3つのキーを説明します。`mixins`は、いくつかの部品で同じスタイルを使うために置いておくスタイルのまとまりです。`direction`は、文字を左から右に書くか、右から左に書くかを決めます。`components`は、部品ごとに、propsの既定値やスタイルの上書きを書く場所です。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `mixins.toolbar.minHeight` | `56` | ライトと同じ | なし |
| `mixins.toolbar.@media (min-width:0px).@media (orientation: landscape).minHeight` | `48` | ライトと同じ | なし |
| `mixins.toolbar.@media (min-width:600px).minHeight` | `64` | ライトと同じ | なし |
| `direction` | `ltr` | ライトと同じ | なし |

既定値はライトとダークで同じです。`components`は既定では空のオブジェクト（`{}`）なので、上の表には出ません。

## `mixins.toolbar`

`mixins.toolbar`は、Toolbarの最小の高さを決めるスタイルです。既定値は次のオブジェクトです。

```js
{
  minHeight: 56,
  '@media (min-width:0px)': {
    '@media (orientation: landscape)': { minHeight: 48 },
  },
  '@media (min-width:600px)': { minHeight: 64 },
}
```

メディアクエリのキーは、`theme.breakpoints.up('xs')`と`theme.breakpoints.up('sm')`で作られています。`breakpoints.values`を変えると、キーの幅も変わります。

v9.6.0の部品で`mixins.toolbar`を読むのは、`variant="regular"`（既定）のToolbarだけです。`variant="dense"`のToolbarは、この値を使わず、最小の高さが48pxです。AppBarの高さは、中に置いたToolbarの高さで決まります。

次の見本は、`regular`と`dense`のToolbarです。見本は幅700pxで描いているので、`regular`は64pxです。

```html-embed
<div class="mui-demo"><div class="x1"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x2"><p class="x3">Tasks (regular)</p></div></header><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x4"><p class="x3">Tasks (dense)</p></div></header></div></div><style>:root{--mui-spacing:8px;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;flex-direction:column}.x2,.x4{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing))}.x2{min-height:56px}.x4{min-height:48px}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x2{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x2{min-height:48px}}}@media (min-width:600px){.x2{min-height:64px}}@media (min-width:600px){.x4{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}</style>
```

```tsx:ToolbarHeights.tsx
import AppBar from '@mui/material/AppBar';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

// regularのToolbarはtheme.mixins.toolbarの高さになる。denseは48pxで固定
export default function ToolbarHeights() {
  return (
    <Stack spacing={2}>
      <AppBar position="static">
        <Toolbar>
          <Typography>Tasks (regular)</Typography>
        </Toolbar>
      </AppBar>
      <AppBar position="static">
        <Toolbar variant="dense">
          <Typography>Tasks (dense)</Typography>
        </Toolbar>
      </AppBar>
    </Stack>
  );
}
```

### `mixins.toolbar.minHeight`

既定値は`56`です。いちばん狭い幅で、縦向きの画面のときのToolbarの最小の高さです。

### `mixins.toolbar.@media (min-width:0px).@media (orientation: landscape).minHeight`

既定値は`48`です。幅600px未満の画面を横向きにしたときのToolbarの最小の高さです。キーは`@media (min-width:0px)`の中に`@media (orientation: landscape)`を入れた形で、幅の条件と向きの条件の両方に当てはまるときに当たります。

### `mixins.toolbar.@media (min-width:600px).minHeight`

既定値は`64`です。幅600px以上の画面でのToolbarの最小の高さです。CSSの中で後ろに書かれるので、600px以上では向きにかかわらず64pxになります。

### 固定したAppBarの下に余白を作る

`position="fixed"`のAppBarは、ページの流れから外れて、下の内容に重なります。AppBarと同じ高さの余白を作るには、`mixins.toolbar`をそのまま使います。

```tsx
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { styled } from '@mui/material/styles';

// AppBarと同じ高さの空の箱
const ToolbarOffset = styled('div')(({ theme }) => theme.mixins.toolbar);

<>
  <AppBar position="fixed">
    <Toolbar>Tasks</Toolbar>
  </AppBar>
  <ToolbarOffset />
  {/* タスクの一覧 */}
</>;
```

中身の無い`<Toolbar />`を置いても、同じ高さの余白になります。

### 変え方

`createTheme()`の`mixins.toolbar`に渡したオブジェクトは、既定の`toolbar`を丸ごと置き換えます。`minHeight`だけを渡すと、メディアクエリの2つのキーは無くなり、どの幅でもその高さになります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  mixins: {
    toolbar: { minHeight: 48 },
  },
});

theme.mixins.toolbar; // { minHeight: 48 }
```

幅ごとの高さを残したいときは、メディアクエリのキーも書きます。

```ts
import { createTheme } from '@mui/material/styles';

const base = createTheme();

const theme = createTheme({
  mixins: {
    toolbar: {
      minHeight: 48,
      [base.breakpoints.up('sm')]: { minHeight: 56 },
    },
  },
});
```

`mixins`には、自分のスタイルのまとまりを足すこともできます。型を使うときは、`Mixins`と`MixinsOptions`の型を広げます。

```ts
import { createTheme } from '@mui/material/styles';
import type { CSSProperties } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Mixins {
    taskCard: CSSProperties;
  }
  interface MixinsOptions {
    taskCard?: CSSProperties;
  }
}

const theme = createTheme({
  mixins: {
    taskCard: { padding: 16, borderRadius: 8 },
  },
});
```

`mixins`のキーは、CSSテーマ変数にはなりません。

## `direction`

文字の向きです。既定値は`'ltr'`（左から右）で、`'rtl'`（右から左）にできます。

`ThemeProvider`は、テーマの`direction`が`'rtl'`かどうかを読んで、中の部品に伝えます。部品は`useRtl()`でこれを受け取り、向きによって変わる処理を切り替えます。v9.6.0でこれを使う部品は、Drawer、Menu、PaginationItem、Popper、Rating、Slider、Stepper、Tabs、TabScrollButton、TablePaginationActions、ToggleButtonGroup、LinearProgressです。たとえば、Drawerの`anchor="left"`は右から出るようになり、Sliderは右端が最小の値になります。

`direction: 'rtl'`だけでは、ページ全体は右から左になりません。公式のRight-to-leftのページは、次の3つをそろえるように書いています。

1. `<html dir="rtl">`のように、HTMLに`dir`を付ける
2. テーマに`direction: 'rtl'`を書く
3. `@mui/stylis-plugin-rtl`をEmotionのキャッシュに入れ、`margin-left`などのCSSを左右入れ替える

```tsx
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { prefixer } from 'stylis';

const theme = createTheme({ direction: 'rtl' });

const cacheRtl = createCache({
  key: 'muirtl',
  // stylisPluginsを渡すと、Emotionが既定で入れるprefixerが外れるので、自分で並べる
  stylisPlugins: [prefixer, rtlPlugin],
});

export default function App() {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <div dir="rtl">{/* タスクの一覧 */}</div>
      </ThemeProvider>
    </CacheProvider>
  );
}
```

`direction`はCSSテーマ変数にはなりません。

## `components`

`components`は部品ごとの設定を書く場所です。既定値は空のオブジェクト（`{}`）で、何も書かなければ部品は既定の見た目と挙動になります。キーは`Mui`に部品の名前を付けたもの（`MuiButton`、`MuiChip`など）で、その下に次の3つを書けます。

| キー | 書くもの |
| --- | --- |
| `defaultProps` | propsの既定値。部品に直接渡したpropsのほうが優先される |
| `styleOverrides` | スロット（`root`、`label`など）ごとのスタイル。部品のスタイルの後ろに足される |
| `variants` | propsの組み合わせと、そのときに当てるスタイルの組の配列 |

`defaultProps`は部品の中の`useDefaultProps`が、`styleOverrides`と`variants`は`styled()`で作られた部品のスタイルが、`theme.components[部品の名前]`から読みます。

次の見本の左右は、同じJSXを、`components`の違う2つのテーマで描いたものです。右のテーマでは、Buttonの`variant`の既定値を`contained`にし、文字を大文字にしないようにしています。Chipは`size`の既定値を`small`にし、`variant="outlined"`のときだけ枠を点線にしています。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><code class="x4">components: {} (default)</code><div class="x5"><span class="x0" role="button" style="text-align: center;">Add task</span><div class="x6"><span class="x7">Open</span></div><div class="x8"><span class="x9">Done</span></div></div></div><div class="x3"><code class="x4">components: { MuiButton, MuiChip }</code><div class="x5"><span class="x1" role="button" style="text-align: center;">Add task</span><div class="xa"><span class="xb">Open</span></div><div class="xc"><span class="xd">Done</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-textColor:#1976d2;--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em}.x0{text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x1{min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:none;text-transform:none}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x5{display:flex;flex-direction:row}.x2{gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.x5{gap:8px;flex-wrap:wrap;align-items:center}.x3{width:300px;max-width:100%;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:12px;font-family:monospace;font-size:13px}.x6,.x8,.xa,.xc{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x8{background-color:transparent;border:1px solid #bdbdbd}.xa,.xc{height:24px}.xa{font-weight:600}.xc{background-color:transparent;border:1px solid #bdbdbd;font-weight:600;border-style:dashed}.x7,.x9,.xd,.xb{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x9,.xd{padding-left:11px;padding-right:11px}.xd{padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}.xb{padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details ComponentsKey.tsx（コード、74行）
```tsx:ComponentsKey.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// componentsに、部品ごとのpropsの既定値・スタイル・条件つきのスタイルを書く
const custom = createTheme({
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: {
          fontWeight: 600,
          variants: [{ props: { variant: 'outlined' }, style: { borderStyle: 'dashed' } }],
        },
      },
    },
  },
});

const THEMES = [
  { label: 'components: {} (default)', theme: createTheme() },
  { label: 'components: { MuiButton, MuiChip }', theme: custom },
];

const SURFACE_WIDTH = 300;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  width: SURFACE_WIDTH,
  maxWidth: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// テーマの設定は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const ThemeLabel = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  fontSize: 13,
})) as typeof Typography;

const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function ComponentsKey() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel component="code">{label}</ThemeLabel>
            {/* どちらも同じJSX。違いはテーマのcomponentsだけ */}
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button>Add task</Button>
              <Chip label="Open" />
              <Chip label="Done" variant="outlined" />
            </ControlRow>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: {
          fontWeight: 600,
          variants: [{ props: { variant: 'outlined' }, style: { borderStyle: 'dashed' } }],
        },
      },
    },
  },
});
```

`styleOverrides`には、テーマを受け取る関数も書けます。テーマの値を使うときは、この形にします。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: theme.shape.borderRadius,
        }),
      },
    },
  },
});
```

`components`の直下には、部品の名前のほかに`mergeClassNameAndStyle`（既定は`false`）を書けます。`true`にすると、`defaultProps`に書いた`className`と`style`を、部品に渡した`className`と`style`で置き換えずに、合わせて使います。

## 型

```ts
interface Mixins {
  toolbar: CSSProperties;
}

interface MixinsOptions extends Partial<Mixins> {}

type Direction = 'ltr' | 'rtl';

interface Components<Theme = unknown> {
  mergeClassNameAndStyle?: boolean | undefined;
  MuiButton?: {
    defaultProps?: ComponentsProps['MuiButton'] | undefined;
    styleOverrides?: ComponentsOverrides<Theme>['MuiButton'] | undefined;
    variants?: ComponentsVariants<Theme>['MuiButton'] | undefined;
  } | undefined;
  // MuiAlert から MuiZoom まで、部品ごとに同じ形のキーが続く
}
```
