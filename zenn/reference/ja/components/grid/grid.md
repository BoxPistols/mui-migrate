---
title: "Grid（グリッド）"
original: "Grid"
---

# グリッド（Grid）

<p class="description">レスポンシブなレイアウトのグリッドは、画面の大きさと向きに合わせて形を変え、レイアウト全体の一貫性を保ちます。</p>

`Grid`コンポーネントは、列の数が決まっているレイアウトに向いています。列は複数のブレークポイントごとに設定でき、それぞれの子が何列ぶんを占めるかを指定できます。

:::annot
このページの要点
- `container` propを付けたGridがflexコンテナーになり、子のGridを包みます
- 子のGridは`size`で12列のうち何列を占めるかを指定し、ブレークポイントごとに値を変えられます
- 子どうしの間隔は`spacing`、`rowSpacing`、`columnSpacing`で決め、CSSの`gap`で付きます
- 入れ子のグリッドは、親の`columns`と`spacing`を引き継ぎます
- `direction="column"`は使えません。縦に並べるにはGridの中でStackを使います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## 仕組み（How it works）

グリッドのシステムは、`Grid`コンポーネントで実装されています。

- 柔軟性を高めるため、CSS Gridではなく[CSS Flexbox](https://www.w3.org/TR/css-flexbox-1/)を使います。
- グリッドは常にflexアイテムです。flexコンテナーにするには`container` propを付けます。
- アイテムの幅はパーセントで設定されます。そのため幅は常に伸び縮みし、親要素に対する割合で決まります。
- 既定のグリッドのブレークポイントは、xs、sm、md、lg、xlの5つです。独自のブレークポイントが必要なら、[独自のブレークポイントのグリッド](#custom-breakpoints)を参照してください。
- ブレークポイントごとに整数の値を渡せます。この値は、ビューポートの幅が[ブレークポイントの条件](/material-ui/customization/breakpoints/#default-breakpoints)を満たすときに、使える12列のうち何列をコンポーネントが占めるかを表します。
- アイテムの間隔には[CSSの`gap`プロパティ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)を使います。
- 行をまたぐ指定には対応していません。子要素は複数の行にまたがれません。この機能が必要なら、[CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout)を使うことをおすすめします。
- 子を自動では配置しません。子を1つずつ収めようとし、場所が足りなくなると、残りの子は次の行から並びます。以降も同じです。自動の配置が必要なら、代わりに[CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Auto-placement)を使うことをおすすめします。

:::warning
`Grid`コンポーネントはレイアウトのためのグリッドであり、データのためのグリッドではありません。データのグリッドが必要なら、[MUI Xの`DataGrid`コンポーネント](/x/react-data-grid/)を参照してください。
:::

## 伸縮するグリッド（Fluid grids）

伸縮するグリッドは、内容に合わせて大きさを変える列を使います。伸縮するグリッドのレイアウトでは、ブレークポイントを使って、レイアウトを大きく変える必要があるかを判断できます。

### 基本のグリッド（Basic grid）

グリッドのレイアウトを作るには、コンテナーが必要です。`container` propを使って、グリッドのアイテムを包むグリッドのコンテナーを作ります（`Grid`は常にアイテムです）。

列の幅は1から12までの整数で指定します。たとえば`size={6}`のアイテムは、グリッドのコンテナーの幅の半分を占めます。

{{"demo": "BasicGrid.js", "bg": true}}

### 複数のブレークポイント（Multiple breakpoints）

アイテムには複数の幅を定義でき、定義したブレークポイントでレイアウトが変わります。幅の値はそれより広いすべてのブレークポイントにも当てはまり、大きいブレークポイントの値は小さいブレークポイントの値を上書きします。

たとえば`size={{ xs: 12, sm: 6 }}`のコンポーネントは、ビューポートの幅が[600ピクセル未満](/material-ui/customization/breakpoints/#default-breakpoints)のときはビューポートの幅全体を占めます。ビューポートがこれより広くなると、全体の幅の半分、つまり12列ではなく6列を占めます。

{{"demo": "FullWidthGrid.js", "bg": true}}

## スペーシング（Spacing）

子どうしの間隔は`spacing` propで調整します。スペーシングの値には、正の数（小数を含む）か文字列を渡せます。このpropは、[`theme.spacing()`](/material-ui/customization/spacing/)ヘルパーを使ってCSSのプロパティに変換されます。

次のデモは`spacing` propの使い方を示しています。

{{"demo": "SpacingGrid.js", "bg": true, "hideToolbar": true}}

### 行と列の間隔（Row and column spacing）

`rowSpacing`と`columnSpacing`のpropsを使うと、行の間隔と列の間隔を別々に指定できます。どちらも、[CSS Grid](/system/grid/#row-gap-column-gap)の`row-gap`と`column-gap`のプロパティと同じように働きます。

{{"demo": "RowAndColumnSpacing.js", "bg": true}}

## レスポンシブな値（Responsive values）

propの値を、有効なブレークポイントに応じて変わるように設定できます。たとえば次のデモのように、Material Designが[推奨する](https://m2.material.io/design/layout/responsive-layout-grid.html)レスポンシブなレイアウトのグリッドを実装できます。

{{"demo": "ResponsiveGrid.js", "bg": true}}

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

{{"demo": "InteractiveGrid.js", "hideToolbar": true, "bg": true}}

## 自動のレイアウト（Auto-layout）

自動のレイアウトの機能は、すべてのアイテムに同じ幅を割り当てます。1つのアイテムの幅を設定すると、ほかのアイテムはそれに合わせて自動で大きさを変えます。

{{"demo": "AutoGrid.js", "bg": true}}

### 内容に合わせた幅（Variable width content）

ブレークポイントの値に`"auto"`を渡すと、列の大きさは内容の幅に合わせて自動で変わります。次のデモはその動きを示しています。

{{"demo": "VariableWidthGrid.js", "bg": true}}

## 入れ子のグリッド（Nested grid）

別のグリッドのコンテナーの中に、直接の子としてレンダーされるグリッドのコンテナーは、入れ子のグリッドです。入れ子のグリッドは、一番上の階層から[`columns`](#columns)と[`spacing`](#spacing)を引き継ぎます。また、一番上の階層のグリッドが受け取ったpropsも引き継ぎます。

:::success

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

{{"demo": "NestedGrid.js", "bg": true}}

### 列の数の引き継ぎ（Inheriting columns）

入れ子のグリッドのコンテナーは、そのインスタンスに`columns` propを指定しない限り、親から列の数を引き継ぎます。

{{"demo": "NestedGridColumns.js", "bg": true}}

## 列の数（Columns）

次のように`columns` propを使うと、グリッドの既定の列の数（12）を変えられます。

{{"demo": "ColumnsGrid.js", "bg": true}}

## オフセット（Offset）

`offset` propは、アイテムをグリッドの右側へ押し出します。このpropには次の値を渡せます。

- 数値。たとえば`offset={{ md: 2 }}`は、ビューポートの大きさが`md`のブレークポイント以上のときに、アイテムを2列ぶん右へ押し出します。
- `"auto"`。アイテムをグリッドのコンテナーの右端まで押し出します。

次のデモはoffsetのpropsの使い方を示しています。

{{"demo": "OffsetGrid.js", "bg": true}}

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

:::info
独自のブレークポイントは、すべての[レスポンシブな値](#responsive-values)に影響します。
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

{{"demo": "CenteredElementGrid.js", "bg": true}}

:::warning
この場合、`container` propを使ってもうまくいきません。グリッドのコンテナーは、グリッドのアイテムを包むためだけに作られているからです。ほかの要素は包めません。
:::

### すべての辺の枠線（Full border）

{{"demo": "FullBorderedGrid.js"}}

### 半分の枠線（Half border）

{{"demo": "HalfBorderedGrid.js"}}

## 制限（Limitations）

### 列の方向（Column direction）

`direction="column"`や`direction="column-reverse"`の使用には対応していません。Gridコンポーネントは、レイアウトを行ではなく列に分けるために作られています。レイアウトの要素を縦に積むために、Gridコンポーネントを単独で使わないでください。代わりに、下のようにGridの中で[Stackコンポーネント](/material-ui/react-stack/)を使って縦のレイアウトを作ります。

{{"demo": "ColumnLayoutInsideGrid.js"}}
