---
title: "カスタマイズ：ダークモード"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Dark mode](https://mui.com/material-ui/customization/dark-mode/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ダークモード（Dark mode）

Material UIには、ライト（既定）とダークの2つのパレットのモードがあります。

:::message
【この本の注釈】このページの要点
- 常にダークにするなら`palette.mode: 'dark'`、利用者の設定に合わせるなら`colorSchemes: { dark: true }`を使います
- モードの読み取りと切り替えは`useColorScheme`フックで行い、最初のレンダーでは`mode`が`undefined`になります
- 利用者の選択は既定で`localStorage`に保存され、`storageManager` propで保存先を替えたり保存をやめたりできます
- モードごとのスタイルは`theme.palette.mode`で分けず、`theme.applyStyles()`で書きます
- サーバーサイドレンダリングでのちらつきは、CSS変数と`InitColorSchemeScript`コンポーネントで防ぎます
:::

:::message
[Material UIのテーマのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-theming)を使うと、AIのコーディングアシスタントに、ダークモード、配色、SSRでの振る舞いについての情報を一通り渡せます。
:::

## ダークモードだけにする（Dark mode only）

`createTheme()`ヘルパーに`mode: 'dark'`を加えると、利用者の設定にかかわらず、アプリケーションがダークのテーマを既定で使うようにできます。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

export default function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <main>This app is using the dark mode</main>
    </ThemeProvider>
  );
}
```

`createTheme()`ヘルパーに`mode: 'dark'`を加えると、次のデモのように、パレットのいくつかの値が変わります。

デモ「DarkTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/dark-mode/#dark-mode-only)）

:::details DarkTheme.js（コード、114行）
```jsx:DarkTheme.js
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { styled, ThemeProvider, useTheme, createTheme } from '@mui/material/styles';

const Root = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.primary,
  padding: theme.spacing(2),
  borderRadius: 4,
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(3),
  },
}));

const Color = styled(Grid)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  '& div:first-of-type': {
    width: theme.spacing(5),
    height: theme.spacing(5),
    flexShrink: 0,
    marginRight: theme.spacing(1.5),
    borderRadius: theme.shape.borderRadius,
  },
}));

function Demo() {
  const theme = useTheme();

  const item = (color, name, expanded = false, border = false) => (
    <Color size={{ xs: 12, sm: 6, md: expanded ? 8 : 4 }}>
      <div
        style={{
          backgroundColor: color,
          border: border ? `1px solid ${theme.palette.divider}` : undefined,
        }}
      />
      <div>
        <Typography variant="body2">{name}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {color}
        </Typography>
      </div>
    </Color>
  );

  return (
    <Root>
      <Typography gutterBottom sx={{ mb: 1.5 }}>
        Typography
      </Typography>
      <Grid container spacing={1}>
        {item(theme.palette.text.primary, 'palette.text.primary')}
        {item(theme.palette.text.secondary, 'palette.text.secondary')}
        {item(theme.palette.text.disabled, 'palette.text.disabled')}
      </Grid>
      <Typography gutterBottom sx={{ mt: 4, mb: 1.5 }}>
        Buttons
      </Typography>
      <Grid container spacing={1}>
        {item(theme.palette.action.active, 'palette.action.active')}
        {item(theme.palette.action.hover, 'palette.action.hover')}
        {item(theme.palette.action.selected, 'palette.action.selected')}
        {item(theme.palette.action.disabled, 'palette.action.disabled')}
        {item(
          theme.palette.action.disabledBackground,
          'palette.action.disabledBackground',
          true,
        )}
      </Grid>
      <Typography gutterBottom sx={{ mt: 4, mb: 1.5 }}>
        Background
      </Typography>
      <Grid container spacing={1}>
        {item(
          theme.palette.background.default,
          'palette.background.default',
          false,
          true,
        )}
        {item(
          theme.palette.background.paper,
          'palette.background.paper',
          false,
          true,
        )}
      </Grid>
      <Typography gutterBottom sx={{ mt: 4, mb: 1.5 }}>
        Divider
      </Typography>
      <Grid container spacing={1}>
        {item(theme.palette.divider, 'palette.divider')}
      </Grid>
    </Root>
  );
}

const darkTheme = createTheme({
  palette: {
    // Switching the dark mode on is a single property value change.
    mode: 'dark',
  },
});

