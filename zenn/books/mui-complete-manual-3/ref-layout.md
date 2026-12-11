---
title: "部品：Box・Container・Grid・Stack（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Box](https://mui.com/material-ui/react-box/)
- [Container](https://mui.com/material-ui/react-container/)
- [Grid](https://mui.com/material-ui/react-grid/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ボックス（Box）

Boxコンポーネントは、テーマを参照でき、MUI SystemのCSSユーティリティを使える汎用のコンテナーです。

:::message
【この本の注釈】このページの要点
- Boxは、テーマと`sx` propを使える`<div>`として使う汎用のコンテナーです
- 既定では`<div>`をレンダーし、`component` propでほかのタグやコンポーネントに替えられます
- 用途が決まっているレイアウトには、Container・Stack・Paperを使います
:::

## はじめに（Introduction）

Boxコンポーネントは、ほかのコンポーネントをまとめるための汎用のコンテナーです。Material UIで作るときの基本の部品で、アプリのテーマや[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)を使えるといった機能を組み込んだ`<div>`と考えられます。

### 使い方（Usage）

Boxコンポーネントは、`<div>`と同じように多目的で用途を限らずに使うためのもので、この点がMaterial UIのほかのコンテナーと違います。これに対して、[Container](#%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%83%BC%EF%BC%88container%EF%BC%89)、[Stack](https://mui.com/material-ui/react-stack/)、[Paper](https://mui.com/material-ui/react-paper/)のようなコンポーネントには、用途に合わせたpropsがあり、特定の使い方に向いています。Containerは主なレイアウトの向きを決めるのに、Stackは1次元のレイアウトに、Paperは浮き上がった面に向いています。

## 基本（Basics）

```jsx
import Box from '@mui/material/Box';
```

Boxコンポーネントは既定では`<div>`としてレンダーされますが、`component` propを使うと、ほかの正しいHTMLのタグやReactコンポーネントに替えられます。次のデモでは、`<div>`を`<section>`要素に替えています。

デモ「BoxBasic」（[公式サイトで動きを見る](https://mui.com/material-ui/react-box/#basics)）

![デモ「BoxBasic」の画面](/images/mui-complete-manual/components/box/BoxBasic.png =700x)

```tsx

  This Box renders as an HTML section element.
```

:::details BoxBasic.tsx（コードの全体、9行）
```tsx:BoxBasic.tsx
import Box from '@mui/material/Box';

export default function BoxBasic() {
  return (
    <Box component="section" sx={{ p: 2, border: '1px dashed grey' }}>
      This Box renders as an HTML section element.
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)を使うと、どのBoxもすばやくカスタマイズできます。`sx`はCSSを拡張したもので、MUI Systemのパッケージが公開しているすべてのスタイルの関数と、テーマを参照するプロパティを使えます。次のデモでは、このpropを使ってテーマの色を当てる方法を示します。

デモ「BoxSx」（[公式サイトで動きを見る](https://mui.com/material-ui/react-box/#customization)）

![デモ「BoxSx」の画面](/images/mui-complete-manual/components/box/BoxSx.png =700x)

```tsx:BoxSx.tsx
import Box from '@mui/material/Box';
import { ThemeProvider } from '@mui/material/styles';

export default function BoxSx() {
  return (
    <ThemeProvider
      theme={{
        palette: {
          primary: {
            main: '#007FFF',
            dark: '#0066CC',
          },
        },
      }}
    >
      <Box
        sx={{
          width: 100,
          height: 100,
          borderRadius: 1,
          bgcolor: 'primary.main',
          '&:hover': {
            bgcolor: 'primary.dark',
          },
        }}
      />
    </ThemeProvider>
  );
}
```

## 構造（Anatomy）

Boxコンポーネントは、ルートの`<div>`要素1つでできています。

```html
<div className="MuiBox-root">
  <!-- contents of the Box -->
</div>
```

# コンテナー（Container）

コンテナーは、内容を横方向の中央に置きます。最も基本的なレイアウトの要素です。

コンテナーは入れ子にできますが、ほとんどのレイアウトでは入れ子のコンテナーは要りません。

:::message
【この本の注釈】このページの要点
- Containerは、内容を横方向の中央に置くレイアウトの要素です
- 既定では幅が画面に合わせて変わり、最大幅を`maxWidth`で決めます
- `fixed`を設定すると、最大幅がいまのブレークポイントの最小幅に合わせて段階的に変わります
:::

## 流動的な幅（Fluid）

流動的な幅のコンテナーの幅は、`maxWidth` propの値で上限が決まります。

デモ「SimpleContainer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-container/#fluid)）

![デモ「SimpleContainer」の画面](/images/mui-complete-manual/components/container/SimpleContainer.png =700x)

```tsx
<React.Fragment>
  <CssBaseline />
  <Container maxWidth="sm">
    <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
  </Container>
</React.Fragment>
```

:::details SimpleContainer.tsx（コードの全体、15行）
```tsx:SimpleContainer.tsx
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

export default function SimpleContainer() {
  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="sm">
        <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
      </Container>
    </React.Fragment>
  );
}
```
:::

```jsx
<Container maxWidth="sm">
```

:::message
【この本の注釈】補足：`maxWidth`の既定値は`'lg'`です。`false`を渡すと最大幅を設定しません（根拠：MUI v9.6.0のContainerの型）。
:::

## 固定の幅（Fixed）

画面の幅に完全に合わせるのではなく、決まった大きさの組に合わせてデザインしたい場合は、`fixed` propを設定できます。最大幅は、いまのブレークポイントの最小幅と同じになります。

デモ「FixedContainer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-container/#fixed)）

![デモ「FixedContainer」の画面](/images/mui-complete-manual/components/container/FixedContainer.png =700x)

```tsx
<React.Fragment>
  <CssBaseline />
  <Container fixed>
    <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
  </Container>
</React.Fragment>
```

:::details FixedContainer.tsx（コードの全体、15行）
```tsx:FixedContainer.tsx
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

export default function FixedContainer() {
  return (
    <React.Fragment>
      <CssBaseline />
      <Container fixed>
        <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
      </Container>
    </React.Fragment>
  );
}
```
:::

```jsx
<Container fixed>
```

# グリッド（Grid）

レスポンシブなレイアウトのグリッドは、画面の大きさと向きに合わせて形を変え、レイアウト全体の一貫性を保ちます。

`Grid`コンポーネントは、列の数が決まっているレイアウトに向いています。列は複数のブレークポイントごとに設定でき、それぞれの子が何列ぶんを占めるかを指定できます。

:::message
【この本の注釈】このページの要点
- `container` propを付けたGridがflexコンテナーになり、子のGridを包みます
- 子のGridは`size`で12列のうち何列を占めるかを指定し、ブレークポイントごとに値を変えられます
- 子どうしの間隔は`spacing`、`rowSpacing`、`columnSpacing`で決め、CSSの`gap`で付きます
- 入れ子のグリッドは、親の`columns`と`spacing`を引き継ぎます
- `direction="column"`は使えません。縦に並べるにはGridの中でStackを使います
:::

## 仕組み（How it works）

グリッドのシステムは、`Grid`コンポーネントで実装されています。

- 柔軟性を高めるため、CSS Gridではなく[CSS Flexbox](https://www.w3.org/TR/css-flexbox-1/)を使います。
- グリッドは常にflexアイテムです。flexコンテナーにするには`container` propを付けます。
- アイテムの幅はパーセントで設定されます。そのため幅は常に伸び縮みし、親要素に対する割合で決まります。
- 既定のグリッドのブレークポイントは、xs、sm、md、lg、xlの5つです。独自のブレークポイントが必要なら、[独自のブレークポイントのグリッド](#%E7%8B%AC%E8%87%AA%E3%81%AE%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88custom-breakpoints%EF%BC%89)を参照してください。
- ブレークポイントごとに整数の値を渡せます。この値は、ビューポートの幅が[ブレークポイントの条件](https://mui.com/material-ui/customization/breakpoints/#default-breakpoints)を満たすときに、使える12列のうち何列をコンポーネントが占めるかを表します。
- アイテムの間隔には[CSSの`gap`プロパティ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)を使います。
- 行をまたぐ指定には対応していません。子要素は複数の行にまたがれません。この機能が必要なら、[CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout)を使うことをおすすめします。
- 子を自動では配置しません。子を1つずつ収めようとし、場所が足りなくなると、残りの子は次の行から並びます。以降も同じです。自動の配置が必要なら、代わりに[CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Auto-placement)を使うことをおすすめします。

:::message alert
`Grid`コンポーネントはレイアウトのためのグリッドであり、データのためのグリッドではありません。データのグリッドが必要なら、[MUI Xの`DataGrid`コンポーネント](https://mui.com/x/react-data-grid/)を参照してください。
:::

## 伸縮するグリッド（Fluid grids）

伸縮するグリッドは、内容に合わせて大きさを変える列を使います。伸縮するグリッドのレイアウトでは、ブレークポイントを使って、レイアウトを大きく変える必要があるかを判断できます。

### 基本のグリッド（Basic grid）

グリッドのレイアウトを作るには、コンテナーが必要です。`container` propを使って、グリッドのアイテムを包むグリッドのコンテナーを作ります（`Grid`は常にアイテムです）。

列の幅は1から12までの整数で指定します。たとえば`size={6}`のアイテムは、グリッドのコンテナーの幅の半分を占めます。

デモ「BasicGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#basic-grid)）

![デモ「BasicGrid」の画面](/images/mui-complete-manual/components/grid/BasicGrid.png =700x)

```tsx
<Grid container spacing={2}>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
  <Grid size={4}>
    <Item>size=4</Item>
  </Grid>
  <Grid size={4}>
    <Item>size=4</Item>
  </Grid>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
</Grid>
```

:::details BasicGrid.tsx（コードの全体、36行）
```tsx:BasicGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function BasicGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={8}>
          <Item>size=8</Item>
        </Grid>
        <Grid size={4}>
          <Item>size=4</Item>
        </Grid>
        <Grid size={4}>
          <Item>size=4</Item>
        </Grid>
        <Grid size={8}>
          <Item>size=8</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

### 複数のブレークポイント（Multiple breakpoints）

アイテムには複数の幅を定義でき、定義したブレークポイントでレイアウトが変わります。幅の値はそれより広いすべてのブレークポイントにも当てはまり、大きいブレークポイントの値は小さいブレークポイントの値を上書きします。

たとえば`size={{ xs: 12, sm: 6 }}`のコンポーネントは、ビューポートの幅が[600ピクセル未満](https://mui.com/material-ui/customization/breakpoints/#default-breakpoints)のときはビューポートの幅全体を占めます。ビューポートがこれより広くなると、全体の幅の半分、つまり12列ではなく6列を占めます。

デモ「FullWidthGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#multiple-breakpoints)）

![デモ「FullWidthGrid」の画面](/images/mui-complete-manual/components/grid/FullWidthGrid.png =700x)

```tsx
<Grid container spacing={2}>
  <Grid size={{ xs: 6, md: 8 }}>
    <Item>xs=6 md=8</Item>
  </Grid>
  <Grid size={{ xs: 6, md: 4 }}>
    <Item>xs=6 md=4</Item>
  </Grid>
  <Grid size={{ xs: 6, md: 4 }}>
    <Item>xs=6 md=4</Item>
  </Grid>
  <Grid size={{ xs: 6, md: 8 }}>
    <Item>xs=6 md=8</Item>
  </Grid>
</Grid>
```

:::details FullWidthGrid.tsx（コードの全体、36行）
```tsx:FullWidthGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function FullWidthGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6, md: 8 }}>
          <Item>xs=6 md=8</Item>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
          <Item>xs=6 md=4</Item>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
          <Item>xs=6 md=4</Item>
        </Grid>
        <Grid size={{ xs: 6, md: 8 }}>
          <Item>xs=6 md=8</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## スペーシング（Spacing）

子どうしの間隔は`spacing` propで調整します。スペーシングの値には、正の数（小数を含む）か文字列を渡せます。このpropは、[`theme.spacing()`](https://mui.com/material-ui/customization/spacing/)ヘルパーを使ってCSSのプロパティに変換されます。

次のデモは`spacing` propの使い方を示しています。

デモ「SpacingGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#spacing)）

:::details SpacingGrid.tsx（コード、74行）
```tsx:SpacingGrid.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Paper from '@mui/material/Paper';
import { HighlightedCode } from '@mui/internal-core-docs/HighlightedCode';

export default function SpacingGrid() {
  const [spacing, setSpacing] = React.useState(2);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSpacing(Number((event.target as HTMLInputElement).value));
  };

  const jsx = `
<Grid container spacing={${spacing}}>
`;

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        pt: 2,
        '&& pre': { margin: 0 },
      }}
    >
      <Grid container sx={{ justifyContent: 'center' }} spacing={spacing}>
        {[0, 1, 2].map((value) => (
          <Grid key={value}>
            <Paper
              sx={(theme) => ({
                height: 140,
                width: 100,
                backgroundColor: '#fff',
                ...theme.applyStyles('dark', {
                  backgroundColor: '#1A2027',
                }),
              })}
            />
          </Grid>
        ))}
      </Grid>
      <Paper sx={{ p: 2 }}>
        <FormControl component="fieldset">
          <FormLabel component="legend">spacing</FormLabel>
          <RadioGroup
            name="spacing"
            aria-label="spacing"
            value={spacing.toString()}
            onChange={handleChange}
            row
          >
            {[0, 0.5, 1, 2, 3, 4, 8, 12].map((value) => (
              <FormControlLabel
                key={value}
                value={value.toString()}
                control={<Radio />}
                label={value.toString()}
              />
            ))}
          </RadioGroup>
        </FormControl>
      </Paper>
      <HighlightedCode code={jsx} language="jsx" />
    </Box>
  );
}
```
:::

### 行と列の間隔（Row and column spacing）

`rowSpacing`と`columnSpacing`のpropsを使うと、行の間隔と列の間隔を別々に指定できます。どちらも、[CSS Grid](https://mui.com/system/grid/#row-gap-column-gap)の`row-gap`と`column-gap`のプロパティと同じように働きます。

デモ「RowAndColumnSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#row-and-column-spacing)）

![デモ「RowAndColumnSpacing」の画面](/images/mui-complete-manual/components/grid/RowAndColumnSpacing.png =700x)

```tsx
<Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
  <Grid size={6}>
    <Item>1</Item>
  </Grid>
  <Grid size={6}>
    <Item>2</Item>
  </Grid>
  <Grid size={6}>
    <Item>3</Item>
  </Grid>
  <Grid size={6}>
    <Item>4</Item>
  </Grid>
