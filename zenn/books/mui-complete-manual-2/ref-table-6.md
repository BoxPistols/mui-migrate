---
title: "部品：Table（6/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは6章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Table](https://mui.com/material-ui/react-table/)
- [Table API](https://mui.com/material-ui/api/table/)
- [TableBody API](https://mui.com/material-ui/api/table-body/)
- [TableCell API](https://mui.com/material-ui/api/table-cell/)
- [TableContainer API](https://mui.com/material-ui/api/table-container/)
- [TableFooter API](https://mui.com/material-ui/api/table-footer/)
- [TableHead API](https://mui.com/material-ui/api/table-head/)
- [TablePagination API](https://mui.com/material-ui/api/table-pagination/)
- [TablePaginationActions API](https://mui.com/material-ui/api/table-pagination-actions/)
- [TableRow API](https://mui.com/material-ui/api/table-row/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ReactVirtualizedTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#virtualized-table)）

```html-embed
<div class="mui-demo"><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); height: 400px; width: 100%;"><div class="x1" data-virtuoso-scroller="true" tabindex="0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); height: 100%; outline: none; overflow-y: auto; position: relative;"><div data-viewport-type="element" style="height: 100%; position: absolute; top: 0px; width: 100%;"><table class="x2" style="border-spacing: 0px; overflow-anchor: none;"><thead class="x3" style="position: sticky; top: 0px; z-index: 2;"><tr class="x4"><th class="x5" scope="col" style="width: 100px;">First Name</th><th class="x5" scope="col" style="width: 100px;">Last Name</th><th class="x6" scope="col" style="width: 50px;">Age</th><th class="x5" scope="col" style="width: 110px;">State</th><th class="x5" scope="col" style="width: 130px;">Phone Number</th></tr></thead><tbody class="x7"><tr class="x4" item="[object Object]" data-index="0" data-item-index="0" data-known-size="53" style="overflow-anchor: none;"><th class="x8" scope="row">Seth</th><td class="x8">Lucas</td><td class="x9">26</td><td class="x8">Colorado</td><td class="x8">(775) 614-2403</td></tr><tr class="x4" item="[object Object]" data-index="1" data-item-index="1" data-known-size="53" style="overflow-anchor: none;"><th class="x8" scope="row">Todd</th><td class="x8">Kondo</td><td class="x9">34</td><td class="x8">Oklahoma</td><td class="x8">(617) 700-9729</td></tr><tr class="x4" item="[object Object]" data-index="2" data-item-index="2" data-known-size="53" style="overflow-anchor: none;"><th class="x8" scope="row">Ophelia</th><td class="x8">Becucci</td><td class="x9">18</td><td class="x8">Alabama</td><td class="x8">(381) 636-5722</td></tr><tr class="x4" item="[object Object]" data-index="3" data-item-index="3" data-known-size="53" style="overflow-anchor: none;"><th class="x8" scope="row">David</th><td class="x8">Colzi</td><td class="x9">43</td><td class="x8">Hawaii</td><td class="x8">(631) 229-4297</td></tr><tr class="x4" item="[object Object]" data-index="4" data-item-index="4" data-known-size="53" style="overflow-anchor: none;"><th class="x8" scope="row">Brian</th><td class="x8">Browne</td><td class="x9">47</td><td class="x8">Texas</td><td class="x8">(335) 954-1418</td></tr><tr class="x4" item="[object Object]" data-index="5" data-item-index="5" data-known-size="53" style="overflow-anchor: none;"><th class="x8" scope="row">Alberta</th><td class="x8">Patrick</td><td class="x9">39</td><td class="x8">Maine</td><td class="x8">(209) 995-8275</td></tr><tr class="x4" item="[object Object]" data-index="6" data-item-index="6" data-known-size="53" style="overflow-anchor: none;"><th class="x8" scope="row">Michael</th><td class="x8">Herrera</td><td class="x9">29</td><td class="x8">Tennessee</td><td class="x8">(724) 716-5456</td></tr><tr><td style="border: 0px; height: 10229px; padding: 0px;"></td></tr></tbody></table></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.x1{width:100%;overflow-x:auto}.x2{display:table;width:100%;border-collapse:collapse;border-spacing:0;border-collapse:separate;table-layout:fixed}.x3{display:table-header-group}.x4{color:inherit;display:table-row;vertical-align:middle}.x5,.x6,.x8,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x5,.x6{line-height:1.5rem;font-weight:500}.x5{text-align:left;background-color:var(--mui-palette-background-paper)}.x6{text-align:right;flex-direction:row-reverse;background-color:var(--mui-palette-background-paper)}.x8{text-align:left}.x9{text-align:right;flex-direction:row-reverse}.x7{display:table-row-group}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}</style>
```

```tsx
<Paper style={{ height: 400, width: '100%' }}>
  <TableVirtuoso
    data={rows}
    components={VirtuosoTableComponents}
    fixedHeaderContent={fixedHeaderContent}
    itemContent={rowContent}
  />
</Paper>
```

:::details ReactVirtualizedTable.tsx（コードの全体、135行）
```tsx:ReactVirtualizedTable.tsx
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import type { TableComponents } from 'react-virtuoso';
import { TableVirtuoso } from 'react-virtuoso';
import Chance from 'chance';

interface Data {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  phone: string;
  state: string;
}

interface ColumnData {
  dataKey: keyof Data;
  label: string;
  numeric?: boolean;
  width?: number;
}

const chance = new Chance(42);

function createData(id: number): Data {
  return {
    id,
    firstName: chance.first(),
    lastName: chance.last(),
    age: chance.age(),
    phone: chance.phone(),
    state: chance.state({ full: true }),
  };
}

const columns: ColumnData[] = [
  {
    width: 100,
    label: 'First Name',
    dataKey: 'firstName',
  },
  {
    width: 100,
    label: 'Last Name',
    dataKey: 'lastName',
  },
  {
    width: 50,
    label: 'Age',
    dataKey: 'age',
    numeric: true,
  },
  {
    width: 110,
    label: 'State',
    dataKey: 'state',
  },
  {
    width: 130,
    label: 'Phone Number',
    dataKey: 'phone',
  },
];

const rows: Data[] = Array.from({ length: 200 }, (_, index) => createData(index));

const VirtuosoTableComponents: TableComponents<Data> = {
  Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
    <TableContainer component={Paper} {...props} ref={ref} />
  )),
  Table: (props) => (
    <Table {...props} sx={{ borderCollapse: 'separate', tableLayout: 'fixed' }} />
  ),
  TableHead: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
    <TableHead {...props} ref={ref} />
  )),
  TableRow,
  TableBody: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
    <TableBody {...props} ref={ref} />
  )),
};

function fixedHeaderContent() {
  return (
    <TableRow>
      {columns.map((column) => (
        <TableCell
          key={column.dataKey}
          variant="head"
          align={column.numeric || false ? 'right' : 'left'}
          style={{ width: column.width }}
          sx={{ backgroundColor: 'background.paper' }}
        >
          {column.label}
        </TableCell>
      ))}
    </TableRow>
  );
}

function rowContent(_index: number, row: Data) {
  return (
    <React.Fragment>
      {columns.map((column) => (
        <TableCell
          key={column.dataKey}
          component={column.dataKey === 'firstName' ? 'th' : 'td'}
          scope={column.dataKey === 'firstName' ? 'row' : undefined}
          align={column.numeric || false ? 'right' : 'left'}
        >
          {row[column.dataKey]}
        </TableCell>
      ))}
    </React.Fragment>
  );
}

export default function ReactVirtualizedTable() {
  return (
    <Paper style={{ height: 400, width: '100%' }}>
      <TableVirtuoso
        data={rows}
        components={VirtuosoTableComponents}
        fixedHeaderContent={fixedHeaderContent}
        itemContent={rowContent}
      />
    </Paper>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAIのチュートリアル：<https://www.w3.org/WAI/tutorials/tables/>）

### 行と列の見出し（Row and column headers）

見出しのセルは、各行や各列のデータが何かを示します。スクリーンリーダーは、この対応を使い、利用者がテーブルの中を移動するときに文脈を伝えます。

`TableCell`は、`TableHead`の中に置くと自動で`<th>`としてレンダーされますが、`TableBody`の中では`<td>`としてレンダーされます。本体のセルが、その行を特定するラベルを持つ場合は、`component="th"`と`scope="row"`で行見出しとしてレンダーします。

```jsx
<TableRow>
  <TableCell component="th" scope="row">
    {row.name}
  </TableCell>
  <TableCell>{row.calories}</TableCell>
</TableRow>
```

行見出しには、適当な番号ではなく、人の名前や製品の名前のような意味のある値を選んでください。複数のセルを行見出しにすることもできます。たとえば、テーブルに名の列と姓の列の両方がある場合です。

Data Gridは、ネイティブのテーブルの要素ではなく、ARIAのロールを使います。行見出しの列の示し方は、[Data Gridの行見出しのガイド](https://mui.com/x/react-data-grid/accessibility/#row-headers)を参照してください。

### キャプション（Caption）

キャプションは、テーブルの見出しのように働きます。ほとんどのスクリーンリーダーは、キャプションの内容を読み上げます。キャプションは、利用者がテーブルを見つけ、何についてのテーブルかを理解し、読むかどうかを決めるのに役立ちます。

デモ「AccessibleTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#caption)）

```html-embed
<div class="mui-demo"><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="x1" aria-label="caption table"><caption>A basic table example with a caption</caption><thead class="x2"><tr class="x3"><th class="x4" scope="col">Dessert (100g serving)</th><th class="x5" scope="col">Calories</th><th class="x5" scope="col">Fat&nbsp;(g)</th><th class="x5" scope="col">Carbs&nbsp;(g)</th><th class="x5" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="x6"><tr class="x3"><th class="x7" scope="row">Frozen yoghurt</th><td class="x8">159</td><td class="x8">6</td><td class="x8">24</td><td class="x8">4</td></tr><tr class="x3"><th class="x7" scope="row">Ice cream sandwich</th><td class="x8">237</td><td class="x8">9</td><td class="x8">37</td><td class="x8">4.3</td></tr><tr class="x3"><th class="x7" scope="row">Eclair</th><td class="x8">262</td><td class="x8">16</td><td class="x8">24</td><td class="x8">6</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.x1{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:650px}.x2{display:table-header-group}.x3{color:inherit;display:table-row;vertical-align:middle}.x7,.x4,.x5,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x4,.x5{line-height:1.5rem;font-weight:500}.x5{text-align:right;flex-direction:row-reverse}.x8{text-align:right;flex-direction:row-reverse}.x6{display:table-row-group}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}</style>
```

:::details AccessibleTable.tsx（コード、55行）
```tsx:AccessibleTable.tsx
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
];

export default function AccessibleTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="caption table">
        <caption>A basic table example with a caption</caption>
        <TableHead>
          <TableRow>
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">Calories</TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

# APIリファレンス

## Table API

ReactのTableコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import Table from '@mui/material/Table';
// or
import { Table } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | 表の内容です。ふつうはTableHeadとTableBodyです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| padding | 'checkbox'\| 'none'\| 'normal' | 'normal' | TableCellがTableのpaddingを引き継げるようにします。 |
| size | 'medium'\| 'small'\| string | 'medium' | TableCellがTableのsizeを引き継げるようにします。 |
| stickyHeader | bool | false | ヘッダーを貼り付けた状態（sticky）にします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTable`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTable-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTable-stickyHeader | stickyHeader | stickyHeader={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Table/Table.js)を見ることを検討してください。

## TableBody API

ReactのTableBodyコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import TableBody from '@mui/material/TableBody';
// or
import { TableBody } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。通常はTableRowです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableBody`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableBody-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableBody/TableBody.js)を見ることを検討してください。

## TableCell API

ReactのTableCellコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import TableCell from '@mui/material/TableCell';
// or
import { TableCell } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

このコンポーネントは、親のcontextがヘッダーの場合は`<th>`要素を、それ以外の場合は`<td>`要素を描画します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| align | 'center'\| 'inherit'\| 'justify'\| 'left'\| 'right' | 'inherit' | 表のセルの内容のtext-alignを設定します。金額や一般に数値の欄は「右寄せにするべきです」。そうすると、小数点の位置を気にせずに頭の中で手早く足し合わせられます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| padding | 'checkbox'\| 'none'\| 'normal' | \- | セルに当てるpaddingを設定します。このpropの既定値は、親のTableコンポーネントから引き継いだ値（'default'）です。 |
| scope | string | \- | scope属性を設定します。 |
| size | 'medium'\| 'small'\| string | \- | セルの大きさを指定します。このpropの既定値は、親のTableコンポーネントから引き継いだ値（'medium'）です。 |
| sortDirection | 'asc'\| 'desc'\| false | \- | aria-sortの方向を設定します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'body'\| 'footer'\| 'head'\| string | \- | セルの種類を指定します。このpropの既定値は、親のTableHead、TableBody、TableFooterのコンポーネントから引き継いだ値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableCell`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableCell-alignCenter | alignCenter | align="center"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-alignJustify | alignJustify | align="justify"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-alignLeft | alignLeft | align="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-alignRight | alignRight | align="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-body | body | variant="body"またはcontext.table.bodyの場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-footer | footer | variant="footer"またはcontext.table.footerの場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-head | head | variant="head"またはcontext.table.headの場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-paddingCheckbox | paddingCheckbox | padding="checkbox"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-paddingNone | paddingNone | padding="none"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTableCell-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-stickyHeader | stickyHeader | context.table.stickyHeader={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableCell/TableCell.js)を見ることを検討してください。

## TableContainer API

ReactのTableContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import TableContainer from '@mui/material/TableContainer';
// or
import { TableContainer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの内容です。ふつうはTableです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableContainer`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableContainer-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableContainer/TableContainer.js)を見ることを検討してください。

## TableFooter API

ReactのTableFooterコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import TableFooter from '@mui/material/TableFooter';
// or
import { TableFooter } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。通常はTableRowです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableFooter`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableFooter-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableFooter/TableFooter.js)を見ることを検討してください。

## TableHead API

ReactのTableHeadコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import TableHead from '@mui/material/TableHead';
// or
import { TableHead } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。通常はTableRowです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableHead`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableHead-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableHead/TableHead.js)を見ることを検討してください。

## TablePagination API

ReactのTablePaginationコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](https://mui.com/material-ui/react-pagination/)
- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import TablePagination from '@mui/material/TablePagination';
// or
import { TablePagination } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`TableFooter`の中にページ送りのために置く、`TableCell`を元にしたコンポーネントです。

### Props
[TableCell](#tablecell-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| count\* | integer | \- | 行の総数です。項目の数が分からないサーバーサイドのページネーションを有効にするには、-1を渡します。 |
| onPageChange\* | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page\* | integer | \- | 現在のページの、0から数えるインデックスです。 |
| rowsPerPage\* | integer | \- | 1ページの行数です。-1にすると、すべての行を表示します。 |
| ActionsComponent | elementType | TablePaginationActions | アクションの表示に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| getItemAriaLabel | func\| function defaultGetAriaLabel(type) { return \`Go to ${type} page\`; }\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string) => stringtype The link or button type to format ('first' \| 'last' | 'next' | 'previous'). |
| labelDisplayedRows | func | function defaultLabelDisplayedRows({ from, to, count }) { return \`${formatNumber(from)}–${formatNumber(to)} of ${count !== -1 ? formatNumber(count) : \`more than ${formatNumber(to)}\`}\`; } | 表示している行のラベルをカスタマイズします。{ from, to, count, page }のオブジェクトを引数に呼ばれます。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| labelRowsPerPage | node | 'Rows per page:' | 1ページの行数のラベルをカスタマイズします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| onRowsPerPageChange | func | \- | 1ページの行数が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。 |
| rowsPerPageOptions | Array<number\| { label: string, value: number }> | \[10, 25, 50, 100\] | 1ページの行数を選ぶセレクトの選択肢をカスタマイズします。選択肢が2つより少ない場合、セレクトは表示されません。すべての行を表示する選択肢には、値に-1を使い、独自のラベルを付けます。 |
| showFirstButton | bool | false | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton | bool | false | trueの場合、最後のページへのボタンを表示します。 |
| slotProps | { actions?: { firstButton?: object, firstButtonIcon?: object, lastButton?: object, lastButtonIcon?: object, nextButton?: object, nextButtonIcon?: object, previousButton?: object, previousButtonIcon?: object }, displayedRows?: func\| object, menuItem?: func\| object, root?: func\| object, select?: object, selectLabel?: func\| object, spacer?: func\| object, toolbar?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { actions?: { firstButton?: elementType, firstButtonIcon?: elementType, lastButton?: elementType, lastButtonIcon?: elementType, nextButton?: elementType, nextButtonIcon?: elementType, previousButton?: elementType, previousButtonIcon?: elementType }, displayedRows?: elementType, menuItem?: elementType, root?: elementType, select?: elementType, selectLabel?: elementType, spacer?: elementType, toolbar?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TablePaginationでも[TableCell](#tablecell-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiTablePagination`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTablePagination-root | TableCell | rootスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/table-cell/#props)を参照してください。 |
| toolbar | .MuiTablePagination-toolbar | Toolbar | toolbarスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/toolbar/#props)を参照してください。 |
| spacer | .MuiTablePagination-spacer | 'div' | spacerスロットを描画するタグです。 |
| selectLabel | .MuiTablePagination-selectLabel | 'p' | selectLabelスロットを描画するタグです。 |
| select | .MuiTablePagination-select | Select | selectスロットをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/api/select/#props)、このコンポーネントの要件を確かめてください。 |
| menuItem | .MuiTablePagination-menuItem | MenuItem | selectスロットをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/api/menu-item/#props)、このコンポーネントの要件を確かめてください。 |
| displayedRows | .MuiTablePagination-displayedRows | 'p' | displayedRowsスロットを描画するタグです。 |
| actions | .MuiTablePagination-actions |  | actionsスロットに渡すスロットです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePagination-input | input | Selectコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiTablePagination-selectIcon | selectIcon | Selectコンポーネントのiconのクラスに適用されるスタイルです。 |
| .MuiTablePagination-selectRoot | selectRoot | Selectコンポーネントのルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePagination/TablePagination.js)を見ることを検討してください。

## TablePaginationActions API

ReactのTablePaginationActionsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](https://mui.com/material-ui/react-pagination/)

### インポート（Import）
```jsx
import TablePaginationActions from '@mui/material/TablePaginationActions';
// or
import { TablePaginationActions } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| count\* | number | \- | 行の総数です。\-1は総数が分からないこと（サーバーサイドのページネーション）を表します。このとき、次のページへのボタンは有効のままで、最後のページへのボタンは無効になります。 |
| getItemAriaLabel\* | func\| \-\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string) => stringtype The link or button type to format ('first' \| 'last' | 'next' | 'previous'). |
| onPageChange\* | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page\* | number | \- | 現在のページの、0から数えるインデックスです。 |
| rowsPerPage\* | number | \- | 1ページの行数です。\-1は、すべての行を1ページに表示することを表します。 |
| showFirstButton\* | bool | \- | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton\* | bool | \- | trueの場合、最後のページへのボタンを表示します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-7)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| slotProps | { firstButton?: object, firstButtonIcon?: object, lastButton?: object, lastButtonIcon?: object, nextButton?: object, nextButtonIcon?: object, previousButton?: object, previousButtonIcon?: object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { firstButton?: elementType, firstButtonIcon?: elementType, lastButton?: elementType, lastButtonIcon?: elementType, nextButton?: elementType, nextButtonIcon?: elementType, previousButton?: elementType, previousButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTablePaginationActions`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| firstButton |  | IconButton | 最初のページへのボタンを描画するコンポーネントです。 |
| lastButton |  | IconButton | 最後のページへのボタンを描画するコンポーネントです。 |
| nextButton |  | IconButton | 次へのボタンを描画するコンポーネントです。 |
| previousButton |  | IconButton | 前へのボタンを描画するコンポーネントです。 |
| firstButtonIcon |  | FirstPageIcon | 最初のページへのボタンのアイコンを描画するコンポーネントです。 |
| lastButtonIcon |  | LastPageIcon | 最後のページへのボタンのアイコンを描画するコンポーネントです。 |
| nextButtonIcon |  | KeyboardArrowRight | 次へのボタンのアイコンを描画するコンポーネントです。 |
| previousButtonIcon |  | KeyboardArrowLeft | 前へのボタンのアイコンを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePaginationActions-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePaginationActions/TablePaginationActions.js)を見ることを検討してください。

## TableRow API

ReactのTableRowコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://mui.com/material-ui/react-table/)

### インポート（Import）
```jsx
import TableRow from '@mui/material/TableRow';
// or
import { TableRow } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

親のmaterialの表の要素（head、bodyなど）に応じて、行の高さを自動で動的に設定します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | TableCellのような、<tr>の子要素として正しいものにしてください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-8)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| hover | bool | false | trueの場合、ホバーしたときに表の行に陰影を付けます。 |
| selected | bool | false | trueの場合、表の行に選ばれた状態の陰影を付けます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableRow`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableRow-footer | footer | テーブルがvariant="footer"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableRow-head | head | テーブルがvariant="head"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableRow-hover | hover | hover={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableRow-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableRow/TableRow.js)を見ることを検討してください。
