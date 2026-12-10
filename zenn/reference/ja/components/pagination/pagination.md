---
title: "Pagination（ページ送り）"
original: "Pagination"
---

# ページ送り（Pagination）

<p class="description">Paginationコンポーネントを使うと、利用者は複数のページの中から特定のページを選べます。</p>

:::annot
このページの要点
- Paginationには、枠付き・角の丸い形・大きさの違いなどの見た目があります
- 最初と最後のページへのボタンの表示や、前後のページへのボタンの非表示を選べます
- 現在のページの両側に出す数は`siblingCount`、先頭と末尾に出す数は`boundaryCount`で決めます
- 見た目を自前で作るときは`usePagination`フックを使い、表のページ送りには`TablePagination`を使います
- `Pagination`の`page`は1から、`TablePagination`の`page`は0から数えます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のページ送り（Basic pagination）

{{"demo": "BasicPagination.js"}}

## 枠付きのページ送り（Outlined pagination）

{{"demo": "PaginationOutlined.js"}}

## 角の丸いページ送り（Rounded pagination）

{{"demo": "PaginationRounded.js"}}

## ページ送りの大きさ（Pagination size）

{{"demo": "PaginationSize.js"}}

## ボタン（Buttons）

必要に応じて、最初のページと最後のページへのボタンを有効にしたり、前のページと次のページへのボタンを無効にしたりできます。

{{"demo": "PaginationButtons.js"}}

## アイコンのカスタマイズ（Custom icons）

操作のアイコンはカスタマイズできます。

{{"demo": "CustomIcons.js"}}

## ページの範囲（Pagination ranges）

現在のページの両側にいくつの数字を表示するかを`siblingCount` propで、最初と最後のページ番号の隣にいくつ表示するかを`boundaryCount` propで指定できます。

{{"demo": "PaginationRanges.js"}}

## 制御されたページ送り（Controlled pagination）

{{"demo": "PaginationControlled.js"}}

## ルーターとの連携（Router integration）

{{"demo": "PaginationLink.js"}}

## `usePagination`

高度なカスタマイズのために、見た目を持たない`usePagination()`フックが公開されています。このフックは、Paginationコンポーネントとほぼ同じオプションを受け取ります。ただし、JSXのレンダーに関わるpropsはすべて除きます。Paginationコンポーネントは、このフックの上に作られています。

```jsx
import usePagination from '@mui/material/usePagination';
```

{{"demo": "UsePagination.js"}}

## 表のページ送り（Table pagination）

`Pagination`コンポーネントは、無限の読み込みを使わないときに、任意の項目のリストをページに分けるために設計されています。ブログのように、SEOが重要な場面に向いています。

表形式の大量のデータをページに分けるときは、`TablePagination`コンポーネントを使ってください。

{{"demo": "TablePaginationDemo.js"}}

:::warning
`Pagination`のprop `page`は、値をURLに含める要件に合わせて1から始まります。一方、`TablePagination`のprop `page`は、大量の表のデータのレンダーに伴うJavaScriptの配列が0から数える要件に合わせて、0から始まることに注意してください。
:::

この使い方について詳しくは、ドキュメントの[表の節](/material-ui/react-table/#custom-pagination-options)を見てください。

## アクセシビリティ（Accessibility）

### ARIA

ルートのノードは、既定でロール"navigation"とaria-label "pagination navigation"を持ちます。ページの項目は、項目の目的を示すaria-label（"go to first page"、"go to previous page"、"go to page 1"など）を持ちます。これらは`getItemAriaLabel` propで上書きできます。

### キーボード（Keyboard）

ページ送りの項目は、tabindexが"0"で、タブの順番に含まれます。
