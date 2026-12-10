---
title: "Slider API"
original: "Slider API"
---

# Slider API

ReactのSliderコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Slider](/material-ui/react-slider/)

## インポート（Import）
```jsx
import Slider from '@mui/material/Slider';
// or
import { Slider } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| aria-label | string | \- | スライダーのラベルです。 |
| aria-labelledby | string | \- | スライダーのラベルを含む要素のidです。 |
| aria-valuetext | string | \- | スライダーの現在の値に、利用者にわかりやすい名前を付ける文字列の値です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultValue | Array<number>\| number | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableSwap | bool | false | trueの場合、あるつまみをドラッグしている間にポインターを別のつまみの上に動かしても、操作中のつまみが入れ替わりません。 |
| getAriaLabel | func | \- | スライダーのつまみのラベルについて、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。シグネチャ:function(index: number) => stringindex: 書式を整えるつまみのラベルのインデックスです。 |
| getAriaValueText | func | \- | スライダーの現在の値について、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。シグネチャ:function(value: number, index: number) => stringvalue: 書式を整えるつまみのラベルの値です。index: 書式を整えるつまみのラベルのインデックスです。 |
| marks | Array<{ label?: node, value: number }>\| bool | false | 目盛りは、利用者がスライダーを動かせるあらかじめ決めた値を示します。trueの場合、目盛りはstep propの値に従った間隔で並びます。配列の場合は、valueと任意のlabelのキーを持つオブジェクトを入れてください。 |
| max | number | 100 | スライダーで許される最大値です。minと同じにしないでください。 |
| min | number | 0 | スライダーで許される最小値です。maxと同じにしないでください。 |
| name | string | \- | 隠れたinput要素のname属性です。 |
| onChange | func | \- | スライダーの値が変わったときに呼ばれるコールバック関数です。シグネチャ:function(event: Event, value: Value, activeThumb: number) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（any）で取り出せます。警告: これはchangeイベントではなく汎用のイベントです。value: 新しい値です。activeThumb: いま動かしているつまみのインデックスです。 |
| onChangeCommitted | func | \- | ポインターやタッチの操作が終わったときに呼ばれるコールバック関数です。シグネチャ:function(event: React.SyntheticEvent \| Event, value: Value) => voidevent: コールバックの元になったイベントです。警告: これはchangeイベントではなく汎用のイベントです。value: 新しい値です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向きです。 |
| scale | func | function Identity(x) { return x; } | スライダーの目盛りを変える変換関数です。シグネチャ:function(x: any) => any |
| shiftStep | number | 10 | Page Up/Page DownまたはShift + Arrow Up/Arrow Downを使うときに、スライダーが値を進める刻みです。 |
| size | 'small'\| 'medium'\| string | 'medium' | スライダーのサイズです。 |
| slotProps | { input?: func\| object, mark?: func\| object, markLabel?: func\| object, rail?: func\| object, root?: func\| object, thumb?: func\| object, track?: func\| object, valueLabel?: func\| { children?: element, className?: string, open?: bool, style?: object, value?: node, valueLabelDisplay?: 'auto'\| 'off'\| 'on' } } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, mark?: elementType, markLabel?: elementType, rail?: elementType, root?: elementType, thumb?: elementType, track?: elementType, valueLabel?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| step | number | 1 | スライダーが値を進める刻みです（「離散的な」スライダー）。有効な値の起点はmin propです。(max - min)がstepで割り切れるようにすることをお勧めします。stepがnullの場合、つまみはmarks propで渡したマークの位置にだけ動かせます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| tabIndex | number | \- | 隠れたinput要素のtabindex属性です。 |
| track | 'inverted'\| 'normal'\| false | 'normal' | トラックの表示です。normalは、スライダーの値を表すバーを描画します。invertedは、スライダーの残りの値を表すバーを描画します。falseは、バーを描画しません。 |
| value | Array<number>\| number | \- | スライダーの値です。範囲を選ぶスライダーでは、2つの値の配列を渡します。 |
| valueLabelDisplay | 'auto'\| 'off'\| 'on' | 'off' | 値のラベルをいつ表示するかを決めます。autoはつまみにホバーまたはフォーカスしたときに表示します。onは常に表示します。offは表示しません。 |
| valueLabelFormat | func\| string | function Identity(x) { return x; } | 値のラベルの値を整える関数です。関数を渡す場合は、次のシグネチャにします。\- {number} value（整える、値のラベルの値） - {number} index（整える、値のラベルのインデックス） |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiSlider`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSlider-root | 'span' | ルートをレンダーするコンポーネントです。 |
| track | .MuiSlider-track | 'span' | トラックを描画するコンポーネントです。 |
| rail | .MuiSlider-rail | 'span' | レールを描画するコンポーネントです。 |
| thumb | .MuiSlider-thumb | 'span' | つまみを描画するコンポーネントです。 |
| mark | .MuiSlider-mark | 'span' | マークを描画するコンポーネントです。 |
| markLabel | .MuiSlider-markLabel | 'span' | マークのラベルを描画するコンポーネントです。 |
| valueLabel | .MuiSlider-valueLabel | SliderValueLabel | 値のラベルを描画するコンポーネントです。 |
| input |  | 'input' | inputをレンダーするコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | つまみがアクティブなときに、つまみの要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルートとつまみの要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされているときに、つまみの要素に適用される状態のクラスです。 |
| .MuiSlider-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-dragging | dragging | つまみがドラッグされているときに、ルートに適用される状態のクラスです。 |
| .MuiSlider-markActive | markActive | （値に応じて）アクティブな場合に、マークの要素に適用されるスタイルです。 |
| .MuiSlider-marked | marked | ラベルを1つ以上持つmarksが渡された場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-markLabelActive | markLabelActive | （値に応じて）アクティブな場合に、マークのラベルの要素に適用されるスタイルです。 |
| .MuiSlider-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-trackFalse | trackFalse | track={false}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-trackInverted | trackInverted | track="inverted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelCircle | valueLabelCircle | つまみのラベルの円の要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelLabel | valueLabelLabel | つまみのラベルの、ラベルの要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelOpen | valueLabelOpen | 開いている場合に、つまみのラベルの要素に適用されるスタイルです。 |
| .MuiSlider-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slider/Slider.js)を見ることを検討してください。
