---
title: "Switch API"
original: "Switch API"
---

# Switch API

ReactのSwitchコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Switch](/material-ui/react-switch/)

## インポート（Import）
```jsx
import Switch from '@mui/material/Switch';
// or
import { Switch } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[IconButton](/material-ui/api/icon-button/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | \- | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultChecked | bool | \- | 既定のチェックの状態です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| edge | 'end'\| 'start'\| false | false | 指定すると、負のマージンで片側のパディングを打ち消します（境界線のサイズと形を崩さずに、アイコンの左端や右端を上下のコンテンツとそろえるときによく役立ちます）。 |
| icon | node | \- | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。event.target.checked（boolean）にアクセスすると、新しいチェックの状態を取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたスイッチのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object, switchBase?: func\| object, thumb?: func\| object, track?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType, switchBase?: elementType, thumb?: elementType, track?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。ブラウザーは既定値として"on"を使います。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Switchでも[IconButton](/material-ui/api/icon-button/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSwitch-root | 'span' | ルートのスロットをレンダーするコンポーネントです。 |
| track | .MuiSwitch-track | 'span' | trackスロットを描画するコンポーネントです。 |
| thumb | .MuiSwitch-thumb | 'span' | thumbスロットを描画するコンポーネントです。 |
| switchBase | .MuiSwitch-switchBase | SwitchBase | switchBaseスロットを描画するコンポーネントです。 |
| input | .MuiSwitch-input | SwitchBaseInput | switchBaseのinputスロットを描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | 内部のSwitchBaseコンポーネントのcheckedのクラスに適用される状態のクラスです。 |
| .Mui-disabled |  | 内部のSwitchBaseコンポーネントのdisabledのクラスに適用される状態のクラスです。 |
| .MuiSwitch-colorPrimary | colorPrimary | color="primary"の場合に、内部のSwitchBaseコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiSwitch-colorSecondary | colorSecondary | color="secondary"の場合に、内部のSwitchBaseコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiSwitch-edgeEnd | edgeEnd | edge="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-edgeStart | edgeStart | edge="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Switch/Switch.js)を見ることを検討してください。
