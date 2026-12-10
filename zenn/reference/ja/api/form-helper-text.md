---
title: "FormHelperText API"
original: "FormHelperText API"
---

# FormHelperText API

ReactのFormHelperTextコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Number Field](/material-ui/react-number-field/)
- [Text Field](/material-ui/react-text-field/)

## インポート（Import）
```jsx
import FormHelperText from '@mui/material/FormHelperText';
// or
import { FormHelperText } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの内容です。' 'を渡すと、このコンポーネントは後で表示するメッセージのために1行の高さを確保します。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | trueの場合、補助テキストを無効の状態で表示します。 |
| error | bool | trueの場合、補助テキストをエラーの状態で表示します。 |
| filled | bool | trueの場合、補助テキストにfilledのclassesのキーを使います。 |
| focused | bool | trueの場合、補助テキストにfocusedのclassesのキーを使います。 |
| margin | 'dense' | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。 |
| required | bool | trueの場合、補助テキストにrequiredのclassesのキーを使います。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard'\| string | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiFormHelperText`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | focused={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormHelperText-contained | contained | variant="filled"またはvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormHelperText-filled | filled | filled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormHelperText-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFormHelperText-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormHelperText/FormHelperText.js)を見ることを検討してください。
