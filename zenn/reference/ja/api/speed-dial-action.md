---
title: "SpeedDialAction API"
original: "SpeedDialAction API"
---

# SpeedDialAction API

ReactのSpeedDialActionコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](/material-ui/react-speed-dial/)

## インポート（Import）
```jsx
import SpeedDialAction from '@mui/material/SpeedDialAction';
// or
import { SpeedDialAction } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Tooltip](/material-ui/api/tooltip/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| delay | number | 0 | トランジションの遅延を加え、一連のSpeedDialActionsを順にアニメーションさせられるようにします。 |
| icon | node | \- | SpeedDialのFabに表示するアイコンです。 |
| id | string | \- | このpropはアクセシビリティのロジックの実装に使います。このpropを指定しない場合は、ランダムに生成したidを使います。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| slotProps | { fab?: func\| object, staticTooltip?: func\| object, staticTooltipLabel?: func\| object, tooltip?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { fab?: elementType, staticTooltip?: elementType, staticTooltipLabel?: elementType, tooltip?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、SpeedDialActionでも[Tooltip](/material-ui/api/tooltip/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiSpeedDialAction`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| fab | .MuiSpeedDialAction-fab | Fab | fabを描画するコンポーネントです。 |
| tooltip |  | Tooltip | ツールチップを描画するコンポーネントです。 |
| staticTooltip | .MuiSpeedDialAction-staticTooltip | 'span' | 常に表示するツールチップを描画するコンポーネントです。 |
| staticTooltipLabel | .MuiSpeedDialAction-staticTooltipLabel | 'span' | 常に表示するツールチップのラベルを描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSpeedDialAction-fabClosed | fabClosed | open={false}の場合に、Fabコンポーネントに適用されるスタイルです。 |
| .MuiSpeedDialAction-staticTooltipClosed | staticTooltipClosed | slotProps.tooltip.openがtrueで、openがfalseの場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementBottom | tooltipPlacementBottom | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"bottom"を含む場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementLeft | tooltipPlacementLeft | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"left"を含む場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementRight | tooltipPlacementRight | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"right"を含む場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementTop | tooltipPlacementTop | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"top"を含む場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDialAction/SpeedDialAction.js)を見ることを検討してください。
