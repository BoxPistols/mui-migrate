---
title: "部品：CSS Baseline・InitColorSchemeScript・useMediaQuery"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS Baseline](https://mui.com/material-ui/react-css-baseline/)
- [InitColorSchemeScript](https://mui.com/material-ui/react-init-color-scheme-script/)
- [useMediaQuery](https://mui.com/material-ui/react-use-media-query/)
- [CssBaseline API](https://mui.com/material-ui/api/css-baseline/)
- [InitColorSchemeScript API](https://mui.com/material-ui/api/init-color-scheme-script/)
- [ScopedCssBaseline API](https://mui.com/material-ui/api/scoped-css-baseline/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# CSSの基準（CSS Baseline）

CssBaselineコンポーネントは、整った、一貫した、簡素な土台のスタイルを最初に用意し、その上に作り始められるようにします。

:::message
【この本の注釈】このページの要点
- CssBaselineは、ページ全体のCSSを整えるコンポーネントで、アプリの最上位に1つ置きます
- 一部の範囲だけに当てたいときは`ScopedCssBaseline`を使います
- 余白の除去、背景色、`box-sizing`、本文のタイポグラフィを設定します
- `enableColorScheme`を付けると、テーマの`palette.mode`に合わせて`color-scheme`を設定します
:::

## 全体のリセット（Global reset）

HTMLの要素と属性のスタイルをそろえる設定を集めた[normalize.css](https://github.com/necolas/normalize.css)を知っている人もいるでしょう。

```jsx
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';

export default function MyApp() {
  return (
    <React.Fragment>
      <CssBaseline />
      {/* The rest of your application */}
    </React.Fragment>
  );
}
```

## 子要素の範囲に限る（Scoping on children）

ただし、Webサイトを少しずつMaterial UIへ移行している場合は、全体のリセットを使えないことがあります。`ScopedCssBaseline`コンポーネントを使うと、基準のスタイルを子要素だけに当てられます。

```jsx
import * as React from 'react';
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import MyApp from './MyApp';

export default function MyApp() {
  return (
    <ScopedCssBaseline>
      {/* The rest of your application */}
      <MyApp />
    </ScopedCssBaseline>
  );
}
```

注意：box-sizingの衝突を避けるため、上の例のように`ScopedCssBaseline`を最初にインポートしてください。

## 方針（Approach）

### ページ（Page）

ページ全体の既定のスタイルを良くするため、`<html>`要素と`<body>`要素を変えます。具体的には次のとおりです。

- すべてのブラウザーで、外側の余白（margin）を取り除きます。
- Material Designの既定の背景色を当てます。通常の機器では[`theme.palette.background.default`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette.background)を使い、印刷では白の背景を使います。
- `CssBaseline`に`enableColorScheme`を渡すと、`<html>`に[`color-scheme`](https://web.dev/articles/color-scheme)を当てて、ネイティブのコンポーネントの色を設定します。使う値は、テーマのプロパティ`theme.palette.mode`から取ります。

### レイアウト（Layout）

- `<html>`要素で、`box-sizing`を全体に`border-box`に設定します。`*::before`と`*::after`を含むすべての要素がこのプロパティを継承するように宣言します。これにより、内側の余白（padding）や枠線のために、要素の宣言した幅を超えることがなくなります。

### スクロールバー（Scrollbars）

:::message alert
このAPIは非推奨です。代わりに[color-scheme](#%E9%85%8D%E8%89%B2%E3%81%AE%E6%96%B9%E5%BC%8F%EF%BC%88color-scheme%EF%BC%89)を使うことを検討してください。
:::

スクロールバーの色をカスタマイズして、コントラストを上げられます（特にWindowsで）。テーマに次のコードを足します（ダークモードの場合）。

```jsx
import darkScrollbar from '@mui/material/darkScrollbar';

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: (themeParam) => ({
        body: themeParam.palette.mode === 'dark' ? darkScrollbar() : null,
      }),
    },
  },
});
```

ただし、この補助の関数を使う（そして`-webkit-scrollbar`をカスタマイズする）と、macOSで常にスクロールバーが表示されるようになることに注意してください。

### 配色の方式（Color scheme）

このAPIは、@mui/material（バージョン5.1.0）で入りました。CSSの`color-scheme`プロパティを使って、スクロールバーなどのネイティブのコンポーネントを`"light"`と`"dark"`のモードで切り替えます。有効にするには、次のように`enableColorScheme=true`を設定します。

```jsx
<CssBaseline enableColorScheme />

// or

<ScopedCssBaseline enableColorScheme >
  {/* The rest of your application using color-scheme*/}
</ScopedCssBaseline>
```

:::message
【この本の注釈】補足：テーマに`colorSchemes`があるとき、`enableColorScheme`はテーマの配色ごとのセレクターに、それぞれの`palette.mode`の`color-scheme`を当てます（根拠：MUI v9.6.0のCssBaselineの実装）。
:::

### タイポグラフィ（Typography）

- `<html>`に基準のfont-sizeは宣言しませんが、16px（ブラウザーの既定）を前提にします。`<html>`の既定のフォントの大きさを変えたときの影響については、[テーマのドキュメント](https://mui.com/material-ui/customization/typography/#html-font-size)のページで詳しく説明しています。
- `<body>`要素に、`theme.typography.body1`のスタイルを設定します。
- `<b>`要素と`<strong>`要素のfont-weightを、`theme.typography.fontWeightBold`に設定します。
- Robotoのフォントがきれいに表示されるよう、独自のフォントのスムージングを有効にします。

## カスタマイズ（Customization）

これらのコンポーネントの出力を変えるには、ドキュメントの[全体のカスタマイズ](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)の節を見てください。

# InitColorSchemeScript

InitColorSchemeScriptコンポーネントは、サーバーサイドレンダリングするアプリケーションで起きるダークモードのちらつきをなくします。

:::message
【この本の注釈】このページの要点
- `InitColorSchemeScript`は、Reactより先に動くスクリプトで、利用者の設定に応じた属性を付けて、最初のレンダーから正しい配色にします
- テーマで`cssVariables`の`colorSchemeSelector`を設定し、`<body>`の最初の子としてレンダーします
- `attribute` propで、付ける属性を`data`・`class`・`%s`を含む任意の形から選べます
- `attribute`と`defaultMode`を変えたら、テーマの`colorSchemeSelector`と`ThemeProvider`の`defaultMode`も同じ値にそろえます
:::

## はじめに（Introduction）

`InitColorSchemeScript`コンポーネントは、サーバーサイドレンダリング（SSR）するアプリケーションで起きることのある、ダークモードのちらつきを取り除くために使います。このスクリプトはReactより先に動き、利用者の設定に基づいて属性を付けます。それにより、最初のレンダーで正しいカラーモードが当たります。

利用者にとって最もよい体験にするには、ライトとダークの両方のモードに対応した、サーバーでレンダーするMaterial UIのアプリならどれにも、このコンポーネントを組み込んでください。

## 基本（Basics）

まず、テーマで`colorSchemeSelector: 'data'`を指定してCSS変数を有効にします。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data',
  },
});

function App() {
  return <ThemeProvider theme={theme}>{/* Your app */}</ThemeProvider>;
}
```

次に、`InitColorSchemeScript`コンポーネントを`<body>`タグの最初の子としてレンダーします。

以下の節では、Next.jsで使うときに`InitColorSchemeScript`コンポーネントをどこでレンダーするかを詳しく説明します。

### Next.jsのApp Router（Next.js App Router）

`InitColorSchemeScript`コンポーネントを、ルートの`layout`ファイルに置きます。

```js:src/app/layout.tsx
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="data" />
        {props.children}
      </body>
    </html>
  );
}
```

### Next.jsのPages Router（Next.js Pages Router）

`InitColorSchemeScript`コンポーネントを、独自の`_document`ファイルに置きます。

```js:pages/_document.tsx
import { Html, Head, Main, NextScript } from 'next/document';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function MyDocument(props) {
  return (
    <Html lang="en">
      <Head>{/* tags */}</Head>
      <body>
        <InitColorSchemeScript attribute="data" />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
```

## カスタマイズ（Customization）

### class属性（Class attribute）

DOMの要素にクラスを付けるには、`attribute` propを`"class"`にします。

```js
<InitColorSchemeScript attribute="class" />
```

こうすると、利用者のシステムの設定に応じて、カラースキームを付けるノード（既定は`<html>`）にクラス名が設定されます。

```html
<html class="dark"></html>
```

:::message
【この本の注釈】補足：カラースキームを付けるノードは`colorSchemeNode` propで変えられます。既定値は`'document.documentElement'`です。型の説明では、この値は固定の値にし、利用者の入力から作らないよう求めています（根拠：MUI v9.6.0のInitColorSchemeScriptの型）。
:::

### 任意の属性（Arbitrary attribute）

DOMの要素に任意の属性を付けるには、`attribute` propで`%s`を置き換えの印として使います。

```js
<InitColorSchemeScript attribute="[data-theme='%s']" /> // <html data-theme="dark">
<InitColorSchemeScript attribute=".mode-%s" /> // <html class="mode-dark">
```

### 既定のモード（Default mode）

利用者が初めてページを訪れたときのモードを指定するには、`defaultMode` propを設定します。

たとえば、初めて訪れた利用者にダークモードを見せたいなら、`defaultMode` propを`"dark"`にします。

```js
<InitColorSchemeScript defaultMode="dark" />
```

:::message
【この本の注釈】補足：`defaultMode`に渡せるのは`'system'`・`'light'`・`'dark'`で、既定値は`'system'`です。この値が使われるのは、モードを保存するlocalStorage（既定のキーは`'mui-mode'`）が空のときです（根拠：MUI v9.6.0のInitColorSchemeScriptの型）。
:::

## 注意点（Caveats）

### 属性（Attribute）

`attribute` propをカスタマイズするときは、テーマの`colorSchemeSelector`を、使っている属性に合わせて必ず設定してください。

```js
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'same value as the `attribute` prop',
  },
});
```

### 既定のモード（Default mode）

`defaultMode` propをカスタマイズするときは、`ThemeProvider`コンポーネントにも必ず同じ設定をしてください。

```js
<ThemeProvider theme={theme} defaultMode="dark">
```

# useMediaQuery

このReactのフックは、CSSのメディアクエリに一致するかどうかを監視します。クエリに一致するかどうかに応じて、コンポーネントをレンダーし分けられます。

おもな特徴は次のとおりです。

- Reactの慣習に沿ったAPIです。
- 性能が高く、値を定期的に問い合わせるのではなく、ドキュメントを監視してメディアクエリの変化を検知します。
- [gzipで圧縮して1.1 kB](https://bundlephobia.com/package/@mui/material)です。
- サーバーサイドレンダリングに対応しています。

:::message
【この本の注釈】このページの要点
- `useMediaQuery`は、CSSのメディアクエリに一致するかどうかを真偽値で返すフックです
- テーマの`theme.breakpoints.up('sm')`などの補助の関数をクエリとして渡せます
- テストの環境では`matchMedia`の実装を用意する必要があり、`css-mediaquery`を使う方法が勧められています
- サーバーサイドレンダリングでは、要求から端末の特徴を推測し、`ssrMatchMedia`で`matchMedia`の実装を渡します
:::

## 基本のメディアクエリ（Basic media query）

フックの第1引数にメディアクエリを渡します。メディアクエリの文字列には、有効なCSSのメディアクエリであれば何でも使えます。たとえば[`'(prefers-color-scheme: dark)'`](https://mui.com/material-ui/customization/dark-mode/#system-preference)です。

デモ「SimpleMediaQuery」（[公式サイトで動きを見る](https://mui.com/material-ui/react-use-media-query/#basic-media-query)）

```html-embed
<div class="mui-demo"><span>(min-width:600px) matches: true</span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<span>{`(min-width:600px) matches: ${matches}`}</span>
```

:::details SimpleMediaQuery.tsx（コードの全体、7行）
```tsx:SimpleMediaQuery.tsx
import useMediaQuery from '@mui/material/useMediaQuery';

export default function SimpleMediaQuery() {
  const matches = useMediaQuery('(min-width:600px)');

  return <span>{`(min-width:600px) matches: ${matches}`}</span>;
}
```
:::

:::message alert
印刷用にドキュメントを変えるために`'print'`のクエリを使うことには対応していません。再レンダーで加えた変更が正しく反映されないことがあるためです。この目的には、代わりに`sx` propの`displayPrint`のフィールドを使えます。詳しくは[MUI System—Display in print](https://mui.com/system/display/#display-in-print)を参照してください。
:::

## ブレークポイントの補助の関数を使う（Using breakpoint helpers）

Material UIの[ブレークポイントの補助の関数](https://mui.com/material-ui/customization/breakpoints/)は、次のように使えます。

```jsx
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

function MyComponent() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up('sm'));

  return <span>{`theme.breakpoints.up('sm') matches: ${matches}`}</span>;
}
```

デモ「ThemeHelper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-use-media-query/#using-breakpoint-helpers)）

```html-embed
<div class="mui-demo"><span>theme.breakpoints.up('sm') matches: true</span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <MyComponent />
</ThemeProvider>
```

:::details ThemeHelper.tsx（コードの全体、19行）
```tsx:ThemeHelper.tsx
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

function MyComponent() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up('sm'));

  return <span>{`theme.breakpoints.up('sm') matches: ${matches}`}</span>;
}