</Grid>
```

:::details RowAndColumnSpacing.tsx（コードの全体、36行）
```tsx:RowAndColumnSpacing.tsx
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';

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

export default function RowAndColumnSpacing() {
  return (
    <Box sx={{ width: '100%' }}>
      <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid size={6}>
          <Item>1</Item>
        </Grid>
        <Grid size={6}>
          <Item>2</Item>
        </Grid>
        <Grid size={6}>
          <Item>3</Item>
        </Grid>
        <Grid size={6}>
          <Item>4</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## レスポンシブな値（Responsive values）

propの値を、有効なブレークポイントに応じて変わるように設定できます。たとえば次のデモのように、Material Designが[推奨する](https://m2.material.io/design/layout/responsive-layout-grid.html)レスポンシブなレイアウトのグリッドを実装できます。

デモ「ResponsiveGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#responsive-values)）

![デモ「ResponsiveGrid」の画面](/images/mui-complete-manual/components/grid/ResponsiveGrid.png =700x)

```tsx
<Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
  {Array.from(Array(6)).map((_, index) => (
    <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
      <Item>{index + 1}</Item>
    </Grid>
  ))}
</Grid>
```

:::details ResponsiveGrid.tsx（コードの全体、29行）
```tsx:ResponsiveGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
        {Array.from(Array(6)).map((_, index) => (
          <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
            <Item>{index + 1}</Item>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
```
:::

レスポンシブな値に対応しているpropsは次のとおりです。

- `size`
- `columns`
- `columnSpacing`
- `direction`
- `rowSpacing`
- `spacing`
- `offset`

## 操作できるデモ（Interactive）

次の操作できるデモでは、さまざまな設定で見た目がどう変わるかを試せます。

デモ「InteractiveGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#interactive)）

:::details InteractiveGrid.tsx（コード、193行）
```tsx:InteractiveGrid.tsx
import * as React from 'react';
import type { GridDirection } from '@mui/material/Grid';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Paper from '@mui/material/Paper';
import { HighlightedCode } from '@mui/internal-core-docs/HighlightedCode';

type GridItemsAlignment =
  'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';

type GridJustification =
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';

export default function InteractiveGrid() {
  const [direction, setDirection] = React.useState<GridDirection>('row');
  const [justifyContent, setJustifyContent] =
    React.useState<GridJustification>('center');
  const [alignItems, setAlignItems] = React.useState<GridItemsAlignment>('center');

  const jsx = `
<Grid
  container
  direction="${direction}"
  sx={{
    justifyContent: "${justifyContent}",
    alignItems: "${alignItems}",
  }}
>
`;

  return (
    <Grid sx={{ flexGrow: 1 }} container>
      <Grid size={12}>
        <Grid
          container
          spacing={2}
          direction={direction}
          sx={{ alignItems, justifyContent, height: 300, pb: 2 }}
        >
          {[0, 1, 2].map((value) => (
            <Grid key={value}>
              <Paper
                sx={(theme) => ({
                  p: 2,
                  backgroundColor: '#fff',
                  height: '100%',
                  color: 'text.secondary',
                  pt: `${(value + 1) * 10}px`,
                  pb: `${(value + 1) * 10}px`,
                  ...theme.applyStyles('dark', {
                    backgroundColor: '#1A2027',
                  }),
                })}
              >
                {`Cell ${value + 1}`}
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Grid>
      <Grid size={12}>
        <Paper sx={{ p: 2 }}>
          <Grid container spacing={3}>
            <Grid size={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">direction</FormLabel>
                <RadioGroup
                  row
                  name="direction"
                  aria-label="direction"
                  value={direction}
                  onChange={(event) => {
                    setDirection(
                      (event.target as HTMLInputElement).value as GridDirection,
                    );
                  }}
                >
                  <FormControlLabel value="row" control={<Radio />} label="row" />
                  <FormControlLabel
                    value="row-reverse"
                    control={<Radio />}
                    label="row-reverse"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
            <Grid size={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">justifyContent</FormLabel>
                <RadioGroup
                  row
                  name="justifyContent"
                  aria-label="justifyContent"
                  value={justifyContent}
                  onChange={(event) => {
                    setJustifyContent(
                      (event.target as HTMLInputElement).value as GridJustification,
                    );
                  }}
                >
                  <FormControlLabel
                    value="flex-start"
                    control={<Radio />}
                    label="flex-start"
                  />
                  <FormControlLabel
                    value="center"
                    control={<Radio />}
                    label="center"
                  />
                  <FormControlLabel
                    value="flex-end"
                    control={<Radio />}
                    label="flex-end"
                  />
                  <FormControlLabel
                    value="space-between"
                    control={<Radio />}
                    label="space-between"
                  />
                  <FormControlLabel
                    value="space-around"
                    control={<Radio />}
                    label="space-around"
                  />
                  <FormControlLabel
                    value="space-evenly"
                    control={<Radio />}
                    label="space-evenly"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
            <Grid size={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">alignItems</FormLabel>
                <RadioGroup
                  row
                  name="alignItems"
                  aria-label="align items"
                  value={alignItems}
                  onChange={(event) => {
                    setAlignItems(
                      (event.target as HTMLInputElement).value as GridItemsAlignment,
                    );
                  }}
                >
                  <FormControlLabel
                    value="flex-start"
                    control={<Radio />}
                    label="flex-start"
                  />
                  <FormControlLabel
                    value="center"
                    control={<Radio />}
                    label="center"
                  />
                  <FormControlLabel
                    value="flex-end"
                    control={<Radio />}
                    label="flex-end"
                  />
                  <FormControlLabel
                    value="stretch"
                    control={<Radio />}
                    label="stretch"
                  />
                  <FormControlLabel
                    value="baseline"
                    control={<Radio />}
                    label="baseline"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
      <Grid size={12}>
        <HighlightedCode code={jsx} language="jsx" />
      </Grid>
    </Grid>
  );
}
```
:::

## 自動のレイアウト（Auto-layout）

自動のレイアウトの機能は、すべてのアイテムに同じ幅を割り当てます。1つのアイテムの幅を設定すると、ほかのアイテムはそれに合わせて自動で大きさを変えます。

デモ「AutoGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#auto-layout)）

![デモ「AutoGrid」の画面](/images/mui-complete-manual/components/grid/AutoGrid.png =700x)

```tsx
<Grid container spacing={3}>
  <Grid size="grow">
    <Item>size=grow</Item>
  </Grid>
  <Grid size={6}>
    <Item>size=6</Item>
  </Grid>
  <Grid size="grow">
    <Item>size=grow</Item>
  </Grid>
</Grid>
```

:::details AutoGrid.tsx（コードの全体、33行）
```tsx:AutoGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function AutoGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        <Grid size="grow">
          <Item>size=grow</Item>
        </Grid>
        <Grid size={6}>
          <Item>size=6</Item>
        </Grid>
        <Grid size="grow">
          <Item>size=grow</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

### 内容に合わせた幅（Variable width content）

ブレークポイントの値に`"auto"`を渡すと、列の大きさは内容の幅に合わせて自動で変わります。次のデモはその動きを示しています。

デモ「VariableWidthGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#variable-width-content)）

![デモ「VariableWidthGrid」の画面](/images/mui-complete-manual/components/grid/VariableWidthGrid.png =700x)

```tsx
<Grid container spacing={3}>
  <Grid size="auto">
    <Item>size=auto</Item>
  </Grid>
  <Grid size={6}>
    <Item>size=6</Item>
  </Grid>
  <Grid size="grow">
    <Item>size=grow</Item>
  </Grid>
</Grid>
```

:::details VariableWidthGrid.tsx（コードの全体、33行）
```tsx:VariableWidthGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function VariableWidthGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        <Grid size="auto">
          <Item>size=auto</Item>
        </Grid>
        <Grid size={6}>
          <Item>size=6</Item>
        </Grid>
        <Grid size="grow">
          <Item>size=grow</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## 入れ子のグリッド（Nested grid）

別のグリッドのコンテナーの中に、直接の子としてレンダーされるグリッドのコンテナーは、入れ子のグリッドです。入れ子のグリッドは、一番上の階層から[`columns`](#%E5%88%97%E3%81%AE%E6%95%B0%EF%BC%88columns%EF%BC%89)と[`spacing`](#%E3%82%B9%E3%83%9A%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0%EF%BC%88spacing%EF%BC%89)を引き継ぎます。また、一番上の階層のグリッドが受け取ったpropsも引き継ぎます。

:::message

入れ子のグリッドのコンテナーは、別のグリッドのコンテナーの直接の子にする必要があります。間にグリッドではない要素があると、そのグリッドのコンテナーは新しいルートのコンテナーとして始まります。

```js
<Grid container>
  <Grid container> // A nested grid container that inherits columns and spacing from above.
    <div>
      <Grid container> // A new root grid container with its own variables scope.
```

:::

### スペーシングの引き継ぎ（Inheriting spacing）

入れ子のグリッドのコンテナーは、そのインスタンスに`spacing` propを指定しない限り、親から行と列の間隔を引き継ぎます。

デモ「NestedGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#inheriting-spacing)）

![デモ「NestedGrid」の画面](/images/mui-complete-manual/components/grid/NestedGrid.png =700x)

:::details NestedGrid.tsx（コード、114行）
```tsx:NestedGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function NestedGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <Item>Email subscribe section</Item>
        </Grid>
        <Grid container spacing={4} size={{ xs: 12, md: 7, lg: 8 }}>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-a"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category A
              </Box>
              <Box component="ul" aria-labelledby="category-a" sx={{ pl: 2 }}>
                <li>Link 1.1</li>
                <li>Link 1.2</li>
                <li>Link 1.3</li>
              </Box>
            </Item>
          </Grid>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-b"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category B
              </Box>
              <Box component="ul" aria-labelledby="category-b" sx={{ pl: 2 }}>
                <li>Link 2.1</li>
                <li>Link 2.2</li>
                <li>Link 2.3</li>
              </Box>
            </Item>
          </Grid>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-c"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category C
              </Box>
              <Box component="ul" aria-labelledby="category-c" sx={{ pl: 2 }}>
                <li>Link 3.1</li>
                <li>Link 3.2</li>
                <li>Link 3.3</li>
              </Box>
            </Item>
          </Grid>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-d"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category D
              </Box>
              <Box component="ul" aria-labelledby="category-d" sx={{ pl: 2 }}>
                <li>Link 4.1</li>
                <li>Link 4.2</li>
                <li>Link 4.3</li>
              </Box>
            </Item>
          </Grid>
        </Grid>
        <Grid
          container
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: { xs: 'column', sm: 'row' },
            fontSize: '12px',
          }}
          size={12}
        >
          <Grid sx={{ order: { xs: 2, sm: 1 } }}>
            <Item>© Copyright</Item>
          </Grid>
          <Grid container columnSpacing={1} sx={{ order: { xs: 1, sm: 2 } }}>
            <Grid>
              <Item>Link A</Item>
            </Grid>
            <Grid>
              <Item>Link B</Item>
            </Grid>
            <Grid>
              <Item>Link C</Item>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

### 列の数の引き継ぎ（Inheriting columns）

入れ子のグリッドのコンテナーは、そのインスタンスに`columns` propを指定しない限り、親から列の数を引き継ぎます。

デモ「NestedGridColumns」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#inheriting-columns)）

![デモ「NestedGridColumns」の画面](/images/mui-complete-manual/components/grid/NestedGridColumns.png =700x)

```tsx:NestedGridColumns.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function NestedGridColumns() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} columns={24}>
        <Grid size={8}>
          <Item>size=8/24</Item>
        </Grid>
        <Grid container size={16}>
          <Grid size={12}>
            <Item>nested size=12/24</Item>
          </Grid>
          <Grid size={12}>
            <Item>nested size=12/24</Item>
          </Grid>
        </Grid>
        <Grid size={8}>
          <Item>size=8/24</Item>
        </Grid>
        <Grid container columns={12} size={16}>
          <Grid size={6}>
            <Item>nested size=6/12</Item>
          </Grid>
          <Grid size={6}>
            <Item>nested size=6/12</Item>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
```

## 列の数（Columns）

次のように`columns` propを使うと、グリッドの既定の列の数（12）を変えられます。

デモ「ColumnsGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#columns)）

![デモ「ColumnsGrid」の画面](/images/mui-complete-manual/components/grid/ColumnsGrid.png =700x)

```tsx
<Grid container spacing={2} columns={16}>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
</Grid>
```

:::details ColumnsGrid.tsx（コードの全体、30行）
```tsx:ColumnsGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function ColumnsGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} columns={16}>
        <Grid size={8}>
          <Item>size=8</Item>
        </Grid>
        <Grid size={8}>
          <Item>size=8</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## オフセット（Offset）

`offset` propは、アイテムをグリッドの右側へ押し出します。このpropには次の値を渡せます。

- 数値。たとえば`offset={{ md: 2 }}`は、ビューポートの大きさが`md`のブレークポイント以上のときに、アイテムを2列ぶん右へ押し出します。
- `"auto"`。アイテムをグリッドのコンテナーの右端まで押し出します。

次のデモはoffsetのpropsの使い方を示しています。

デモ「OffsetGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#offset)）

![デモ「OffsetGrid」の画面](/images/mui-complete-manual/components/grid/OffsetGrid.png =700x)

```tsx
<Grid container spacing={3} sx={{ flexGrow: 1 }}>
  <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
    <Item>1</Item>
  </Grid>
  <Grid size={{ xs: 4, md: 2 }} offset={{ md: 'auto' }}>
    <Item>2</Item>
  </Grid>
  <Grid size={{ xs: 4, md: 2 }} offset={{ xs: 4, md: 0 }}>
    <Item>3</Item>
  </Grid>
  <Grid size={{ xs: 'grow', md: 6 }} offset={{ md: 2 }}>
    <Item>4</Item>
  </Grid>
</Grid>
```

:::details OffsetGrid.tsx（コードの全体、33行）
```tsx:OffsetGrid.tsx
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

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

export default function OffsetGrid() {
  return (
    <Grid container spacing={3} sx={{ flexGrow: 1 }}>
      <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
        <Item>1</Item>
      </Grid>
      <Grid size={{ xs: 4, md: 2 }} offset={{ md: 'auto' }}>
        <Item>2</Item>
      </Grid>
      <Grid size={{ xs: 4, md: 2 }} offset={{ xs: 4, md: 0 }}>
        <Item>3</Item>
      </Grid>
      <Grid size={{ xs: 'grow', md: 6 }} offset={{ md: 2 }}>
        <Item>4</Item>
      </Grid>
    </Grid>
  );
}
```
:::

## 独自のブレークポイント（Custom breakpoints）

テーマに独自のブレークポイントを指定すると、その名前をレスポンシブな値の中で、グリッドのアイテムのpropsとして使えます。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';

function Demo() {
  return (
    <ThemeProvider
      theme={createTheme({
        breakpoints: {
          values: {
            laptop: 1024,
            tablet: 640,
            mobile: 0,
            desktop: 1280,
          },
        },
      })}
    >
      <Grid container spacing={{ mobile: 1, tablet: 2, laptop: 3 }}>
        {Array.from(Array(4)).map((_, index) => (
          <Grid key={index} size={{ mobile: 6, tablet: 4, laptop: 3 }}>
            <div>{index + 1}</div>
          </Grid>
        ))}
      </Grid>
    </ThemeProvider>
  );
}
```

:::message
独自のブレークポイントは、すべての[レスポンシブな値](#%E3%83%AC%E3%82%B9%E3%83%9D%E3%83%B3%E3%82%B7%E3%83%96%E3%81%AA%E5%80%A4%EF%BC%88responsive-values%EF%BC%89)に影響します。
:::

### TypeScript

テーマのブレークポイントのインターフェースに、モジュールの拡張を設定する必要があります。

```ts
declare module '@mui/system' {
  interface BreakpointOverrides {
    // Your custom breakpoints
    laptop: true;
    tablet: true;
    mobile: true;
    desktop: true;
    // Remove default breakpoints
    xs: false;
    sm: false;
    md: false;
    lg: false;
    xl: false;
  }
}
```

## カスタマイズ（Customization）

### 中央に置いた要素（Centered elements）

グリッドのアイテムの内容を中央に置くには、そのアイテムに直接`display="flex"`を指定します。次に、下のように`justifyContent`と`alignItems`の片方または両方で、内容の位置を調整します。

デモ「CenteredElementGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#centered-elements)）

![デモ「CenteredElementGrid」の画面](/images/mui-complete-manual/components/grid/CenteredElementGrid.png =700x)

```tsx:CenteredElementGrid.tsx
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

export default function CenteredElementGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} sx={{ minHeight: 160 }}>
        <Grid
          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          size="grow"
        >
          <Avatar src="/static/images/avatar/1.jpg" />
        </Grid>
        <Grid
          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          <Avatar src="/static/images/avatar/2.jpg" />
        </Grid>
        <Grid
          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          size="grow"
        >
          <Avatar src="/static/images/avatar/3.jpg" />
        </Grid>
      </Grid>
    </Box>
  );
}
```

:::message alert
この場合、`container` propを使ってもうまくいきません。グリッドのコンテナーは、グリッドのアイテムを包むためだけに作られているからです。ほかの要素は包めません。
:::

### すべての辺の枠線（Full border）

デモ「FullBorderedGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#full-border)）

![デモ「FullBorderedGrid」の画面](/images/mui-complete-manual/components/grid/FullBorderedGrid.png =700x)

```tsx:FullBorderedGrid.tsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

