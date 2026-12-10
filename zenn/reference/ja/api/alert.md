---
title: "Alert API"
original: "Alert API"
---

# Alert API

ReactのAlertコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Alert](/material-ui/react-alert/)

## インポート（Import）
```jsx
import Alert from '@mui/material/Alert';
// or
import { Alert } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Paper](/material-ui/api/paper/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、アラートの末尾に描画されます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| closeText | string | 'Close' | 「ポップアップを閉じる」アイコンのボタンの既定のラベルを上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| color | 'error'\| 'info'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。渡されない場合は、severity propから値を取ります。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| icon | node | \- | 子要素の前に表示するアイコンを上書きします。指定しなければ、アイコンはseverity propの値に応じて決まります。falseにするとアイコンを取り除きます。 |
| iconMapping | { error?: node, info?: node, success?: node, warning?: node } | \- | このコンポーネントは、severity propの値をそれぞれのアイコンに対応させます。たとえばsuccessは<SuccessOutlined>です。この対応を変えたい場合は、独自の対応を渡せます。または、icon propで表示するアイコンを上書きできます。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。これを渡し、action propを指定していない場合は、閉じるアイコンのボタンが表示され、クリックするとこのコールバックが呼ばれます。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| severity | 'error'\| 'info'\| 'success'\| 'warning'\| string | 'success' | アラートの重要度です。使う色とアイコンが決まります。 |
| slotProps | { action?: func\| object, closeButton?: func\| object, closeIcon?: func\| object, icon?: func\| object, message?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { action?: elementType, closeButton?: elementType, closeIcon?: elementType, icon?: elementType, message?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Alertでも[Paper](/material-ui/api/paper/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiAlert`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAlert-root | Paper | ルートのスロットをレンダーするコンポーネントです。 |
| icon | .MuiAlert-icon | div | iconスロットをレンダーするコンポーネントです。 |
| message | .MuiAlert-message | div | messageスロットを描画するコンポーネントです。 |
| action | .MuiAlert-action | div | actionスロットをレンダーするコンポーネントです。 |
| closeButton |  | IconButton | 閉じるボタンを描画するコンポーネントです。 |
| closeIcon |  | svg | 閉じるアイコンを描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAlert-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Alert/Alert.js)を見ることを検討してください。
