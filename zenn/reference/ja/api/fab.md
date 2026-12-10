---
title: "Fab API"
original: "Fab API"
---

# Fab API

ReactのFabコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Floating Action Button](/material-ui/react-floating-action-button/)

## インポート（Import）
```jsx
import Fab from '@mui/material/Fab';
// or
import { Fab } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'default'\| 'error'\| 'info'\| 'inherit'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | \- | trueの場合、リップルの効果が無効になります。 |
| href | string | \- | ボタンを押したときのリンク先のURLです。指定すると、ルートのノードにa要素を使います。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'large' | コンポーネントのサイズです。smallは、denseのボタンのスタイルと同じです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'extended'\| string | 'circular' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Fabでも[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiFab`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | ボタンがキーボードでフォーカスされたときに、ButtonBaseのルート要素に適用される状態のクラスです。 |
| .MuiFab-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-colorInherit | colorInherit | color="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-extended | extended | variant="extended"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-primary | primary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFab-secondary | secondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-sizeMedium | sizeMedium | size="medium"\`の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFab-sizeSmall | sizeSmall | size="small"\`の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Fab/Fab.js)を見ることを検討してください。