export default function DarkTheme() {
  return (
    <Box sx={{ width: '100%' }}>
      <ThemeProvider theme={darkTheme}>
        <Demo />
      </ThemeProvider>
    </Box>
  );
}
```
:::

`<ThemeProvider>`コンポーネントの中に`<CssBaseline />`を加えると、アプリの背景もダークモードになります。

:::message alert
この方法でダークモードを設定できるのは、[既定のパレット](https://mui.com/material-ui/customization/default-theme/)を使っている場合だけです。独自のパレットを使っている場合は、`mode`に合った値を持たせてください。その方法は次の節で説明します。
:::

### ダークのパレットを上書きする（Overriding the dark palette）

既定のパレットを上書きするには、16進数、RGB、HSLのいずれかの形式で独自の色を書いた[パレットのオブジェクト](https://mui.com/material-ui/customization/palette/#default-colors)を渡します。

```jsx
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#ff5252',
    },
  },
});
```

パレットの構造について詳しくは、[パレットのドキュメント](https://mui.com/material-ui/customization/palette/)を見てください。

## システムの設定（System preference）

利用者の中には、オペレーティングシステムで、システム全体または個々のユーザーエージェントごとに、ライトかダークのモードを設定している人がいます。次の節では、これらの設定をアプリのテーマに当てる方法を説明します。

### 組み込みの対応（Built-in support）

複数の配色を持つアプリケーションを作るには、`colorSchemes`のノードを使います。組み込みの配色は`light`と`dark`で、値を`true`にすると有効になります。

ライトの配色は既定で有効なので、ダークの配色だけを設定すれば足ります。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  colorSchemes: {
    dark: true,
  },
});

function App() {
  return <ThemeProvider theme={theme}>...</ThemeProvider>;
}
```

`colorSchemes`を渡すと、次の機能が有効になります。

- 利用者の設定に基づいて、ライトとダークの配色を自動で切り替えます
- ウィンドウのタブの間で同期します。1つのタブで配色を変えると、ほかのすべてのタブにも当たります
- 配色が変わるときに[トランジションを無効にする](#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%92%E7%84%A1%E5%8A%B9%E3%81%AB%E3%81%99%E3%82%8B%EF%BC%88disable-transitions%EF%BC%89)ことを選べます

:::message
`colorSchemes`のAPIは、以前からある機能の限られた`palette`のAPIを強化したものです。上に挙げた機能は`colorSchemes`のAPIでしか使えないため、`palette`のAPIよりも`colorSchemes`のAPIを使うことを勧めます。`colorSchemes`と`palette`の両方を渡すと、`palette`が優先されます。
:::

:::message
【この本の注釈】補足：`palette`が上書きするのは、既定の配色（`palette.mode`と同じ側。指定が無ければライト）だけです。もう一方の配色には、`colorSchemes`に書いた値がそのまま使われます（根拠：MUI v9.6.0の`createTheme()`が返す`colorSchemes`の値）。
:::

:::message
システムの設定の機能を試すには、[CSSのメディア機能`prefers-color-scheme`をエミュレートする](https://developer.chrome.com/docs/devtools/rendering/emulate-css#emulate_css_media_feature_prefers-color-scheme)ガイドに従ってください。
:::

### メディアのprefers-color-schemeを参照する（Accessing media prefers-color-scheme）

この設定は、[`useMediaQuery`](https://mui.com/material-ui/react-use-media-query/)フックと[`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme)のメディアクエリーで使えます。

次のデモは、利用者のOSやブラウザの設定にある好みを確かめる方法を示します。

```jsx
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

function App() {
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  return <div>prefersDarkMode: {prefersDarkMode.toString()}</div>;
}
```

## 色のモードを切り替える（Toggling color mode）

[組み込みの対応](#%E7%B5%84%E3%81%BF%E8%BE%BC%E3%81%BF%E3%81%AE%E5%AF%BE%E5%BF%9C%EF%BC%88built-in-support%EF%BC%89)で利用者がモードを切り替えられるようにするには、`useColorScheme`フックを使ってモードを読み取り、更新します。

:::message
最初のレンダーでは`mode`は常に`undefined`になります。次のデモのようにこの場合を扱ってください。扱わないと、ハイドレーションの不一致のエラーが起きることがあります。
:::

デモ「ToggleColorMode」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/dark-mode/#toggling-color-mode)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="x2" id="demo-theme-toggle">Theme</label><div class="x3" role="radiogroup" aria-labelledby="demo-theme-toggle"><label class="x4"><span class="x5"><input class="x6" type="radio" style=""><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xa">System</span></label><label class="x4"><span class="Mui-checked x5"><input class="x6" type="radio" checked="" style=""><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xa">Light</span></label><label class="x4"><span class="x5"><input class="x6" type="radio" style=""><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xa">Dark</span></label></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3{display:flex}.x0{width:100%;align-items:center;justify-content:center;background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;padding:24px;min-height:56px}.x3{flex-direction:column;flex-wrap:wrap;flex-direction:row}.x1,.x4,.x5{display:inline-flex}.x1{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x4,.x5{align-items:center}.x4{vertical-align:middle;margin-left:-11px;margin-right:16px}.x5{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x2{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.x6{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x7{position:relative;display:flex}.x8,.x9,.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{transform:scale(1)}.x9,.xb{left:0;position:absolute;transform:scale(0)}.xb{transform:scale(1)}.xa{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-checked{color:#1976d2}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <MyApp />
</ThemeProvider>
```

:::details ToggleColorMode.tsx（コードの全体、60行）
```tsx:ToggleColorMode.tsx
import Box from '@mui/material/Box';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import { ThemeProvider, createTheme, useColorScheme } from '@mui/material/styles';

function MyApp() {
  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }
  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        color: 'text.primary',
        borderRadius: 1,
        p: 3,
        minHeight: '56px',
      }}
    >
      <FormControl>
        <FormLabel id="demo-theme-toggle">Theme</FormLabel>
        <RadioGroup
          aria-labelledby="demo-theme-toggle"
          name="theme-toggle"
          row
          value={mode}
          onChange={(event) =>
            setMode(event.target.value as 'system' | 'light' | 'dark')
          }
        >
          <FormControlLabel value="system" control={<Radio />} label="System" />
          <FormControlLabel value="light" control={<Radio />} label="Light" />
          <FormControlLabel value="dark" control={<Radio />} label="Dark" />
        </RadioGroup>
      </FormControl>
    </Box>
  );
}