const theme = createTheme();

export default function ThemeHelper() {
  return (
    <ThemeProvider theme={theme}>
      <MyComponent />
    </ThemeProvider>
  );
}
```
:::

別の方法として、テーマを第1引数に受け取るコールバック関数を使うこともできます。

```jsx
import useMediaQuery from '@mui/material/useMediaQuery';

function MyComponent() {
  const matches = useMediaQuery((theme) => theme.breakpoints.up('sm'));

  return <span>{`theme.breakpoints.up('sm') matches: ${matches}`}</span>;
}
```

注意：既定のテーマには対応していません。親のテーマのプロバイダーでテーマを渡す必要があります。

## JavaScriptの書き方を使う（Using JavaScript syntax）

[json2mq](https://github.com/akiran/json2mq)を使うと、JavaScriptのオブジェクトからメディアクエリの文字列を作れます。

デモ「JavaScriptMedia」（[公式サイトで動きを見る](https://mui.com/material-ui/react-use-media-query/#using-javascript-syntax)）

```html-embed
<div class="mui-demo"><span>{ minWidth: 600 } matches: true</span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<span>{`{ minWidth: 600 } matches: ${matches}`}</span>
```

:::details JavaScriptMedia.tsx（コードの全体、12行）
```tsx:JavaScriptMedia.tsx
import json2mq from 'json2mq';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function JavaScriptMedia() {
  const matches = useMediaQuery(
    json2mq({
      minWidth: 600,
    }),
  );

  return <span>{`{ minWidth: 600 } matches: ${matches}`}</span>;
}
```
:::

## テスト（Testing）

テストの環境には、[matchMedia](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia)の実装が必要です。

たとえば、[jsdomはまだこれに対応していません](https://jestjs.io/docs/manual-mocks#mocking-methods-which-are-not-implemented-in-jsdom)。ポリフィルで補ってください。これを模倣するには、[css-mediaquery](https://github.com/ericf/css-mediaquery)を使うことを勧めます。

```js
import mediaQuery from 'css-mediaquery';

