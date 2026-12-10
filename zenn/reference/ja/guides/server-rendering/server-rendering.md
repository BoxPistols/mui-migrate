---
title: "サーバーでのレンダー（Server rendering）"
original: "Server rendering"
---

# サーバーでのレンダー（Server rendering）

<p class="description">サーバーサイドレンダリングの最もよくある使い道は、利用者（または検索エンジンのクローラー）が最初にアプリをリクエストしたときの、最初のレンダーを扱うことです。</p>

サーバーはリクエストを受け取ると、必要なコンポーネントをHTMLの文字列にレンダーし、それをレスポンスとしてクライアントに送ります。そこから先は、クライアントがレンダーを引き受けます。

:::annot
このページの要点
- サーバーで必要なCSSをページに入れないと、HTMLだけが先に描かれ、CSSが入るまでちらつき（FOUC）が起きます
- リクエストごとに新しいEmotionのキャッシュを作り、`CacheProvider`と`ThemeProvider`で包んでレンダーし、CSSを取り出してHTMLに入れます
- クライアントとサーバーで同じテーマと同じキャッシュの設定を使います
- 完全な実装の例が公式のリポジトリの`examples`フォルダにあります
:::

## サーバーでのMaterial UI（Material UI on the server）

Material UIは、サーバーでレンダーするという制約を前提に、最初から設計されています。ただし、正しく組み込めているかを確かめるのは利用者の役目です。ページに必要なCSSを渡すことが大切です。そうしないと、ページはHTMLだけでレンダーされ、クライアントがCSSを差し込むのを待つことになり、ちらつき（FOUC）が起きます。スタイルをクライアントまで届けるには、次のことが必要です。

1. リクエストのたびに、新しい[`emotion cache`](https://emotion.sh/docs/@emotion/cache)のインスタンスを作る。
2. サーバーサイドのコレクターを使ってReactのツリーをレンダーする。
3. CSSを取り出す。
4. CSSをクライアントに渡す。

クライアントでは、サーバーで差し込んだCSSを取り除く前に、CSSがもう一度差し込まれます。

:::annot
補足：Next.jsのApp Routerでは、サーバーで生成されたCSSを集める役目を`AppRouterCacheProvider`コンポーネントが担います。Next.jsでの設定は、このページの手順ではなく公式のNext.jsの連携のページで説明されています（根拠：公式のNext.js integrationのページ）。
:::

## 準備（Setting up）

次の手順では、サーバーサイドレンダリングの準備の方法を見ていきます。

### テーマ（The theme）

クライアントとサーバーで共有するテーマを作ります。

```js title="theme.js"
import { createTheme } from '@mui/material/styles';
import { red } from '@mui/material/colors';

// Create a theme instance.
const theme = createTheme({
  palette: {
    primary: {
      main: '#556cd6',
    },
    secondary: {
      main: '#19857b',
    },
    error: {
      main: red.A400,
    },
  },
});

export default theme;
```

### サーバー側（The server-side）

サーバー側の大まかな形を次に示します。[app.use](https://expressjs.com/en/api.html)を使って[Expressのミドルウェア](https://expressjs.com/en/guide/using-middleware.html)を設定し、サーバーに来るすべてのリクエストを扱います。Expressやミドルウェアに慣れていなくても、`handleRender`関数がサーバーがリクエストを受け取るたびに呼ばれる、ということだけ押さえておけば十分です。

```js title="server.js"
import express from 'express';

// We are going to fill these out in the sections to follow.
function renderFullPage(html, css) {
  /* ... */
}

function handleRender(req, res) {
  /* ... */
}

const app = express();

// This is fired every time the server-side receives a request.
app.use(handleRender);

const port = 3000;
app.listen(port);
```

### リクエストの処理（Handling the request）

リクエストのたびに最初にする必要があるのは、新しい`emotion cache`を作ることです。

レンダーするときは、ルートのコンポーネントである`App`を[`CacheProvider`](https://emotion.sh/docs/cache-provider)と[`ThemeProvider`](https://v6.mui.com/system/styles/api/#themeprovider)で包み、スタイルの設定と`theme`をコンポーネントのツリーのすべてのコンポーネントから使えるようにします。

サーバーサイドレンダリングで鍵になる手順は、コンポーネントの最初のHTMLを、クライアントに送る「前に」レンダーすることです。そのために、[ReactDOMServer.renderToString()](https://react.dev/reference/react-dom/server/renderToString)を使います。

Material UIは、既定のスタイルエンジンとしてEmotionを使います。Emotionのインスタンスからスタイルを取り出す必要があります。そのために、クライアントとサーバーの両方で同じキャッシュの設定を共有する必要があります。

```js title="createEmotionCache.js"
import createCache from '@emotion/cache';

export default function createEmotionCache() {
  return createCache({ key: 'css' });
}
```

これで、新しいEmotionのキャッシュのインスタンスを作り、それを使ってHTMLに必要な重要なスタイルも取り出します。

これを`renderFullPage`関数にどう渡すかは、この後で説明します。

```jsx
import express from 'express';
import * as React from 'react';
import * as ReactDOMServer from 'react-dom/server';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import App from './App';
import theme from './theme';
import createEmotionCache from './createEmotionCache';

function handleRender(req, res) {
  const cache = createEmotionCache();
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache);

  // Render the component to a string.
  const html = ReactDOMServer.renderToString(
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline
            to build upon. */}
        <CssBaseline />
        <App />
      </ThemeProvider>
    </CacheProvider>,
  );

  // Grab the CSS from emotion
  const emotionChunks = extractCriticalToChunks(html);
  const emotionCss = constructStyleTagsFromChunks(emotionChunks);

  // Send the rendered page back to the client.
  res.send(renderFullPage(html, emotionCss));
}

const app = express();

app.use('/build', express.static('build'));

// This is fired every time the server-side receives a request.
app.use(handleRender);

const port = 3000;
app.listen(port);
```

### コンポーネントの最初のHTMLとCSSを差し込む（Inject initial component HTML and CSS）

サーバー側の最後の手順は、コンポーネントの最初のHTMLとCSSを、クライアントでレンダーされるテンプレートに差し込むことです。

```js
function renderFullPage(html, css) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>My page</title>
        ${css}
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
        />
      </head>
      <body>
        <div id="root">${html}</div>
      </body>
    </html>
  `;
}
```

### クライアント側（The client-side）

クライアント側は単純です。サーバー側と同じキャッシュの設定を使うだけです。クライアントのファイルを見ます。

```jsx title="client.js"
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import App from './App';
import theme from './theme';
import createEmotionCache from './createEmotionCache';

const cache = createEmotionCache();

function Main() {
  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline
            to build upon. */}
        <CssBaseline />
        <App />
      </ThemeProvider>
    </CacheProvider>
  );
}

ReactDOM.hydrateRoot(document.querySelector('#root'), <Main />);
```

## 参考になる実装（Reference implementations）

<!-- #target-branch-reference -->

[このチュートリアルの参考になる実装](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-express-ssr)があります。GitHubのリポジトリの`/examples`フォルダには、ほかにもSSRの実装があります。[ほかの例](/material-ui/getting-started/example-projects/)を見てください。
