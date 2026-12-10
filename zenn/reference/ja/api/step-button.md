---
title: "StepButton API"
original: "StepButton API"
---

# StepButton API

ReactのStepButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](/material-ui/react-stepper/)

## インポート（Import）
```jsx
import StepButton from '@mui/material/StepButton';
// or
import { StepButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | StepLabel、またはStepLabelの子要素として中に置くノードを指定できます。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| icon | node | ステップのラベルが表示するアイコンです。 |
| optional | node | 表示する任意のノードです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、StepButtonでも[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiStepButton`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepButton-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepButton-touchRipple | touchRipple | ButtonBaseのtouch-rippleに適用されるスタイルです。 |
| .MuiStepButton-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepButton/StepButton.js)を見ることを検討してください。
