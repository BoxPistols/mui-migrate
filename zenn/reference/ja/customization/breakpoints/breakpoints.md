---
title: "ブレークポイント（Breakpoints）"
original: "Breakpoints"
---

# ブレークポイント（Breakpoints）

<p class="description">さまざまな場面でブレークポイントを使えるようにするAPIです。</p>

最適なユーザー体験のために、Material Designのインターフェースは、さまざまなブレークポイントでレイアウトを変えられる必要があります。Material UIは、元の[仕様](https://m2.material.io/design/layout/responsive-layout-grid.html#breakpoints)を簡略化した実装を使っています。

ブレークポイントは、さまざまなコンポーネントの内部で、レスポンシブにするために使われています。また、[Grid](/material-ui/react-grid/)コンポーネントを通して、アプリケーションのレイアウトを制御するのにも使えます。

:::annot
このページの要点
- 既定のブレークポイントは`xs`（0px）、`sm`（600px）、`md`（900px）、`lg`（1200px）、`xl`（1536px）の5つです
- `theme.breakpoints`の`up`・`down`・`only`・`not`・`between`で、メディアクエリの文字列を作れます
- `theme.breakpoints.values`で値や名前を変えられます。既定の値を変えるときはすべてを指定します
- TypeScriptで独自の名前を使うときは、`BreakpointOverrides`をモジュール拡張で広げます
:::

## 既定のブレークポイント（Default breakpoints）

各ブレークポイント（キー）は、固定の画面の幅（値）に対応します。

<!-- Keep in sync with packages/mui-system/src/createTheme/createBreakpoints.d.ts -->

- 「xs」、extra-small：0px
- 「sm」、small：600px
- 「md」、medium：900px
- 「lg」、large：1200px
- 「xl」、extra-large：1536px

これらの値は[カスタマイズ](#custom-breakpoints)できます。

## CSSのメディアクエリ（CSS Media Queries）

CSSのメディアクエリは、UIをレスポンシブにするための標準的な方法です。テーマは、そのためにスタイルの補助の関数を5つ用意しています。

- [theme.breakpoints.up(key)](#theme-breakpoints-up-key-media-query)
- [theme.breakpoints.down(key)](#theme-breakpoints-down-key-media-query)
- [theme.breakpoints.only(key)](#theme-breakpoints-only-key-media-query)
- [theme.breakpoints.not(key)](#theme-breakpoints-not-key-media-query)
- [theme.breakpoints.between(start, end)](#theme-breakpoints-between-start-end-media-query)

次のデモでは、画面の幅に応じて背景の色（赤、青、緑）を変えます。

```jsx
const styles = (theme) => ({
  root: {
    padding: theme.spacing(1),
    [theme.breakpoints.down('md')]: {
      backgroundColor: theme.palette.secondary.main,
    },
    [theme.breakpoints.up('md')]: {
      backgroundColor: theme.palette.primary.main,
    },
    [theme.breakpoints.up('lg')]: {
      backgroundColor: green[500],
    },
  },
});
```

{{"demo": "MediaQuery.js"}}

## JavaScriptのメディアクエリ（JavaScript Media Queries）

CSSだけでは足りないこともあります。ブレークポイントの値に応じて、JavaScriptでReactのレンダーのツリーを変えたい場合です。

### useMediaQueryのフック（useMediaQuery hook）

詳しくは[useMediaQuery](/material-ui/react-use-media-query/)のページを参照してください。

## 独自のブレークポイント（Custom breakpoints）

プロジェクトのブレークポイントは、テーマの`theme.breakpoints`の部分で定義します。

<!-- Keep in sync with packages/mui-system/src/createTheme/createBreakpoints.d.ts -->

- [`theme.breakpoints.values`](/material-ui/customization/default-theme/?expand-path=$.breakpoints.values)：既定値は[上の値](#default-breakpoints)です。キーは画面の名前で、値はそのブレークポイントが始まる最小の幅（min-width）です。
- `theme.breakpoints.unit`：既定値は`'px'`です。ブレークポイントの値に使う単位です。
- `theme.breakpoints.step`：既定値は`5`です。ブレークポイントの境界を含めない形にするために使う増分を、100で割ったものです。たとえば`{ step: 5 }`は、`down(500)`が`'(max-width: 499.95px)'`になることを意味します。

既定のブレークポイントの値を変える場合は、すべての値を指定する必要があります。

```jsx
const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});
```

ブレークポイントの数は自由に増やしたり減らしたりでき、名前もプロジェクトに合わせて好きに付けられます。

```js
const theme = createTheme({
  breakpoints: {
    values: {
      mobile: 0,
      tablet: 640,
      laptop: 1024,
      desktop: 1200,
    },
  },
});
```

TypeScriptを使っている場合は、テーマが上の値を受け付けるように、[モジュール拡張](/material-ui/guides/typescript/#customization-of-theme)も使う必要があります。

<!-- Tested with packages/mui-material/test/typescript/breakpointsOverrides.augmentation.tsconfig.json -->

```ts
declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false; // removes the `xs` breakpoint
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true; // adds the `mobile` breakpoint
    tablet: true;
    laptop: true;
    desktop: true;
  }
}
```

## API

### `theme.breakpoints.up(key) => media query`

<!-- Keep in sync with packages/mui-system/src/createTheme/createBreakpoints.d.ts -->

#### 引数（Arguments）

1. `key`（string | number）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ以上（その値を含む）の画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [md, ∞)
    //       [900px, ∞)
    [theme.breakpoints.up('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.down(key) => media query`

<!-- Keep in sync with packages/mui-system/src/createTheme/createBreakpoints.d.ts -->

#### 引数（Arguments）

1. `key`（string | number）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ未満（その値を含まない）の画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [0, md)
    //       [0, 900px)
    [theme.breakpoints.down('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.only(key) => media query`

<!-- Keep in sync with packages/mui-system/src/createTheme/createBreakpoints.d.ts -->

#### 引数（Arguments）

1. `key`（string）：ブレークポイントのキー（`xs`、`sm`など）です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ（その値を含む）から始まり、次のブレークポイントのキーが表す画面の大きさ（その値を含まない）で終わる画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [md, md + 1)
    //       [md, lg)
    //       [900px, 1200px)
    [theme.breakpoints.only('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.not(key) => media query`

<!-- Keep in sync with packages/mui-system/src/createTheme/createBreakpoints.d.ts -->

#### 引数（Arguments）

1. `key`（string）：ブレークポイントのキー（`xs`、`sm`など）です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ（その値を含まない）で終わり、次のブレークポイントのキーが表す画面の大きさ（その値を含む）から始まる画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [xs, md) and [md + 1, ∞)
    //       [xs, md) and [lg, ∞)
    //       [0px, 900px) and [1200px, ∞)
    [theme.breakpoints.not('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.between(start, end) => media query`

<!-- Keep in sync with packages/mui-system/src/createTheme/createBreakpoints.d.ts -->

#### 引数（Arguments）

1. `start`（string）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。
2. `end`（string）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。

:::annot
補足：原文では`start`と`end`の型を「string」としていますが、説明のとおり数値も渡せます。v9.6.0の型では、どちらも`Breakpoint | number`です（根拠：`@mui/system`の`createBreakpoints.d.ts`の型）。
:::

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。第1引数のブレークポイントのキーが表す画面の大きさ以上（その値を含む）で、第2引数のブレークポイントのキーが表す画面の大きさ未満（その値を含まない）の画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [sm, md)
    //       [600px, 900px)
    [theme.breakpoints.between('sm', 'md')]: {
      backgroundColor: 'red',
    },
  },
});
```

## 既定値（Default values）

ブレークポイントの既定値は、[テーマのエクスプローラー](/material-ui/customization/default-theme/?expand-path=$.breakpoints)で調べるか、このページで開発者ツールのコンソールを開いて（`window.theme.breakpoints`）確かめられます。
