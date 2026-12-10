---
title: "InputAdornment API"
original: "InputAdornment API"
---

# InputAdornment API

ReactのInputAdornmentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Text Field](/material-ui/react-text-field/)

## インポート（Import）
```jsx
import InputAdornment from '@mui/material/InputAdornment';
// or
import { InputAdornment } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| position\* | 'end'\| 'start' | \- | Inputを基準にして、この装飾が表示される位置です。 |
| children | node | \- | コンポーネントの内容です。ふつうはIconButtonか文字列です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disablePointerEvents | bool | false | ルートでポインターイベントを無効にします。これにより、装飾部分の内容をクリックすると入力欄にフォーカスが移ります。 |
| disableTypography | bool | false | childrenが文字列のとき、Typographyコンポーネントで包まないようにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使うバリアントです。注: TextFieldコンポーネントやFormControlコンポーネントを使っている場合は、これを手で設定する必要はありません。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiInputAdornment`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiInputAdornment-disablePointerEvents | disablePointerEvents | disablePointerEvents={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-hiddenLabel | hiddenLabel | 装飾が<FormControl hiddenLabel />の中で使われている場合に適用されるスタイルです。 |
| .MuiInputAdornment-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-positionEnd | positionEnd | position="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-positionStart | positionStart | position="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-root | root | ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-sizeSmall | sizeSmall | 装飾が<FormControl size="small" />の中で使われている場合に適用されるスタイルです。 |
| .MuiInputAdornment-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InputAdornment/InputAdornment.js)を見ることを検討してください。
