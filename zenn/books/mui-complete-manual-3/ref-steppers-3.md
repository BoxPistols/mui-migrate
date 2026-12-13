---
title: "部品：Stepper・Speed Dial（3/3）SpeedDial API"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [SpeedDial API](https://mui.com/material-ui/api/speed-dial/)
- [SpeedDialAction API](https://mui.com/material-ui/api/speed-dial-action/)
- [SpeedDialIcon API](https://mui.com/material-ui/api/speed-dial-icon/)
- [Step API](https://mui.com/material-ui/api/step/)
- [StepButton API](https://mui.com/material-ui/api/step-button/)
- [StepConnector API](https://mui.com/material-ui/api/step-connector/)
- [StepContent API](https://mui.com/material-ui/api/step-content/)
- [StepIcon API](https://mui.com/material-ui/api/step-icon/)
- [StepLabel API](https://mui.com/material-ui/api/step-label/)
- [Stepper API](https://mui.com/material-ui/api/stepper/)
:::

## SpeedDial API

ReactのSpeedDialコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](https://mui.com/material-ui/react-speed-dial/)

### インポート（Import）
```jsx
import SpeedDial from '@mui/material/SpeedDial';
// or
import { SpeedDial } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| ariaLabel\* | string | \- | button要素のaria-labelです。SpeedDial要素とその子のidを与えるのにも使われます。 |
| children | node | \- | SpeedDialが開いているときに表示するSpeedDialActionです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSpeedDial`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSpeedDial-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| transition |  | Zoom | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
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

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDial/SpeedDial.js)を見ることを検討してください。

## SpeedDialAction API

ReactのSpeedDialActionコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](https://mui.com/material-ui/react-speed-dial/)

### インポート（Import）
```jsx
import SpeedDialAction from '@mui/material/SpeedDialAction';
// or
import { SpeedDialAction } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Tooltip](https://mui.com/material-ui/api/tooltip/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| delay | number | 0 | トランジションの遅延を加え、一連のSpeedDialActionsを順にアニメーションさせられるようにします。 |
| icon | node | \- | SpeedDialのFabに表示するアイコンです。 |
| id | string | \- | このpropはアクセシビリティのロジックの実装に使います。このpropを指定しない場合は、ランダムに生成したidを使います。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| slotProps | { fab?: func\| object, staticTooltip?: func\| object, staticTooltipLabel?: func\| object, tooltip?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { fab?: elementType, staticTooltip?: elementType, staticTooltipLabel?: elementType, tooltip?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SpeedDialActionでも[Tooltip](https://mui.com/material-ui/api/tooltip/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiSpeedDialAction`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| fab | .MuiSpeedDialAction-fab | Fab | fabを描画するコンポーネントです。 |
| tooltip |  | Tooltip | ツールチップを描画するコンポーネントです。 |
| staticTooltip | .MuiSpeedDialAction-staticTooltip | 'span' | 常に表示するツールチップを描画するコンポーネントです。 |
| staticTooltipLabel | .MuiSpeedDialAction-staticTooltipLabel | 'span' | 常に表示するツールチップのラベルを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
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

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDialAction/SpeedDialAction.js)を見ることを検討してください。

## SpeedDialIcon API

ReactのSpeedDialIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](https://mui.com/material-ui/react-speed-dial/)

### インポート（Import）
```jsx
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
// or
import { SpeedDialIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| icon | node | 表示するアイコンです。 |
| openIcon | node | SpeedDialが開いているときに、SpeedDialのフローティングアクションボタンに表示するアイコンです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSpeedDialIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSpeedDialIcon-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSpeedDialIcon-iconOpen | iconOpen | open={true}の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSpeedDialIcon-iconWithOpenIconOpen | iconWithOpenIconOpen | openIconが渡され、かつopen={true}の場合に、アイコンに適用されるスタイルです。 |
| .MuiSpeedDialIcon-openIcon | openIcon | openIconが渡された場合に、openIconに適用されるスタイルです。 |
| .MuiSpeedDialIcon-openIconOpen | openIconOpen | openIconが渡され、かつopen={true}の場合に、openIconに適用されるスタイルです。 |
| .MuiSpeedDialIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDialIcon/SpeedDialIcon.js)を見ることを検討してください。

## Step API

ReactのStepコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](https://mui.com/material-ui/react-stepper/)

### インポート（Import）
```jsx
import Step from '@mui/material/Step';
// or
import { Step } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| active | bool | \- | ステップをアクティブにします。子のコンポーネントに渡されます。 |
| children | node | \- | StepLabel、StepContentのような、Stepのサブコンポーネントにしてください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| completed | bool | \- | ステップを完了として示します。子のコンポーネントに渡されます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | \- | trueの場合、ステップを無効にします。StepButtonがStepの子要素なら、そのボタンも無効になります。子のコンポーネントに渡されます。 |
| expanded | bool | false | ステップを展開します。 |
| index | integer | \- | ステップの位置です。既定では、親のStepperコンポーネントから受け継いだ値になります。 |
| last | bool | \- | trueの場合、Stepを最後のステップとして表示します。このpropの既定値は、親のStepperコンポーネントから引き継いだ値です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStep`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-completed |  | completed={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiStep-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStep-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStep-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStep-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Step/Step.js)を見ることを検討してください。

## StepButton API

ReactのStepButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](https://mui.com/material-ui/react-stepper/)

### インポート（Import）
```jsx
import StepButton from '@mui/material/StepButton';
// or
import { StepButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | StepLabel、またはStepLabelの子要素として中に置くノードを指定できます。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| icon | node | ステップのラベルが表示するアイコンです。 |
| optional | node | 表示する任意のノードです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、StepButtonでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiStepButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepButton-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepButton-touchRipple | touchRipple | ButtonBaseのtouch-rippleに適用されるスタイルです。 |
| .MuiStepButton-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepButton/StepButton.js)を見ることを検討してください。

## StepConnector API

ReactのStepConnectorコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](https://mui.com/material-ui/react-stepper/)

### インポート（Import）
```jsx
import StepConnector from '@mui/material/StepConnector';
// or
import { StepConnector } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepConnector`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-completed |  | completed={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiStepConnector-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepConnector-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepConnector-line | line | line要素に適用されるスタイルです。 |
| .MuiStepConnector-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepConnector-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepConnector/StepConnector.js)を見ることを検討してください。

## StepContent API

ReactのStepContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](https://mui.com/material-ui/react-stepper/)

### インポート（Import）
```jsx
import StepContent from '@mui/material/StepContent';
// or
import { StepContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| slotProps | { transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | 内容が展開するトランジションの長さを調整します。トランジションのコンポーネントにpropとして渡されます。'auto'にすると、高さに応じてトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| transition | .MuiStepContent-transition | Collapse | transitionスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/transitions/#transition-slots)を参照してください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepContent-last | last | last={true}の場合（Stepが制御します）に、ルート要素に適用されるスタイルです。 |
| .MuiStepContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepContent/StepContent.js)を見ることを検討してください。

## StepIcon API

ReactのStepIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](https://mui.com/material-ui/react-stepper/)

### インポート（Import）
```jsx
import StepIcon from '@mui/material/StepIcon';
// or
import { StepIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[SvgIcon](https://mui.com/material-ui/api/svg-icon/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| active | bool | false | このステップがアクティブかどうかです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-7)を参照してください。 |
| completed | bool | false | ステップを完了として示します。子のコンポーネントに渡されます。 |
| error | bool | false | trueの場合、ステップを失敗として示します。 |
| icon | node | \- | ステップのアイコンに表示するラベルです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、StepIconでも[SvgIcon](https://mui.com/material-ui/api/svg-icon/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiStepIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-completed |  | completed={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiStepIcon-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepIcon-text | text | SVGのtext要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepIcon/StepIcon.js)を見ることを検討してください。

## StepLabel API

ReactのStepLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](https://mui.com/material-ui/react-stepper/)

### インポート（Import）
```jsx
import StepLabel from '@mui/material/StepLabel';
// or
import { StepLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ほとんどの場合は、ラベルの題を入れた文字列になります。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-8)を参照してください。 |
| error | bool | false | trueの場合、ステップを失敗として示します。 |
| icon | node | \- | ステップのアイコンの既定のラベルを上書きします。 |
| optional | node | \- | 表示する任意のノードです。 |
| slotProps | { label?: func\| object, root?: func\| object, stepIcon?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType, stepIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiStepLabel-root | span | ルートをレンダーするコンポーネントです。 |
| label | .MuiStepLabel-label | span | ラベルをレンダーするコンポーネントです。 |
| stepIcon |  |  | [StepIcon](https://mui.com/material-ui/api/step-icon/)の代わりに描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、label要素に適用される状態のクラスです。 |
| .Mui-completed |  | completed={true}の場合に、label要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素とlabel要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素とlabel要素に適用される状態のクラスです。 |
| .MuiStepLabel-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルートとアイコンのコンテナとラベルに適用される状態のクラスです。 |
| .MuiStepLabel-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepLabel-iconContainer | iconContainer | アイコンのコンテナの要素に適用されるスタイルです。 |
| .MuiStepLabel-labelContainer | labelContainer | ラベルと任意の表示（optional）を包むコンテナの要素に適用されるスタイルです。 |
| .MuiStepLabel-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepLabel/StepLabel.js)を見ることを検討してください。

## Stepper API

ReactのStepperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](https://mui.com/material-ui/react-stepper/)

### インポート（Import）
```jsx
import Stepper from '@mui/material/Stepper';
// or
import { Stepper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| activeStep | integer | 0 | アクティブなステップ（0から始まるインデックス）を設定します。-1にするとすべてのステップを無効にします。 |
| alternativeLabel | bool | false | 'true'にしてorientationがhorizontalのときは、ステップのラベルがアイコンの下に置かれます。'true'にしてorientationがverticalのときは、ラベルと内容の位置が入れ替わります。 |
| children | node | \- | 2つ以上の<Step />コンポーネントです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-9)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| connector | element | <StepConnector /> | 各ステップの間に置く要素です。 |
| nonLinear | bool | false | 指定すると、Stepperは順番どおりに進める流れの制御を手伝わなくなります。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepper`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepper-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-nonLinear | nonLinear | nonLinear={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepper-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Stepper/Stepper.js)を見ることを検討してください。
