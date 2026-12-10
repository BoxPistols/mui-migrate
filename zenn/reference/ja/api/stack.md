---
title: "Stack API"
original: "Stack API"
---

# Stack API

ReactのStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](/material-ui/react-stack/)

## インポート（Import）
```jsx
import Stack from '@mui/material/Stack';
// or
import { Stack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| object | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| useFlexGap | bool | false | trueの場合、子要素にmarginを当てる代わりに、CSSのflexboxのgapを使います。CSSのgapを使うと既知の制限は無くなりますが、一部のブラウザでは完全には対応していません。このフラグを使う前に<https://caniuse.com/?search=flex%20gap>を確かめることをおすすめします。このフラグをアプリ全体で有効にするには、テーマの既定のpropsの設定に従ってください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiStack`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Stack/Stack.js)を見ることを検討してください。