const theme = createTheme({
  colorSchemes: {
    dark: true,
  },
});

export default function ToggleColorMode() {
  return (
    <ThemeProvider theme={theme}>
      <MyApp />
    </ThemeProvider>
  );
}
```
:::

:::message
【この本の注釈】補足：`useColorScheme`は`@mui/material/styles`から読み込みます。返り値には`mode`と`setMode`のほか、`systemMode`（`mode`が`'system'`のときの実際のモード）や`setColorScheme`などがあります（根拠：MUI v9.6.0の型`@mui/system`の`ColorSchemeContextValue`）。
:::

## ストレージマネージャー（Storage manager）

既定では、配色の[組み込みの対応](#%E7%B5%84%E3%81%BF%E8%BE%BC%E3%81%BF%E3%81%AE%E5%AF%BE%E5%BF%9C%EF%BC%88built-in-support%EF%BC%89)は、ブラウザの`localStorage`のAPIを使って、利用者のモードと配色の設定を保存します。

別のストレージマネージャーを使うには、次のシグネチャーを持つ独自の関数を作ります。

```ts
type Unsubscribe = () => void;

function storageManager(params: { key: string }): {
  get: (defaultValue: any) => any;
  set: (value: any) => void;
  subscribe: (handler: (value: any) => void) => Unsubscribe;
};
```

そして、それを`ThemeProvider`コンポーネントの`storageManager` propに渡します。

```tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { StorageManager } from '@mui/material/styles';

const theme = createTheme({
  colorSchemes: {
    dark: true,
  },
});

function storageManager(params): StorageManager {
  return {
    get: (defaultValue) => {
      // Your implementation
    },
    set: (value) => {
      // Your implementation
    },
    subscribe: (handler) => {
      // Your implementation
      return () => {
        // cleanup
      };
    },
  };
}

function App() {
  return (
    <ThemeProvider theme={theme} storageManager={storageManager}>
      ...
    </ThemeProvider>
  );
}
```

:::message alert
[SSRのちらつきを防ぐ](https://mui.com/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)ために`InitColorSchemeScript`コンポーネントを使っている場合は、独自のストレージマネージャーに`localStorage`の実装を含めなければなりません。
:::

### ストレージを無効にする（Disable storage）

ストレージマネージャーを無効にするには、`storageManager` propに`null`を渡します。

```tsx
<ThemeProvider theme={theme} storageManager={null}>
  ...
