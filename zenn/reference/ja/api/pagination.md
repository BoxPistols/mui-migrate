---
title: "Pagination API"
original: "Pagination API"
---

# Pagination API

ReactのPaginationコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](/material-ui/react-pagination/)

## インポート（Import）
```jsx
import Pagination from '@mui/material/Pagination';
// or
import { Pagination } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| boundaryCount | integer | 1 | 先頭と末尾に常に表示するページの数です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'standard'\| string | 'standard' | アクティブなときの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| count | integer | 1 | ページの総数です。 |
| defaultPage | integer | 1 | コンポーネントが非制御の場合に、既定で選ばれるページです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| getItemAriaLabel | func\| \-\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string, page: number \| null, selected: boolean) => stringtype The link or button type to format ('page'\| 'first'\| 'last'\| 'next'\| 'previous' | 'start-ellipsis' | 'end-ellipsis')。既定値は'page'です。page：書式を整えるページの番号です。selected：trueの場合、現在のページが選択されています。 |
| hideNextButton | bool | false | trueの場合、次のページへのボタンを隠します。 |
| hidePrevButton | bool | false | trueの場合、前のページへのボタンを隠します。 |
| onChange | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<unknown>, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page | integer | \- | 現在のページです。0から数えるTablePaginationと違い、このページネーションは1から数えます。 |
| renderItem | func | (item) => <PaginationItem {...item} /> | 項目をレンダーします。シグネチャ:function(params: PaginationRenderItemParams) => ReactNode。params：PaginationItemに展開するpropsです。 |
| shape | 'circular'\| 'rounded' | 'circular' | ページネーションの項目の形です。 |
| showFirstButton | bool | false | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton | bool | false | trueの場合、最後のページへのボタンを表示します。 |
| siblingCount | integer | 1 | 現在のページの前後に常に表示するページの数です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'outlined'\| 'text'\| string | 'text' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiPagination`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiPagination-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPagination-root | root | ルート要素に適用されるスタイルです。 |
| .MuiPagination-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPagination-ul | ul | ul要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Pagination/Pagination.js)を見ることを検討してください。
