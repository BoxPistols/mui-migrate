---
title: "TimelineDot API"
original: "TimelineDot API"
---

# TimelineDot API

ReactのTimelineDotコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](/material-ui/react-timeline/)

## インポート（Import）
```jsx
import TimelineDot from '@mui/lab/TimelineDot';
// or
import { TimelineDot } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'error'\| 'grey'\| 'info'\| 'inherit'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | 'grey' | ドットには異なる色を付けられます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| string | 'filled' | ドットは、塗りつぶしか輪郭線で表示できます。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiTimelineDot`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineDot-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledGrey | filledGrey | color="grey"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledPrimary | filledPrimary | color="primary"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledSecondary | filledSecondary | color="secondary"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedGrey | outlinedGrey | color="grey"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedPrimary | outlinedPrimary | color="primary"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedSecondary | outlinedSecondary | color="secondary"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineDot/TimelineDot.tsx)を見ることを検討してください。
