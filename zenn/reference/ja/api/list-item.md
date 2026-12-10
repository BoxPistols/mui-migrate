---
title: "ListItem API"
original: "ListItem API"
---

# ListItem API

ReactのListItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Lists](/material-ui/react-list/)

## インポート（Import）
```jsx
import ListItem from '@mui/material/ListItem';
// or
import { ListItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| alignItems | 'center'\| 'flex-start' | 'center' | align-itemsのスタイルのプロパティを定めます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| dense | bool | false | trueの場合、キーボードとマウスの入力向けに詰めた縦のパディングを使います。このpropの既定値は、親のListコンポーネントから受け継いだ値です。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| disablePadding | bool | false | trueの場合、すべてのpaddingを取り除きます。 |
| divider | bool | false | trueの場合、リストの項目の下に1pxの明るい境界線を足します。 |
| secondaryAction | node | \- | ListItemの末尾に表示する要素です。 |
| slotProps | { root?: func\| object, secondaryAction?: func\| object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { root?: elementType, secondaryAction?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiListItem`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiListItem-alignItemsFlexStart | alignItemsFlexStart | alignItems="flex-start"の場合に、コンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-dense | dense | denseの場合に、コンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-divider | divider | divider={true}の場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-gutters | gutters | disableGutters={true}でない場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-padding | padding | disablePadding={true}でない場合に、ルート要素に適用されるスタイルです。 |
| .MuiListItem-root | root | ルート要素に適用されるスタイルです。 |
| .MuiListItem-secondaryAction | secondaryAction | 副次的なアクションの要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ListItem/ListItem.js)を見ることを検討してください。
