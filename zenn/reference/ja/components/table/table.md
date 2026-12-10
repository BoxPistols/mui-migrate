---
title: "Table（テーブル）"
original: "Table"
---

# テーブル（Table）

<p class="description">テーブルはデータの集まりを表示します。すべてをカスタマイズできます。</p>

テーブルは、情報を目で追いやすい形で表示し、利用者が傾向や気づきを見つけられるようにします。カードのような主要な内容の中に埋め込めます。テーブルには、次のものを含められます。

- 対応する図表
- ナビゲーション
- データを絞り込んだり操作したりする道具

:::annot
このページの要点
- テーブルは`TableContainer`・`Table`・`TableHead`・`TableBody`・`TableRow`・`TableCell`などを組み合わせて作り、それぞれがHTMLのテーブルの要素としてレンダーされます
- ページ送りは`TablePagination`、並べ替えの操作は`TableSortLabel`で作ります
- 大量の表形式のデータを扱うなら、MUI Xの`DataGrid`が勧められています
- 行を特定するセルは`component="th"`と`scope="row"`で行見出しにし、テーブルには見出しの役目をするキャプションを付けます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

テーブルは、関連するコンポーネントの集まりで作られています。

- `<TableContainer />`：`<Table />`コンポーネントを横にスクロールできるようにするラッパー。
- `<Table />`：テーブルの要素の中心となるコンポーネント。既定では`<table>`としてレンダーされます。
- `<TableHead />`：`<Table />`の見出しの行を入れるコンテナー。既定では`<thead>`としてレンダーされます。
- `<TableBody />`：`<Table />`の本体の行を入れるコンテナー。既定では`<tbody>`としてレンダーされます。
- `<TableRow />`：テーブルの1つの行。`<TableHead />`、`<TableBody />`、`<TableFooter />`の中で使えます。既定では`<tr>`としてレンダーされます。
- `<TableCell />`：テーブルの1つのセル。`<TableRow />`の中で使えます。既定では、`<TableHead />`の中では`<th>`、`<TableBody />`の中では`<td>`としてレンダーされます。
- `<TableFooter />`：テーブルのフッターの行を入れる、任意で使うコンテナー。既定では`<tfoot>`としてレンダーされます。
- `<TablePagination />`：テーブルのデータをページに分ける操作を提供するコンポーネント。[「並べ替えと選択」の例](#sorting-selecting)と[「ページ送りのアクションを変える」の例](#custom-pagination-actions)を参照してください。
- `<TableSortLabel />`：列の見出しに並べ替えの操作を表示し、利用者がデータを昇順や降順に並べ替えられるようにするコンポーネント。[「並べ替えと選択」の例](#sorting-selecting)を参照してください。

## 基本のテーブル（Basic table）

飾りのない簡単な例です。

{{"demo": "BasicTable.js", "bg": true}}

## データテーブル（Data table）

`Table`コンポーネントは、ネイティブの`<table>`の要素にほぼそのまま対応しています。この制約のため、機能の多いデータテーブルを作るのは難しくなります。

[`DataGrid`コンポーネント](/x/react-data-grid/)は、大量の表形式のデータを扱う用途に向けて作られています。構造の自由度は下がりますが、その代わりにより強力な機能を使えます。

{{"demo": "DataTable.js", "bg": true}}

## 詰めたテーブル（Dense table）

飾りのない、詰めたテーブルの簡単な例です。

{{"demo": "DenseTable.js", "bg": true}}

## 並べ替えと選択（Sorting & selecting）

この例は、カスタマイズした`Toolbar`とともに、選択に`Checkbox`とクリックできる行を使う方法を示します。列の見出しのスタイルには`TableSortLabel`コンポーネントを使っています。

横のスクロールを示すため、Tableには固定の幅を与えています。ページ送りの操作がスクロールしないように、TablePaginationコンポーネントはTableの外で使っています。（後の[「ページ送りのアクションを変える」の例](#custom-pagination-actions)では、ページ送りをTableFooterの中に置いています。）

{{"demo": "EnhancedTable.js", "bg": true}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedTables.js", "bg": true}}

### ページ送りの選択肢を変える（Custom pagination options）

「Rows per page」の選択欄に表示される選択肢は、`rowsPerPageOptions`のpropでカスタマイズできます。次のどちらかの配列を渡します。

- 数の配列。それぞれの数が、選択肢のラベルと値に使われます。

  ```jsx
  <TablePagination rowsPerPageOptions={[10, 50]} />
  ```

- オブジェクトの配列。`value`と`label`のキーが、それぞれ選択肢の値とラベルに使われます（「All」のような言語ごとの文字列に便利です）。

  ```jsx
  <TablePagination rowsPerPageOptions={[10, 50, { value: -1, label: 'All' }]} />
  ```

### ページ送りのアクションを変える（Custom pagination actions）

`TablePagination`コンポーネントの`ActionsComponent`のpropを使うと、独自のアクションを実装できます。差し替えたアクションのコンポーネントは、組み込みの`TablePaginationActions`コンポーネントを組み込んで使う場合を除き、自分のツールチップとフォーカスの管理を自分で受け持ちます。

{{"demo": "CustomPaginationActionsTable.js", "bg": true}}

#### アクションのボタンを1つずつカスタマイズする（Customizing individual action buttons）

組み込みの`TablePaginationActions`を使ったままボタンを1つずつカスタマイズするには、`TablePagination`の`slots.actions`と`slotProps.actions`を使います。既定のボタンにはツールチップが付いています。`slots.actions`で`firstButton`、`previousButton`、`nextButton`、`lastButton`を差し替えると、独自のコンポーネントは`title`のpropを受け取り、ツールチップのレンダーを自分で受け持ちます。

ページ送りのpropsやアクションのスロットのpropsが変わって、フォーカスのあるアクションが無効になると、`TablePaginationActions`はフォーカスを、DOMの順で次にある有効なアクションへ動かします。後ろに無ければ、前へさかのぼって探します。`tabIndex={-1}`のアクションは飛ばされます。使えるアクションが無い場合や、アプリがすでにフォーカスを別の場所へ動かしている場合は、フォーカスはそのままです。

独自のボタンのスロットは、渡された`data-mui-pagination-action`のpropをフォーカスできる要素へ受け渡すことで、フォーカスの復元に加わります。`disabled`のpropは、ネイティブのボタンなら受け渡し、ほかの要素では`aria-disabled`を使います。refを受け渡す必要はありません。このdata属性を省いた独自のスロットも動きますが、フォーカスの復元には加わりません。独自のスロットが、`TablePaginationActions`を再レンダーせずに自分の状態で自分を無効にする場合は、フォーカスの復元を自分で扱う必要があります。

## 見出しを固定する（Sticky header）

行をスクロールでき、列の見出しが固定されたテーブルの例です。`stickyHeader`のpropを使っています。

{{"demo": "StickyHeadTable.js", "bg": true}}

## 列をまとめる（Column grouping）

テーブルの見出しの中に複数の行をレンダーすると、列の見出しをまとめられます。

```jsx
<TableHead>
  <TableRow />
  <TableRow />
</TableHead>
```

{{"demo": "ColumnGroupingTable.js", "bg": true}}

## 折りたためるテーブル（Collapsible table）

行を広げて、より多くの情報を表示できるテーブルの例です。[`Collapse`](/material-ui/api/collapse/)コンポーネントを使っています。

{{"demo": "CollapsibleTable.js", "bg": true}}

## セルを結合したテーブル（Spanning table）

行と列をまたぐセルを持つ簡単な例です。

{{"demo": "SpanningTable.js", "bg": true}}

## 仮想化したテーブル（Virtualized table）

次の例では、[react-virtuoso](https://github.com/petyosi/react-virtuoso)を`Table`コンポーネントと組み合わせる方法を示します。200行をレンダーしていて、それ以上の行も楽に扱えます。仮想化は性能の問題の解決に役立ちます。

{{"demo": "ReactVirtualizedTable.js", "bg": true}}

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

Data Gridは、ネイティブのテーブルの要素ではなく、ARIAのロールを使います。行見出しの列の示し方は、[Data Gridの行見出しのガイド](/x/react-data-grid/accessibility/#row-headers)を参照してください。

### キャプション（Caption）

キャプションは、テーブルの見出しのように働きます。ほとんどのスクリーンリーダーは、キャプションの内容を読み上げます。キャプションは、利用者がテーブルを見つけ、何についてのテーブルかを理解し、読むかどうかを決めるのに役立ちます。

{{"demo": "AccessibleTable.js", "bg": true}}