function createMatchMedia(width) {
  return (query) => ({
    matches: mediaQuery.match(query, {
      width,
    }),
    addEventListener: () => {},
    removeEventListener: () => {},
  });
}

describe('MyTests', () => {
  beforeAll(() => {
    window.matchMedia = createMatchMedia(window.innerWidth);
  });
});
```

## クライアントサイドだけのレンダリング（Client-side only rendering）

サーバーサイドのハイドレーションを行うには、フックは2回レンダーする必要があります。1回目はサーバーの値である`defaultMatches`で、2回目は解決した値でレンダーします。この2回のレンダリングには、遅くなるという欠点があります。返り値をクライアントサイドでのみ使う場合は、`noSsr`のオプションを`true`にできます。

```js
const matches = useMediaQuery('(min-width:600px)', { noSsr: true });
```

また、テーマで全体に対して有効にすることもできます。

```js
const theme = createTheme({
  components: {
    MuiUseMediaQuery: {
      defaultProps: {
        noSsr: true,
      },
    },
  },
});
```

:::message
`createRoot()`のAPI（React 18で導入された、クライアントサイド専用のAPI）を使う場合は、`noSsr`に効果が無いことに注意してください。
:::

## サーバーサイドレンダリング（Server-side rendering）

:::message alert
サーバーサイドレンダリングとクライアントサイドのメディアクエリは、根本的に相性が良くありません。この得失を理解しておいてください。対応は部分的なものにとどまります。
:::

まずは、クライアントサイドのCSSのメディアクエリに頼ることを試してください。たとえば、次のものを使えます。

- [`<Box display>`](https://mui.com/system/display/#hiding-elements)
- [`themes.breakpoints.up(x)`](https://mui.com/material-ui/customization/breakpoints/#css-media-queries)
- または[`sx prop`](https://mui.com/system/getting-started/the-sx-prop/)

上のどの方法も使えない場合は、この節の続きを読み進めてください。

まず、クライアントの要求の特徴をサーバーで推測する必要があります。次のどちらかを選べます。

- ユーザーエージェント：クライアントのユーザーエージェントの文字列を解析して情報を取り出します。ユーザーエージェントの解析には[ua-parser-js](https://github.com/faisalman/ua-parser-js)を使うことを勧めます。
- クライアントヒント：クライアントがサーバーに送るヒントを読み取ります。この機能は[どこでも使えるわけではない](https://caniuse.com/#search=client%20hint)ことに注意してください。

最後に、先ほど推測した特徴を使って、[matchMedia](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia)の実装を`useMediaQuery`に渡す必要があります。matchMediaを模倣するには、[css-mediaquery](https://github.com/ericf/css-mediaquery)を使うことを勧めます。

たとえば、サーバーサイドでは次のようにします。

```js
import * as ReactDOMServer from 'react-dom/server';
import parser from 'ua-parser-js';
import mediaQuery from 'css-mediaquery';
import { createTheme, ThemeProvider } from '@mui/material/styles';

