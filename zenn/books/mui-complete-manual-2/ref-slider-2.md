---
title: "部品：Slider・Rating（2/2）テスト（Testing）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Rating](https://mui.com/material-ui/react-rating/)
- [Rating API](https://mui.com/material-ui/api/rating/)
- [Slider API](https://mui.com/material-ui/api/slider/)
:::

## テスト（Testing）

jsdomを使うJestのような環境でRatingコンポーネントをテストすると、利用者の一部の操作、特にホバーに基づく操作が、期待どおりに動かないことがあります。これは、このコンポーネントが`getBoundingClientRect()`を使って各アイコンの位置を計算し、いまどのアイコンがホバーされているかを判断しているためです。jsdomでは、`getBoundingClientRect()`は既定で`0`の値を返すため、`onChange`ハンドラーに`NaN`が渡されるような誤った動作につながることがあります。

テストでこの問題を避けるには、次のようにします。

- クリックのイベントを再現するときは、`userEvent`より`fireEvent`を使う。
- 変更のきっかけをホバーの動作に頼らない。
- 必要なら、より高度な操作のために`getBoundingClientRect()`を手でモックする。

```tsx
// @vitest-environment jsdom

import { Rating } from '@mui/material';
import { render, fireEvent, screen } from '@testing-library/react';

import { describe, test, vi } from 'vitest';

describe('Rating', () => {
  test('should update rating on click', () => {
    const handleChange = vi.fn();
    render(<Rating onChange={(_, newValue) => handleChange(newValue)} />);

    fireEvent.click(screen.getByLabelText('2 Stars'));

    expect(handleChange).toHaveBeenCalledWith(2);
  });
});
```

# APIリファレンス

## Rating API

ReactのRatingコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Rating](https://mui.com/material-ui/react-rating/)

### インポート（Import）
```jsx
import Rating from '@mui/material/Rating';
// or
import { Rating } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | 評価の値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiRating`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiRating-root | 'span' | rootスロットに使うコンポーネントです。 |
| label | .MuiRating-label | 'label' | labelスロットに使うコンポーネントです。 |
| icon | .MuiRating-icon | 'span' | iconスロットに使うコンポーネントです。 |
| decimal | .MuiRating-decimal | 'span' | decimalスロットに使うコンポーネントです。 |

### CSSクラス（CSS classes）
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

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Rating/Rating.js)を見ることを検討してください。

## Slider API

ReactのSliderコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Slider](https://mui.com/material-ui/react-slider/)

### インポート（Import）
```jsx
import Slider from '@mui/material/Slider';
// or
import { Slider } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| aria-label | string | \- | スライダーのラベルです。 |
| aria-labelledby | string | \- | スライダーのラベルを含む要素のidです。 |
| aria-valuetext | string | \- | スライダーの現在の値に、利用者にわかりやすい名前を付ける文字列の値です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| tabIndex | number | \- | 隠れたinput要素のtabindex属性です。 |
| track | 'inverted'\| 'normal'\| false | 'normal' | トラックの表示です。normalは、スライダーの値を表すバーを描画します。invertedは、スライダーの残りの値を表すバーを描画します。falseは、バーを描画しません。 |
| value | Array<number>\| number | \- | スライダーの値です。範囲を選ぶスライダーでは、2つの値の配列を渡します。 |
| valueLabelDisplay | 'auto'\| 'off'\| 'on' | 'off' | 値のラベルをいつ表示するかを決めます。autoはつまみにホバーまたはフォーカスしたときに表示します。onは常に表示します。offは表示しません。 |
| valueLabelFormat | func\| string | function Identity(x) { return x; } | 値のラベルの値を整える関数です。関数を渡す場合は、次のシグネチャにします。\- {number} value（整える、値のラベルの値） - {number} index（整える、値のラベルのインデックス） |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSlider`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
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

### CSSクラス（CSS classes）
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

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slider/Slider.js)を見ることを検討してください。
