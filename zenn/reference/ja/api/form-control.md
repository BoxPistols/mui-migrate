---
title: "FormControl API"
original: "FormControl API"
---

# FormControl API

ReactのFormControlコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](/material-ui/react-checkbox/)
- [Number Field](/material-ui/react-number-field/)
- [Radio Group](/material-ui/react-radio-button/)
- [Switch](/material-ui/react-switch/)
- [Text Field](/material-ui/react-text-field/)

## インポート（Import）
```jsx
import FormControl from '@mui/material/FormControl';
// or
import { FormControl } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


フォームの入力欄に、filled、focused、error、requiredのようなコンテキストを渡します。コンテキストに頼ることで柔軟に扱え、`FormControl`の子要素の間で状態が常にそろうことを保証できます。このコンテキストは次のコンポーネントが使います。

- FormLabel
- FormHelperText
- Input
- InputLabel

下に組み合わせの例を1つ載せています。ほかの例は[デモ](/material-ui/react-text-field/#components)にあります。

```jsx
<FormControl>
  <InputLabel htmlFor="my-input">Email address</InputLabel>
  <Input id="my-input" aria-describedby="my-helper-text" />
  <FormHelperText id="my-helper-text">We'll never share your email.</FormHelperText>
</FormControl>

```

コピーコピーしました（またはC）

⚠️FormControlの中で使える`InputBase`は1つだけです。複数あると見た目が食い違うためです。たとえば、同時にフォーカスできる入力欄は1つだけなので、状態を共有すべきではありません。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、ラベル、入力欄、補助テキストを無効の状態で表示します。 |
| error | bool | false | trueの場合、ラベルをエラーの状態で表示します。 |
| focused | bool | \- | trueの場合、コンポーネントをフォーカスされた状態で表示します。 |
| fullWidth | bool | false | trueの場合、コンポーネントがコンテナの幅いっぱいに広がります。 |
| hiddenLabel | bool | false | trueの場合、ラベルを隠します。FilledInputの密度を上げるために使います。input要素には必ずaria-labelを付けてください。 |
| margin | 'dense'\| 'none'\| 'normal' | 'none' | denseまたはnormalの場合、このコンポーネントと中に含まれるコンポーネントの縦のスペーシングを調整します。 |
| required | bool | false | trueの場合、ラベルはinputが必須であることを示します。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiFormControl`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiFormControl-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControl-marginDense | marginDense | margin="dense"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControl-marginNormal | marginNormal | margin="normal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControl-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormControl/FormControl.js)を見ることを検討してください。