function handleRender(req, res) {
  const deviceType = parser(req.headers['user-agent']).device.type || 'desktop';
  const ssrMatchMedia = (query) => ({
    matches: mediaQuery.match(query, {
      // The estimated CSS width of the browser.
      width: deviceType === 'mobile' ? '0px' : '1024px',
    }),
  });

  const theme = createTheme({
    components: {
      // Change the default options of useMediaQuery
      MuiUseMediaQuery: {
        defaultProps: {
          ssrMatchMedia,
        },
      },
    },
  });

  const html = ReactDOMServer.renderToString(
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>,
  );

  // …
}
```

デモ「ServerSide」（[公式サイトで動きを見る](https://mui.com/material-ui/react-use-media-query/#server-side-rendering)）

```html-embed
<div class="mui-demo"><span>(min-width:600px) matches: true</span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<ThemeProvider<Theme>
  theme={{
    components: {
      MuiUseMediaQuery: {
        // Change the default options of useMediaQuery
        defaultProps: { ssrMatchMedia },
      },
    },
  }}
>
  <MyComponent />
</ThemeProvider>
```

:::details ServerSide.tsx（コードの全体、34行）
```tsx:ServerSide.tsx
import mediaQuery from 'css-mediaquery';
import type { Theme } from '@mui/material/styles';
import { ThemeProvider } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

