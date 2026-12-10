---
title: "BottomNavigationAction API"
original: "BottomNavigationAction API"
---

# BottomNavigationAction API

ReactのBottomNavigationActionコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Bottom Navigation](/material-ui/react-bottom-navigation/)

## インポート（Import）
```jsx
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
// or
import { BottomNavigationAction } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| icon | node | \- | 表示するアイコンです。 |
| label | node | \- | ラベルの要素です。 |
| selected | bool | \- | trueの場合、コンポーネントを選ばれた状態で表示します。BottomNavigationは、自分のvalueを元に各子要素にこれを設定します。 |
| showLabel | bool | \- | trueの場合、BottomNavigationActionがラベルを表示します。既定では、BottomNavigationの中で選ばれたBottomNavigationActionだけがラベルを表示します。このpropの既定値は、親のBottomNavigationコンポーネントから引き継いだ値（false）です。 |
| slotProps | { label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 独自の値を指定できます。指定しない場合は、子の位置のインデックスを使います。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、BottomNavigationActionでも[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiBottomNavigationAction`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiBottomNavigationAction-root | ButtonBase | ルートをレンダーするコンポーネントです。 |
| label | .MuiBottomNavigationAction-label | span | ラベルをレンダーするコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-selected |  | 選ばれているときに、ルート要素に適用される状態のクラスです。 |
| .MuiBottomNavigationAction-iconOnly | iconOnly | showLabel={false}で、かつ選ばれていないときに、ルート要素に適用される状態のクラスです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/BottomNavigationAction/BottomNavigationAction.js)を見ることを検討してください。
