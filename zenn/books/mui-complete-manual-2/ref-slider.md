---
title: "部品：Slider・Rating（1/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Slider](https://mui.com/material-ui/react-slider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スライダー（Slider）

スライダーは、値の範囲の中から利用者が選べるようにします。

スライダーは、バーに沿って値の範囲を示し、利用者はその中から1つの値を選べます。音量や明るさのような設定の調整や、画像へのフィルターの適用に向いています。

:::message
【この本の注釈】このページの要点
- 連続した値は`Slider`をそのまま使い、決まった刻みの値は`step`と`marks`で作ります
- `value`に配列を渡すと、範囲の始まりと終わりを選ぶスライダーになります
- 縦向きは`orientation="vertical"`、トラックの表示は`track`で切り替えます
- `scale`で、表示する値を別の尺度に変えられます
- つまみごとに、`aria-label`などのラベルと、値を表す文を用意します
:::

## 連続スライダー（Continuous sliders）

連続スライダーでは、主観的な範囲の中から値を選べます。

デモ「ContinuousSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#continuous-sliders)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M5 9v6h4l5 5V4L9 9z"></path></svg><span class="x3"><span class="x4"></span><span class="x5" style="left: 0%; width: 30%;"></span><span data-index="0" class="x6" style="left: 30%;"></span></span><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77"></path></svg></div><span class="Mui-disabled x3"><span class="x4"></span><span class="x5" style="left: 0%; width: 30%;"></span><span data-index="0" class="Mui-disabled Mui-disabled x6" style="left: 30%;"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:200px}.x1{display:flex;flex-direction:row;align-items:center;margin-bottom:var(--mui-spacing)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x3{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x4,.x5{display:block;position:absolute;border-radius:inherit}.x4{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x5{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x6{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.x3.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.x3{padding:20px 0}}@media (forced-colors: active){.x4{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x6{border:1px solid ButtonBorder}}.x6::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x6::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
  <VolumeDown />
  <Slider aria-label="Volume" value={value} onChange={handleChange} />
  <VolumeUp />
</Stack>
<Slider disabled defaultValue={30} aria-label="Disabled slider" />
```

:::details ContinuousSlider.tsx（コードの全体、25行）
```tsx:ContinuousSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import VolumeDown from '@mui/icons-material/VolumeDown';
import VolumeUp from '@mui/icons-material/VolumeUp';

export default function ContinuousSlider() {
  const [value, setValue] = React.useState<number>(30);

  const handleChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 200 }}>
      <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
        <VolumeDown />
        <Slider aria-label="Volume" value={value} onChange={handleChange} />
        <VolumeUp />
      </Stack>
      <Slider disabled defaultValue={30} aria-label="Disabled slider" />
    </Box>
  );
}
```
:::

## 大きさ（Sizes）

小さいスライダーには、`size="small"`のpropを使います。

デモ「SliderSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#sizes)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 70%;"></span><span data-index="0" class="x5" style="left: 70%;"><span class="x4" aria-hidden="true"><span><span>70</span></span></span></span></span><span class="x6"><span class="x2"></span><span class="x7" style="left: 0%; width: 50%;"></span><span data-index="0" class="x9" style="left: 50%;"><span class="x8" aria-hidden="true"><span><span>50</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x6,.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x1{height:2px}.x2,.x3,.x7{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3,.x7{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x8,.x4{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.x4{font-size:0.75rem;padding:0.25rem 0.5rem}.x5,.x9{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center}.x5{width:12px;height:12px;top:50%;transform:translate(-50%,-50%)}.x9{top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: none){.x3{border:none}}.x4::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x5{border:1px solid ButtonBorder}}.x5::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x5::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.x5::before{box-shadow:none}@media (pointer: coarse){.x6{padding:20px 0}}.x8::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.x9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  size="small"
  defaultValue={70}
  aria-label="Small"
  valueLabelDisplay="auto"
/>
<Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
```

:::details SliderSizes.tsx（コードの全体、16行）
```tsx:SliderSizes.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

export default function SliderSizes() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        size="small"
        defaultValue={70}
        aria-label="Small"
        valueLabelDisplay="auto"
      />
      <Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
    </Box>
  );
}
```
:::

## 離散スライダー（Discrete sliders）

離散スライダーは、値の表示を手がかりにして、決まった値に合わせられます。`marks={true}`で、刻みごとに目盛りを作れます。

