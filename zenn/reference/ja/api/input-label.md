---
title: "InputLabel API"
original: "InputLabel API"
---

# InputLabel API

ReactのInputLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Number Field](/material-ui/react-number-field/)
- [Text Field](/material-ui/react-text-field/)

## インポート（Import）
```jsx
import InputLabel from '@mui/material/InputLabel';
// or
import { InputLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[FormLabel](/material-ui/api/form-label/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'error'\| 'info'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disableAnimation | bool | false | trueの場合、トランジションのアニメーションを無効にします。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| error | bool | \- | trueの場合、ラベルをエラーの状態で表示します。 |
| focused | bool | \- | trueの場合、このラベルの入力欄がフォーカスされています。 |
| margin | 'dense' | \- | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。 |
| required | bool | \- | trueの場合、ラベルは入力が必須であることを示します。 |
| shrink | bool | \- | trueの場合、ラベルを縮んだ状態にします。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、InputLabelでも[FormLabel](/material-ui/api/form-label/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiInputLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | focused={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiInputLabel-animated | animated | disableAnimation={true}でない場合に、input要素に適用されるスタイルです。 |
| .MuiInputLabel-asterisk | asterisk | アスタリスクの要素に適用される状態のクラスです。 |
| .MuiInputLabel-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-formControl | formControl | コンポーネントがFormControlの子孫の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-root | root | ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-shrink | shrink | shrink={true}の場合に、input要素に適用されるスタイルです。 |
| .MuiInputLabel-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InputLabel/InputLabel.js)を見ることを検討してください。
