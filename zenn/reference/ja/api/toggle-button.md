---
title: "ToggleButton API"
original: "ToggleButton API"
---

# ToggleButton API

ReactのToggleButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Toggle Button](/material-ui/react-toggle-button/)

## インポート（Import）
```jsx
import ToggleButton from '@mui/material/ToggleButton';
// or
import { ToggleButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| value\* | any | \- | ToggleButtonGroupの中で選択されたときに、ボタンに結び付ける値です。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'standard'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'standard' | アクティブな状態のときのボタンの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| fullWidth | bool | false | trueの場合、ボタンはコンテナの幅いっぱいに広がります。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLElement>, value: any) => voidevent: コールバックの元になったイベントです。value: 選ばれたボタンの値です。 |
| onClick | func | \- | ボタンがクリックされたときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLElement>, value: any) => voidevent: コールバックの元になったイベントです。value: 選ばれたボタンの値です。 |
| selected | bool | \- | trueの場合、ボタンをアクティブの状態でレンダーします。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。既定では、親のToggleButtonGroupコンポーネントから受け継いだ値になります。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、ToggleButtonでも[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiToggleButton`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButton-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-primary | primary | color="primary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-secondary | secondary | color="secondary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiToggleButton-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToggleButton-standard | standard | color="standard"の場合に、ルート要素に適用される状態のクラスです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ToggleButton/ToggleButton.js)を見ることを検討してください。
