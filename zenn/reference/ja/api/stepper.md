---
title: "Stepper API"
original: "Stepper API"
---

# Stepper API

ReactのStepperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](/material-ui/react-stepper/)

## インポート（Import）
```jsx
import Stepper from '@mui/material/Stepper';
// or
import { Stepper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| activeStep | integer | 0 | アクティブなステップ（0から始まるインデックス）を設定します。-1にするとすべてのステップを無効にします。 |
| alternativeLabel | bool | false | 'true'にしてorientationがhorizontalのときは、ステップのラベルがアイコンの下に置かれます。'true'にしてorientationがverticalのときは、ラベルと内容の位置が入れ替わります。 |
| children | node | \- | 2つ以上の<Step />コンポーネントです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| connector | element | <StepConnector /> | 各ステップの間に置く要素です。 |
| nonLinear | bool | false | 指定すると、Stepperは順番どおりに進める流れの制御を手伝わなくなります。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiStepper`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepper-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-nonLinear | nonLinear | nonLinear={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepper-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Stepper/Stepper.js)を見ることを検討してください。
