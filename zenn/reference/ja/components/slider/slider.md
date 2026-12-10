---
title: "Slider（スライダー）"
original: "Slider"
---

# スライダー（Slider）

<p class="description">スライダーは、値の範囲の中から利用者が選べるようにします。</p>

スライダーは、バーに沿って値の範囲を示し、利用者はその中から1つの値を選べます。音量や明るさのような設定の調整や、画像へのフィルターの適用に向いています。

:::annot
このページの要点
- 連続した値は`Slider`をそのまま使い、決まった刻みの値は`step`と`marks`で作ります
- `value`に配列を渡すと、範囲の始まりと終わりを選ぶスライダーになります
- 縦向きは`orientation="vertical"`、トラックの表示は`track`で切り替えます
- `scale`で、表示する値を別の尺度に変えられます
- つまみごとに、`aria-label`などのラベルと、値を表す文を用意します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 連続スライダー（Continuous sliders）

連続スライダーでは、主観的な範囲の中から値を選べます。

{{"demo": "ContinuousSlider.js"}}

## 大きさ（Sizes）

小さいスライダーには、`size="small"`のpropを使います。

{{"demo": "SliderSizes.js"}}

## 離散スライダー（Discrete sliders）

離散スライダーは、値の表示を手がかりにして、決まった値に合わせられます。`marks={true}`で、刻みごとに目盛りを作れます。

{{"demo": "DiscreteSlider.js"}}

### 小さな刻み（Small steps）

既定の刻みの幅を変えられます。そのときは、`shiftStep`のprop（Page Up/DownやShift＋上下の矢印キーで動かすときの刻みの幅）を、`step`で割り切れる値にしてください。

{{"demo": "DiscreteSliderSteps.js"}}

### 目盛りを指定する（Custom marks）

`marks`のpropに、項目の詳しい配列を渡すと、目盛りを自由に決められます。

{{"demo": "DiscreteSliderMarks.js"}}

### 選べる値を限る（Restricted values）

`step={null}`にすると、選べる値を`marks`のpropで渡した値だけに限れます。

{{"demo": "DiscreteSliderValues.js"}}

### ラベルを常に表示する（Label always visible）

`valueLabelDisplay="on"`で、つまみのラベルを常に表示できます。

{{"demo": "DiscreteSliderLabel.js"}}

## 範囲スライダー（Range slider）

`value`のpropに値の配列を渡すと、スライダーで範囲の始まりと終わりを決められます。

{{"demo": "RangeSlider.js"}}

### 最小の間隔（Minimum distance）

`onChange`のイベントハンドラーで、値と値の最小の間隔を守らせられます。既定では、あるつまみをドラッグしている間にポインターが別のつまみに重なると、操作しているつまみが重なったほうに入れ替わります。この動きは`disableSwap`のpropで止められます。最小の間隔に達したときに範囲ごとずらしたい場合は、`onChange`の`activeThumb`の引数を使えます。

{{"demo": "MinimumDistanceSlider.js"}}

## 入力欄つきのスライダー（Slider with input field）

この例では、入力欄で離散の値を設定できます。

{{"demo": "InputSlider.js"}}

## 色（Color）

{{"demo": "ColorSlider.js"}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedSlider.js"}}

### 音楽プレーヤー（Music player）

{{"demo": "MusicPlayerSlider.js", "bg": "inline"}}

## 縦のスライダー（Vertical sliders）

`orientation`のpropを`"vertical"`にすると、縦のスライダーになります。つまみは、横ではなく縦の動きに合わせて動きます。

{{"demo": "VerticalSlider.js"}}

:::warning
バージョン124より前のChromeは、縦のスライダーの`aria-orientation`を正しく実装しておらず、アクセシビリティツリーで`'horizontal'`として公開します。（[Chromium issue #40736841](https://issues.chromium.org/issues/40736841)）

古いバージョンでは`-webkit-appearance: slider-vertical`のCSSプロパティでこれを直せます。ただし、新しいバージョンのChromeではコンソールに警告が出ます。

```css
.MuiSlider-thumb input {
  -webkit-appearance: slider-vertical;
}
```

:::

## 目盛りの配置（Marks placement）

最小値と最大値の目盛りを足して位置を変えると、スライダーをカスタマイズできます。

{{"demo": "CustomMarks.js"}}

## トラック（Track）

トラックは、利用者が選べる範囲を示します。

### トラックを消す（Removed track）

`track={false}`でトラックを表示しないようにできます。

{{"demo": "TrackFalseSlider.js"}}

### トラックを反転する（Inverted track）

`track="inverted"`でトラックを反転できます。

{{"demo": "TrackInvertedSlider.js"}}

## 非線形の尺度（Non-linear scale）

`scale`のpropを使うと、`value`を別の尺度で表せます。

次のデモでは、値xは2^xを表します。xを1増やすと、表される値は2倍になります。

{{"demo": "NonLinearSlider.js"}}

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/）

このコンポーネントは、アクセシビリティに必要な作業の大半を引き受けます。ただし、次のことは確かめてください。

- それぞれのつまみに、分かりやすいラベルがある（`aria-label`、`aria-labelledby`、`getAriaLabel`のprop）。
- それぞれのつまみに、いまの値を表す分かりやすい文がある。値がラベルの意味と一致していれば不要です。名前は`getAriaValueText`か`aria-valuetext`のpropで変えられます。
