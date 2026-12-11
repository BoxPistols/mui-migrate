---
title: "ダークモード（Dark mode）"
original: "Dark mode"
---

# ダークモード（Dark mode）

<p class="description">Material UIには、ライト（既定）とダークの2つのパレットのモードがあります。</p>

:::annot
このページの要点
- 常にダークにするなら`palette.mode: 'dark'`、利用者の設定に合わせるなら`colorSchemes: { dark: true }`を使います
- モードの読み取りと切り替えは`useColorScheme`フックで行い、最初のレンダーでは`mode`が`undefined`になります
- 利用者の選択は既定で`localStorage`に保存され、`storageManager` propで保存先を替えたり保存をやめたりできます
- モードごとのスタイルは`theme.palette.mode`で分けず、`theme.applyStyles()`で書きます
- サーバーサイドレンダリングでのちらつきは、CSS変数と`InitColorSchemeScript`コンポーネントで防ぎます
:::

:::success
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

{{"demo": "DarkTheme.js", "bg": "inline", "hideToolbar": true}}

`<ThemeProvider>`コンポーネントの中に`<CssBaseline />`を加えると、アプリの背景もダークモードになります。

:::warning
この方法でダークモードを設定できるのは、[既定のパレット](/material-ui/customization/default-theme/)を使っている場合だけです。独自のパレットを使っている場合は、`mode`に合った値を持たせてください。その方法は次の節で説明します。
:::

### ダークのパレットを上書きする（Overriding the dark palette）

既定のパレットを上書きするには、16進数、RGB、HSLのいずれかの形式で独自の色を書いた[パレットのオブジェクト](/material-ui/customization/palette/#default-colors)を渡します。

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

パレットの構造について詳しくは、[パレットのドキュメント](/material-ui/customization/palette/)を見てください。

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
- 配色が変わるときに[トランジションを無効にする](#disable-transitions)ことを選べます

:::info
`colorSchemes`のAPIは、以前からある機能の限られた`palette`のAPIを強化したものです。上に挙げた機能は`colorSchemes`のAPIでしか使えないため、`palette`のAPIよりも`colorSchemes`のAPIを使うことを勧めます。`colorSchemes`と`palette`の両方を渡すと、`palette`が優先されます。
:::

:::annot
補足：`palette`が上書きするのは、既定の配色（`palette.mode`と同じ側。指定が無ければライト）だけです。もう一方の配色には、`colorSchemes`に書いた値がそのまま使われます（根拠：MUI v9.6.0の`createTheme()`が返す`colorSchemes`の値）。
:::

:::success
システムの設定の機能を試すには、[CSSのメディア機能`prefers-color-scheme`をエミュレートする](https://developer.chrome.com/docs/devtools/rendering/emulate-css#emulate_css_media_feature_prefers-color-scheme)ガイドに従ってください。
:::

### メディアのprefers-color-schemeを参照する（Accessing media prefers-color-scheme）

この設定は、[`useMediaQuery`](/material-ui/react-use-media-query/)フックと[`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme)のメディアクエリーで使えます。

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

[組み込みの対応](#built-in-support)で利用者がモードを切り替えられるようにするには、`useColorScheme`フックを使ってモードを読み取り、更新します。

:::info
最初のレンダーでは`mode`は常に`undefined`になります。次のデモのようにこの場合を扱ってください。扱わないと、ハイドレーションの不一致のエラーが起きることがあります。
:::

{{"demo": "ToggleColorMode.js", "defaultCodeOpen": false}}

:::annot
補足：`useColorScheme`は`@mui/material/styles`から読み込みます。返り値には`mode`と`setMode`のほか、`systemMode`（`mode`が`'system'`のときの実際のモード）や`setColorScheme`などがあります（根拠：MUI v9.6.0の型`@mui/system`の`ColorSchemeContextValue`）。
:::

## ストレージマネージャー（Storage manager）

既定では、配色の[組み込みの対応](#built-in-support)は、ブラウザの`localStorage`のAPIを使って、利用者のモードと配色の設定を保存します。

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

:::warning
[SSRのちらつきを防ぐ](/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)ために`InitColorSchemeScript`コンポーネントを使っている場合は、独自のストレージマネージャーに`localStorage`の実装を含めなければなりません。
:::

### ストレージを無効にする（Disable storage）

ストレージマネージャーを無効にするには、`storageManager` propに`null`を渡します。

```tsx
<ThemeProvider theme={theme} storageManager={null}>
  ...
</ThemeProvider>
```

:::warning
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

:::info
`defaultMode`の値には`'light'`、`'dark'`、`'system'`のいずれかを指定できます。
:::

### InitColorSchemeScriptコンポーネント（InitColorSchemeScript component）

[SSRのちらつきを防ぐ](/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)ために`InitColorSchemeScript`コンポーネントを使っている場合は、`ThemeProvider`コンポーネントに渡したものと同じ値を`defaultMode`に設定しなければなりません。

```js
<InitColorSchemeScript defaultMode="dark">
```

## ダークモードでスタイルを当てる（Styling in dark mode）

特定のモードにスタイルを当てるには、`theme.applyStyles()`ユーティリティーを使います。

スタイルを切り替えるのに`theme.palette.mode`を確かめるよりも、この関数を使うことを勧めます。次の利点があるためです。

<!-- #target-branch-reference -->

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

:::warning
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

:::annot
補足：`theme.applyStyles()`は、オブジェクトのスプレッド構文で混ぜずに配列で並べ、配列の最後に置くことが勧められています（根拠：MUI v9.6.0の型`@mui/system`の`applyStyles`の説明）。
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

<img src="/static/material-ui/dark-mode/dark-mode-flicker.gif" style="width: 814px; border-radius: 8px;" alt="An example video that shows a page that initially loads correctly in dark mode but quickly flickers to light mode." width="1628" height="400" />

### 解決策：CSS変数（The solution: CSS variables）

この問題を解くには、スタイルとテーマの新しい取り組み方が要ります（この機能の実装について詳しくは、[CSS変数への対応についてのRFC](https://github.com/mui/material-ui/issues/27651)を見てください）。

CSSのメディアの`prefers-color-scheme`を使ってライトとダークのモードに対応する必要があるアプリケーションでは、[CSS変数の機能](/material-ui/customization/css-theme-variables/usage/#light-and-dark-modes)を有効にすると問題が解決します。

ただし、モードを手動で切り替えられるようにしたい場合は、ちらつきを防ぐのに、CSS変数と`InitColorSchemeScript`コンポーネントを組み合わせる必要があります。詳しくは[SSRのちらつきを防ぐ](/material-ui/customization/css-theme-variables/configuration/#preventing-ssr-flickering)の節を見てください。