export default function FullBorderedGrid() {
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Grid
        container
        sx={{
          '--Grid-borderWidth': '1px',
          borderTop: 'var(--Grid-borderWidth) solid',
          borderLeft: 'var(--Grid-borderWidth) solid',
          borderColor: 'divider',
          '& > div': {
            borderRight: 'var(--Grid-borderWidth) solid',
            borderBottom: 'var(--Grid-borderWidth) solid',
            borderColor: 'divider',
          },
        }}
      >
        {[...Array(6)].map((_, index) => (
          <Grid
            key={index}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
            sx={{ minHeight: 160 }}
          />
        ))}
      </Grid>
    </Box>
  );
}
```

### 半分の枠線（Half border）

デモ「HalfBorderedGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#half-border)）

![デモ「HalfBorderedGrid」の画面](/images/mui-complete-manual/components/grid/HalfBorderedGrid.png =700x)

```tsx:HalfBorderedGrid.tsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

export default function HalfBorderedGrid() {
  const colWidth = { xs: 12, sm: 6, md: 4, lg: 3 } as const;
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Grid
        container
        sx={(theme) => ({
          '--Grid-borderWidth': '1px',
          borderTop: 'var(--Grid-borderWidth) solid',
          borderColor: 'divider',
          '& > div': {
            borderRight: 'var(--Grid-borderWidth) solid',
            borderBottom: 'var(--Grid-borderWidth) solid',
            borderColor: 'divider',
            ...(Object.keys(colWidth) as Array<keyof typeof colWidth>).reduce(
              (result, key) => ({
                ...result,
                [`&:nth-of-type(${12 / colWidth[key]}n)`]: {
                  [theme.breakpoints.only(key)]: {
                    borderRight: 'none',
                  },
                },
              }),
              {},
            ),
          },
        })}
      >
        {[...Array(6)].map((_, index) => (
          <Grid key={index} size={colWidth} sx={{ minHeight: 160 }} />
        ))}
      </Grid>
    </Box>
  );
}
```

## 制限（Limitations）

### 列の方向（Column direction）

`direction="column"`や`direction="column-reverse"`の使用には対応していません。Gridコンポーネントは、レイアウトを行ではなく列に分けるために作られています。レイアウトの要素を縦に積むために、Gridコンポーネントを単独で使わないでください。代わりに、下のようにGridの中で[Stackコンポーネント](https://mui.com/material-ui/react-stack/)を使って縦のレイアウトを作ります。

デモ「ColumnLayoutInsideGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#column-direction)）

![デモ「ColumnLayoutInsideGrid」の画面](/images/mui-complete-manual/components/grid/ColumnLayoutInsideGrid.png =700x)

```tsx
<Grid container spacing={2}>
  <Grid size={4}>
    <Stack spacing={2}>
      <Item>Column 1 - Row 1</Item>
      <Item>Column 1 - Row 2</Item>
      <Item>Column 1 - Row 3</Item>
    </Stack>
  </Grid>
  <Grid size={8}>
    <Item sx={{ height: '100%', boxSizing: 'border-box' }}>Column 2</Item>
  </Grid>
</Grid>
```

:::details ColumnLayoutInsideGrid.tsx（コードの全体、35行）
```tsx:ColumnLayoutInsideGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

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

export default function ColumnLayoutInsideGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={4}>
          <Stack spacing={2}>
            <Item>Column 1 - Row 1</Item>
            <Item>Column 1 - Row 2</Item>
            <Item>Column 1 - Row 3</Item>
          </Stack>
        </Grid>
        <Grid size={8}>
          <Item sx={{ height: '100%', boxSizing: 'border-box' }}>Column 2</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::