</ThemeProvider>
```

:::message alert
ストレージマネージャーを無効にすると、利用者がページを再読み込みするたびに、アプリが既定のモードに戻ります。
:::

## トランジションを無効にする（Disable transitions）

トランジションなしで配色をすぐに切り替えるには、`ThemeProvider`コンポーネントに`disableTransitionOnChange` propを付けます。

```jsx
<ThemeProvider theme={theme} disableTransitionOnChange>
  ...
</ThemeProvider>
```

## 2回のレンダーを無効にする（Disable double rendering）

既定では、テーマがライトとダークの両方の配色を持つとき、SSRのハイドレーションの不一致を防ぐために、`ThemeProvider`がもう一度レンダーします。

この振る舞いを無効にするには、`noSsr` propを使います。

```jsx
<ThemeProvider theme={theme} noSsr>
```

`noSsr`は、次のものを作るときに役立ちます。

- シングルページアプリケーション（SPA）のような、クライアントだけのアプリケーション。このpropは性能を最適化し、利用者がページを再読み込みしたときのダークモードのちらつきを防ぎます。
- [Suspense](https://react.dev/reference/react/Suspense)を使うサーバーでレンダーするアプリケーション。ただし、サーバーでレンダーした出力が、クライアントでの最初のレンダーの出力と一致するようにしなければなりません。

## 既定のモードを設定する（Setting the default mode）

`colorSchemes`を渡すと、既定のモードは`system`になります。これは、利用者が初めてサイトを訪れたときに、アプリがシステムの設定を使うことを意味します。

別の既定のモードを設定するには、ThemeProviderコンポーネントに`defaultMode` propを渡します。

```js
<ThemeProvider theme={theme} defaultMode="dark">
```

:::message
`defaultMode`の値には`'light'`、`'dark'`、`'system'`のいずれかを指定できます。
:::

### InitColorSchemeScriptコンポーネント（InitColorSchemeScript component）

[SSRのちらつきを防ぐ](https://mui.com/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)ために`InitColorSchemeScript`コンポーネントを使っている場合は、`ThemeProvider`コンポーネントに渡したものと同じ値を`defaultMode`に設定しなければなりません。

```js
<InitColorSchemeScript defaultMode="dark">
```

## ダークモードでスタイルを当てる（Styling in dark mode）

特定のモードにスタイルを当てるには、`theme.applyStyles()`ユーティリティーを使います。

スタイルを切り替えるのに`theme.palette.mode`を確かめるよりも、この関数を使うことを勧めます。次の利点があるためです。

- MUIが自社で作っている、実行時の処理を持たないCSS-in-JSの仕組みである[Pigment CSS](https://github.com/mui/material-ui/tree/v9.x/packages/pigment-css-react)で使えます。
- 一般に、読みやすく保守しやすくなります。
- スタイルの再計算が要らないので、性能がわずかに良くなります。ただし、SSRで生成されるスタイルのバンドルの大きさは大きくなります。

### 使い方（Usage）

`styled`関数で使う場合です。

```jsx
import { styled } from '@mui/material/styles';

const MyComponent = styled('div')(({ theme }) => [
  {
    color: '#fff',
    backgroundColor: theme.palette.primary.main,
    '&:hover': {
      boxShadow: theme.shadows[3],
      backgroundColor: theme.palette.primary.dark,
    },
  },
  theme.applyStyles('dark', {
    backgroundColor: theme.palette.secondary.main,
    '&:hover': {
      backgroundColor: theme.palette.secondary.dark,
    },
  }),
]);
```

`sx` propで使う場合です。

```jsx
import Button from '@mui/material/Button';

<Button
  sx={[
    (theme) => ({
      color: '#fff',
      backgroundColor: theme.palette.primary.main,
      '&:hover': {
        boxShadow: theme.shadows[3],
        backgroundColor: theme.palette.primary.dark,
      },
    }),
    (theme) =>
      theme.applyStyles('dark', {
        backgroundColor: theme.palette.secondary.main,
        '&:hover': {
          backgroundColor: theme.palette.secondary.dark,
        },
      }),
  ]}
>
  Submit
</Button>;
```

:::message alert
`cssVariables: true`のとき、`theme.applyStyles()`で当てたスタイルは、その外で定義したスタイルより詳細度が高くなります。そのため、スタイルを上書きする必要がある場合は、次のように上書きする側でも`theme.applyStyles()`を使わなければなりません。

```jsx
const BaseButton = styled('button')(({ theme }) =>
  theme.applyStyles('dark', {
    backgroundColor: 'white',
  }),
);