デモ「DiscreteSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#discrete-sliders)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 20%;"></span><span data-index="0" class="x4" style="left: 0%;"></span><span data-index="1" class="x4" style="left: 10%;"></span><span data-index="2" class="x4" style="left: 20%;"></span><span data-index="3" class="x5" style="left: 30%;"></span><span data-index="4" class="x5" style="left: 40%;"></span><span data-index="5" class="x5" style="left: 50%;"></span><span data-index="6" class="x5" style="left: 60%;"></span><span data-index="7" class="x5" style="left: 70%;"></span><span data-index="8" class="x5" style="left: 80%;"></span><span data-index="9" class="x5" style="left: 90%;"></span><span data-index="10" class="x5" style="left: 100%;"></span><span data-index="0" class="x7" style="left: 20%;"><span class="x6" aria-hidden="true"><span><span>30</span></span></span></span></span><span class="Mui-disabled x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 20%;"></span><span data-index="0" class="x4" style="left: 0%;"></span><span data-index="1" class="x4" style="left: 10%;"></span><span data-index="2" class="x4" style="left: 20%;"></span><span data-index="3" class="x5" style="left: 30%;"></span><span data-index="4" class="x5" style="left: 40%;"></span><span data-index="5" class="x5" style="left: 50%;"></span><span data-index="6" class="x5" style="left: 60%;"></span><span data-index="7" class="x5" style="left: 70%;"></span><span data-index="8" class="x5" style="left: 80%;"></span><span data-index="9" class="x5" style="left: 90%;"></span><span data-index="10" class="x5" style="left: 100%;"></span><span data-index="0" class="Mui-disabled Mui-disabled x7" style="left: 20%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x5,.x4,.x7{position:absolute}.x5,.x4{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x4{background-color:var(--mui-palette-background-paper);opacity:0.8}.x7{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x6{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}.x6::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x7{border:1px solid ButtonBorder}}.x7::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x7::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  aria-label="Temperature"
  defaultValue={30}
  getAriaValueText={valuetext}
  valueLabelDisplay="auto"
  shiftStep={30}
  step={10}
  marks
  min={10}
  max={110}
/>
<Slider defaultValue={30} step={10} marks min={10} max={110} disabled />
```

:::details DiscreteSlider.tsx（コードの全体、25行）
```tsx:DiscreteSlider.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSlider() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Temperature"
        defaultValue={30}
        getAriaValueText={valuetext}
        valueLabelDisplay="auto"
        shiftStep={30}
        step={10}
        marks
        min={10}
        max={110}
      />
      <Slider defaultValue={30} step={10} marks min={10} max={110} disabled />
    </Box>
  );
}
```
:::

### 小さな刻み（Small steps）

既定の刻みの幅を変えられます。そのときは、`shiftStep`のprop（Page Up/DownやShift＋上下の矢印キーで動かすときの刻みの幅）を、`step`で割り切れる値にしてください。

デモ「DiscreteSliderSteps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#small-steps)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 66.6667%;"></span><span data-index="0" class="x4" style="left: 0%;"></span><span data-index="1" class="x4" style="left: 6.66667%;"></span><span data-index="2" class="x4" style="left: 13.3333%;"></span><span data-index="3" class="x4" style="left: 20%;"></span><span data-index="4" class="x4" style="left: 26.6667%;"></span><span data-index="5" class="x4" style="left: 33.3333%;"></span><span data-index="6" class="x4" style="left: 40%;"></span><span data-index="7" class="x4" style="left: 46.6667%;"></span><span data-index="8" class="x4" style="left: 53.3333%;"></span><span data-index="9" class="x4" style="left: 60%;"></span><span data-index="10" class="x4" style="left: 66.6667%;"></span><span data-index="11" class="x5" style="left: 73.3333%;"></span><span data-index="12" class="x5" style="left: 80%;"></span><span data-index="13" class="x5" style="left: 86.6667%;"></span><span data-index="14" class="x5" style="left: 93.3333%;"></span><span data-index="0" class="x7" style="left: 66.6667%;"><span class="x6" aria-hidden="true"><span><span>5e-8</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x5,.x4,.x7{position:absolute}.x5,.x4{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x4{background-color:var(--mui-palette-background-paper);opacity:0.8}.x7{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x6{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}.x6::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x7{border:1px solid ButtonBorder}}.x7::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x7::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  aria-label="Small steps"
  defaultValue={0.00000005}
  getAriaValueText={valuetext}
  step={0.00000001}
  marks
  min={-0.00000005}
  max={0.0000001}
  valueLabelDisplay="auto"
/>
```

:::details DiscreteSliderSteps.tsx（コードの全体、23行）
```tsx:DiscreteSliderSteps.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderSteps() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Small steps"
        defaultValue={0.00000005}
        getAriaValueText={valuetext}
        step={0.00000001}
        marks
        min={-0.00000005}
        max={0.0000001}
        valueLabelDisplay="auto"
      />
    </Box>
  );
}
```
:::

### 目盛りを指定する（Custom marks）

`marks`のpropに、項目の詳しい配列を渡すと、目盛りを自由に決められます。

