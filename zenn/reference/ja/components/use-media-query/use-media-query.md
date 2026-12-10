---
title: "useMediaQuery"
original: "useMediaQuery"
---

# useMediaQuery

<p class="description">このReactのフックは、CSSのメディアクエリに一致するかどうかを監視します。クエリに一致するかどうかに応じて、コンポーネントをレンダーし分けられます。</p>

おもな特徴は次のとおりです。

- Reactの慣習に沿ったAPIです。
- 性能が高く、値を定期的に問い合わせるのではなく、ドキュメントを監視してメディアクエリの変化を検知します。
- [gzipで圧縮して1.1 kB](https://bundlephobia.com/package/@mui/material)です。
- サーバーサイドレンダリングに対応しています。

:::annot
このページの要点
- `useMediaQuery`は、CSSのメディアクエリに一致するかどうかを真偽値で返すフックです
- テーマの`theme.breakpoints.up('sm')`などの補助の関数をクエリとして渡せます
- テストの環境では`matchMedia`の実装を用意する必要があり、`css-mediaquery`を使う方法が勧められています
- サーバーサイドレンダリングでは、要求から端末の特徴を推測し、`ssrMatchMedia`で`matchMedia`の実装を渡します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## 基本のメディアクエリ（Basic media query）

フックの第1引数にメディアクエリを渡します。メディアクエリの文字列には、有効なCSSのメディアクエリであれば何でも使えます。たとえば[`'(prefers-color-scheme: dark)'`](/material-ui/customization/dark-mode/#system-preference)です。

{{"demo": "SimpleMediaQuery.js", "defaultCodeOpen": true}}

:::warning
印刷用にドキュメントを変えるために`'print'`のクエリを使うことには対応していません。再レンダーで加えた変更が正しく反映されないことがあるためです。この目的には、代わりに`sx` propの`displayPrint`のフィールドを使えます。詳しくは[MUI System—Display in print](/system/display/#display-in-print)を参照してください。
:::

## ブレークポイントの補助の関数を使う（Using breakpoint helpers）

Material UIの[ブレークポイントの補助の関数](/material-ui/customization/breakpoints/)は、次のように使えます。

```jsx
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

function MyComponent() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up('sm'));

  return <span>{`theme.breakpoints.up('sm') matches: ${matches}`}</span>;
}
```

{{"demo": "ThemeHelper.js", "defaultCodeOpen": false}}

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

{{"demo": "JavaScriptMedia.js", "defaultCodeOpen": true}}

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

:::info
`createRoot()`のAPI（React 18で導入された、クライアントサイド専用のAPI）を使う場合は、`noSsr`に効果が無いことに注意してください。
:::

## サーバーサイドレンダリング（Server-side rendering）

:::warning
サーバーサイドレンダリングとクライアントサイドのメディアクエリは、根本的に相性が良くありません。この得失を理解しておいてください。対応は部分的なものにとどまります。
:::

まずは、クライアントサイドのCSSのメディアクエリに頼ることを試してください。たとえば、次のものを使えます。

- [`<Box display>`](/system/display/#hiding-elements)
- [`themes.breakpoints.up(x)`](/material-ui/customization/breakpoints/#css-media-queries)
- または[`sx prop`](/system/getting-started/the-sx-prop/)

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

{{"demo": "ServerSide.js", "defaultCodeOpen": false}}

ハイドレーションの結果を一致させるために、クライアントサイドにも同じ独自のmatchMediaの実装を渡してください。

## `withWidth()`からの移行（Migrating from `withWidth()`）

高階コンポーネントの`withWidth()`は、ページの画面の幅を注入します。同じ動きは、`useWidth`のフックで再現できます。

{{"demo": "UseWidth.js"}}

## API

### `useMediaQuery(query, [options]) => matches`

#### 引数（Arguments）

1. `query`（string | func）：扱うメディアクエリを表す文字列か、（コンテキストの）テーマを受け取って文字列を返すコールバック関数です。
2. `options`（object、省略可）：

- `options.defaultMatches`（bool、省略可）：サーバーでは`window.matchMedia()`を使えないため、最初のマウントのときは既定の一致の値を返します。既定値は`false`です。
- `options.matchMedia`（func、省略可）：matchMediaの独自の実装を渡せます。iframeの中のウィンドウを扱うときに使えます。
- `options.noSsr`（bool、省略可）：既定値は`false`です。サーバーサイドのハイドレーションを行うには、フックは2回レンダーする必要があります。1回目はサーバーの値である`defaultMatches`で、2回目は解決した値でレンダーします。この2回のレンダリングには、遅くなるという欠点があります。返り値をクライアントサイドでのみ使う場合は、このオプションを`true`にできます。
- `options.ssrMatchMedia`（func、省略可）：matchMediaの独自の実装を渡せます。サーバーサイドでレンダーするときに使われます。

注：既定のオプションは、テーマの[`default props`](/material-ui/customization/theme-components/#theme-default-props)の機能で、`MuiUseMediaQuery`のキーを使って変えられます。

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
