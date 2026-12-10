---
title: "ButtonGroup API"
original: "ButtonGroup API"
---

# ButtonGroup API

ReactのButtonGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Button Group](/material-ui/react-button-group/)

## インポート（Import）
```jsx
import ButtonGroup from '@mui/material/ButtonGroup';
// or
import { ButtonGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableElevation | bool | false | trueの場合、エレベーションを使いません。 |
| disableFocusRipple | bool | false | trueの場合、ボタンにキーボードでフォーカスしたときのリップルを無効にします。 |
| disableRipple | bool | false | trueの場合、ボタンのリップルの効果を無効にします。 |
| fullWidth | bool | false | trueの場合、ボタンがコンテナの幅いっぱいに広がります。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。smallは、denseのボタンのスタイルと同じです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'contained'\| 'outlined'\| 'text'\| string | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiButtonGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、子要素に適用される状態のクラスです。 |
| .MuiButtonGroup-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです |
| .MuiButtonGroup-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです |
| .MuiButtonGroup-contained | contained | variant="contained"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-disableElevation | disableElevation | disableElevation={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-firstButton | firstButton | ボタングループの最初のボタンに適用されるスタイルです。 |
| .MuiButtonGroup-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-grouped | grouped | 子に適用されるスタイルです。 |
| .MuiButtonGroup-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-lastButton | lastButton | ボタングループの最後のボタンに適用されるスタイルです。 |
| .MuiButtonGroup-middleButton | middleButton | ボタングループの中ほどにあるボタンに適用されるスタイルです。 |
| .MuiButtonGroup-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButtonGroup-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ButtonGroup/ButtonGroup.js)を見ることを検討してください。
