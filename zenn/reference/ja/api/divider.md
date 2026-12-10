---
title: "Divider API"
original: "Divider API"
---

# Divider API

ReactのDividerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Divider](/material-ui/react-divider/)
- [Lists](/material-ui/react-list/)
- [Menubar](/material-ui/react-menubar/)

## インポート（Import）
```jsx
import Divider from '@mui/material/Divider';
// or
import { Divider } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| absolute | bool | false | 要素を絶対配置にします。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| flexItem | bool | false | trueの場合、flexコンテナの中で使ったときに縦の区切り線が正しい高さになります（既定では、flexコンテナの子要素になった縦の区切り線の高さは0pxと計算されます）。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向きです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| textAlign | 'center'\| 'left'\| 'right' | 'center' | 文字の揃え方です。 |
| variant | 'fullWidth'\| 'inset'\| 'middle'\| string | 'fullWidth' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiDivider`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDivider-absolute | absolute | absolute={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-flexItem | flexItem | flexItem={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-fullWidth | fullWidth | variant="fullWidth"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-inset | inset | variant="inset"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-middle | middle | variant="middle"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-root | root | ルート要素に適用されるスタイルです。 |
| .MuiDivider-textAlignLeft | textAlignLeft | textAlign="left" orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-textAlignRight | textAlignRight | textAlign="right" orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-withChildren | withChildren | 区切り線に文字がある場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-wrapper | wrapper | orientation="horizontal"の場合に、子のspan要素に適用されるスタイルです。 |
| .MuiDivider-wrapperVertical | wrapperVertical | orientation="vertical"の場合に、子のspan要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Divider/Divider.js)を見ることを検討してください。
