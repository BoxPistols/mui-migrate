---
title: "ImageListItemBar API"
original: "ImageListItemBar API"
---

# ImageListItemBar API

ReactのImageListItemBarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](/material-ui/react-image-list/)

## インポート（Import）
```jsx
import ImageListItemBar from '@mui/material/ImageListItemBar';
// or
import { ImageListItemBar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| actionIcon | node | \- | 副次的な操作の対象として使うIconButton要素です（主な操作の対象は項目自体です）。 |
| actionPosition | 'left'\| 'right' | 'right' | 副次的な操作のIconButtonの位置です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| position | 'below'\| 'bottom'\| 'top' | 'bottom' | タイトルバーの位置です。 |
| subtitle | node | \- | 副題（補足のテキスト）として使う文字列または要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | 表示するタイトルです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiImageListItemBar`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageListItemBar-actionIcon | actionIcon | actionIconが渡された場合に、actionIconに適用されるスタイルです。 |
| .MuiImageListItemBar-actionPositionLeft | actionPositionLeft | actionPosition="left"の場合に、アクションのコンテナの要素に適用されるスタイルです。 |
| .MuiImageListItemBar-actionPositionRight | actionPositionRight | actionPosition="right"の場合に、アクションのコンテナの要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionBelow | positionBelow | position="below"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionBottom | positionBottom | position="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionTop | positionTop | position="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-subtitle | subtitle | サブタイトルのコンテナー要素に適用されるスタイルです。 |
| .MuiImageListItemBar-title | title | タイトルのコンテナー要素に適用されるスタイルです。 |
| .MuiImageListItemBar-titleWrap | titleWrap | タイトルとサブタイトルのコンテナー要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageListItemBar/ImageListItemBar.js)を見ることを検討してください。