デモ「DiscreteSliderMarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#custom-marks)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 20%;"></span><span data-index="0" class="x4" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x5" style="left: 0%;">0°C</span><span data-index="1" class="x4" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="x5" style="left: 20%;">20°C</span><span data-index="2" class="x6" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="x7" style="left: 37%;">37°C</span><span data-index="3" class="x6" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="x7" style="left: 100%;">100°C</span><span data-index="0" class="x9" style="left: 20%;"><span class="x8" aria-hidden="true"><span><span>20</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x6,.x4,.x9{position:absolute}.x6,.x4{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x4{background-color:var(--mui-palette-background-paper);opacity:0.8}.x9{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x7,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}.x5{color:var(--mui-palette-text-primary)}.x8{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (pointer: coarse){.x5{top:40px}}@media (pointer: coarse){.x7{top:40px}}.x8::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.x9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  aria-label="Custom marks"
  defaultValue={20}
  getAriaValueText={valuetext}
  step={10}
  valueLabelDisplay="auto"
  marks={marks}
/>
```

:::details DiscreteSliderMarks.tsx（コードの全体、40行）
```tsx:DiscreteSliderMarks.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderMarks() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Custom marks"
        defaultValue={20}
        getAriaValueText={valuetext}
        step={10}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Box>
  );
}
```
:::

### 選べる値を限る（Restricted values）

`step={null}`にすると、選べる値を`marks`のpropで渡した値だけに限れます。

デモ「DiscreteSliderValues」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#restricted-values)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 20%;"></span><span data-index="0" class="x4" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x5" style="left: 0%;">0°C</span><span data-index="1" class="x4" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="x5" style="left: 20%;">20°C</span><span data-index="2" class="x6" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="x7" style="left: 37%;">37°C</span><span data-index="3" class="x6" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="x7" style="left: 100%;">100°C</span><span data-index="0" class="x9" style="left: 20%;"><span class="x8" aria-hidden="true"><span><span>20</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x6,.x4,.x9{position:absolute}.x6,.x4{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x4{background-color:var(--mui-palette-background-paper);opacity:0.8}.x9{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x7,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}.x5{color:var(--mui-palette-text-primary)}.x8{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (pointer: coarse){.x5{top:40px}}@media (pointer: coarse){.x7{top:40px}}.x8::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.x9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  aria-label="Restricted values"
  defaultValue={20}
  getAriaValueText={valuetext}
  step={null}
  valueLabelDisplay="auto"
  marks={marks}
/>
```

:::details DiscreteSliderValues.tsx（コードの全体、40行）
```tsx:DiscreteSliderValues.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderValues() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Restricted values"
        defaultValue={20}
        getAriaValueText={valuetext}
        step={null}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Box>
  );
}
```
:::

### ラベルを常に表示する（Label always visible）

`valueLabelDisplay="on"`で、つまみのラベルを常に表示できます。

デモ「DiscreteSliderLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#label-always-visible)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 80%;"></span><span data-index="0" class="x4" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x5" style="left: 0%;">0°C</span><span data-index="1" class="x4" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="x5" style="left: 20%;">20°C</span><span data-index="2" class="x4" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="x5" style="left: 37%;">37°C</span><span data-index="3" class="x6" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="x7" style="left: 100%;">100°C</span><span data-index="0" class="x9" style="left: 80%;"><span class="MuiSlider-valueLabelOpen x8" aria-hidden="true"><span><span>80</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x6,.x4,.x9{position:absolute}.x6,.x4{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x4{background-color:var(--mui-palette-background-paper);opacity:0.8}.x9{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x7,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}.x5{color:var(--mui-palette-text-primary)}.x8{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (pointer: coarse){.x5{top:40px}}@media (pointer: coarse){.x7{top:40px}}.x8::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.x8.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.x9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  aria-label="Always visible"
  defaultValue={80}
  getAriaValueText={valuetext}
  step={10}
  marks={marks}
  valueLabelDisplay="on"
/>
```

:::details DiscreteSliderLabel.tsx（コードの全体、40行）
```tsx:DiscreteSliderLabel.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderLabel() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Always visible"
        defaultValue={80}
        getAriaValueText={valuetext}
        step={10}
        marks={marks}
        valueLabelDisplay="on"
      />
    </Box>
  );
}
```
:::

## 範囲スライダー（Range slider）

`value`のpropに値の配列を渡すと、スライダーで範囲の始まりと終わりを決められます。

デモ「RangeSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#range-slider)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 20%; width: 17%;"></span><span data-index="0" class="x5" style="left: 20%;"><span class="x4" aria-hidden="true"><span><span>20</span></span></span></span><span data-index="1" class="x5" style="left: 37%;"><span class="x4" aria-hidden="true"><span><span>37</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x4{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.x5{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}.x4::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x5{border:1px solid ButtonBorder}}.x5::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x5::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  getAriaLabel={() => 'Temperature range'}
  value={value}
  onChange={handleChange}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
/>
```

:::details RangeSlider.tsx（コードの全体、27行）
```tsx:RangeSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function RangeSlider() {
  const [value, setValue] = React.useState<number[]>([20, 37]);

  const handleChange = (event: Event, newValue: number[]) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 300 }}>
      <Slider
        getAriaLabel={() => 'Temperature range'}
        value={value}
        onChange={handleChange}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
      />
    </Box>
  );
}
```
:::
