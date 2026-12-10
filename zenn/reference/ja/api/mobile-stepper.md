---
title: "MobileStepper API"
original: "MobileStepper API"
---

# MobileStepper API

ReactのMobileStepperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](/material-ui/react-stepper/)

## インポート（Import）
```jsx
import MobileStepper from '@mui/material/MobileStepper';
// or
import { MobileStepper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Paper](/material-ui/api/paper/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| steps\* | integer | \- | ステップの総数です。 |
| activeStep | integer | 0 | アクティブなステップ（0から始まるインデックス）を設定します。variantが'dots'のときに、どの点を強調するかを決めます。 |
| backButton | node | \- | 戻るボタンの要素です。たとえばButtonやIconButtonです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| nextButton | node | \- | 次へボタンの要素です。たとえばButtonやIconButtonです。 |
| position | 'bottom'\| 'static'\| 'top' | 'bottom' | 位置の決め方の種類を設定します。 |
| slotProps | { dot?: func\| object, dots?: func\| object, progress?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { dot?: elementType, dots?: elementType, progress?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'dots'\| 'progress'\| 'text' | 'dots' | 使用するバリアントです。 |

このコンポーネントはrefを保持できません。

### 継承（Inheritance）
上には明記していませんが、MobileStepperでも[Paper](/material-ui/api/paper/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiMobileStepper`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiMobileStepper-root | Paper | ルートのスロットをレンダーするコンポーネントです。 |
| progress | .MuiMobileStepper-progress | LinearProgress | progressスロットを描画するコンポーネントです。 |
| dots | .MuiMobileStepper-dots | 'div' | dotsスロットを描画するコンポーネントです。 |
| dot | .MuiMobileStepper-dot | 'div' | dotスロットを描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiMobileStepper-dotActive | dotActive | variant="dots"で、かつアクティブなステップの場合に、点に適用されるスタイルです。 |
| .MuiMobileStepper-positionBottom | positionBottom | position="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiMobileStepper-positionStatic | positionStatic | position="static"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiMobileStepper-positionTop | positionTop | position="top"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/MobileStepper/MobileStepper.js)を見ることを検討してください。
