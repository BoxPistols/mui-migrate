---
title: "Breadcrumbs API"
original: "Breadcrumbs API"
---

# Breadcrumbs API

ReactのBreadcrumbsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Breadcrumbs](/material-ui/react-breadcrumbs/)

## インポート（Import）
```jsx
import Breadcrumbs from '@mui/material/Breadcrumbs';
// or
import { Breadcrumbs } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Typography](/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| expandText | string | 'Show path' | 展開ボタンの既定のラベルを上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| itemsAfterCollapse | integer | 1 | 項目の最大数を超えたときに、省略記号の後ろに表示する項目の数です。 |
| itemsBeforeCollapse | integer | 1 | 項目の最大数を超えたときに、省略記号の前に表示する項目の数です。 |
| maxItems | integer | 8 | 表示するパンくずの最大数を指定します。最大数より多いときは、最初のitemsBeforeCollapse個と最後のitemsAfterCollapse個だけを表示し、その間に省略記号を入れます。 |
| separator | node | '/' | 独自の区切りのノードです。 |
| slotProps | { collapsedIcon?: func\| object } | {} | Breadcumbの中の各スロットに使うpropsです。 |
| slots | { CollapsedIcon?: elementType } | {} | Breadcumbの中の各スロットに使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Breadcrumbsでも[Typography](/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiBreadcrumbs`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBreadcrumbs-li | li | li要素に適用されるスタイルです。 |
| .MuiBreadcrumbs-ol | ol | ol要素に適用されるスタイルです。 |
| .MuiBreadcrumbs-root | root | ルート要素に適用されるスタイルです。 |
| .MuiBreadcrumbs-separator | separator | 区切りの要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Breadcrumbs/Breadcrumbs.js)を見ることを検討してください。