const AliceblueButton = styled(BaseButton)({
  backgroundColor: 'aliceblue', // In dark mode, backgroundColor will be white as theme.applyStyles() has higher specificity
});

const PinkButton = styled(BaseButton)(({ theme }) =>
  theme.applyStyles('dark', {
    backgroundColor: 'pink', // In dark mode, backgroundColor will be pink
  }),
);
```

:::

:::message
【この本の注釈】補足：`theme.applyStyles()`は、オブジェクトのスプレッド構文で混ぜずに配列で並べ、配列の最後に置くことが勧められています（根拠：MUI v9.6.0の型`@mui/system`の`applyStyles`の説明）。
:::

### API

`theme.applyStyles(mode, styles) => CSSObject`

特定のモードにスタイルを当てます。

#### 引数（Arguments）

- `mode`（`'light' | 'dark'`）：スタイルを当てるモードです。
- `styles`（`CSSObject`）：指定したモードで当てるスタイルを含むオブジェクトです。

#### applyStylesを上書きする（Overriding applyStyles）

`theme.applyStyles()`を独自の関数で上書きすると、返す値を完全に制御できます。上書きする前に、[ソースコード](https://github.com/mui/material-ui/blob/HEAD/packages/mui-system/src/createTheme/applyStyles.ts)を読み、既定の実装がどう動くかを理解してください。たとえば、テンプレートリテラルの中で使えるように、オブジェクトの代わりに文字列を返す関数が必要な場合は、次のようにします。

```js
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: '.mode-%s',
  },
  colorSchemes: {
    dark: {},
    light: {},
  },
  applyStyles: function (key: string, styles: any) {
    // return a string instead of an object
    return `*:where(.mode-${key}) & {${styles}}`;
  },
});

const StyledButton = styled('button')`
  ${theme.applyStyles(
    'dark', `
      background: white;
    `
  )}
`;
```

### Codemod

`theme.palette.mode`を使うコードベースを、`theme.applyStyles()`を使うように移行するcodemodを用意しています。下のcodemodは1つずつ実行することも、まとめて実行することもできます。

```bash
npx @mui/codemod@latest v6.0.0/styled <path/to/folder-or-file>
npx @mui/codemod@latest v6.0.0/sx-prop <path/to/folder-or-file>
npx @mui/codemod@latest v6.0.0/theme-v6 <path/to/theme-file>
```

> `v6.0.0/theme-v6`は、独自の`styleOverrides`を含むファイルに対して実行してください。独自のテーマが無い場合は、このcodemodは実行しなくてかまいません。

## ダークモードのちらつき（Dark mode flicker）

### 問題（The problem）

サーバーでレンダーするアプリは、利用者の端末に届く前に組み立てられます。そのため、最初に読み込まれたときに、利用者が好む配色に自動で合わせることができません。

よく起きるのは次の流れです。

1. アプリを読み込み、ダークモードに設定します。
2. ページを再読み込みします。
3. アプリが一瞬ライトモード（既定）で表示されます。
4. アプリが読み込み終わると、ダークモードに戻ります。

ブラウザがダークモードの設定を覚えている限り、アプリを開くたびに、このライトモードの「点滅」が起きます。

この急な変化は、特に暗い環境では不快に感じられます。目に負担がかかり、特にこの切り替わりの間にアプリを操作すると、使い心地を損ないます。

この問題をよく理解するために、次のアニメーション画像を見てください。

![An example video that shows a page that initially loads correctly in dark mode but quickly flickers to light mode.](https://mui.com/static/material-ui/dark-mode/dark-mode-flicker.gif)

### 解決策：CSS変数（The solution: CSS variables）

この問題を解くには、スタイルとテーマの新しい取り組み方が要ります（この機能の実装について詳しくは、[CSS変数への対応についてのRFC](https://github.com/mui/material-ui/issues/27651)を見てください）。

CSSのメディアの`prefers-color-scheme`を使ってライトとダークのモードに対応する必要があるアプリケーションでは、[CSS変数の機能](https://mui.com/material-ui/customization/css-theme-variables/usage/#light-and-dark-modes)を有効にすると問題が解決します。

ただし、モードを手動で切り替えられるようにしたい場合は、ちらつきを防ぐのに、CSS変数と`InitColorSchemeScript`コンポーネントを組み合わせる必要があります。詳しくは[SSRのちらつきを防ぐ](https://mui.com/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)の節を見てください。
