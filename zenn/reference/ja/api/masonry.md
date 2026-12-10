---
title: "Masonry API"
original: "Masonry API"
---

# Masonry API

ReactのMasonryコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Masonry](/material-ui/react-masonry/)

## インポート（Import）
```jsx
import Masonry from '@mui/lab/Masonry';
// or
import { Masonry } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| columns | Array<number\| string>\| number\| object\| string | 4 | 列の数です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| defaultColumns | number | \- | コンポーネントの既定の列の数です。サーバーサイドレンダリングのために用意されています。 |
| defaultHeight | number | \- | コンポーネントの既定の高さ（px）です。サーバーサイドレンダリングのために用意されています。 |
| defaultSpacing | number | \- | コンポーネントの既定のスペーシングです。spacingと同じく、テーマのスペーシングに掛ける係数です。サーバーサイドレンダリングのために用意されています。 |
| sequential | bool | false | 最も短い列に足していく代わりに、順番どおりに並べます。 |
| spacing | Array<number\| string>\| number\| object\| string | 1 | 子要素の間隔を定めます。テーマのスペーシングに掛ける係数です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと、追加のCSSのスタイルを定義できます。詳しくは[\`sx\`のページ](/system/getting-started/the-sx-prop/)を見てください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiMasonry`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiMasonry-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/Masonry/Masonry.tsx)を見ることを検討してください。
