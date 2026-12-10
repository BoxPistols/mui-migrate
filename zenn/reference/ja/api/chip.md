---
title: "Chip API"
original: "Chip API"
---

# Chip API

ReactのChipコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Chip](/material-ui/react-chip/)

## インポート（Import）
```jsx
import Chip from '@mui/material/Chip';
// or
import { Chip } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


Chipは、連絡先のような複合的なものを小さなブロックで表します。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| avatar | element | \- | 表示するAvatar要素です。 |
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| clickable | bool | \- | trueの場合、onClick propを指定していなくても、チップがクリックできる見た目になり、押すと浮き上がります。falseの場合、onClick propを指定していても、チップはクリックできる見た目になりません。たとえば、component propと組み合わせて、リンクのChipがクリックできることを示すのに使えます。注意: これは見た目を決めるだけで、onClickのイベントには影響しません。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| deleteIcon | element | \- | 既定の削除アイコンの要素を上書きします。onDeleteを指定しているときだけ表示されます。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| icon | element | \- | アイコンの要素です。 |
| label | node | \- | コンポーネントの中身です。 |
| nativeButton | bool | \- | trueの場合、コンポーネントがネイティブの<button>要素になることを前提にします。省くと、独自のコンポーネントは、いまのラッパーが持つ既定のボタンの意味づけを引き継ぎます。独自のコンポーネントがネイティブの<button>になるときはtrue、ボタン以外の要素になるときはfalseにしてください。 |
| onDelete | func | \- | 削除アイコンがクリックされたときに呼ばれるコールバックです。指定すると削除アイコンが表示されます。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| skipFocusWhenDisabled | bool | false | trueの場合、無効になっているチップからフォーカスが外れるようにします。falseの場合、無効になっているチップがフォーカスを受け取れるようにします。 |
| slotProps | { label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| string | 'filled' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiChip`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiChip-root | div | ルートをレンダーするコンポーネントです。 |
| label | .MuiChip-label | span | ラベルをレンダーするコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .MuiChip-avatar | avatar | アバターの要素に適用されるスタイルです。 |
| .MuiChip-clickable | clickable | onClickが定義されているか、clickable={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorDefault | colorDefault | color="default"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deletable | deletable | onDeleteが定義されている場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deleteIcon | deleteIcon | deleteIcon要素に適用されるスタイルです。 |
| .MuiChip-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-icon | icon | アイコンの要素に適用されるスタイルです。 |
| .MuiChip-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Chip/Chip.js)を見ることを検討してください。
