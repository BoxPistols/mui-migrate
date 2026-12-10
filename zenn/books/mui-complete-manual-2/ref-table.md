---
title: "部品：Table（1/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Table](https://mui.com/material-ui/react-table/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# テーブル（Table）

テーブルはデータの集まりを表示します。すべてをカスタマイズできます。

テーブルは、情報を目で追いやすい形で表示し、利用者が傾向や気づきを見つけられるようにします。カードのような主要な内容の中に埋め込めます。テーブルには、次のものを含められます。

- 対応する図表
- ナビゲーション
- データを絞り込んだり操作したりする道具

:::message
【この本の注釈】このページの要点
- テーブルは`TableContainer`・`Table`・`TableHead`・`TableBody`・`TableRow`・`TableCell`などを組み合わせて作り、それぞれがHTMLのテーブルの要素としてレンダーされます
- ページ送りは`TablePagination`、並べ替えの操作は`TableSortLabel`で作ります
- 大量の表形式のデータを扱うなら、MUI Xの`DataGrid`が勧められています
- 行を特定するセルは`component="th"`と`scope="row"`で行見出しにし、テーブルには見出しの役目をするキャプションを付けます
:::

## はじめに（Introduction）

テーブルは、関連するコンポーネントの集まりで作られています。

- `<TableContainer />`：`<Table />`コンポーネントを横にスクロールできるようにするラッパー。
- `<Table />`：テーブルの要素の中心となるコンポーネント。既定では`<table>`としてレンダーされます。
- `<TableHead />`：`<Table />`の見出しの行を入れるコンテナー。既定では`<thead>`としてレンダーされます。
- `<TableBody />`：`<Table />`の本体の行を入れるコンテナー。既定では`<tbody>`としてレンダーされます。
- `<TableRow />`：テーブルの1つの行。`<TableHead />`、`<TableBody />`、`<TableFooter />`の中で使えます。既定では`<tr>`としてレンダーされます。
- `<TableCell />`：テーブルの1つのセル。`<TableRow />`の中で使えます。既定では、`<TableHead />`の中では`<th>`、`<TableBody />`の中では`<td>`としてレンダーされます。
- `<TableFooter />`：テーブルのフッターの行を入れる、任意で使うコンテナー。既定では`<tfoot>`としてレンダーされます。
- `<TablePagination />`：テーブルのデータをページに分ける操作を提供するコンポーネント。[「並べ替えと選択」の例](https://mui.com/material-ui/react-table/#sorting-selecting)と[「ページ送りのアクションを変える」の例](https://mui.com/material-ui/react-table/#custom-pagination-actions)を参照してください。
- `<TableSortLabel />`：列の見出しに並べ替えの操作を表示し、利用者がデータを昇順や降順に並べ替えられるようにするコンポーネント。[「並べ替えと選択」の例](https://mui.com/material-ui/react-table/#sorting-selecting)を参照してください。

## 基本のテーブル（Basic table）

飾りのない簡単な例です。

デモ「BasicTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#basic-table)）

```html-embed
<div class="mui-demo"><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="x1" aria-label="simple table"><thead class="x2"><tr class="x3"><th class="x4" scope="col">Dessert (100g serving)</th><th class="x5" scope="col">Calories</th><th class="x5" scope="col">Fat&nbsp;(g)</th><th class="x5" scope="col">Carbs&nbsp;(g)</th><th class="x5" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="x6"><tr class="x7"><th class="x8" scope="row">Frozen yoghurt</th><td class="x9">159</td><td class="x9">6</td><td class="x9">24</td><td class="x9">4</td></tr><tr class="x7"><th class="x8" scope="row">Ice cream sandwich</th><td class="x9">237</td><td class="x9">9</td><td class="x9">37</td><td class="x9">4.3</td></tr><tr class="x7"><th class="x8" scope="row">Eclair</th><td class="x9">262</td><td class="x9">16</td><td class="x9">24</td><td class="x9">6</td></tr><tr class="x7"><th class="x8" scope="row">Cupcake</th><td class="x9">305</td><td class="x9">3.7</td><td class="x9">67</td><td class="x9">4.3</td></tr><tr class="x7"><th class="x8" scope="row">Gingerbread</th><td class="x9">356</td><td class="x9">16</td><td class="x9">49</td><td class="x9">3.9</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.x1{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:650px}.x2{display:table-header-group}.x3,.x7{color:inherit;display:table-row;vertical-align:middle}.x8,.x4,.x5,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x4,.x5{line-height:1.5rem;font-weight:500}.x5{text-align:right;flex-direction:row-reverse}.x9{text-align:right;flex-direction:row-reverse}.x6{display:table-row-group}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.x7:last-child td,.x7:last-child th{border:0px solid}</style>
```

:::details BasicTable.tsx（コード、59行）
```tsx:BasicTable.tsx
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
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

export default function BasicTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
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
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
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

## データテーブル（Data table）

`Table`コンポーネントは、ネイティブの`<table>`の要素にほぼそのまま対応しています。この制約のため、機能の多いデータテーブルを作るのは難しくなります。

[`DataGrid`コンポーネント](https://mui.com/x/react-data-grid/)は、大量の表形式のデータを扱う用途に向けて作られています。構造の自由度は下がりますが、その代わりにより強力な機能を使えます。
