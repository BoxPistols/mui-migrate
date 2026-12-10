---
title: "部品：Slider・Rating（3/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Slider](https://mui.com/material-ui/react-slider/)
- [Rating](https://mui.com/material-ui/react-rating/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「VerticalSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#vertical-sliders)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="bottom: 0%; height: 30%;"></span><span data-index="0" class="x5" style="bottom: 30%;"><span class="x4" aria-hidden="true"><span><span>30</span></span></span></span></span><span class="Mui-disabled x1"><span class="x2"></span><span class="x3" style="bottom: 0%; height: 30%;"></span><span data-index="0" class="Mui-disabled Mui-disabled x5" style="bottom: 30%;"><span class="x4" aria-hidden="true"><span><span>30</span></span></span></span></span><span class="x6"><span class="x2"></span><span class="x3" style="bottom: 20%; height: 17%;"></span><span data-index="0" class="x7" style="bottom: 0%;"></span><span aria-hidden="true" data-index="0" class="x8" style="bottom: 0%;">0°C</span><span data-index="1" class="x9" style="bottom: 20%;"></span><span aria-hidden="true" data-index="1" class="xa" style="bottom: 20%;">20°C</span><span data-index="2" class="x9" style="bottom: 37%;"></span><span aria-hidden="true" data-index="2" class="xa" style="bottom: 37%;">37°C</span><span data-index="3" class="x7" style="bottom: 100%;"></span><span aria-hidden="true" data-index="3" class="x8" style="bottom: 100%;">100°C</span><span data-index="0" class="x5" style="bottom: 20%;"><span class="x4" aria-hidden="true"><span><span>20</span></span></span></span><span data-index="1" class="x5" style="bottom: 37%;"><span class="x4" aria-hidden="true"><span><span>37</span></span></span></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row;height:300px}.x1,.x6{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:100%;width:4px;padding:0 13px}.x6{margin-right:44px}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;height:100%;width:inherit;left:50%;transform:translateX(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;width:inherit;left:50%;transform:translateX(-50%)}.x4{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-50%) scale(0);right:30px;top:50%;transform-origin:right center}.x5,.x7,.x9{position:absolute}.x5{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;left:50%;transform:translate(-50%,50%)}.x7,.x9{width:2px;height:2px;border-radius:1px;background-color:currentColor;left:50%;transform:translate(-50%,1px)}.x9{background-color:var(--mui-palette-background-paper);opacity:0.8}.x8,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;left:36px;transform:translateY(50%)}.xa{color:var(--mui-palette-text-primary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x1.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.x1{padding:0 20px}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}.x4::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,-50%) rotate(45deg);background-color:inherit;right:-8px;top:50%}@media (forced-colors: active){.x5{border:1px solid ButtonBorder}}.x5::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x5::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.x6.Mui-disabled{color:var(--mui-palette-grey-400)}@media (pointer: coarse){.x6{padding:0 20px}}@media (pointer: coarse){.x8{left:44px}}@media (pointer: coarse){.xa{left:44px}}</style>
```

:::details VerticalSlider.tsx（コード、54行）
```tsx:VerticalSlider.tsx
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';

export default function VerticalSlider() {
  return (
    <Stack sx={{ height: 300 }} spacing={1} direction="row">
      <Slider
        aria-label="Temperature"
        orientation="vertical"
        getAriaValueText={getAriaValueText}
        valueLabelDisplay="auto"
        defaultValue={30}
      />
      <Slider
        aria-label="Temperature"
        orientation="vertical"
        defaultValue={30}
        valueLabelDisplay="auto"
        disabled
      />
      <Slider
        getAriaLabel={() => 'Temperature'}
        orientation="vertical"
        getAriaValueText={getAriaValueText}
        defaultValue={[20, 37]}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Stack>
  );
}

function getAriaValueText(value: number) {
  return `${value}°C`;
}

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
```
:::

:::message alert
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

デモ「CustomMarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#marks-placement)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 0%;"></span><span data-index="0" class="x4" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x5" style="left: 0%;"></span><span data-index="1" class="x6" style="left: 100%;"></span><span aria-hidden="true" data-index="1" class="x7" style="left: 100%;"></span><span data-index="0" class="x9" style="left: 0%;"><span class="x8" aria-hidden="true"><span><span>0</span></span></span></span></span><div class="xa"><p class="xb">0 min</p><p class="xb">100 max</p></div></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:250px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x6,.x4,.x9{position:absolute}.x6,.x4{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x4{background-color:var(--mui-palette-background-paper);opacity:0.8}.x9{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x7,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}.x5{color:var(--mui-palette-text-primary)}.x8{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.xa{display:flex;justify-content:space-between}.xb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (pointer: coarse){.x5{top:40px}}@media (pointer: coarse){.x7{top:40px}}.x8::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.x9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

:::details CustomMarks.tsx（コード、54行）
```tsx:CustomMarks.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';

const MAX = 100;
const MIN = 0;
const marks = [
  {
    value: MIN,
    label: '',
  },
  {
    value: MAX,
    label: '',
  },
];

export default function CustomMarks() {
  const [val, setVal] = React.useState<number>(MIN);
  const handleChange = (_: Event, newValue: number) => {
    setVal(newValue);
  };

  return (
    <Box sx={{ width: 250 }}>
      <Slider
        marks={marks}
        step={10}
        value={val}
        valueLabelDisplay="auto"
        min={MIN}
        max={MAX}
        onChange={handleChange}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography
          variant="body2"
          onClick={() => setVal(MIN)}
          sx={{ cursor: 'pointer' }}
        >
          {MIN} min
        </Typography>
        <Typography
          variant="body2"
          onClick={() => setVal(MAX)}
          sx={{ cursor: 'pointer' }}
        >
          {MAX} max
        </Typography>
      </Box>
    </Box>
  );
}
```
:::

## トラック（Track）

トラックは、利用者が選べる範囲を示します。

### トラックを消す（Removed track）

`track={false}`でトラックを表示しないようにできます。

デモ「TrackFalseSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#removed-track)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1" id="_r_1_-label">Removed track</p><span class="x2"><span class="x3"></span><span class="x4" style="left: 0%; width: 30%;"></span><span data-index="0" class="x5" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x6" style="left: 0%;">0°C</span><span data-index="1" class="x5" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="x6" style="left: 20%;">20°C</span><span data-index="2" class="x5" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="x6" style="left: 37%;">37°C</span><span data-index="3" class="x5" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="x6" style="left: 100%;">100°C</span><span data-index="0" class="x7" style="left: 30%;"></span></span><div class="x8"></div><p class="x1" id="_r_2_-label">Removed track range slider</p><span class="x2"><span class="x3"></span><span class="x4" style="left: 20%; width: 30%;"></span><span data-index="0" class="x5" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x6" style="left: 0%;">0°C</span><span data-index="1" class="x9" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="xa" style="left: 20%;">20°C</span><span data-index="2" class="x9" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="xa" style="left: 37%;">37°C</span><span data-index="3" class="x5" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="x6" style="left: 100%;">100°C</span><span data-index="0" class="x7" style="left: 20%;"></span><span data-index="1" class="x7" style="left: 37%;"></span><span data-index="2" class="x7" style="left: 50%;"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:250px}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.x2{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}.x3,.x4{display:block;position:absolute;border-radius:inherit}.x3{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x4{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%);display:none}.x5,.x9,.x7{position:absolute}.x5,.x9{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x9{background-color:var(--mui-palette-background-paper);opacity:0.8}.x7{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x6,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}.xa{color:var(--mui-palette-text-primary)}.x8{height:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x2{padding:20px 0}}@media (forced-colors: active){.x3{border:1px solid transparent;box-sizing:border-box}}@media (pointer: coarse){.x6{top:40px}}@media (forced-colors: active){.x7{border:1px solid ButtonBorder}}.x7::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x7::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}@media (pointer: coarse){.xa{top:40px}}</style>
```

:::details TrackFalseSlider.tsx（コード、64行）
```tsx:TrackFalseSlider.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const Separator = styled('div')(
  ({ theme }) => `
  height: ${theme.spacing(3)};
`,
);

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

export default function TrackFalseSlider() {
  const id = React.useId();
  const rangeId = React.useId();
  return (
    <Box sx={{ width: 250 }}>
      <Typography id={`${id}-label`} gutterBottom>
        Removed track
      </Typography>
      <Slider
        track={false}
        aria-labelledby={`${id}-label`}
        getAriaValueText={valuetext}
        defaultValue={30}
        marks={marks}
      />
      <Separator />
      <Typography id={`${rangeId}-label`} gutterBottom>
        Removed track range slider
      </Typography>
      <Slider
        track={false}
        aria-labelledby={`${rangeId}-label`}
        getAriaValueText={valuetext}
        defaultValue={[20, 37, 50]}
        marks={marks}
      />
    </Box>
  );
}
```
:::

### トラックを反転する（Inverted track）

`track="inverted"`でトラックを反転できます。

デモ「TrackInvertedSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#inverted-track)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1" id="track-inverted-slider">Inverted track</p><span class="x2"><span class="x3"></span><span class="x4" style="left: 0%; width: 30%;"></span><span data-index="0" class="x5" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x6" style="left: 0%;">0°C</span><span data-index="1" class="x5" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="x6" style="left: 20%;">20°C</span><span data-index="2" class="x7" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="x8" style="left: 37%;">37°C</span><span data-index="3" class="x7" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="x8" style="left: 100%;">100°C</span><span data-index="0" class="x9" style="left: 30%;"></span></span><div class="xa"></div><p class="x1" id="track-inverted-range-slider">Inverted track range</p><span class="x2"><span class="x3"></span><span class="x4" style="left: 20%; width: 17%;"></span><span data-index="0" class="x7" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="x8" style="left: 0%;">0°C</span><span data-index="1" class="x7" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="x8" style="left: 20%;">20°C</span><span data-index="2" class="x7" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="x8" style="left: 37%;">37°C</span><span data-index="3" class="x7" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="x8" style="left: 100%;">100°C</span><span data-index="0" class="x9" style="left: 20%;"></span><span data-index="1" class="x9" style="left: 37%;"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Slider-primaryTrack:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Slider-primaryTrack:rgb(72,101,124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:250px}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.x2{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}.x3,.x4{display:block;position:absolute;border-radius:inherit}.x3{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%);opacity:1}.x4{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%);background-color:var(--mui-palette-Slider-primaryTrack);border-color:var(--mui-palette-Slider-primaryTrack)}.x5,.x7,.x9{position:absolute}.x5,.x7{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.x7{background-color:var(--mui-palette-background-paper);opacity:0.8}.x9{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x6,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}.x8{color:var(--mui-palette-text-primary)}.xa{height:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x2{padding:20px 0}}@media (forced-colors: active){.x3{border:1px solid transparent;box-sizing:border-box}}@media (pointer: coarse){.x6{top:40px}}@media (pointer: coarse){.x8{top:40px}}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.x9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

:::details TrackInvertedSlider.tsx（コード、61行）
```tsx:TrackInvertedSlider.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const Separator = styled('div')(
  ({ theme }) => `
  height: ${theme.spacing(3)};
`,
);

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

export default function TrackInvertedSlider() {
  return (
    <Box sx={{ width: 250 }}>
      <Typography id="track-inverted-slider" gutterBottom>
        Inverted track
      </Typography>
      <Slider
        track="inverted"
        aria-labelledby="track-inverted-slider"
        getAriaValueText={valuetext}
        defaultValue={30}
        marks={marks}
      />
      <Separator />
      <Typography id="track-inverted-range-slider" gutterBottom>
        Inverted track range
      </Typography>
      <Slider
        track="inverted"
        aria-labelledby="track-inverted-range-slider"
        getAriaValueText={valuetext}
        defaultValue={[20, 37]}
        marks={marks}
      />
    </Box>
  );
}
```
:::

## 非線形の尺度（Non-linear scale）

`scale`のpropを使うと、`value`を別の尺度で表せます。

次のデモでは、値xは2^xを表します。xを1増やすと、表される値は2倍になります。

デモ「NonLinearSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#non-linear-scale)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1" id="non-linear-slider">Storage: 1 MB</p><span class="x2"><span class="x3"></span><span class="x4" style="left: 0%; width: 20%;"></span><span data-index="0" class="x6" style="left: 20%;"><span class="x5" aria-hidden="true"><span><span>1 MB</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:250px}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.x2{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x3,.x4{display:block;position:absolute;border-radius:inherit}.x3{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x4{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x5{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.x6{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x2{padding:20px 0}}@media (forced-colors: active){.x3{border:1px solid transparent;box-sizing:border-box}}.x5::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x6{border:1px solid ButtonBorder}}.x6::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x6::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Typography id="non-linear-slider" gutterBottom>
  Storage: {valueLabelFormat(calculateValue(value))}
</Typography>
<Slider
  value={value}
  min={5}
  step={1}
  max={30}
  scale={calculateValue}
  getAriaValueText={valueLabelFormat}
  valueLabelFormat={valueLabelFormat}
  onChange={handleChange}
  valueLabelDisplay="auto"
  aria-labelledby="non-linear-slider"
/>
```

:::details NonLinearSlider.tsx（コードの全体、50行）
```tsx:NonLinearSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

function valueLabelFormat(value: number) {
  const units = ['KB', 'MB', 'GB', 'TB'];

  let unitIndex = 0;
  let scaledValue = value;

  while (scaledValue >= 1024 && unitIndex < units.length - 1) {
    unitIndex += 1;
    scaledValue /= 1024;
  }

  return `${scaledValue} ${units[unitIndex]}`;
}

function calculateValue(value: number) {
  return 2 ** value;
}

export default function NonLinearSlider() {
  const [value, setValue] = React.useState<number>(10);

  const handleChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 250 }}>
      <Typography id="non-linear-slider" gutterBottom>
        Storage: {valueLabelFormat(calculateValue(value))}
      </Typography>
      <Slider
        value={value}
        min={5}
        step={1}
        max={30}
        scale={calculateValue}
        getAriaValueText={valueLabelFormat}
        valueLabelFormat={valueLabelFormat}
        onChange={handleChange}
        valueLabelDisplay="auto"
        aria-labelledby="non-linear-slider"
      />
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/）

このコンポーネントは、アクセシビリティに必要な作業の大半を引き受けます。ただし、次のことは確かめてください。

- それぞれのつまみに、分かりやすいラベルがある（`aria-label`、`aria-labelledby`、`getAriaLabel`のprop）。
- それぞれのつまみに、いまの値を表す分かりやすい文がある。値がラベルの意味と一致していれば不要です。名前は`getAriaValueText`か`aria-valuetext`のpropで変えられます。

# 評価（Rating）

評価は、ほかの人の意見や体験を知る手がかりになり、利用者が自分の評価を送れるようにもします。

:::message
【この本の注釈】このページの要点
- `value`には小数も渡せ、選べる最小の刻みは`precision`で決めます
- ホバーしている値は`onChangeActive`で受け取れ、ラベルの表示に使えます
- 内部はラジオグループで作られており、フォームの中で一意な`name`を渡します
- 英語以外のページでは、`getLabelText`に読み上げの文を作る関数を渡します
- jsdomでのテストでは`getBoundingClientRect()`が`0`を返すため、ホバーに頼らず`fireEvent`でクリックを再現します
:::
