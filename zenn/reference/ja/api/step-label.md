---
title: "StepLabel API"
original: "StepLabel API"
---

# StepLabel API

ReactのStepLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](/material-ui/react-stepper/)

## インポート（Import）
```jsx
import StepLabel from '@mui/material/StepLabel';
// or
import { StepLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ほとんどの場合は、ラベルの題を入れた文字列になります。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| error | bool | false | trueの場合、ステップを失敗として示します。 |
| icon | node | \- | ステップのアイコンの既定のラベルを上書きします。 |
| optional | node | \- | 表示する任意のノードです。 |
| slotProps | { label?: func\| object, root?: func\| object, stepIcon?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType, stepIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiStepLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiStepLabel-root | span | ルートをレンダーするコンポーネントです。 |
| label | .MuiStepLabel-label | span | ラベルをレンダーするコンポーネントです。 |
| stepIcon |  |  | [StepIcon](https://mui.com/material-ui/api/step-icon/)の代わりに描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、label要素に適用される状態のクラスです。 |
| .Mui-completed |  | completed={true}の場合に、label要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素とlabel要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素とlabel要素に適用される状態のクラスです。 |
| .MuiStepLabel-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルートとアイコンのコンテナとラベルに適用される状態のクラスです。 |
| .MuiStepLabel-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepLabel-iconContainer | iconContainer | アイコンのコンテナの要素に適用されるスタイルです。 |
| .MuiStepLabel-labelContainer | labelContainer | ラベルと任意の表示（optional）を包むコンテナの要素に適用されるスタイルです。 |
| .MuiStepLabel-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepLabel/StepLabel.js)を見ることを検討してください。
