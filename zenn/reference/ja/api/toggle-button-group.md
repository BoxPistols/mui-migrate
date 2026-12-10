---
title: "ToggleButtonGroup API"
original: "ToggleButtonGroup API"
---

# ToggleButtonGroup API

ReactのToggleButtonGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Toggle Button](/material-ui/react-toggle-button/)

## インポート（Import）
```jsx
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
// or
import { ToggleButtonGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'standard'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'standard' | 選択されたときのボタンの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| disabled | bool | false | trueの場合、コンポーネントを無効にします。子のToggleButtonもすべて無効になります。 |
| exclusive | bool | false | trueの場合、子のToggleButtonの値を1つだけ選べるようにします。 |
| fullWidth | bool | false | trueの場合、ボタングループがコンテナの幅いっぱいに広がります。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLElement>, value: any) => voidevent: コールバックの元になったイベントです。value: 選ばれたボタンの値です。exclusiveがtrueのときは単一の値、falseのときは選ばれた値の配列です。何も選ばれていないときは、exclusiveがtrueならnull、falseなら空の配列です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | グループの中で現在選択されている値です。exclusiveがfalseの場合は、選択された値の配列です。選択されるには、値が選択肢と参照として等しい必要があります。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiToggleButtonGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButtonGroup-firstButton | firstButton | トグルボタングループの最初のボタンに適用されるスタイルです。 |
| .MuiToggleButtonGroup-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButtonGroup-grouped | grouped | 子に適用されるスタイルです。 |
| .MuiToggleButtonGroup-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButtonGroup-lastButton | lastButton | トグルボタングループの最後のボタンに適用されるスタイルです。 |
| .MuiToggleButtonGroup-middleButton | middleButton | トグルボタングループの中ほどにあるボタンに適用されるスタイルです。 |
| .MuiToggleButtonGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiToggleButtonGroup-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ToggleButtonGroup/ToggleButtonGroup.js)を見ることを検討してください。
