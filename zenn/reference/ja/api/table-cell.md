---
title: "TableCell API"
original: "TableCell API"
---

# TableCell API

ReactのTableCellコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](/material-ui/react-table/)

## インポート（Import）
```jsx
import TableCell from '@mui/material/TableCell';
// or
import { TableCell } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


このコンポーネントは、親のcontextがヘッダーの場合は`<th>`要素を、それ以外の場合は`<td>`要素を描画します。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| align | 'center'\| 'inherit'\| 'justify'\| 'left'\| 'right' | 'inherit' | 表のセルの内容のtext-alignを設定します。金額や一般に数値の欄は「右寄せにするべきです」。そうすると、小数点の位置を気にせずに頭の中で手早く足し合わせられます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| padding | 'checkbox'\| 'none'\| 'normal' | \- | セルに当てるpaddingを設定します。このpropの既定値は、親のTableコンポーネントから引き継いだ値（'default'）です。 |
| scope | string | \- | scope属性を設定します。 |
| size | 'medium'\| 'small'\| string | \- | セルの大きさを指定します。このpropの既定値は、親のTableコンポーネントから引き継いだ値（'medium'）です。 |
| sortDirection | 'asc'\| 'desc'\| false | \- | aria-sortの方向を設定します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'body'\| 'footer'\| 'head'\| string | \- | セルの種類を指定します。このpropの既定値は、親のTableHead、TableBody、TableFooterのコンポーネントから引き継いだ値です。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiTableCell`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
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

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableCell/TableCell.js)を見ることを検討してください。
