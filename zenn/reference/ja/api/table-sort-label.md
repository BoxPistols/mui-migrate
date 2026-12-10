---
title: "TableSortLabel API"
original: "TableSortLabel API"
---

# TableSortLabel API

ReactのTableSortLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](/material-ui/react-table/)

## インポート（Import）
```jsx
import TableSortLabel from '@mui/material/TableSortLabel';
// or
import { TableSortLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


列の並べ替えのために`TableCell`の中に置く、ボタンを元にしたラベルです。

## Props
[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| active | bool | false | trueの場合、ラベルにアクティブのスタイルを当てます（並べ替えている列ではtrueにします）。 |
| children | node | \- | ラベルの内容です。矢印は自動で後ろに付きます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| direction | 'asc'\| 'desc' | 'asc' | 現在の並べ替えの向きです。 |
| hideSortIcon | bool | false | activeがfalseのときに並べ替えのアイコンを隠します。 |
| IconComponent | elementType | ArrowDownwardIcon | 使う並べ替えのアイコンです。 |
| slotProps | { icon?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { icon?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、TableSortLabelでも[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiTableSortLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTableSortLabel-root | span | ルートのスロットをレンダーするコンポーネントです。 |
| icon | .MuiTableSortLabel-icon | ArrowDownwardIcon | iconスロットをレンダーするコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableSortLabel-directionAsc | directionAsc | direction="asc"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableSortLabel-directionDesc | directionDesc | direction="desc"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableSortLabel/TableSortLabel.js)を見ることを検討してください。
