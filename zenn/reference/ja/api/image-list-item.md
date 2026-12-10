---
title: "ImageListItem API"
original: "ImageListItem API"
---

# ImageListItem API

ReactのImageListItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](/material-ui/react-image-list/)

## インポート（Import）
```jsx
import ImageListItem from '@mui/material/ImageListItem';
// or
import { ImageListItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの内容です。ふつうは<img>です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| cols | integer | 1 | グリッドの列の数で表したアイテムの幅です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| rows | integer | 1 | 項目の高さをグリッドの行の数で表します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiImageListItem`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageListItem-img | img | img要素が項目を覆うようにするために、img要素に適用されるスタイルです。 |
| .MuiImageListItem-masonry | masonry | variant="masonry"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-quilted | quilted | variant="quilted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-woven | woven | variant="woven"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageListItem/ImageListItem.js)を見ることを検討してください。
