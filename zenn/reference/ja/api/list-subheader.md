---
title: "ListSubheader API"
original: "ListSubheader API"
---

# ListSubheader API

ReactのListSubheaderコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Lists](/material-ui/react-list/)
- [Menubar](/material-ui/react-menubar/)

## インポート（Import）
```jsx
import ListSubheader from '@mui/material/ListSubheader';
// or
import { ListSubheader } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'default'\| 'inherit'\| 'primary' | 'default' | コンポーネントの色です。このコンポーネントで意味のあるテーマの色に対応します。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disableGutters | bool | false | trueの場合、リストの小見出しにgutterを付けません。 |
| disableSticky | bool | false | trueの場合、スクロールしてもリストの小見出しが上に貼り付きません。 |
| inset | bool | false | trueの場合、リストの小見出しを字下げします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiListSubheader`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiListSubheader-colorInherit | colorInherit | color="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiListSubheader-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiListSubheader-gutters | gutters | disableGutters={true}でない場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiListSubheader-inset | inset | inset={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiListSubheader-root | root | ルート要素に適用されるスタイルです。 |
| .MuiListSubheader-sticky | sticky | disableSticky={true}でない場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ListSubheader/ListSubheader.js)を見ることを検討してください。
