---
title: "CircularProgress API"
original: "CircularProgress API"
---

# CircularProgress API

ReactのCircularProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](/material-ui/react-progress/)

## インポート（Import）
```jsx
import CircularProgress from '@mui/material/CircularProgress';
// or
import { CircularProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


## ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disableShrink | bool | false | trueの場合、縮むアニメーションを無効にします。variantがindeterminateのときだけ効きます。 |
| enableTrackSlot | bool | false | trueの場合、進捗の控えめな背景を表示するために、トラックの円のスロットをマウントします。sizeとthicknessはトラックのスロットにも適用され、進捗の円とそろいます。 |
| max | number | 100 | determinateのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateのバリアントで、進捗のインジケーターの最小値です。 |
| size | number\| string | 40 | コンポーネントのサイズです。数値の場合は、単位はピクセルとみなされます。文字列の場合は、'3rem'のようにCSSの単位を付ける必要があります。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| thickness | number | 3.6 | 円の太さです。 |
| value | number | props.min ?? 0 | determinateのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| variant | 'determinate'\| 'indeterminate' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateを使います。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiCircularProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCircularProgress-circle | circle | 円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-circleDisableShrink | circleDisableShrink | disableShrink={true}の場合に、円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-root | root | ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-svg | svg | svg要素に適用されるスタイルです。 |
| .MuiCircularProgress-track | track | enableTrackSlot={true}の場合に、trackスロットに適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CircularProgress/CircularProgress.js)を見ることを検討してください。
