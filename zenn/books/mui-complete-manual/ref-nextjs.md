---
title: "連携：Next.js"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Next.js integration](https://mui.com/material-ui/integrations/nextjs/)
:::

# Next.jsとの統合（Next.js integration）

Material UIをNext.jsで使う方法を説明します。

:::message
[Material UI + Next.jsのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-nextjs)を使うと、AIのコーディングアシスタントに、この統合についての情報をすべて渡せます。App Router、SSRのキャッシュのプロバイダー、`next/font`、CSSのレイヤーも含みます。
:::

:::message
【この本の注釈】このページの要点
- App Routerでは、`app/layout.tsx`で`<body>`の中を`AppRouterCacheProvider`で囲み、サーバーで生成したCSSを`<head>`に入れます
- Pages Routerでは、`_document.tsx`で`documentGetInitialProps`と`DocumentHeadTags`を、`_app.tsx`で`AppCacheProvider`を使います
- `next/font`のRobotoは`className`で当て、テーマの`typography.fontFamily`をCSS変数にしないことで、Roboto向けの字間を保ちます
- Emotion以外のスタイルの方法と併用するときは、`enableCssLayer: true`でMaterial UIのスタイルを`@layer mui`に入れます
- `useSearchParams()`を呼ぶクライアントの部分は`<Suspense>`で囲み、最終的な見た目に近い大きさのフォールバックを置きます
:::

## App Router

この節では、Next.jsの[App Router](https://nextjs.org/docs/app)とMaterial UIを統合する手順を説明します。App Routerは[Pages Router](#pages-router)を発展させたもので、現時点では、バージョン13以降のNext.jsで新しいアプリケーションを作るときに推奨されている方法です。

### 依存パッケージのインストール（Installing the dependencies）

まず、`@mui/material`と`next`がインストール済みであることを確かめます。次に、以下のコマンドのいずれかを実行して依存パッケージをインストールします。

```bash:npm
npm install @mui/material-nextjs @emotion/cache
```

```bash:pnpm
pnpm add @mui/material-nextjs @emotion/cache
```

```bash:yarn
yarn add @mui/material-nextjs @emotion/cache
```

### 設定（Configuration）

`app/layout.tsx`の中で`AppRouterCacheProvider`をインポートし、`<body>`の下にあるすべての要素をそれで囲みます。

```diff:app/layout.tsx
+import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
 // or `v1X-appRouter` if you are using Next.js v1X

 export default function RootLayout(props) {
   return (
     <html lang="en">
       <body>
+        <AppRouterCacheProvider>
           {props.children}
+        </AppRouterCacheProvider>
       </body>
     </html>
   );
 }
```

:::message
`AppRouterCacheProvider`コンポーネントは、Next.jsが.htmlのページをチャンクに分けてクライアントへストリーミングする際に、MUI Systemがサーバーで生成したCSSを集める役割を持ちます。

`AppRouterCacheProvider`コンポーネントを使うことは必須ではありませんが、スタイルが`<body>`の中に描かれず`<head>`に追加されるように、使うことを推奨します。なぜこのほうがよいかは、https://github.com/mui/material-ui/issues/26561#issuecomment-855286153 を参照してください。
:::

#### 独自のキャッシュ（任意）（Custom cache (optional)）

既定の[キャッシュのオプション](https://emotion.sh/docs/@emotion/cache#options)を上書きするには、`options` propを使います。たとえば次のコードは、CSSのキーを`css`に変える方法を示しています（既定は`mui`です）。

```diff
  <AppRouterCacheProvider
+   options={{ key: 'css' }}
  >
    {children}
  </AppRouterCacheProvider>
```

:::message
【この本の注釈】補足：サーバーで生成したCSSをページに入れないと、HTMLだけが先に描かれ、クライアントでCSSが入るまで画面がちらつきます（FOUC）。Next.jsを使わない場合のサーバーサイドレンダリングの手順は、公式のServer renderingのページで説明されています（根拠：公式のServer renderingのページ）。
:::

### フォントの最適化（Font optimization）

[Next.jsのフォントの最適化](https://nextjs.org/docs/app/getting-started/fonts)をMaterial UIと統合するには、`src/app/layout.tsx`で、フォントの`className`を`<html>`要素に加えます。

```diff:app/layout.tsx
 import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
+import { Roboto } from 'next/font/google';

+const roboto = Roboto({
+  weight: ['300', '400', '500', '700'],
+  subsets: ['latin'],
+  display: 'swap',
+});

 export default function RootLayout(props) {
   const { children } = props;
   return (
+    <html lang="en" className={roboto.className}>
       <body>
          <AppRouterCacheProvider>
              {children}
          </AppRouterCacheProvider>
       </body>
     </html>
   );
 }
```

この方法では、テーマの既定の`fontFamily`を変えないため、Roboto向けに調整されたMaterial UIのタイポグラフィの字間（letter-spacing）の値がそのまま保たれます。Next.jsはビルド時にフォントをプリロードし、自身で配信するため、ブラウザは`"Roboto"`を参照するすべての要素でこのフォントを使います。Material UIのコンポーネントも含みます。

:::message alert
テーマで`typography.fontFamily`を`var(--font-roboto)`にするのは避けてください。Material UIは、`fontFamily`が既定のフォントの並びと完全に一致するときにだけ、Roboto向けの字間を当てます。CSS変数にするとこの判定を通らず、タイポグラフィのすべてのバリアントから字間が外れます。Robotoではなく独自のフォントを使う場合は、後の[独自のフォント](#%E7%8B%AC%E8%87%AA%E3%81%AE%E3%83%95%E3%82%A9%E3%83%B3%E3%83%88%EF%BC%88custom-font%EF%BC%89)を参照してください。
:::

:::message
【この本の注釈】補足：MUI v9.6.0の`createTypography`では、既定のフォントの並びは`"Roboto", "Helvetica", "Arial", sans-serif`で、`fontFamily`がこの文字列と一致するときだけ各バリアントに`letterSpacing`を付けています（根拠：MUI v9.6.0の`@mui/material/styles/createTypography.js`）。
:::

### 独自のフォント（Custom font）

Roboto以外の独自のフォントを使うには、フォントをCSS変数として読み込み、テーマで`typography.fontFamily`を設定します。`'use client'`ディレクティブを付けたテーマのファイルを作ります。

```ts:src/theme.ts
'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    fontFamily: 'var(--font-inter)',
  },
});

export default theme;
```

次に、`src/app/layout.tsx`で、`variable`の名前を付けてフォントを読み込み、それを`<html>`要素に当てます。

```diff:app/layout.tsx
 import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
+import { Inter } from 'next/font/google';
+import { ThemeProvider } from '@mui/material/styles';
+import theme from '../theme';

+const inter = Inter({
+  subsets: ['latin'],
+  display: 'swap',
+  variable: '--font-inter',
+});

 export default function RootLayout(props) {
   const { children } = props;
   return (
+    <html lang="en" className={inter.variable}>
       <body>
          <AppRouterCacheProvider>
+           <ThemeProvider theme={theme}>
              {children}
+           </ThemeProvider>
          </AppRouterCacheProvider>
       </body>
     </html>
   );
 }
```

テーマについて詳しくは、[テーマのガイド](https://mui.com/material-ui/customization/theming/)のページを参照してください。

### CSSテーマ変数（CSS theme variables）

[CSSテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)を使うには、`cssVariables`フラグを有効にします。

```diff:src/theme.ts
 'use client';
 const theme = createTheme({
+  cssVariables: true,
 });
```

[CSSテーマ変数の利点](https://mui.com/material-ui/customization/css-theme-variables/overview/#advantages)と、[SSRでのちらつきを防ぐ](https://mui.com/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)方法も参照してください。

### ほかのスタイルの方法との併用（Using other styling solutions）

Emotion以外のスタイルの方法でMaterial UIのコンポーネントをカスタマイズしている場合は、`options` propで`enableCssLayer: true`を設定します。

```js
<AppRouterCacheProvider options={{ enableCssLayer: true }}>
```

このオプションを使うと、Material UIが生成したスタイルがCSSの`@layer mui`ルールで囲まれます。これにより、CSS Modules、Tailwind CSS、あるいは`@layer`を使わない素のCSSとMaterial UIを併用するとき、名前の無いレイヤーのスタイルがMaterial UIのスタイルを上書きします。

詳しくは、[MDNのCSSレイヤーのドキュメント](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer)を参照してください。

:::message
【この本の注釈】補足：レイヤーを複数に分ける方法や、App RouterとPages Routerそれぞれでの設定は、公式のCSS Layersのページで説明されています（根拠：公式のCSS Layersのページ）。
:::

### Next.js v16のクライアントコンポーネントの制約（Next.js v16 Client Component restriction）

Next.jsの`Link`をMaterial UIの`component` propに渡して`Functions cannot be passed directly to Client Components`のエラーが出る場合は、次のように`use client`ディレクティブを付けたラッパーのコンポーネントを作る必要があります。

```tsx:src/components/Link.tsx
'use client';
import Link, { LinkProps } from 'next/link';

export default Link;
```

次に、Next.jsの`Link`をこのラッパーのコンポーネントに置き換えます。

```diff:src/app/page.tsx
- import Link from 'next/link';
+ import Link from '../components/Link';
  ...
  <Button component={Link} href="/about" variant="contained">
    Go to About Page
  </Button>
```

### URLで決まるUIとSuspenseの境界（URL-driven UI and the Suspense boundary）

クライアントコンポーネントが、URLを読むNext.js App Routerのフックを使う場合（たとえば、絞り込み・タブ・ページ送りのために`next/navigation`の`useSearchParams()`を使う場合）、Next.jsはReactのツリーのその部分を`<Suspense>`の境界で囲むことを求めます。囲まないと、Suspenseの境界が無いことについて、ビルドの失敗や実行時のメッセージが出ることがあります（挙動はNext.jsのバージョンと、静的なレンダリングか動的なレンダリングかによって変わります）。

これはMaterial UIでよく見られる形です。`Table`、`Tabs`、`TextField`などの操作部品は、クエリ文字列と同期するクライアントコンポーネントとして実装されることが多いためです。

推奨する構成：できるだけ`page.tsx`をサーバーコンポーネントのままにし、`useSearchParams`を呼ぶクライアントの部分木だけを`<Suspense>`で囲みます。

レイアウトの中で場所を確保するUI（ツールバー、絞り込み、タブのバーなど）には、`fallback={null}`（または空のフォールバック）を使わないでください。そうすると、サーバーと最初にストリーミングされるHTMLにはその部分木が含まれず、実際の内容はクライアントでハイドレーションした後にしか現れません。その結果、レイアウトのずれが起きやすく、CLSが悪化します。最終的なUIに近い大きさと構造のフォールバックを使ってください。たとえば、読み込み後のコンポーネントと同じ`minHeight`、flexの方向、ブレークポイントを持つ`Stack`や`Box`の中に、Material UIの`Skeleton`を置きます。

```tsx:app/orders/page.tsx
import { Suspense } from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import OrdersToolbar from './OrdersToolbar';

function OrdersToolbarFallback() {
  return (
    <Stack
      direction="row"
      spacing={2}
      useFlexGap
      sx={{ flexWrap: 'wrap', alignItems: 'center', minHeight: 56 }}
    >
      <Skeleton
        variant="rounded"
        height={40}
        sx={{ minWidth: 200, flexGrow: { xs: 1, sm: 0 } }}
      />
      <Skeleton variant="rounded" width={120} height={40} />
      <Box sx={{ flexGrow: 1 }} />
      <Skeleton variant="rounded" width={100} height={40} />
    </Stack>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<OrdersToolbarFallback />}>
      <OrdersToolbar />
    </Suspense>
  );
}
```

`OrdersToolbar`は、`'use client'`を付けたファイルで、`useSearchParams()`を呼び、Material UIのコンポーネントをレンダーするものを想定しています。フォールバックのレイアウトとSkeletonの大きさは、実際のツールバー（または絞り込みの行）にできるだけ合うように調整してください。

詳細やバージョンごとの注意は、Next.jsのドキュメントの[`useSearchParams`](https://nextjs.org/docs/app/api-reference/functions/use-search-params)を参照してください。

## Pages Router

この節では、Next.jsの[Pages Router](https://nextjs.org/docs/pages/building-your-application)とMaterial UIを統合する手順を、[サーバーサイドレンダリング](https://nextjs.org/docs/pages/building-your-application/rendering/server-side-rendering)（SSR）と[静的サイト生成](https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation)（SSG）の両方について説明します。

### 依存パッケージのインストール（Installing the dependencies）

まず、`@mui/material`と`next`がインストール済みであることを確かめます。次に、以下のコマンドのいずれかを実行して依存パッケージをインストールします。

```bash:npm
npm install @mui/material-nextjs @emotion/cache @emotion/server
```

```bash:pnpm
pnpm add @mui/material-nextjs @emotion/cache @emotion/server
```

```bash:yarn
yarn add @mui/material-nextjs @emotion/cache @emotion/server
```

### 設定（Configuration）

`pages/_document.tsx`ファイルの中で、次のようにします。

- `documentGetInitialProps`をインポートし、Documentの`getInitialProps`として使います。
- `DocumentHeadTags`をインポートし、`<Head>`の中でレンダーします。

```diff:pages/_document.tsx
+import {
+  DocumentHeadTags,
+  documentGetInitialProps,
+} from '@mui/material-nextjs/v15-pagesRouter';
 // or `v1X-pagesRouter` if you are using Next.js v1X

 export default function MyDocument(props) {
   return (
     <Html lang="en">
       <Head>
+        <DocumentHeadTags {...props} />
         ...
       </Head>
       <body>
         <Main />
         <NextScript />
       </body>
     </Html>
   );
 }

+MyDocument.getInitialProps = async (ctx) => {
+  const finalProps = await documentGetInitialProps(ctx);
+  return finalProps;
+};
```

次に、`pages/_app.tsx`の中で`AppCacheProvider`コンポーネントをインポートし、ルート要素としてレンダーします。

```diff:pages/_app.tsx
+import { AppCacheProvider } from '@mui/material-nextjs/v15-pagesRouter';
 // Or `v1X-pages` if you are using Next.js v1X

 export default function MyApp(props) {
   return (
+    <AppCacheProvider {...props}>
       <Head>
         ...
       </Head>
       ...
+    </AppCacheProvider>
   );
 }
```

:::message
【この本の注釈】補足：原文では、このコードのコメントが`v1X-pages`となっています。しかし、同じコードのインポート先は`v15-pagesRouter`で、ページ内のほかの例のコメントも`v1X-pagesRouter`です。Next.jsのバージョンに合わせて変えるのは`v15`の部分で、`v1X-pagesRouter`の形が正しいと考えられます（根拠：公式のNext.js integrationのページ）。
:::

:::message
`AppCacheProvider`コンポーネントは、Next.jsが.htmlのページをレンダーしてクライアントへ送る際に、MUI Systemがサーバーで生成したCSSを集める役割を持ちます。

`AppCacheProvider`コンポーネントを使うことは必須ではありませんが、スタイルが`<body>`の中に描かれず`<head>`に追加されるように、使うことを推奨します。なぜこのほうがよいかは、https://github.com/mui/material-ui/issues/26561#issuecomment-855286153 を参照してください。
:::

#### 独自のキャッシュ（任意）（Custom cache (optional)）

独自の[Emotionのキャッシュ](https://emotion.sh/docs/@emotion/cache)を使うには、`_document.tsx`で`emotionCache`プロパティに渡します。

```diff:pages/_document.tsx
 ...

 MyDocument.getInitialProps = async (ctx) => {
   const finalProps = await documentGetInitialProps(ctx, {
+    emotionCache: createCustomCache(),
   });
   return finalProps;
 };
```

#### カスケードレイヤー（任意）（Cascade layers (optional)）

[カスケードレイヤー](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers)（`@layer`）を有効にするには、`enableCssLayer: true`を付けて新しいキャッシュを作り、`_document.tsx`と`_app.tsx`の両方で`emotionCache`プロパティに渡します。

```diff:pages/_document.tsx
+import { createEmotionCache } from '@mui/material-nextjs/v15-pagesRouter';
 ...

 MyDocument.getInitialProps = async (ctx) => {
   const finalProps = await documentGetInitialProps(ctx, {
+    emotionCache: createEmotionCache({ enableCssLayer: true }),
   });
   return finalProps;
 };
```

```diff:pages/_app.tsx
+import { createEmotionCache } from '@mui/material-nextjs/v15-pagesRouter';
  ...

+const clientCache = createEmotionCache({ enableCssLayer: true });

+ export default function MyApp({ emotionCache = clientCache }) {
    return (
+     <AppCacheProvider emotionCache={emotionCache}>
        <Head>
          ...
        </Head>
        ...
      </AppCacheProvider>
    );
  }
```

#### アプリの拡張（任意）（App enhancement (optional)）

`plugins`プロパティに配列を渡すと、アプリに機能を追加できます。たとえば、JSSやstyled-componentsを使っている場合に、そのスタイルをサーバーサイドでレンダーする機能です。

各プラグインは、次のプロパティを持つ必要があります。

- `enhanceApp`：`App`コンポーネントを受け取り、新しいアプリのコンポーネントを返す高階コンポーネント。
- `resolveProps`：初期のpropsを受け取り、新しいpropsのオブジェクトを返す関数。

実行時には、まず各プラグインの`enhanceApp`が上から順に呼ばれ、次に`resolveProps`について同じ処理が繰り返されます。

```js
import { ServerStyleSheet } from 'styled-components';

MyDocument.getInitialProps = async (ctx) => {
  const jssSheets = new JSSServerStyleSheets();
  const styledComponentsSheet = new ServerStyleSheet();

  try {
    const finalProps = await documentGetInitialProps(ctx, {
      emotionCache: createEmotionCache(),
      plugins: [
        {
          // styled-components
          enhanceApp: (App) => (props) =>
            styledComponentsSheet.collectStyles(<App {...props} />),
          resolveProps: async (initialProps) => ({
            ...initialProps,
            styles: [
              styledComponentsSheet.getStyleElement(),
              ...initialProps.styles,
            ],
          }),
        },
        {
          // JSS
          enhanceApp: (App) => (props) => jssSheets.collect(<App {...props} />),
          resolveProps: async (initialProps) => {
            const css = jssSheets.toString();
            return {
              ...initialProps,
              styles: [
                ...initialProps.styles,
                <style
                  id="jss-server-side"
                  key="jss-server-side"
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{ __html: css }}
                />,
                <style id="insertion-point-jss" key="insertion-point-jss" />,
              ],
            };
          },
        },
      ],
    });
    return finalProps;
  } finally {
    styledComponentsSheet.seal();
  }
};
```

### TypeScript

TypeScriptを使っている場合は、Documentのpropsのインターフェイスに`DocumentHeadTagsProps`を加えます。

```diff
+import type { DocumentHeadTagsProps } from '@mui/material-nextjs/v15-pagesRouter';
 // or `v1X-pagesRouter` if you are using Next.js v1X

+export default function MyDocument(props: DocumentProps & DocumentHeadTagsProps) {
   ...
 }
```

### フォントの最適化（Font optimization）

[Next.jsのフォントの最適化](https://nextjs.org/docs/pages/getting-started/fonts)をMaterial UIと統合するには、`pages/_app.tsx`を開き、フォントの`className`をルート要素に加えます。

```diff:pages/_app.tsx
 import * as React from 'react';
 import Head from 'next/head';
 import { AppProps } from 'next/app';
 import { AppCacheProvider } from '@mui/material-nextjs/v15-pagesRouter';
+import { Roboto } from 'next/font/google';

+const roboto = Roboto({
+  weight: ['300', '400', '500', '700'],
+  subsets: ['latin'],
+  display: 'swap',
+});

 export default function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider {...props}>
      <Head>...</Head>
+     <main className={roboto.className}>
          <Component {...pageProps} />
+     </main>
    </AppCacheProvider>
  );
 }
```

この方法では、テーマの既定の`fontFamily`を変えないため、Roboto向けに調整されたMaterial UIのタイポグラフィの字間（letter-spacing）の値がそのまま保たれます。Next.jsはビルド時にフォントをプリロードし、自身で配信するため、ブラウザは`"Roboto"`を参照するすべての要素でこのフォントを使います。Material UIのコンポーネントも含みます。

:::message alert
テーマで`typography.fontFamily`を`var(--font-roboto)`にするのは避けてください。Material UIは、`fontFamily`が既定のフォントの並びと完全に一致するときにだけ、Roboto向けの字間を当てます。CSS変数にするとこの判定を通らず、タイポグラフィのすべてのバリアントから字間が外れます。Robotoではなく独自のフォントを使う場合は、後の[独自のフォント](#%E7%8B%AC%E8%87%AA%E3%81%AE%E3%83%95%E3%82%A9%E3%83%B3%E3%83%88%EF%BC%88custom-font%EF%BC%89-1)を参照してください。
:::

### 独自のフォント（Custom font）

Roboto以外の独自のフォントを使うには、フォントをCSS変数として読み込み、テーマで`typography.fontFamily`を設定します。`pages/_app.tsx`で次のようにします。

```diff:pages/_app.tsx
 import * as React from 'react';
 import Head from 'next/head';
 import { AppProps } from 'next/app';
 import { AppCacheProvider } from '@mui/material-nextjs/v15-pagesRouter';
+import { ThemeProvider, createTheme } from '@mui/material/styles';
+import { Inter } from 'next/font/google';

+const inter = Inter({
+  subsets: ['latin'],
+  display: 'swap',
+  variable: '--font-inter',
+});

+const theme = createTheme({
+  typography: {
+    fontFamily: 'var(--font-inter)',
+  },
+});

 export default function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider {...props}>
      <Head>...</Head>
+     <ThemeProvider theme={theme}>
+       <main className={inter.variable}>
          <Component {...pageProps} />
+       </main>
+     </ThemeProvider>
    </AppCacheProvider>
  );
 }
```

テーマについて詳しくは、[テーマのガイド](https://mui.com/material-ui/customization/theming/)を参照してください。

### CSSテーマ変数（CSS theme variables）

[CSSテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)を使うには、`cssVariables`フラグを有効にします。

```diff:src/theme.ts
 'use client';
 const theme = createTheme({
+  cssVariables: true,
 });
```

[CSSテーマ変数の利点](https://mui.com/material-ui/customization/css-theme-variables/overview/#advantages)と、[SSRでのちらつきを防ぐ](https://mui.com/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)方法も参照してください。
