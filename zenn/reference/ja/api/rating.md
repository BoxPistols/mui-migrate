---
title: "Rating API"
original: "Rating API"
---

# Rating API

ReactのRatingコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Rating](/material-ui/react-rating/)

## インポート（Import）
```jsx
import Rating from '@mui/material/Rating';
// or
import { Rating } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| defaultValue | number | null | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| emptyIcon | node | <StarBorder fontSize="inherit" /> | 空のときに表示するアイコンです。 |
| emptyLabelText | node | 'Empty' | 評価の入力が空のときに読み上げるラベルです。 |
| getLabelText | func\| function defaultLabelText(value) { return \`${value \| | '0'} Star${value !== 1 ? 's' : ''}\`; } | レーティングの現在の値について、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。シグネチャ:function(value: number) => stringvalue: 書式を整えるレーティングのラベルの値です。 |
| highlightSelectedOnly | bool | false | trueの場合、選ばれたアイコンだけを強調します。 |
| icon | node | <Star fontSize="inherit" /> | 表示するアイコンです。 |
| max | number | 5 | レーティングの最大値です。 |
| name | string | \- | ラジオのinput要素のname属性です。この名前はページの中で一意にしてください。名前はIDを作るのに使われるので、フォームの中で一意なだけでは足りません。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: number \| null) => voidevent: コールバックの元になったイベントです。value: 新しい値です。 |
| onChangeActive | func | \- | ホバーの状態が変わったときに呼ばれるコールバック関数です。シグネチャ:function(event: React.SyntheticEvent, value: number) => voidevent: コールバックの元になったイベントです。value: 新しい値です。 |
| precision | number | 1 | 値の変化として許される最小の増分です。 |
| readOnly | bool | false | ホバーの効果とポインターイベントをすべて取り除きます。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { decimal?: func\| object, icon?: func\| object, label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { decimal?: elementType, icon?: elementType, label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | 評価の値です。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiRating`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiRating-root | 'span' | rootスロットに使うコンポーネントです。 |
| label | .MuiRating-label | 'label' | labelスロットに使うコンポーネントです。 |
| icon | .MuiRating-icon | 'span' | iconスロットに使うコンポーネントです。 |
| decimal | .MuiRating-decimal | 'span' | decimalスロットに使うコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .Mui-readOnly |  | readOnly={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-iconActive | iconActive | アクティブなときに、アイコンを包む要素に適用されるスタイルです。 |
| .MuiRating-iconEmpty | iconEmpty | 空のときに、アイコンを包む要素に適用されるスタイルです。 |
| .MuiRating-iconFilled | iconFilled | 入力済みのとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-iconFocus | iconFocus | フォーカスがあるとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-iconHover | iconHover | ホバーしたとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-labelEmptyValueActive | labelEmptyValueActive | 「値なし」の入力がアクティブなときに、そのラベルに適用されるスタイルです。 |
| .MuiRating-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-visuallyHidden | visuallyHidden | 要素を見た目の上で隠します。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Rating/Rating.js)を見ることを検討してください。
