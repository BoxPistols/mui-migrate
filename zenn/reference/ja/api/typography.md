---
title: "Typography API"
original: "Typography API"
---

# Typography API

ReactのTypographyコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Breadcrumbs](/material-ui/react-breadcrumbs/)
- [Menubar](/material-ui/react-menubar/)
- [Typography](/material-ui/react-typography/)

## インポート（Import）
```jsx
import Typography from '@mui/material/Typography';
// or
import { Typography } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| align | 'center'\| 'inherit'\| 'justify'\| 'left'\| 'right' | 'inherit' | コンポーネントのtext-alignを設定します。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'success'\| 'error'\| 'info'\| 'warning'\| 'textPrimary'\| 'textSecondary'\| 'textDisabled'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| gutterBottom | bool | false | trueの場合、テキストの下にmarginを付けます。 |
| noWrap | bool | false | trueの場合、テキストを折り返さず、はみ出した部分を省略記号で切り詰めます。テキストのはみ出しは、blockやinline-blockの要素でだけ起きる点に注意してください（はみ出すには要素に幅が必要です）。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'body1'\| 'body2'\| 'button'\| 'caption'\| 'h1'\| 'h2'\| 'h3'\| 'h4'\| 'h5'\| 'h6'\| 'inherit'\| 'overline'\| 'subtitle1'\| 'subtitle2'\| string | 'body1' | テーマのタイポグラフィのスタイルを適用します。 |
| variantMapping | object | { h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6', subtitle1: 'h6', subtitle2: 'h6', body1: 'p', body2: 'p', inherit: 'p', } | このコンポーネントは、variant propの値をそれぞれのHTML要素の種類に対応させます。たとえばsubtitle1は<h6>です。この対応を変えたい場合は、独自の対応を渡せます。または、component propを使えます。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiTypography`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTypography-alignCenter | alignCenter | align="center"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignJustify | alignJustify | align="justify"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignLeft | alignLeft | align="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignRight | alignRight | align="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-body1 | body1 | variant="body1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-body2 | body2 | variant="body2"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-button | button | variant="button"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-caption | caption | variant="caption"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-gutterBottom | gutterBottom | gutterBottom={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h1 | h1 | variant="h1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h2 | h2 | variant="h2"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h3 | h3 | variant="h3"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h4 | h4 | variant="h4"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h5 | h5 | variant="h5"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h6 | h6 | variant="h6"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-inherit | inherit | variant="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-noWrap | noWrap | nowrap={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-overline | overline | variant="overline"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTypography-subtitle1 | subtitle1 | variant="subtitle1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-subtitle2 | subtitle2 | variant="subtitle2"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Typography/Typography.js)を見ることを検討してください。
