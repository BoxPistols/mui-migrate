---
title: "Tooltip API"
original: "Tooltip API"
---

# Tooltip API

ReactのTooltipコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tooltip](/material-ui/react-tooltip/)

## インポート（Import）
```jsx
import Tooltip from '@mui/material/Tooltip';
// or
import { Tooltip } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | ツールチップの基準になる要素です。この要素は[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| arrow | bool | false | trueの場合、ツールチップに矢印を加えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| describeChild | bool | false | titleがアクセシブルな説明として働く場合はtrueにします。既定では、titleは子要素のアクセシブルなラベルとして働きます。 |
| disableFocusListener | bool | false | focus-visibleのイベントに反応しません。 |
| disableHoverListener | bool | false | ホバーのイベントに反応しません。 |
| disableInteractive | bool | false | ツールチップを操作できないものにします。つまり、leaveDelayが切れる前に利用者がツールチップの上にホバーしても、ツールチップは閉じます。 |
| disableTouchListener | bool | false | 長押しのタッチイベントに反応しません。 |
| enterDelay | number | 100 | ツールチップを表示するまでに待つミリ秒数です。このpropはタッチしたときの遅延（enterTouchDelay）には影響しません。 |
| enterNextDelay | number | 0 | 直前にツールチップが開かれていたときに、ツールチップを表示するまでに待つミリ秒数です。 |
| enterTouchDelay | number | 700 | ツールチップを表示するまでに、利用者が要素に触れ続ける必要があるミリ秒数です。 |
| followCursor | bool | false | trueの場合、包まれた要素の上でツールチップがカーソルに付いて動きます。 |
| id | string | \- | このpropはアクセシビリティのロジックの実装に使います。このpropを指定しない場合は、ランダムに生成したidを使います。 |
| leaveDelay | number | 0 | ツールチップを隠すまでに待つミリ秒数です。このpropはタッチを離したときの遅延（leaveTouchDelay）には影響しません。 |
| leaveTouchDelay | number | 1500 | 利用者が要素に触れるのをやめてから、ツールチップを隠すまでのミリ秒数です。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| placement | 'auto-end'\| 'auto-start'\| 'auto'\| 'bottom-end'\| 'bottom-start'\| 'bottom'\| 'left-end'\| 'left-start'\| 'left'\| 'right-end'\| 'right-start'\| 'right'\| 'top-end'\| 'top-start'\| 'top' | 'bottom' | ツールチップの配置です。 |
| slotProps | { arrow?: func\| object, popper?: func\| object, tooltip?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { arrow?: elementType, popper?: elementType, tooltip?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | ツールチップのタイトルです。長さ0の文字列、undefined、null、falseのタイトルは表示されません。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiTooltip`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| popper | .MuiTooltip-popper | Popper | popperに使うコンポーネントです。 |
| transition |  | Grow | トランジションに使うコンポーネントです。[このガイドに沿って](/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |
| tooltip | .MuiTooltip-tooltip |  | ツールチップに使うコンポーネントです。 |
| arrow | .MuiTooltip-arrow |  | 矢印に使うコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTooltip-popperArrow | popperArrow | arrow={true}の場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-popperClose | popperClose | ツールチップが開いていない場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-popperInteractive | popperInteractive | disableInteractive={true}でない場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-tooltipArrow | tooltipArrow | arrow={true}の場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementBottom | tooltipPlacementBottom | placementが"bottom"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementLeft | tooltipPlacementLeft | placementが"left"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementRight | tooltipPlacementRight | placementが"right"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementTop | tooltipPlacementTop | placementが"top"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-touch | touch | タッチでツールチップが開かれた場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tooltip/Tooltip.js)を見ることを検討してください。
