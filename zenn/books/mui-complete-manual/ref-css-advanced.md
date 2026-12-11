---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS Layers](https://mui.com/material-ui/customization/css-layers/)
- [Shadow DOM](https://mui.com/material-ui/customization/shadow-dom/)
- [Right-to-left support](https://mui.com/material-ui/customization/right-to-left/)
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

![デモ「CssLayersInput」の画面](/images/mui-complete-manual/customization/css-layers/CssLayersInput.png =700x)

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

![デモ「CssLayersCaveat」の画面](/images/mui-complete-manual/customization/css-layers/CssLayersCaveat.png =700x)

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

```jsx:ShadowDOMDemoNoSnap.js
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

![デモ「RtlDemo」の画面](/images/mui-complete-manual/customization/right-to-left/RtlDemo.png =700x)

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

## 局所的にRTLをやめる（Opting out of RTL locally）

特定のコンポーネントでRTLを無効にするには、テンプレートリテラルの構文を使い、`/* @noflip */`の指示を書きます。

```js
const LeftToRightTextInRtlApp = styled('div')`
  /* @noflip */
  text-align: left;
`;
```

デモ「RtlOptOut」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/right-to-left/#opting-out-of-rtl-locally)）

![デモ「RtlOptOut」の画面](/images/mui-complete-manual/customization/right-to-left/RtlOptOut.png =700x)

```tsx
<FormControlLabel
  control={<Switch onChange={handleChange} />}
  label="Toggle RTL"
/>
<CacheProvider value={rtl ? rtlCache : ltrCache}>
  <Box sx={{ flexGrow: 1, mx: 2 }} dir={rtl ? 'rtl' : undefined}>
    <Normal>RTL normal behavior</Normal>
    <Noflip>RTL noflip</Noflip>
  </Box>
</CacheProvider>
```

:::details RtlOptOut.tsx（コードの全体、50行）
```tsx:RtlOptOut.tsx
import * as React from 'react';
import { prefixer } from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

const Normal = styled('div')`
  text-align: left;
`;

const Noflip = styled('div')`
  /* @noflip */
  text-align: left;
`;

const rtlCache = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

const ltrCache = createCache({
  key: 'mui',
});

export default function RtlOptOut() {
  const [rtl, setRtl] = React.useState(false);

  const handleChange = () => {
    setRtl(!rtl);
  };

  return (
    <Box sx={{ width: '100%', display: 'flex' }}>
      <FormControlLabel
        control={<Switch onChange={handleChange} />}
        label="Toggle RTL"
      />
      <CacheProvider value={rtl ? rtlCache : ltrCache}>
        <Box sx={{ flexGrow: 1, mx: 2 }} dir={rtl ? 'rtl' : undefined}>
          <Normal>RTL normal behavior</Normal>
          <Noflip>RTL noflip</Noflip>
        </Box>
      </CacheProvider>
    </Box>
  );
}
```
:::

# フォーカスの表示（Focus visible）

Material UIのコンポーネント全体に、キーボードでのフォーカスを示す外側の線または内側の線を当てます。

バージョン9.4から、Material UIは、キーボードでのフォーカスを目に見える形で示す表示に、CSSで組み込みの対応をしています。このページのデモは、フォーカスの表示だけを見せるために、リップルを無効にしています。

:::message
【この本の注釈】このページの要点
- テーマに`focusVisible: true`を指定すると、ButtonBaseから派生するコンポーネントに、キーボードでフォーカスしたときの表示が付きます
- 既定の表示は、`palette.primary.main`の色で2pxの実線を、2px離して描くoutlineです
- `focusVisible`にCSSのオブジェクトを渡すと、色を変えたり、box-shadowを重ねたり、outlineをbox-shadowに置き換えたりできます
- Tabのように内側に表示を描くコンポーネントは、`insetOverrides`で表示を変えます
- 有効にすると、Chipなどの半透明の背景によるフォーカスのスタイルは取り除かれ、テーマの表示に統一されます
:::

## 使い方（Usage）

テーマに`focusVisible: true`を設定すると、[ButtonBase](https://mui.com/material-ui/api/button-base/)から派生するすべてのコンポーネントに、キーボードでフォーカスを受けたとき（マウスなどではなく）に既定のフォーカスの表示が描かれます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({ focusVisible: true });
```

既定のフォーカスの表示は、`palette.primary.main`の色で2ピクセルの実線のoutlineを、2ピクセル離して描くものです。

デモ「FocusVisibleDefault」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#usage)）

![デモ「FocusVisibleDefault」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleDefault.png =700x)

```tsx
<ThemeProvider theme={theme}>
  <Stack spacing={2} sx={{ alignItems: 'center' }}>
    <Typography variant="body2" color="text.secondary">
      Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.
    </Typography>
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Button variant="outlined">Outlined</Button>
      <IconButton aria-label="delete">
        <DeleteIcon />
      </IconButton>
    </Stack>
  </Stack>
</ThemeProvider>
```

:::details FocusVisibleDefault.tsx（コードの全体、32行）
```tsx:FocusVisibleDefault.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleDefault() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.
        </Typography>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Button variant="outlined">Outlined</Button>
          <IconButton aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

:::message

outlineを使う理由

CSSの`outline`は、Webの標準にある最も一般的な表示で、ハイコントラストの配色モードを含むほとんどの環境で動きます。
:::

### 内側のフォーカスの表示（Inner focus indicator）

`Tab`などの一部のコンポーネントは、`overflow`で切り取るコンテナーに切られたり、ほかの要素と重なったりしないように、フォーカスの表示を内側に描きます。

デモ「FocusVisibleInner」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#inner-focus-indicator)）

![デモ「FocusVisibleInner」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleInner.png =700x)

```tsx
<ThemeProvider theme={theme}>
  <Stack spacing={2} sx={{ alignItems: 'center' }}>
    <Typography variant="body2" color="text.secondary">
      Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs
      scroller cannot clip it.
    </Typography>
    <Tabs value={value} onChange={handleChange}>
      <Tab label="One" />
      <Tab label="Two" />
      <Tab label="Three" />
    </Tabs>
  </Stack>
</ThemeProvider>
```

:::details FocusVisibleInner.tsx（コードの全体、35行）
```tsx:FocusVisibleInner.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleInner() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs
          scroller cannot clip it.
        </Typography>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="One" />
          <Tab label="Two" />
          <Tab label="Three" />
        </Tabs>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

内側にフォーカスの表示を描くコンポーネントの一覧は、下の[すべてのデモ](https://mui.com/material-ui/customization/focus-visible/#full-focus-visible-demo)を見てください。

### 色の付いた面のコンテナー（Colored surface container）

キーボードでのフォーカスの表示に対応するコンポーネントは、`AppBar`、`Alert`、`SnackbarContent`の中でレンダーされると、box-shadowによる表示をもう1層加えて描きます。これは、独自のbox-shadowを指定しない限り、フォーカスの表示の機能を有効にすると既定で付きます。

デモ「FocusVisibleColoredSurface」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#colored-surface-container)）

![デモ「FocusVisibleColoredSurface」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleColoredSurface.png =700x)

:::details FocusVisibleColoredSurface.tsx（コード、80行）
```tsx:FocusVisibleColoredSurface.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import SnackbarContent from '@mui/material/SnackbarContent';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleColoredSurface() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={3} sx={{ alignItems: 'center' }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ alignSelf: 'center' }}
        >
          Press <kbd>Tab</kbd> — a background-colored box-shadow renders behind the
          outline so the ring stays visible on the colored surface.
        </Typography>
        <AppBar position="static" sx={{ borderRadius: 1 }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Title
            </Typography>
            <Button color="inherit">Login</Button>
            <IconButton color="inherit" aria-label="add">
              <AddIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Alert
          variant="filled"
          severity="error"
          action={
            <React.Fragment>
              <Button color="inherit" size="small">
                UNDO
              </Button>
              <IconButton color="inherit" size="small" aria-label="close">
                <CloseIcon fontSize="inherit" />
              </IconButton>
            </React.Fragment>
          }
        >
          Something went wrong
        </Alert>
        <SnackbarContent
          message="Message sent"
          action={
            <Button color="inherit" size="small">
              UNDO
            </Button>
          }
        />
      </Stack>
    </ThemeProvider>
  );
}
```
:::

## カスタマイズ（Customization）

`focusVisible`は、既定のスタイルとマージするCSSのオブジェクトを渡してカスタマイズできます。

### outlineの色を変える（Changing the outline color）

色を変えるなどしてoutlineをカスタマイズするには、outlineの色を指定したオブジェクトを`focusVisible`のノードに渡し、既定のoutlineのスタイルとマージします。

```js
// Recolor only; width and offset stay at the curated 2px.
createTheme({ focusVisible: { outlineColor: '#9c27b0' } });
```

デモ「FocusVisibleRecolor」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#changing-the-outline-color)）

![デモ「FocusVisibleRecolor」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleRecolor.png =700x)

```tsx
<ThemeProvider theme={theme}>
  <Button variant="outlined">Tab to me</Button>
</ThemeProvider>
```

:::details FocusVisibleRecolor.tsx（コードの全体、19行）
```tsx:FocusVisibleRecolor.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

// Merge over the curated default: recolor only, width and offset stay at 2px.
const theme = createTheme({
  focusVisible: { outlineColor: '#9c27b0' },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleRecolor() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="outlined">Tab to me</Button>
    </ThemeProvider>
  );
}
```
:::

### box-shadowを2層めに使う（Use box-shadow as a second layer）

`boxShadow`は、outlineに置き換わるのではなく、outlineの上に加わります。これは、どの背景の上でも見える2色の輪（WCAGの達成方法[C40](https://www.w3.org/WAI/WCAG21/Techniques/css/C40)）を作るのに役立ちます。Material UIは、内側にフォーカスの表示を描くコンポーネントではbox-shadowを自動で内側に向けるので、1層だけの単純な値がどこでも使えます。

```js
createTheme({
  focusVisible: {
    /* inner indicator */
    outlineColor: '#F9F9F9',
    outlineOffset: 0,
    /* outer indicator */
    boxShadow: '0 0 0 4px #193146',
  },
});
```

:::message
自分でフォーカスのbox-shadowを持つコンポーネントは、両方の層を組み合わせます。たとえば、ButtonとFabは、フォーカスのときのエレベーションを保ったまま、その上に上のbox-shadowを一緒に描きます。
:::

:::message alert
box-shadowは1層だけにしてください。コンマで区切った値には対応していません。内側にフォーカスの表示を描くコンポーネントでは最初の層だけが内側に向けられ、それより後の層は外側に向いたまま切り取られて見えなくなります。これらのコンポーネントで複数の層を使うには、[`insetOverrides`](https://mui.com/material-ui/customization/focus-visible/#customizing-the-inner-focus-indicator)で設定します。

2色の輪を作るには、2つのbox-shadowの層を重ねるのではなく、上のように`outlineColor`と`boxShadow`を重ねます。
:::

デモ「FocusVisibleBoxShadow」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#use-box-shadow-as-a-second-layer)）

![デモ「FocusVisibleBoxShadow」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleBoxShadow.png =700x)

:::details FocusVisibleBoxShadow.tsx（コード、75行）
```tsx:FocusVisibleBoxShadow.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

const theme = createTheme({
  focusVisible: {
    /* inner indicator */
    outlineColor: '#193146',
    outlineOffset: 2,
    /* outer indicator */
    boxShadow: '0 0 0 4px #FFF',
  },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleBoxShadow() {
  const [cardTab, setCardTab] = React.useState(0);
  const [appBarTab, setAppBarTab] = React.useState(0);
  const handleCardChange = (event: React.SyntheticEvent, newValue: number) => {
    setCardTab(newValue);
  };
  const handleAppBarChange = (event: React.SyntheticEvent, newValue: number) => {
    setAppBarTab(newValue);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> — the light outline or the dark box-shadow keeps
          contrast on either background.
        </Typography>
        <Card
          sx={{
            px: 3,
            minHeight: 64,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <Button variant="outlined">Tab to me</Button>
          <Tabs value={cardTab} onChange={handleCardChange}>
            <Tab label="Tab one" />
            <Tab label="Tab two" />
          </Tabs>
        </Card>
        <AppBar position="static" sx={{ borderRadius: 1 }}>
          <Toolbar sx={{ gap: 3 }}>
            <Button variant="outlined" color="inherit">
              Tab to me
            </Button>
            <Tabs
              value={appBarTab}
              onChange={handleAppBarChange}
              textColor="inherit"
              indicatorColor="secondary"
            >
              <Tab label="Tab one" />
              <Tab label="Tab two" />
            </Tabs>
          </Toolbar>
        </AppBar>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

内側にフォーカスの表示を描くコンポーネントで別のbox-shadowを描くには、[内側のフォーカスの表示をカスタマイズする](https://mui.com/material-ui/customization/focus-visible/#customizing-the-inner-focus-indicator)を見てください。

### outlineをbox-shadowに置き換える（Replace outline with box-shadow）

outlineをすべてbox-shadowによる表示に置き換えるには、`outlineColor: 'transparent'`でoutlineを隠します。

```js
createTheme({
  focusVisible: {
    outlineColor: 'transparent',
    boxShadow: '0 0 0 3px #1976d2',
  },
});
```

:::message
outlineは`outline: 'none'`ではなく`outlineColor: 'transparent'`で隠してください。[強制カラーモード](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)では、ブラウザがbox-shadowを取り除き、outlineをシステムの色に強制するので、透明にしたoutlineが表示としてふたたび現れます。`outline: 'none'`はoutlineを取り除くので、キーボードでのフォーカスの表示がまったく無くなります。
:::
