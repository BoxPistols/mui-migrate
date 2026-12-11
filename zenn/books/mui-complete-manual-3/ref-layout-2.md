---
title: "部品：Box・Container・Grid・Stack（2/2）スタック（Stack）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Stack](https://mui.com/material-ui/react-stack/)
- [Box API](https://mui.com/material-ui/api/box/)
- [Container API](https://mui.com/material-ui/api/container/)
- [Grid API](https://mui.com/material-ui/api/grid/)
- [PigmentContainer API](https://mui.com/material-ui/api/pigment-container/)
- [PigmentGrid API](https://mui.com/material-ui/api/pigment-grid/)
- [PigmentStack API](https://mui.com/material-ui/api/pigment-stack/)
- [Stack API](https://mui.com/material-ui/api/stack/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スタック（Stack）

Stackは、要素を縦または横に並べるためのコンテナーのコンポーネントです。

## はじめに（Introduction）

Stackコンポーネントは、直接の子要素を縦または横の軸に沿って並べ、子要素の間には任意で間隔や区切り線を入れられます。

:::message
Stackは1次元のレイアウトに向いています。縦と横の両方に並べたいときは、Gridのほうが適しています。
:::

:::message
【この本の注釈】このページの要点
- Stackは子要素を1つの軸に沿って並べ、2次元のレイアウトにはGridを使います
- 間隔は`spacing`、並べる向きは`direction`、区切りは`divider`で決めます
- `direction`と`spacing`は、ブレークポイントごとに値を変えられます
- `useFlexGap`を有効にすると、間隔の実装がflexboxの`gap`になり、子要素のマージンの制約が無くなります
:::

## 基本（Basics）

```jsx
import Stack from '@mui/material/Stack';
```

Stackコンポーネントは汎用のコンテナーとして働き、並べたい要素を包みます。

子要素の間の間隔は、`spacing`のpropで決めます。間隔の値には、小数を含む任意の数か、文字列を使えます。（このpropは、[`theme.spacing()`](https://mui.com/material-ui/customization/spacing/)のヘルパーでCSSのプロパティに変換されます。）

デモ「BasicStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#basics)）

![デモ「BasicStack」の画面](/images/mui-complete-manual/components/stack/BasicStack.png =700x)

```tsx
<Stack spacing={2}>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details BasicStack.tsx（コードの全体、27行）
```tsx:BasicStack.tsx
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function BasicStack() {
  return (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={2}>
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </Box>
  );
}
```
:::

### StackとGrid（Stack vs. Grid）

`Stack`は1次元のレイアウトを扱い、[Grid](https://mui.com/material-ui/react-grid/)は2次元のレイアウトを扱います。既定の向きは`column`で、子要素を縦に積み重ねます。

## 向き（Direction）

既定では、Stackは項目を縦の列に並べます。項目を横の行に並べるには、`direction`のpropを使います。

デモ「DirectionStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#direction)）

![デモ「DirectionStack」の画面](/images/mui-complete-manual/components/stack/DirectionStack.png =700x)

```tsx
<Stack direction="row" spacing={2}>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details DirectionStack.tsx（コードの全体、26行）
```tsx:DirectionStack.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function DirectionStack() {
  return (
    <div>
      <Stack direction="row" spacing={2}>
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </div>
  );
}
```
:::

## 区切り線（Dividers）

各子要素の間に要素を入れるには、`divider`のpropを使います。次のように、[Divider](https://mui.com/material-ui/react-divider/)コンポーネントと組み合わせると特によく合います。

デモ「DividerStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#dividers)）

![デモ「DividerStack」の画面](/images/mui-complete-manual/components/stack/DividerStack.png =700x)

```tsx
<Stack
  direction="row"
  divider={<Divider orientation="vertical" flexItem />}
  spacing={2}
>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details DividerStack.tsx（コードの全体、31行）
```tsx:DividerStack.tsx
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function DividerStack() {
  return (
    <div>
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem />}
        spacing={2}
      >
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </div>
  );
}
```
:::

## レスポンシブな値（Responsive values）

`direction`や`spacing`の値を、いまのブレークポイントに応じて切り替えられます。

デモ「ResponsiveStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#responsive-values)）

![デモ「ResponsiveStack」の画面](/images/mui-complete-manual/components/stack/ResponsiveStack.png =700x)

```tsx
<Stack
  direction={{ xs: 'column', sm: 'row' }}
  spacing={{ xs: 1, sm: 2, md: 4 }}
>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details ResponsiveStack.tsx（コードの全体、29行）
```tsx:ResponsiveStack.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveStack() {
  return (
    <div>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 1, sm: 2, md: 4 }}
      >
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </div>
  );
}
```
:::

## flexboxのgap（Flexbox gap）

間隔の実装に[flexboxの`gap`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)を使うには、`useFlexGap`のpropをtrueにします。

これにより、CSSの入れ子のセレクターを使う既定の実装にある[既知の制約](#%E5%88%B6%E7%B4%84%EF%BC%88limitations%EF%BC%89)が無くなります。ただし、CSSのflexboxのgapは、一部のブラウザーでは十分に対応されていません。

使う前に、[対応している割合](https://caniuse.com/?search=flex%20gap)を確かめることを勧めます。

デモ「FlexboxGapStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#flexbox-gap)）

![デモ「FlexboxGapStack」の画面](/images/mui-complete-manual/components/stack/FlexboxGapStack.png =700x)

```tsx
<Stack
  spacing={{ xs: 1, sm: 2 }}
  direction="row"
  useFlexGap
  sx={{ flexWrap: 'wrap' }}
>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Long content</Item>
</Stack>
```

:::details FlexboxGapStack.tsx（コードの全体、33行）
```tsx:FlexboxGapStack.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  flexGrow: 1,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FlexboxGapStack() {
  return (
    <Box sx={{ width: 200 }}>
      <Stack
        spacing={{ xs: 1, sm: 2 }}
        direction="row"
        useFlexGap
        sx={{ flexWrap: 'wrap' }}
      >
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Long content</Item>
      </Stack>
    </Box>
  );
}
```
:::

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

デモ「InteractiveStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#interactive-demo)）

コードは202行あるので載せていません。[InteractiveStack.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/stack/InteractiveStack.tsx)

## カスタマイズ（Customization）

[`sx`のprop](https://mui.com/system/getting-started/the-sx-prop/)を使うと、どのStackでもすばやくカスタマイズできます。`sx`はCSSを拡張したもので、MUI Systemのパッケージが公開するすべてのスタイルの関数と、テーマを参照するプロパティを使えます。このpropで項目を中央に揃える例を次に示します。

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

:::message
この制約を避けるには、[`useFlexGap`](#flexbox%E3%81%AEgap%EF%BC%88flexbox-gap%EF%BC%89)のpropをtrueにして、CSSのflexboxのgapを使う実装に切り替えます。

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

デモ「ZeroWidthStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#white-space-nowrap)）

![デモ「ZeroWidthStack」の画面](/images/mui-complete-manual/components/stack/ZeroWidthStack.png =700x)

```tsx
<Item sx={{ my: 1, mx: 'auto', p: 2 }}>
  <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
    <Avatar>W</Avatar>
    <Typography noWrap>{message}</Typography>
  </Stack>
</Item>
<Item sx={{ my: 1, mx: 'auto', p: 2 }}>
  <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
    <Stack>
      <Avatar>W</Avatar>
    </Stack>
    <Stack sx={{ minWidth: 0 }}>
      <Typography noWrap>{message}</Typography>
    </Stack>
  </Stack>
</Item>
```

:::details ZeroWidthStack.tsx（コードの全体、44行）
```tsx:ZeroWidthStack.tsx
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  maxWidth: 400,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

const message = `Truncation should be conditionally applicable on this long line of text
 as this is a much longer line than what the container can support.`;

export default function ZeroWidthStack() {
  return (
    <Box sx={{ flexGrow: 1, overflow: 'hidden', px: 3 }}>
      <Item sx={{ my: 1, mx: 'auto', p: 2 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Avatar>W</Avatar>
          <Typography noWrap>{message}</Typography>
        </Stack>
      </Item>
      <Item sx={{ my: 1, mx: 'auto', p: 2 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Stack>
            <Avatar>W</Avatar>
          </Stack>
          <Stack sx={{ minWidth: 0 }}>
            <Typography noWrap>{message}</Typography>
          </Stack>
        </Stack>
      </Item>
    </Box>
  );
}
```
:::

## 構造（Anatomy）

Stackコンポーネントは、ルートの`<div>`要素1つでできています。

```html
<div class="MuiStack-root">
  <!-- Stack contents -->
</div>
```

# APIリファレンス

## Box API

ReactのBoxコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Box](https://mui.com/material-ui/react-box/)
- [Menubar](https://mui.com/material-ui/react-menubar/)

### インポート（Import）
```jsx
import Box from '@mui/material/Box';
// or
import { Box } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBox-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Box/Box.js)を見ることを検討してください。

## Container API

ReactのContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Container](https://mui.com/material-ui/react-container/)

### インポート（Import）
```jsx
import Container from '@mui/material/Container';
// or
import { Container } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| fixed | bool | false | 最大幅を、現在のブレークポイントの最小幅に合わせます。完全に流動的なビューポートに合わせるのではなく、決まったサイズの組み合わせに向けてデザインしたい場合に役立ちます。既定では流動的です。 |
| maxWidth | 'xs'\| 'sm'\| 'md'\| 'lg'\| 'xl'\| false\| string | 'lg' | コンテナの最大幅（max-width）を決めます。コンテナの幅は画面のサイズに応じて広がります。maxWidthを無効にするにはfalseにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiContainer`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiContainer-disableGutters | disableGutters | disableGutters={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-fixed | fixed | fixed={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthLg | maxWidthLg | maxWidth="lg"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthMd | maxWidthMd | maxWidth="md"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthSm | maxWidthSm | maxWidth="sm"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthXl | maxWidthXl | maxWidth="xl"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthXs | maxWidthXs | maxWidth="xs"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Container/Container.js)を見ることを検討してください。

## Grid API

ReactのGridコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Grid](https://mui.com/material-ui/react-grid/)

### インポート（Import）
```jsx
import Grid from '@mui/material/Grid';
// or
import { Grid } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| columns | Array<number>\| number\| object | 12 | 列の数です。 |
| columnSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の水平方向の間隔を定めます。spacing propの値を上書きします。 |
| container | bool | false | trueの場合、コンポーネントはflexの「container」として振る舞います。「item」は「container」で囲んでください。 |
| direction | 'row-reverse'\| 'row'\| Array<'row-reverse'\| 'row'>\| object | 'row' | コンテナのflex-directionのスタイルのプロパティを定めます。⚠️ 使えるのはrowとrow-reverseだけです。columnとcolumn-reverseは使えません。Gridコンポーネントは、レイアウトを行ではなく「列」に分割するためのものだからです。縦のレイアウトにはStackを使ってください。 |
| offset | string\| number\| Array<string\| number>\| object | \- | itemタイプのコンポーネントのオフセットの値を定めます。 |
| rowSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の垂直方向の間隔を定めます。spacing propの値を上書きします。 |
| size | string\| bool\| number\| Array<string\| bool\| number>\| object | \- | itemタイプのコンポーネントの大きさを定めます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | itemタイプのコンポーネントの間の間隔を定めます。containerタイプのコンポーネントでのみ使えます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| wrap | 'nowrap'\| 'wrap-reverse'\| 'wrap' | 'wrap' | flex-wrapのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiGrid`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiGrid-container | container | container={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiGrid-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Grid/Grid.tsx)を見ることを検討してください。

## PigmentContainer API

ReactのPigmentContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Container](https://mui.com/material-ui/react-container/)

### インポート（Import）
```jsx
import PigmentContainer from '@mui/material/PigmentContainer';
// or
import { PigmentContainer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#pigmentcontainer-api)を参照してください。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| fixed | bool | false | 最大幅を、現在のブレークポイントの最小幅に合わせます。完全に流動的なビューポートに合わせるのではなく、決まったサイズの組み合わせに向けてデザインしたい場合に役立ちます。既定では流動的です。 |
| maxWidth | 'lg'\| 'md'\| 'sm'\| 'xl'\| 'xs'\| false | 'lg' | コンテナの最大幅（max-width）を決めます。コンテナの幅は画面のサイズに応じて広がります。maxWidthを無効にするにはfalseにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentContainer/PigmentContainer.tsx)を見ることを検討してください。

## PigmentGrid API

ReactのPigmentGridコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Grid](https://mui.com/material-ui/react-grid/)

### インポート（Import）
```jsx
import PigmentGrid from '@mui/material/PigmentGrid';
// or
import { PigmentGrid } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| columns | Array<number>\| number\| object | 12 | 列の数です。 |
| columnSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の水平方向の間隔を定めます。spacing propの値を上書きします。 |
| container | bool | false | trueの場合、コンポーネントはflexの「container」として振る舞います。「item」は「container」で囲んでください。 |
| direction | 'row'\| 'row-reverse'\| Array<'row'\| 'row-reverse'>\| object | 'row' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| offset | Array<number>\| number\| object | \- | グリッドのオフセットを定めます。 |
| rowSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の垂直方向の間隔を定めます。spacing propの値を上書きします。 |
| size | Array<number>\| number\| object | \- | グリッドの列の数を定めます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | itemタイプのコンポーネントの間の間隔を定めます。containerタイプのコンポーネントでのみ使えます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| wrap | 'nowrap'\| 'wrap-reverse'\| 'wrap' | 'wrap' | flex-wrapのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentGrid/PigmentGrid.tsx)を見ることを検討してください。

## PigmentStack API

ReactのPigmentStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](#%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF%EF%BC%88stack%EF%BC%89)

### インポート（Import）
```jsx
import PigmentStack from '@mui/material/PigmentStack';
// or
import { PigmentStack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| { lg?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', md?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', sm?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xl?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xs?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row' } | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| { lg?: number\| string, md?: number\| string, sm?: number\| string, xl?: number\| string, xs?: number\| string }\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentStack/PigmentStack.tsx)を見ることを検討してください。

## Stack API

ReactのStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](#%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF%EF%BC%88stack%EF%BC%89)

### インポート（Import）
```jsx
import Stack from '@mui/material/Stack';
// or
import { Stack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| object | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| useFlexGap | bool | false | trueの場合、子要素にmarginを当てる代わりに、CSSのflexboxのgapを使います。CSSのgapを使うと既知の制限は無くなりますが、一部のブラウザでは完全には対応していません。このフラグを使う前に<https://caniuse.com/?search=flex%20gap>を確かめることをおすすめします。このフラグをアプリ全体で有効にするには、テーマの既定のpropsの設定に従ってください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStack`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Stack/Stack.js)を見ることを検討してください。
