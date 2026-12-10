---
title: "LinearProgress API"
original: "LinearProgress API"
---

# LinearProgress API

ReactのLinearProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](/material-ui/react-progress/)

## インポート（Import）
```jsx
import LinearProgress from '@mui/material/LinearProgress';
// or
import { LinearProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


## ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| max | number | 100 | determinateとbufferのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateとbufferのバリアントで、進捗のインジケーターの最小値です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | determinateとbufferのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| valueBuffer | number | \- | bufferのバリアントの値です。minとmaxの間の値です。 |
| variant | 'buffer'\| 'determinate'\| 'indeterminate'\| 'query' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateかqueryを使います。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiLinearProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiLinearProgress-bar | bar | 重ねて表示するbar1とbar2の要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar1 | bar1 | bar1要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar2 | bar2 | bar2要素に適用されるスタイルです。 |
| .MuiLinearProgress-buffer | buffer | variant="buffer"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-colorPrimary | colorPrimary | color="primary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-colorSecondary | colorSecondary | color="secondary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-dashed | dashed | variant="buffer"の場合に、追加のバーの要素に適用されるスタイルです。 |
| .MuiLinearProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-query | query | variant="query"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/LinearProgress/LinearProgress.js)を見ることを検討してください。
