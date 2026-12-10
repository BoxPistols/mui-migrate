---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（1/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS Layers](https://mui.com/material-ui/customization/css-layers/)
- [Shadow DOM](https://mui.com/material-ui/customization/shadow-dom/)
- [Right-to-left support](https://mui.com/material-ui/customization/right-to-left/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# CSSのレイヤー（CSS Layers）

カスケードレイヤーを使ってMaterial UIのスタイルを生成する方法を説明します。

:::message
【この本の注釈】このページの要点
- 1つのレイヤーにするには、Next.jsでは`enableCssLayer`、Viteなどでは`StyledEngineProvider`の`enableCssLayer` propを使い、Material UIのスタイルを`@layer mui`に入れます
- Tailwind CSS v4と併用するときは、`@layer theme, base, mui, components, utilities;`でレイヤーの順番を決めます
- `createTheme`に`modularCssLayers: true`を渡すと、`mui.global`・`mui.components`・`mui.theme`・`mui.custom`・`mui.sx`の5つのレイヤーに分かれます
- 既存のアプリで`modularCssLayers`を有効にすると、詳細度の扱いが変わり、これまで効いていなかったテーマの上書きが効いて見た目が変わることがあります
:::

## カスケードレイヤーとは（What are cascade layers?）

カスケードレイヤーは、要素にスタイルを当てる順番を制御できるようにする、CSSの高度な機能です。カスケードレイヤーをよく知らない場合は、[MDNのドキュメント](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers)で詳しい概要を確かめてください。

カスケードレイヤーを使う利点は次のとおりです。

- 「詳細度の扱いの改善」：カスケードレイヤーでスタイルの順番を制御できるので、詳細度のぶつかり合いを避けやすくなります。たとえば、スタイルの既定の詳細度に阻まれずに、コンポーネントにテーマを当てられます。
- 「CSSフレームワークとの統合のしやすさ」：カスケードレイヤーを使うと、`!important`の指定なしで、Tailwind CSS v4のユーティリティクラスでMaterial UIのスタイルを上書きできます。
- 「デバッグのしやすさ」：カスケードレイヤーはブラウザの開発者ツールに表示されるので、どのスタイルがどの順番で当たっているかを確かめやすくなります。

## 1つのカスケードレイヤーにする（Implementing a single cascade layer）

この方法では、Material UIのすべてのコンポーネントとグローバルなスタイルを入れる1つのレイヤー、つまり`@layer mui`を作ります。Tailwind CSS v4のように`@layer`の指定を使う、ほかのスタイルの仕組みと統合するのに向いています。

### Next.jsのApp Router（Next.js App Router）

まず、[App Routerとの統合のガイド](https://mui.com/material-ui/integrations/nextjs/#app-router)に沿って、Next.jsでMaterial UIを使えるように設定します。そのあと、次の手順に沿って進めます。

1. ルートのレイアウトで[CSSのレイヤーの機能](https://mui.com/material-ui/integrations/nextjs/#using-other-styling-solutions)を有効にします。

```tsx:src/app/layout.tsx
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

export default function RootLayout() {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          {/* Your app */}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
```

2. Tailwind CSS v4と一緒に動くように、CSSファイルの先頭でレイヤーの順番を設定します。

```css:src/app/globals.css
@layer theme, base, mui, components, utilities;
```

### Next.jsのPages Router（Next.js Pages Router）

まず、[Pages Routerとの統合のガイド](https://mui.com/material-ui/integrations/nextjs/#pages-router)に沿って、Next.jsでMaterial UIを使えるように設定します。そのあと、次の手順に沿って進めます。

1. 独自の`_document`で[CSSのレイヤーの機能](https://mui.com/material-ui/integrations/nextjs/#configuration-2)を有効にします。

```tsx:pages/_document.tsx
import {
  createEmotionCache,
  documentGetInitialProps,
} from '@mui/material-nextjs/v15-pagesRouter';

// ...

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const finalProps = await documentGetInitialProps(ctx, {
    emotionCache: createEmotionCache({ enableCssLayer: true }),
  });
  return finalProps;
};
```

2. 独自の`_app`で、クライアント側でも機能を有効にし、Tailwind CSS v4と一緒に動くように`GlobalStyles`コンポーネントでレイヤーの順番を設定します。`GlobalStyles`は`AppCacheProvider`の最初の子にする必要があります。

```tsx:pages/_app.tsx
import {
  AppCacheProvider,
  createEmotionCache,
} from '@mui/material-nextjs/v15-pagesRouter';
import GlobalStyles from '@mui/material/GlobalStyles';

// Used on the client. On the server, `props` carries the cache created in `_document`.
const clientCache = createEmotionCache({ enableCssLayer: true });

export default function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider emotionCache={clientCache} {...props}>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      <Component {...pageProps} />
    </AppCacheProvider>
  );
}
```

### Viteやそのほかのシングルページアプリケーション（Vite or any other SPA）

`src/main.tsx`に次の変更を加えます。

1. `StyledEngineProvider`コンポーネントに`enableCssLayer` propを渡します。
2. Tailwind CSS v4と一緒に動くように、`GlobalStyles`コンポーネントでレイヤーの順番を設定します。

```tsx:main.tsx
import { StyledEngineProvider } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StyledEngineProvider enableCssLayer>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      {/* Your app */}
    </StyledEngineProvider>
  </React.StrictMode>,
);
```

## 複数のカスケードレイヤーにする（Implementing multiple cascade layers）

[1つのカスケードレイヤー](#1%E3%81%A4%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%B1%E3%83%BC%E3%83%89%E3%83%AC%E3%82%A4%E3%83%A4%E3%83%BC%E3%81%AB%E3%81%99%E3%82%8B%EF%BC%88implementing-a-single-cascade-layer%EF%BC%89)を設定したあとは、Material UIの中のスタイルを整理しやすいように、スタイルを複数のレイヤーに分けられます。こうすると、テーマを当てたり、`sx` propでスタイルを上書きしたりするのが簡単になります。

まず、[前の節](#1%E3%81%A4%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%B1%E3%83%BC%E3%83%89%E3%83%AC%E3%82%A4%E3%83%A4%E3%83%BC%E3%81%AB%E3%81%99%E3%82%8B%EF%BC%88implementing-a-single-cascade-layer%EF%BC%89)の手順に沿って、CSSのレイヤーの機能を有効にします。次に、新しいファイルを作り、Material UIの`ThemeProvider`を包むコンポーネントをexportします。最後に、`createTheme`関数に`modularCssLayers: true`のオプションを渡します。

```tsx:src/theme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

デモ「CssLayersInput」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-layers/#implementing-multiple-cascade-layers)）

```html-embed
<div class="mui-demo"><div class="x0"><label class="x1" data-shrink="true" for="css-layers-input">Label</label><div class="MuiInputBase-formControl x2"><span aria-invalid="false" id="css-layers-input" class="x3" style="overflow: hidden; white-space: nowrap; width: 194px; max-width: 100%;"><span style="opacity: 0.42;">Type something</span></span><fieldset aria-hidden="true" class="x4"><legend class="x5"><span aria-hidden="true">​</span></legend></fieldset></div><p class="x6">Helper text goes here</p></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@layer components{.x0{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}}@layer components{.x1{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}}@layer components{.x1{display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}}@layer components{.x1{position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}}@layer components{.x1{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}}@layer components{.x1{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}}@layer components{.x1{max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}}@layer sx{.x1{width:fit-content;transform:none;position:relative;margin-bottom:calc(0.25 * var(--mui-spacing));font-weight:500}}@layer components{.x2{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center}}@layer components{.x2{position:relative;border-radius:var(--mui-shape-borderRadius)}}@layer components{.x3{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%}.x3::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x3:invalid{box-shadow:none}.x3::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x3::-webkit-input-placeholder{opacity:0!important}}@layer components{.x3{animation-name:mui-auto-fill-cancel;animation-duration:10ms}@keyframes mui-auto-fill{from{animation-name:mui-auto-fill}}@keyframes mui-auto-fill-cancel{from{animation-name:mui-auto-fill-cancel}}.x3:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}}@layer components{.x3{padding:16.5px 14px}.x3:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}}@layer sx{.x3{padding-top:calc(1.5 * var(--mui-spacing));padding-bottom:calc(1.5 * var(--mui-spacing));height:2.5rem;box-sizing:border-box}}@layer components{.x4{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%}}@layer components{.x4{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}@layer components{.x5{float:unset;width:auto;overflow:hidden}}@layer components{.x5{padding:0;line-height:11px;max-width:0}}@layer components{.x6{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}}@layer components{.x6{margin-left:14px;margin-right:14px}}@layer sx{.x6{margin-left:0}}</style>
```

```tsx:CssLayersInput.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormHelperText from '@mui/material/FormHelperText';

const theme = createTheme({
  modularCssLayers: true,
  cssVariables: true,
});

export default function CssLayersInput() {
  return (
    <ThemeProvider theme={theme}>
      <FormControl variant="outlined">
        <InputLabel
          shrink
          htmlFor="css-layers-input"
          sx={{
            width: 'fit-content',
            transform: 'none',
            position: 'relative',
            mb: 0.25,
            fontWeight: 'medium',
            pointerEvents: 'auto',
          }}
        >
          Label
        </InputLabel>
        <OutlinedInput
          id="css-layers-input"
          placeholder="Type something"
          slotProps={{
            input: {
              sx: { py: 1.5, height: '2.5rem', boxSizing: 'border-box' },
            },
          }}
        />
        <FormHelperText sx={{ marginLeft: 0 }}>Helper text goes here</FormHelperText>
      </FormControl>
    </ThemeProvider>
  );
}
```

この機能を有効にすると、Material UIは次のレイヤーを生成します。

- `@layer mui.global`：`GlobalStyles`と`CssBaseline`コンポーネントによるグローバルなスタイル。
- `@layer mui.components`：Material UIのすべてのコンポーネントの基本のスタイル。
- `@layer mui.theme`：Material UIのすべてのコンポーネントに対するテーマのスタイル。
- `@layer mui.custom`：Material UIのものではない、styledで作ったコンポーネントの独自のスタイル。
- `@layer mui.sx`：`sx` propによるスタイル。

下の節では、よく使われるReactのフレームワークで、Material UIに複数のカスケードレイヤーを設定する方法を示します。

### Next.jsのApp Router（Next.js App Router）

```tsx:src/theme.tsx
'use client';
import React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx:src/app/layout.tsx
import AppTheme from '../theme';

export default function RootLayout() {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <AppTheme>{/* Your app */}</AppTheme>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
```

### Next.jsのPages Router（Next.js Pages Router）

```tsx:src/theme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx:pages/_app.tsx
import {
  AppCacheProvider,
  createEmotionCache,
} from '@mui/material-nextjs/v15-pagesRouter';
import AppTheme from '../src/theme';

// Used on the client. On the server, `props` carries the cache created in `_document`.
const clientCache = createEmotionCache({ enableCssLayer: true });

export default function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider emotionCache={clientCache} {...props}>
      <AppTheme>
        <Component {...pageProps} />
      </AppTheme>
    </AppCacheProvider>
  );
}
```

```tsx:pages/_document.tsx
import {
  createEmotionCache,
  documentGetInitialProps,
} from '@mui/material-nextjs/v15-pagesRouter';

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const finalProps = await documentGetInitialProps(ctx, {
    emotionCache: createEmotionCache({ enableCssLayer: true }),
  });
  return finalProps;
};
```

### Viteやそのほかのシングルページアプリケーション（Vite or any other SPA）

```tsx:src/theme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx:src/main.tsx
import AppTheme from './theme';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StyledEngineProvider enableCssLayer>
      <AppTheme>{/* Your app */}</AppTheme>
    </StyledEngineProvider>
  </React.StrictMode>,
);
```

### ほかのスタイルの仕組みと一緒に使う（Usage with other styling solutions）

Tailwind CSS v4のような、ほかのスタイルの仕組みと統合するには、`modularCssLayers`の真偽値を、レイヤーの順番を書いた文字列に置き換えます。Material UIは`mui`という識別子を探し、正しい順番でレイヤーを生成します。

```diff:src/theme.tsx
 const theme = createTheme({
-  modularCssLayers: true,
+  modularCssLayers: '@layer theme, base, mui, components, utilities;',
 });
```

生成されるCSSは次のようになります。

```css
@layer theme, base, mui.global, mui.components, mui.theme, mui.custom, mui.sx, components, utilities;
```

### 注意点（Caveats）

独自のスタイルやテーマの上書きをすでに当てているアプリで`modularCssLayers`を有効にすると、有効にする前とあとで詳細度の扱いが違うため、UIの見た目が思いがけず変わることがあります。

たとえば、[Accordion](https://mui.com/material-ui/react-accordion/)コンポーネントに次の[テーマのスタイルの上書き](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)を書いているとします。

```js
const theme = createTheme({
  components: {
    MuiAccordion: {
      styleOverrides: {
        root: {
          margin: 0,
        },
      },
    },
  },
});
```

既定では、アコーディオンが開いているときのmarginは、テーマで指定したものではなく既定のスタイルのものが使われます。既定のスタイルのほうがテーマのスタイルより詳細度が高いためです。そのため、このコードは効果がありません。

`modularCssLayers`のオプションを有効にすると、カスケードの順番でthemeのレイヤーがcomponentsのレイヤーより後ろにくるので、テーマで指定したmarginが優先されます。そのため、スタイルの上書きが当たり、アコーディオンは開いたときにmarginが無くなります。

デモ「CssLayersCaveat」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-layers/#caveats)）

```html-embed
<div class="mui-demo"><div><div class="x0"><span class="x1">No CSS Layers</span><span class="x2"><span class="x3"><input role="switch" class="MuiSwitch-input x4" type="checkbox" style=""><span class="x5"></span></span><span class="x6"></span></span><span class="x7">With CSS Layers</span></div><div><div class="Mui-expanded x8" style="--Paper-shadow: var(--mui-shadows-1);"><h3 class="x9"><span class="Mui-expanded xa" aria-expanded="true" aria-controls="panel1-content" id="panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded xb"><span class="xc">Accordion 1</span></span><span class="Mui-expanded xd"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xf" style="min-height: 0px;"><div class="xg"><div class="xh"><div aria-labelledby="panel1-header" id="panel1-content" role="region"><div class="xi">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div><div class="x8" style="--Paper-shadow: var(--mui-shadows-1);"><h3 class="x9"><span class="xa" aria-expanded="false" aria-controls="panel2-content" id="panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="xb"><span class="xc">Accordion 2</span></span><span class="xd"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xj" style="min-height: 0px;"><div class="xg"><div class="xh"><div aria-labelledby="panel2-header" id="panel2-content" role="region"><div class="xi">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.xb,.xd,.xg{display:flex}.x0{align-items:center;justify-content:center;margin-bottom:16px}.xb{text-align:start;flex-grow:1;margin:12px 0}.xd{color:var(--mui-palette-action-active);transform:rotate(0deg)}.xg{width:100%}.xc,.x1,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x1{margin-right:8px;font-size:14px;color:var(--mui-palette-text-secondary)}.x7{margin-left:8px;font-size:14px;color:var(--mui-palette-text-secondary)}.x2,.x3,.xa{display:inline-flex}.x2{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x3,.xa{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x3{padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xa{display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit}.x4{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x5{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x6{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0;margin:0}.x9{all:unset}.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xf,.xj{height:0;overflow:hidden}.xf{height:auto;overflow:visible}.xj{visibility:hidden}.xh{width:100%}.xi{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3 .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.x6{box-sizing:border-box;border:1px solid ButtonBorder}}.x8::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x8:first-of-type::before{display:none}.x8.Mui-expanded::before{opacity:0}.x8.Mui-expanded:first-of-type{margin-top:0}.x8.Mui-expanded:last-of-type{margin-bottom:0}.x8.Mui-expanded+.x8.Mui-expanded::before{display:none}.x8:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x8:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x8:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.x8.Mui-expanded{margin:16px 0}.xa.Mui-expanded{min-height:64px}.xb.Mui-expanded{margin:20px 0}.xd.Mui-expanded{transform:rotate(180deg)}</style>
```

:::details CssLayersCaveat.tsx（コード、84行）
```tsx:CssLayersCaveat.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';

export default function CssLayersCaveat() {
  const [cssLayers, setCssLayers] = React.useState(false);
  const theme = React.useMemo(() => {
    return createTheme({
      modularCssLayers: cssLayers,
      cssVariables: true,
      components: {
        MuiAccordion: {
          styleOverrides: {
            root: {
              margin: 0,
            },
          },
        },
      },
    });
  }, [cssLayers]);
  return (
    <div>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
        }}
      >
        <Typography
          component="span"
          sx={{ marginRight: '8px', fontSize: '14px', color: 'text.secondary' }}
        >
          No CSS Layers
        </Typography>
        <Switch checked={cssLayers} onChange={() => setCssLayers(!cssLayers)} />
        <Typography
          component="span"
          sx={{ marginLeft: '8px', fontSize: '14px', color: 'text.secondary' }}
        >
          With CSS Layers
        </Typography>
      </Box>
      <ThemeProvider theme={theme}>
        <div>
          <Accordion defaultExpanded>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography component="span">Accordion 1</Typography>
            </AccordionSummary>
            <AccordionDetails>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
              malesuada lacus ex, sit amet blandit leo lobortis eget.
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Typography component="span">Accordion 2</Typography>
            </AccordionSummary>
            <AccordionDetails>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
              malesuada lacus ex, sit amet blandit leo lobortis eget.
            </AccordionDetails>
          </Accordion>
        </div>
      </ThemeProvider>
    </div>
  );
}
```
:::

# シャドウDOM（Shadow DOM）

シャドウDOMを使うと、アプリの一部をカプセル化し、通常のDOMツリーに向けたグローバルなスタイルから切り離せます。

:::message
【この本の注釈】このページの要点
- シャドウDOMの中でスタイルを効かせるには、Emotionのキャッシュの`container`にシャドウルートを渡し、`CacheProvider`で包みます
- ポータルの出力先を`shadowRootElement`にするため、テーマで`MuiPopover`・`MuiPopper`・`MuiModal`の`container`の既定値を決めます
- Dialog・Menu・Tooltipなどは内部でこの3つを使うので、`container`を個別に渡す必要はありません
- CSSのテーマ変数を使うときは、`rootSelector: ':host'`と`colorSchemeNode`を設定します
:::

## Material UIでシャドウDOMを使う方法（How to use the shadow DOM with Material UI）

### 1. スタイル（1. Styles）

シャドウDOMは、要素に隠れた別のDOMを付けるための仕組みを持つAPIです。異なるコンポーネントの構造・スタイル・振る舞いを、ページのほかのコードから切り離し、衝突を防ぎたいときに役立ちます。詳しくは、[シャドウDOMについてのMDNのドキュメント](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)を参照してください。次のコードは、シャドウDOMの中でスタイルを当てる方法を示しています。

```tsx
const container = document.querySelector('#root');
const shadowContainer = container.attachShadow({ mode: 'open' });
const shadowRootElement = document.createElement('div');
shadowContainer.appendChild(shadowRootElement);

const cache = createCache({
  key: 'css',
  prepend: true,
  container: shadowContainer,
});

ReactDOM.createRoot(shadowRootElement).render(
  <CacheProvider value={cache}>
    <App />
  </CacheProvider>,
);
```

### 2. テーマ（2. Theme）

Menu、Dialog、PopoverなどのMaterial UIのコンポーネントは、[Portal](https://mui.com/material-ui/react-portal/)コンポーネントを使い、いまのDOMの階層の外にあるコンテナーへ新しい「サブツリー」をレンダーします。既定では、このコンテナーは`document.body`です。しかし、スタイルはシャドウDOMの中にしか当たらないため、ポータルもシャドウDOMのコンテナーの中にレンダーする必要があります。

```tsx
const theme = createTheme({
  components: {
    MuiPopover: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
    MuiPopper: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
    MuiModal: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
  },
});

// ...

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

`container`のpropは、`Portal`を通して直接レンダーする基礎のコンポーネント（`Modal`・`Popover`・`Popper`）にだけ設定すれば足ります。より上位のコンポーネント（`Dialog`・`Menu`・`Tooltip`など）は、内部でこれらの基礎のコンポーネントをレンダーし、`container`のpropを自動で受け継ぎます。

### 3. CSSのテーマ変数（任意）（3. CSS theme variables (optional)）

:::message
TypeScriptを使っているときは、先に[テーマのインターフェースを拡張する](https://mui.com/material-ui/customization/css-theme-variables/usage/#typescript)必要があります。
:::

シャドウDOMの中で[CSSのテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)を使うには、CSS変数を作るためのセレクターを設定する必要があります。

```diff
 const theme = createTheme({
+  cssVariables: {
+    rootSelector: ':host',
+    colorSchemeSelector: 'class',
+  },
   components: {
     // ...same as above steps
   }
 })
```

最後に、`colorSchemeNode`のpropに、手順1の`shadowRootElement`を値として渡します。

```diff
 <ThemeProvider
   theme={theme}
+  colorSchemeNode={shadowRootElement}
 >
```

## デモ（Demo）

次の例では、シャドウDOMの外のコンポーネントはグローバルなスタイルの影響を受け、シャドウDOMの中のコンポーネントは受けないことがわかります。

デモ「ShadowDOMDemoNoSnap」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/shadow-dom/#demo)）

```jsx:ShadowDOMDemoNoSnap.jsx
export default function ShadowDOMDemoNoSnap() {
  return (
    <iframe
      title="codesandbox"
      src="https://codesandbox.io/embed/6vcl2f?view=Editor+%2B+Preview&module=%2Findex.tsx"
      style={{
        width: '100%',
        height: 350,
        border: 0,
      }}
      sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
    />
  );
}
```

# 右から左への対応（Right-to-left support）

アラビア語、ペルシア語、ヘブライ語などの言語に対応するために、Material UIで右から左（RTL）の文字の向きを実装する方法を説明します。

:::message
【この本の注釈】このページの要点
- RTLに対応するには、HTMLの`dir`、テーマの`direction`、スタイルのRTLプラグインの3つを設定します
- `dir="rtl"`はページ全体の`<html>`にも、個々の要素にも付けられます。ポータルを使うDialogなどには直接付けます
- Emotionでは`CacheProvider`、styled-componentsでは`StyleSheetManager`に`rtlPlugin`を渡します
- 一部のスタイルだけ向きを反転させたくないときは、`/* @noflip */`を書きます
:::

## 設定（Setup）

このガイドでは、RTLの言語に対応するために、Material UIの文字を扱うコンポーネントの向きを変える3つの手順を説明します。次のデモのようになります。

デモ「RtlDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/right-to-left/#setup)）

```html-embed
<div class="mui-demo"><div dir="rtl"><div class="muirtl-1pv2xcc"><label class="muirtl-160rfsr" data-shrink="false" for="_r_2_" id="_r_2_-label">ملصق</label><div class="MuiInputBase-formControl muirtl-iz33ar"><span aria-invalid="false" aria-describedby="_r_2_-helper-text" id="_r_2_" class="muirtl-11jpb82" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="muirtl-5v2ak0"><legend class="muirtl-81qg8w"><span>ملصق</span></legend></fieldset></div><p class="muirtl-1kinjm4" id="_r_2_-helper-text">هذا نص مساعد</p></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}.mui-demo{justify-content:center;padding:24px;display:flex}.muirtl-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0px;padding:0px;margin:0px;border:0px;vertical-align:top}.muirtl-160rfsr,.muirtl-1kinjm4{color:rgba(0,0,0,0.6);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400}.muirtl-160rfsr{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0px;display:block;transform-origin:right top;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:absolute;right:0px;top:0px;z-index:1;transform:translate(-14px,16px) scale(1);max-width:calc(100% - 24px)}.muirtl-1kinjm4{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:right;margin:3px 14px 0px}.muirtl-iz33ar{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;display:inline-flex;-webkit-box-align:center;align-items:center;position:relative;border-radius:4px}.muirtl-11jpb82{font:inherit;letter-spacing:inherit;color:currentcolor;border:0px;box-sizing:content-box;background:none;height:1.4375em;margin:0px;display:block;min-width:0px;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.muirtl-5v2ak0{text-align:right;position:absolute;inset:-5px 0px 0px;margin:0px;padding:0px 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.muirtl-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0px;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.muirtl-11jpb82::-webkit-input-placeholder{color:currentcolor;opacity:0.42}.muirtl-11jpb82:invalid{box-shadow:none}.muirtl-11jpb82::-webkit-search-decoration{appearance:none}label[data-shrink="false"] + .MuiInputBase-formControl .muirtl-11jpb82::-webkit-input-placeholder{opacity:0!important}.muirtl-11jpb82:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.muirtl-11jpb82:-webkit-autofill{border-radius:inherit}.muirtl-81qg8w > span{padding-right:5px;padding-left:5px;display:inline-block;opacity:0;visibility:visible}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}</style>
```

```tsx
<CacheProvider value={cacheRtl}>
  <ThemeProvider theme={theme}>
    <div dir="rtl">
      <TextField
        label="ملصق"
        placeholder="العنصر النائب"
        helperText="هذا نص مساعد"
        variant="outlined"
      />
    </div>
  </ThemeProvider>
</CacheProvider>
```

:::details RtlDemo.tsx（コードの全体、40行）
```tsx:RtlDemo.tsx
import type { Theme } from '@mui/material/styles';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { prefixer } from 'stylis';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

// Consuming the outer theme is only required with coexisting themes, like in this documentation.
// If your app/website doesn't deal with this, you can have just:
// const theme = createTheme({ direction: 'rtl' })
const theme = (outerTheme: Theme) =>
  createTheme({
    direction: 'rtl',
    palette: {
      mode: outerTheme.palette.mode,
    },
  });

const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

export default function RtlDemo() {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <div dir="rtl">
          <TextField
            label="ملصق"
            placeholder="العنصر النائب"
            helperText="هذا نص مساعد"
            variant="outlined"
          />
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}
```
:::

### 1. HTMLの向きを設定する（1. Set the HTML direction）

文字の向きは、用途に応じて、全体（アプリ全体）にも、局所的（個々のコンポーネント）にも設定できます。

#### 全体に設定する（Globally）

全体の文字の向きを設定するには、アプリのルートの`<html>`に`dir="rtl"`を付けます。

```html
<html dir="rtl"></html>
```

ルートの`<html>`要素に`dir`属性を直接付けられないときは、回避策として、ページがレンダーされる前にJavaScriptのAPIを使います。

```js
document.documentElement.setAttribute('dir', 'rtl');
```

#### 局所的に設定する（Locally）

文字の向きを、ある要素とその子に限りたいときは、ほかのHTML要素やReactのコンポーネントに`dir="rtl"`属性を付けます。

:::message alert
Reactのポータルを使うコンポーネント（[Dialog](https://mui.com/material-ui/react-dialog/)など）は、親から`dir`属性を受け継ぎません。実際には親のDOMツリーの外にレンダーされるためです。

全体の向きが右から左に設定されていないときは、これらのコンポーネントに`dir`属性を直接付ける必要があります。

```jsx
<Box dir="rtl">
  <Dialog /> // ❌ this Dialog will still be left-to-right (the default)
</Box>
<Box dir="rtl">
  <Dialog dir="rtl" /> // ✅ this Dialog will be right-to-left as intended
</Box>
```

:::

### 2. テーマの向きを設定する（2. Set the theme direction）

`createTheme()`のAPIを使い、テーマの向きを`'rtl'`にします。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  direction: 'rtl',
});
```

### 3. RTLのスタイルのプラグインを設定する（3. Configure RTL style plugin）

次のコマンドのどれかで、`@mui/stylis-plugin-rtl`を入れます。

```bash:npm
npm install stylis @mui/stylis-plugin-rtl
```

```bash:pnpm
pnpm add stylis @mui/stylis-plugin-rtl
```

```bash:yarn
yarn add stylis @mui/stylis-plugin-rtl
```

#### Emotionで使う（With Emotion）

Emotionを使っているときは、[CacheProvider](https://emotion.sh/docs/cache-provider)を使い、`@mui/stylis-plugin-rtl`の`rtlPlugin`を使う新しいキャッシュのインスタンスを作って、アプリのツリーのいちばん上に置きます。

```jsx
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';

// Create rtl cache
const rtlCache = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

function Rtl(props) {
  return <CacheProvider value={rtlCache}>{props.children}</CacheProvider>;
}
```

#### styled-componentsで使う（With styled-components）

styled-componentsを使っているときは、[StyleSheetManager](https://styled-components.com/docs/api#stylesheetmanager)を使い、`stylisPlugins`のプロパティに`rtlPlugin`を渡します。

```jsx
import { StyleSheetManager } from 'styled-components';
import rtlPlugin from '@mui/stylis-plugin-rtl';

function Rtl(props) {
  return (
    <StyleSheetManager stylisPlugins={[rtlPlugin]}>
      {props.children}
    </StyleSheetManager>
  );
}
```
