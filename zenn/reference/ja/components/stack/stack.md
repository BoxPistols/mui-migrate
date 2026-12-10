---
title: "Stack（スタック）"
original: "Stack"
---

# スタック（Stack）

<p class="description">Stackは、要素を縦または横に並べるためのコンテナーのコンポーネントです。</p>

## はじめに（Introduction）

Stackコンポーネントは、直接の子要素を縦または横の軸に沿って並べ、子要素の間には任意で間隔や区切り線を入れられます。

:::info
Stackは1次元のレイアウトに向いています。縦と横の両方に並べたいときは、Gridのほうが適しています。
:::

:::annot
このページの要点
- Stackは子要素を1つの軸に沿って並べ、2次元のレイアウトにはGridを使います
- 間隔は`spacing`、並べる向きは`direction`、区切りは`divider`で決めます
- `direction`と`spacing`は、ブレークポイントごとに値を変えられます
- `useFlexGap`を有効にすると、間隔の実装がflexboxの`gap`になり、子要素のマージンの制約が無くなります
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本（Basics）

```jsx
import Stack from '@mui/material/Stack';
```

Stackコンポーネントは汎用のコンテナーとして働き、並べたい要素を包みます。

子要素の間の間隔は、`spacing`のpropで決めます。間隔の値には、小数を含む任意の数か、文字列を使えます。（このpropは、[`theme.spacing()`](/material-ui/customization/spacing/)のヘルパーでCSSのプロパティに変換されます。）

{{"demo": "BasicStack.js", "bg": true}}

### StackとGrid（Stack vs. Grid）

`Stack`は1次元のレイアウトを扱い、[Grid](/material-ui/react-grid/)は2次元のレイアウトを扱います。既定の向きは`column`で、子要素を縦に積み重ねます。

## 向き（Direction）

既定では、Stackは項目を縦の列に並べます。項目を横の行に並べるには、`direction`のpropを使います。

{{"demo": "DirectionStack.js", "bg": true}}

## 区切り線（Dividers）

各子要素の間に要素を入れるには、`divider`のpropを使います。次のように、[Divider](/material-ui/react-divider/)コンポーネントと組み合わせると特によく合います。

{{"demo": "DividerStack.js", "bg": true}}

## レスポンシブな値（Responsive values）

`direction`や`spacing`の値を、いまのブレークポイントに応じて切り替えられます。

{{"demo": "ResponsiveStack.js", "bg": true}}

## flexboxのgap（Flexbox gap）

間隔の実装に[flexboxの`gap`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)を使うには、`useFlexGap`のpropをtrueにします。

これにより、CSSの入れ子のセレクターを使う既定の実装にある[既知の制約](#limitations)が無くなります。ただし、CSSのflexboxのgapは、一部のブラウザーでは十分に対応されていません。

使う前に、[対応している割合](https://caniuse.com/?search=flex%20gap)を確かめることを勧めます。

{{"demo": "FlexboxGapStack.js", "bg": true}}

すべてのStackにこのpropを設定するには、既定のpropsを持つテーマを作ります。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';

const theme = createTheme({
  components: {
    MuiStack: {
      defaultProps: {
        useFlexGap: true,
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Stack>…</Stack> {/* uses flexbox gap by default */}
    </ThemeProvider>
  );
}
```

## 操作できるデモ（Interactive demo）

次のデモでは、設定を変えたときの見た目の違いを確かめられます。

{{"demo": "InteractiveStack.js", "hideToolbar": true, "bg": true}}

## カスタマイズ（Customization）

[`sx`のprop](/system/getting-started/the-sx-prop/)を使うと、どのStackでもすばやくカスタマイズできます。`sx`はCSSを拡張したもので、MUI Systemのパッケージが公開するすべてのスタイルの関数と、テーマを参照するプロパティを使えます。このpropで項目を中央に揃える例を次に示します。

```jsx
<Stack sx={{ alignItems: 'center' }} />
```

## 制約（Limitations）

### 子要素のマージン（Margin on the children）

既定では、子要素のマージンを変えることには対応していません。

たとえば、次の`Button`コンポーネントの上のマージンは無視されます。

```jsx
<Stack>
  <Button sx={{ marginTop: '30px' }}>...</Button>
</Stack>
```

:::success
この制約を避けるには、[`useFlexGap`](#flexbox-gap)のpropをtrueにして、CSSのflexboxのgapを使う実装に切り替えます。

この制約について詳しくは、この[RFC](https://github.com/mui/material-ui/issues/33754)を参照してください。
:::

### white-space: nowrap

flexの項目の初期値は`min-width: auto`です。このため、子要素が`white-space: nowrap;`を使うと、位置が食い違います。次のコードで問題を再現できます。

```jsx
<Stack direction="row">
  <Typography noWrap>
```

項目をコンテナーの中に収めるには、`min-width: 0`を設定します。

```jsx
<Stack direction="row" sx={{ minWidth: 0 }}>
  <Typography noWrap>
```

{{"demo": "ZeroWidthStack.js", "bg": true}}

## 構造（Anatomy）

Stackコンポーネントは、ルートの`<div>`要素1つでできています。

```html
<div class="MuiStack-root">
  <!-- Stack contents -->
</div>
```
