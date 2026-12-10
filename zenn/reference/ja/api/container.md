---
title: "Container API"
original: "Container API"
---

# Container API

ReactのContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Container](/material-ui/react-container/)

## インポート（Import）
```jsx
import Container from '@mui/material/Container';
// or
import { Container } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| fixed | bool | false | 最大幅を、現在のブレークポイントの最小幅に合わせます。完全に流動的なビューポートに合わせるのではなく、決まったサイズの組み合わせに向けてデザインしたい場合に役立ちます。既定では流動的です。 |
| maxWidth | 'xs'\| 'sm'\| 'md'\| 'lg'\| 'xl'\| false\| string | 'lg' | コンテナの最大幅（max-width）を決めます。コンテナの幅は画面のサイズに応じて広がります。maxWidthを無効にするにはfalseにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiContainer`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiContainer-disableGutters | disableGutters | disableGutters={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-fixed | fixed | fixed={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthLg | maxWidthLg | maxWidth="lg"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthMd | maxWidthMd | maxWidth="md"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthSm | maxWidthSm | maxWidth="sm"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthXl | maxWidthXl | maxWidth="xl"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthXs | maxWidthXs | maxWidth="xs"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Container/Container.js)を見ることを検討してください。
