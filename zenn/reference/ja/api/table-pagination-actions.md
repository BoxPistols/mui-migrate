---
title: "TablePaginationActions API"
original: "TablePaginationActions API"
---

# TablePaginationActions API

ReactのTablePaginationActionsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](/material-ui/react-pagination/)

## インポート（Import）
```jsx
import TablePaginationActions from '@mui/material/TablePaginationActions';
// or
import { TablePaginationActions } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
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
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| slotProps | { firstButton?: object, firstButtonIcon?: object, lastButton?: object, lastButtonIcon?: object, nextButton?: object, nextButtonIcon?: object, previousButton?: object, previousButtonIcon?: object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { firstButton?: elementType, firstButtonIcon?: elementType, lastButton?: elementType, lastButtonIcon?: elementType, nextButton?: elementType, nextButtonIcon?: elementType, previousButton?: elementType, previousButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiTablePaginationActions`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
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

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePaginationActions-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePaginationActions/TablePaginationActions.js)を見ることを検討してください。
