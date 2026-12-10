---
title: "TablePagination API"
original: "TablePagination API"
---

# TablePagination API

ReactのTablePaginationコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](/material-ui/react-pagination/)
- [Table](/material-ui/react-table/)

## インポート（Import）
```jsx
import TablePagination from '@mui/material/TablePagination';
// or
import { TablePagination } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


`TableFooter`の中にページ送りのために置く、`TableCell`を元にしたコンポーネントです。

## Props
[TableCell](/material-ui/api/table-cell/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| count\* | integer | \- | 行の総数です。項目の数が分からないサーバーサイドのページネーションを有効にするには、-1を渡します。 |
| onPageChange\* | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page\* | integer | \- | 現在のページの、0から数えるインデックスです。 |
| rowsPerPage\* | integer | \- | 1ページの行数です。-1にすると、すべての行を表示します。 |
| ActionsComponent | elementType | TablePaginationActions | アクションの表示に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、TablePaginationでも[TableCell](/material-ui/api/table-cell/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiTablePagination`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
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

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePagination-input | input | Selectコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiTablePagination-selectIcon | selectIcon | Selectコンポーネントのiconのクラスに適用されるスタイルです。 |
| .MuiTablePagination-selectRoot | selectRoot | Selectコンポーネントのルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePagination/TablePagination.js)を見ることを検討してください。