function MyComponent() {
  const matches = useMediaQuery('(min-width:600px)');

  return <span>{`(min-width:600px) matches: ${matches}`}</span>;
}

export default function ServerSide() {
  const ssrMatchMedia = (query: string) => ({
    matches: mediaQuery.match(query, {
      // The estimated CSS width of the browser.
      width: 800,
    }),
  });

  return (
    <ThemeProvider<Theme>
      theme={{
        components: {
          MuiUseMediaQuery: {
            // Change the default options of useMediaQuery
            defaultProps: { ssrMatchMedia },
          },
        },
      }}
    >
      <MyComponent />
    </ThemeProvider>
  );
}
```
:::

ハイドレーションの結果を一致させるために、クライアントサイドにも同じ独自のmatchMediaの実装を渡してください。

## `withWidth()`からの移行（Migrating from `withWidth()`）

高階コンポーネントの`withWidth()`は、ページの画面の幅を注入します。同じ動きは、`useWidth`のフックで再現できます。

デモ「UseWidth」（[公式サイトで動きを見る](https://mui.com/material-ui/react-use-media-query/#migrating-from-withwidth)）

```html-embed
<div class="mui-demo"><span>width: sm</span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <MyComponent />
</ThemeProvider>
```

:::details UseWidth.tsx（コードの全体、38行）
```tsx:UseWidth.tsx
import type { Breakpoint, Theme } from '@mui/material/styles';
import { ThemeProvider, useTheme, createTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

type BreakpointOrNull = Breakpoint | null;

/**
 * Be careful using this hook. It only works because the number of
 * breakpoints in theme is static. It will break once you change the number of
 * breakpoints. See https://legacy.reactjs.org/docs/hooks-rules.html#only-call-hooks-at-the-top-level
 */
function useWidth() {
  const theme: Theme = useTheme();
  const keys: readonly Breakpoint[] = [...theme.breakpoints.keys].reverse();
  return (
    keys.reduce((output: BreakpointOrNull, key: Breakpoint) => {
      // TODO: uncomment once we enable eslint-plugin-react-compiler // eslint-disable-next-line react-compiler/react-compiler -- useMediaQuery is called inside callback
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const matches = useMediaQuery(theme.breakpoints.up(key));
      return !output && matches ? key : output;
    }, null) || 'xs'
  );
}

function MyComponent() {
  const width = useWidth();
  return <span>{`width: ${width}`}</span>;
}

const theme = createTheme();

export default function UseWidth() {
  return (
    <ThemeProvider theme={theme}>
      <MyComponent />
    </ThemeProvider>
  );
}
```
:::

## API

### `useMediaQuery(query, [options]) => matches`

#### 引数（Arguments）

1. `query`（string | func）：扱うメディアクエリを表す文字列か、（コンテキストの）テーマを受け取って文字列を返すコールバック関数です。
2. `options`（object、省略可）：

- `options.defaultMatches`（bool、省略可）：サーバーでは`window.matchMedia()`を使えないため、最初のマウントのときは既定の一致の値を返します。既定値は`false`です。
- `options.matchMedia`（func、省略可）：matchMediaの独自の実装を渡せます。iframeの中のウィンドウを扱うときに使えます。
- `options.noSsr`（bool、省略可）：既定値は`false`です。サーバーサイドのハイドレーションを行うには、フックは2回レンダーする必要があります。1回目はサーバーの値である`defaultMatches`で、2回目は解決した値でレンダーします。この2回のレンダリングには、遅くなるという欠点があります。返り値をクライアントサイドでのみ使う場合は、このオプションを`true`にできます。
- `options.ssrMatchMedia`（func、省略可）：matchMediaの独自の実装を渡せます。サーバーサイドでレンダーするときに使われます。

注：既定のオプションは、テーマの[`default props`](https://mui.com/material-ui/customization/theme-components/#theme-default-props)の機能で、`MuiUseMediaQuery`のキーを使って変えられます。

#### 返り値（Returns）

`matches`：ドキュメントが現在メディアクエリに一致していれば`true`、一致していなければ`false`です。

#### 例（Examples）

```jsx
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function SimpleMediaQuery() {
  const matches = useMediaQuery('(min-width:600px)');

  return <span>{`(min-width:600px) matches: ${matches}`}</span>;
}
```

# APIリファレンス

## CssBaseline API

ReactのCssBaselineコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [CSS Baseline](#css%E3%81%AE%E5%9F%BA%E6%BA%96%EF%BC%88css-baseline%EF%BC%89)

### インポート（Import）
```jsx
import CssBaseline from '@mui/material/CssBaseline';
// or
import { CssBaseline } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

その上に組み立てていくための、整っていて一貫した簡潔な土台を手早く用意します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ノードを囲むことができます。 |
| enableColorScheme | bool | false | theme.palette.modeを使うために、CSSのcolor-schemeプロパティを有効にします。詳細は<https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme>を、ブラウザーの対応状況は<https://caniuse.com/?search=color-scheme>を参照してください。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CssBaseline/CssBaseline.js)を見ることを検討してください。

## InitColorSchemeScript API

ReactのInitColorSchemeScriptコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [InitColorSchemeScript](#initcolorschemescript)

### インポート（Import）
```jsx
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
// or
import { InitColorSchemeScript } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| attribute | string | 'data-mui-color-scheme' | カラースキームを当てるためのDOM属性です。 |
| colorSchemeNode | string | 'document.documentElement' | color-scheme属性を付けるノードです（文字列で渡します）。固定の値にしてください。利用者の入力から作ってはいけません。 |
| colorSchemeStorageKey | string | 'mui-color-scheme' | colorSchemeを保存するのに使うlocalStorageのキーです。 |
| defaultDarkColorScheme | string | 'dark' | ダークモードで使う既定のカラースキームです。 |
| defaultLightColorScheme | string | 'light' | ライトモードで使う既定のカラースキームです。 |
| defaultMode | 'dark'\| 'light'\| 'system' | 'system' | ストレージが空のとき（利用者の最初の訪問時）の既定のモードです。 |
| modeStorageKey | string | 'mui-mode' | modeを保存するのに使うlocalStorageのキーです。 |
| nonce | string | \- | CSPのヘッダーのためにインラインのスクリプトに渡すnonceの文字列です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InitColorSchemeScript/InitColorSchemeScript.tsx)を見ることを検討してください。

## ScopedCssBaseline API

ReactのScopedCssBaselineコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [CSS Baseline](#css%E3%81%AE%E5%9F%BA%E6%BA%96%EF%BC%88css-baseline%EF%BC%89)

### インポート（Import）
```jsx
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
// or
import { ScopedCssBaseline } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| enableColorScheme | bool | theme.palette.modeを使うために、CSSのcolor-schemeプロパティを有効にします。詳細は<https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme>を、ブラウザーの対応状況は<https://caniuse.com/?search=color-scheme>を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiScopedCssBaseline`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiScopedCssBaseline-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ScopedCssBaseline/ScopedCssBaseline.js)を見ることを検討してください。
