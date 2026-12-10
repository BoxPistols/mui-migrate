---
title: "CSSのレイヤー（CSS Layers）"
original: "CSS Layers"
---

# CSSのレイヤー（CSS Layers）

<p class="description">カスケードレイヤーを使ってMaterial UIのスタイルを生成する方法を説明します。</p>

:::annot
このページの要点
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

まず、[App Routerとの統合のガイド](/material-ui/integrations/nextjs/#app-router)に沿って、Next.jsでMaterial UIを使えるように設定します。そのあと、次の手順に沿って進めます。

1. ルートのレイアウトで[CSSのレイヤーの機能](/material-ui/integrations/nextjs/#using-other-styling-solutions)を有効にします。

```tsx title="src/app/layout.tsx"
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

```css title="src/app/globals.css"
@layer theme, base, mui, components, utilities;
```

### Next.jsのPages Router（Next.js Pages Router）

まず、[Pages Routerとの統合のガイド](/material-ui/integrations/nextjs/#pages-router)に沿って、Next.jsでMaterial UIを使えるように設定します。そのあと、次の手順に沿って進めます。

1. 独自の`_document`で[CSSのレイヤーの機能](/material-ui/integrations/nextjs/#configuration-2)を有効にします。

```tsx title="pages/_document.tsx"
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

```tsx title="pages/_app.tsx"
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

```tsx title="main.tsx"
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

[1つのカスケードレイヤー](#implementing-a-single-cascade-layer)を設定したあとは、Material UIの中のスタイルを整理しやすいように、スタイルを複数のレイヤーに分けられます。こうすると、テーマを当てたり、`sx` propでスタイルを上書きしたりするのが簡単になります。

まず、[前の節](#implementing-a-single-cascade-layer)の手順に沿って、CSSのレイヤーの機能を有効にします。次に、新しいファイルを作り、Material UIの`ThemeProvider`を包むコンポーネントをexportします。最後に、`createTheme`関数に`modularCssLayers: true`のオプションを渡します。

```tsx title="src/theme.tsx"
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

{{"demo": "CssLayersInput.js"}}

この機能を有効にすると、Material UIは次のレイヤーを生成します。

- `@layer mui.global`：`GlobalStyles`と`CssBaseline`コンポーネントによるグローバルなスタイル。
- `@layer mui.components`：Material UIのすべてのコンポーネントの基本のスタイル。
- `@layer mui.theme`：Material UIのすべてのコンポーネントに対するテーマのスタイル。
- `@layer mui.custom`：Material UIのものではない、styledで作ったコンポーネントの独自のスタイル。
- `@layer mui.sx`：`sx` propによるスタイル。

下の節では、よく使われるReactのフレームワークで、Material UIに複数のカスケードレイヤーを設定する方法を示します。

### Next.jsのApp Router（Next.js App Router）

```tsx title="src/theme.tsx"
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

```tsx title="src/app/layout.tsx"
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

```tsx title="src/theme.tsx"
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx title="pages/_app.tsx"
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

```tsx title="pages/_document.tsx"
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

```tsx title="src/theme.tsx"
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx title="src/main.tsx"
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

```diff title="src/theme.tsx"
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

たとえば、[Accordion](/material-ui/react-accordion/)コンポーネントに次の[テーマのスタイルの上書き](/material-ui/customization/theme-components/#theme-style-overrides)を書いているとします。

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

{{"demo": "CssLayersCaveat.js"}}
