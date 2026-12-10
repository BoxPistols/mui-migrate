---
title: "SpeedDial API"
original: "SpeedDial API"
---

# SpeedDial API

ReactのSpeedDialコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](/material-ui/react-speed-dial/)

## インポート（Import）
```jsx
import SpeedDial from '@mui/material/SpeedDial';
// or
import { SpeedDial } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| ariaLabel\* | string | \- | button要素のaria-labelです。SpeedDial要素とその子のidを与えるのにも使われます。 |
| children | node | \- | SpeedDialが開いているときに表示するSpeedDialActionです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| direction | 'down'\| 'left'\| 'right'\| 'up' | 'up' | フローティングアクションボタンを基準にして、アクションが開く向きです。 |
| FabProps | object | {} | [Fab](https://mui.com/material-ui/api/fab/)要素に適用されるpropsです。 |
| hidden | bool | false | trueの場合、SpeedDialを隠します。 |
| icon | node | \- | SpeedDialのFabに表示するアイコンです。SpeedDialIconコンポーネントは、アニメーションつきの既定のアイコンを用意しています。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"toggle"、"blur"、"mouseLeave"、"escapeKeyDown"のいずれかです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"toggle"、"focus"、"mouseEnter"のいずれかです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| openIcon | node | \- | SpeedDialが開いているときに、SpeedDialのFabに表示するアイコンです。 |
| slotProps | { root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiSpeedDial`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSpeedDial-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| transition |  | Zoom | トランジションをレンダーするコンポーネントです。[このガイドに沿って](/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSpeedDial-actions | actions | actions（子要素のラッパー）要素に適用されるスタイルです。 |
| .MuiSpeedDial-actionsClosed | actionsClosed | open={false}の場合に、actions（子要素のラッパー）要素に適用されるスタイルです。 |
| .MuiSpeedDial-directionDown | directionDown | direction="down"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-directionLeft | directionLeft | direction="left"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-directionRight | directionRight | direction="right"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-directionUp | directionUp | direction="up"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-fab | fab | Fabコンポーネントに適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDial/SpeedDial.js)を見ることを検討してください。
