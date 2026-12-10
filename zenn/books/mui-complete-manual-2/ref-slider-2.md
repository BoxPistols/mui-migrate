---
title: "部品：Slider・Rating（2/5）最小の間隔（Minimum distance）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Slider](https://mui.com/material-ui/react-slider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### 最小の間隔（Minimum distance）

`onChange`のイベントハンドラーで、値と値の最小の間隔を守らせられます。既定では、あるつまみをドラッグしている間にポインターが別のつまみに重なると、操作しているつまみが重なったほうに入れ替わります。この動きは`disableSwap`のpropで止められます。最小の間隔に達したときに範囲ごとずらしたい場合は、`onChange`の`activeThumb`の引数を使えます。

デモ「MinimumDistanceSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#minimum-distance)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 20%; width: 17%;"></span><span data-index="0" class="x5" style="left: 20%;"><span class="x4" aria-hidden="true"><span><span>20</span></span></span></span><span data-index="1" class="x5" style="left: 37%;"><span class="x4" aria-hidden="true"><span><span>37</span></span></span></span></span><span class="x1"><span class="x2"></span><span class="x3" style="left: 20%; width: 17%;"></span><span data-index="0" class="x5" style="left: 20%;"><span class="x4" aria-hidden="true"><span><span>20</span></span></span></span><span data-index="1" class="x5" style="left: 37%;"><span class="x4" aria-hidden="true"><span><span>37</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x4{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.x5{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}.x4::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.x5{border:1px solid ButtonBorder}}.x5::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x5::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  getAriaLabel={() => 'Minimum distance'}
  value={value1}
  onChange={handleChange1}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
  disableSwap
/>
<Slider
  getAriaLabel={() => 'Minimum distance shift'}
  value={value2}
  onChange={handleChange2}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
  disableSwap
/>
```

:::details MinimumDistanceSlider.tsx（コードの全体、58行）
```tsx:MinimumDistanceSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

const minDistance = 10;

export default function MinimumDistanceSlider() {
  const [value1, setValue1] = React.useState<number[]>([20, 37]);

  const handleChange1 = (event: Event, newValue: number[], activeThumb: number) => {
    if (activeThumb === 0) {
      setValue1([Math.min(newValue[0], value1[1] - minDistance), value1[1]]);
    } else {
      setValue1([value1[0], Math.max(newValue[1], value1[0] + minDistance)]);
    }
  };

  const [value2, setValue2] = React.useState<number[]>([20, 37]);

  const handleChange2 = (event: Event, newValue: number[], activeThumb: number) => {
    if (newValue[1] - newValue[0] < minDistance) {
      if (activeThumb === 0) {
        const clamped = Math.min(newValue[0], 100 - minDistance);
        setValue2([clamped, clamped + minDistance]);
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setValue2([clamped - minDistance, clamped]);
      }
    } else {
      setValue2(newValue);
    }
  };

  return (
    <Box sx={{ width: 300 }}>
      <Slider
        getAriaLabel={() => 'Minimum distance'}
        value={value1}
        onChange={handleChange1}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
        disableSwap
      />
      <Slider
        getAriaLabel={() => 'Minimum distance shift'}
        value={value2}
        onChange={handleChange2}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
        disableSwap
      />
    </Box>
  );
}
```
:::

## 入力欄つきのスライダー（Slider with input field）

この例では、入力欄で離散の値を設定できます。

デモ「InputSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#slider-with-input-field)）

```html-embed
<div class="mui-demo"><div class="x1"><p class="x2" id="input-slider">Volume</p><div class="x0"><div class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77"></path></svg></div><div class="x5"><span class="x6"><span class="x7"></span><span class="x8" style="left: 0%; width: 30%;"></span><span data-index="0" class="x9" style="left: 30%;"></span></span></div><div class="x3"><div class="xa"><span aria-labelledby="input-slider" class="xb" style="overflow: hidden; white-space: nowrap;">30</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.x0{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);align-items:center}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:250px}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.x3{min-width:0;box-sizing:border-box}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.x6{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x7,.x8{display:block;position:absolute;border-radius:inherit}.x7{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x8{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x9{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;width:42px}.xb{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x6{padding:20px 0}}@media (forced-colors: active){.x7{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x9{border:1px solid ButtonBorder}}.x9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xa::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xa::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xa::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xb::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

:::details InputSlider.tsx（コード、67行）
```tsx:InputSlider.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';
import MuiInput from '@mui/material/Input';
import VolumeUp from '@mui/icons-material/VolumeUp';

const Input = styled(MuiInput)`
  width: 42px;
`;

export default function InputSlider() {
  const [value, setValue] = React.useState(30);

  const handleSliderChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const handleBlur = () => {
    if (value < 0) {
      setValue(0);
    } else if (value > 100) {
      setValue(100);
    }
  };

  return (
    <Box sx={{ width: 250 }}>
      <Typography id="input-slider" gutterBottom>
        Volume
      </Typography>
      <Grid container spacing={2} sx={{ alignItems: 'center' }}>
        <Grid>
          <VolumeUp />
        </Grid>
        <Grid size="grow">
          <Slider
            value={typeof value === 'number' ? value : 0}
            onChange={handleSliderChange}
            aria-labelledby="input-slider"
          />
        </Grid>
        <Grid>
          <Input
            value={value}
            size="small"
            onChange={handleInputChange}
            onBlur={handleBlur}
            inputProps={{
              step: 10,
              min: 0,
              max: 100,
              type: 'number',
              'aria-labelledby': 'input-slider',
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## 色（Color）

デモ「ColorSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#color)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="x4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-secondary-main);height:4px;width:100%;padding:13px 0}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}.x4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  aria-label="Temperature"
  defaultValue={30}
  getAriaValueText={valuetext}
  color="secondary"
/>
```

:::details ColorSlider.tsx（コードの全体、19行）
```tsx:ColorSlider.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function ColorSlider() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Temperature"
        defaultValue={30}
        getAriaValueText={valuetext}
        color="secondary"
      />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#customization)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1">iOS</p><span class="x2"><span class="MuiSlider-rail x3"></span><span class="MuiSlider-track x4" style="left: 0%; width: 60%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb x6" style="left: 60%;"><span class="MuiSlider-valueLabelOpen MuiSlider-valueLabel x5" aria-hidden="true"><span><span>60</span></span></span></span></span><div class="x7"></div><p class="x1">pretto.fr</p><span class="x8"><span class="MuiSlider-rail x3"></span><span class="MuiSlider-track x4" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb x6" style="left: 20%;"><span class="MuiSlider-valueLabel x5" aria-hidden="true"><span><span>20</span></span></span></span></span><div class="x7"></div><p class="x1">Tooltip value label</p><span class="x9"><span class="MuiSlider-rail x3"></span><span class="MuiSlider-track x4" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb x6" style="left: 20%;"></span></span><div class="x7"></div><p class="x1">Airbnb</p><span class="xa"><span class="MuiSlider-rail x3"></span><span class="MuiSlider-track x4" style="left: 20%; width: 20%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb x6" style="left: 20%;"><span class="airbnb-bar"></span><span class="airbnb-bar"></span><span class="airbnb-bar"></span></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb x6" style="left: 40%;"><span class="airbnb-bar"></span><span class="airbnb-bar"></span><span class="airbnb-bar"></span></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:320px}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.x9,.x2,.x8,.xa{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x2{color:#007bff;height:5px;padding:15px 0}.x8{color:#52af77;height:8px}.xa{color:#3a8589;height:3px;padding:13px 0}.x3,.x4{display:block;position:absolute;border-radius:inherit}.x3{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x4{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x5{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.x6{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x7{margin:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x2{padding:20px 0}}.x2 .MuiSlider-thumb{height:20px;width:20px;background-color:#fff;box-shadow:0 0 2px 0px rgba(0,0,0,0.1)}.x2 .MuiSlider-thumb:before{box-shadow:0px 0px 1px 0px rgba(0,0,0,0.2),0px 0px 0px 0px rgba(0,0,0,0.14),0px 0px 1px 0px rgba(0,0,0,0.12)}.x2 .MuiSlider-valueLabel{font-size:12px;font-weight:normal;top:-6px;background-color:unset;color:rgba(0,0,0,0.87)}.x2 .MuiSlider-valueLabel::before{display:none}.x2 .MuiSlider-valueLabel *{background:transparent;color:#000}.x2 .MuiSlider-track{border:none;height:5px}.x2 .MuiSlider-rail{opacity:0.5;box-shadow:inset 0px 0px 4px -2px #000;background-color:#d0d0d0}@media (forced-colors: active){.x3{border:1px solid transparent;box-sizing:border-box}}.x5::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.x5.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}@media (forced-colors: active){.x6{border:1px solid ButtonBorder}}.x6::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x6::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}@media (pointer: coarse){.x8{padding:20px 0}}.x8 .MuiSlider-track{border:none}.x8 .MuiSlider-thumb{height:24px;width:24px;background-color:#fff;border:2px solid currentColor}.x8 .MuiSlider-thumb::before{display:none}.x8 .MuiSlider-valueLabel{line-height:1.2;font-size:12px;background:unset;padding:0;width:32px;height:32px;border-radius:50% 50% 50% 0;background-color:#52af77;transform-origin:bottom left;transform:translate(50%,-100%) rotate(-45deg) scale(0)}.x8 .MuiSlider-valueLabel::before{display:none}.x8 .MuiSlider-valueLabel.MuiSlider-valueLabelOpen{transform:translate(50%,-100%) rotate(-45deg) scale(1)}.x8 .MuiSlider-valueLabel>*{transform:rotate(45deg)}@media (pointer: coarse){.x9{padding:20px 0}}@media (pointer: coarse){.xa{padding:20px 0}}.xa .MuiSlider-thumb{height:27px;width:27px;background-color:#fff;border:1px solid currentColor}.xa .MuiSlider-thumb .airbnb-bar{height:9px;width:1px;background-color:currentColor;margin-left:1px;margin-right:1px}.xa .MuiSlider-track{height:3px}.xa .MuiSlider-rail{color:#d8d8d8;opacity:1;height:3px}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}</style>
```

:::details CustomizedSlider.tsx（コード、192行）
```tsx:CustomizedSlider.tsx
import * as React from 'react';
import type { SliderValueLabelProps } from '@mui/material/Slider';
import Slider, { SliderThumb } from '@mui/material/Slider';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';

function ValueLabelComponent(props: SliderValueLabelProps) {
  const { children, value } = props;

  return (
    <Tooltip enterTouchDelay={0} placement="top" title={value}>
      {children}
    </Tooltip>
  );
}

const iOSBoxShadow =
  '0 3px 1px rgba(0,0,0,0.1),0 4px 8px rgba(0,0,0,0.13),0 0 0 1px rgba(0,0,0,0.02)';

const IOSSlider = styled(Slider)(({ theme }) => ({
  color: '#007bff',
  height: 5,
  padding: '15px 0',
  '& .MuiSlider-thumb': {
    height: 20,
    width: 20,
    backgroundColor: '#fff',
    boxShadow: '0 0 2px 0px rgba(0, 0, 0, 0.1)',
    '&:focus, &:hover, &.Mui-active': {
      boxShadow: '0px 0px 3px 1px rgba(0, 0, 0, 0.1)',
      // Reset on touch devices, it doesn't add specificity
      '@media (hover: none)': {
        boxShadow: iOSBoxShadow,
      },
    },
    '&:before': {
      boxShadow:
        '0px 0px 1px 0px rgba(0,0,0,0.2), 0px 0px 0px 0px rgba(0,0,0,0.14), 0px 0px 1px 0px rgba(0,0,0,0.12)',
    },
  },
  '& .MuiSlider-valueLabel': {
    fontSize: 12,
    fontWeight: 'normal',
    top: -6,
    backgroundColor: 'unset',
    color: theme.palette.text.primary,
    '&::before': {
      display: 'none',
    },
    '& *': {
      background: 'transparent',
      color: '#000',
      ...theme.applyStyles('dark', {
        color: '#fff',
      }),
    },
  },
  '& .MuiSlider-track': {
    border: 'none',
    height: 5,
  },
  '& .MuiSlider-rail': {
    opacity: 0.5,
    boxShadow: 'inset 0px 0px 4px -2px #000',
    backgroundColor: '#d0d0d0',
  },
  ...theme.applyStyles('dark', {
    color: '#0a84ff',
  }),
}));

const PrettoSlider = styled(Slider)({
  color: '#52af77',
  height: 8,
  '& .MuiSlider-track': {
    border: 'none',
  },
  '& .MuiSlider-thumb': {
    height: 24,
    width: 24,
    backgroundColor: '#fff',
    border: '2px solid currentColor',
    '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
      boxShadow: 'inherit',
    },
    '&::before': {
      display: 'none',
    },
  },
  '& .MuiSlider-valueLabel': {
    lineHeight: 1.2,
    fontSize: 12,
    background: 'unset',
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: '50% 50% 50% 0',
    backgroundColor: '#52af77',
    transformOrigin: 'bottom left',
    transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
    '&::before': { display: 'none' },
    '&.MuiSlider-valueLabelOpen': {
      transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
    },
    '& > *': {
      transform: 'rotate(45deg)',
    },
  },
});

const AirbnbSlider = styled(Slider)(({ theme }) => ({
  color: '#3a8589',
  height: 3,
  padding: '13px 0',
  '& .MuiSlider-thumb': {
    height: 27,
    width: 27,
    backgroundColor: '#fff',
    border: '1px solid currentColor',
    '&:hover': {
      boxShadow: '0 0 0 8px rgba(58, 133, 137, 0.16)',
    },
    '& .airbnb-bar': {
      height: 9,
      width: 1,
      backgroundColor: 'currentColor',
      marginLeft: 1,
      marginRight: 1,
    },
  },
  '& .MuiSlider-track': {
    height: 3,
  },
  '& .MuiSlider-rail': {
    color: '#d8d8d8',
    opacity: 1,
    height: 3,
    ...theme.applyStyles('dark', {
      color: '#bfbfbf',
      opacity: undefined,
    }),
  },
}));

interface AirbnbThumbComponentProps extends React.HTMLAttributes<unknown> {}

function AirbnbThumbComponent(props: AirbnbThumbComponentProps) {
  const { children, ...other } = props;
  return (
    <SliderThumb {...other}>
      {children}
      <span className="airbnb-bar" />
      <span className="airbnb-bar" />
      <span className="airbnb-bar" />
    </SliderThumb>
  );
}

export default function CustomizedSlider() {
  return (
    <Box sx={{ width: 320 }}>
      <Typography gutterBottom>iOS</Typography>
      <IOSSlider aria-label="ios slider" defaultValue={60} valueLabelDisplay="on" />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>pretto.fr</Typography>
      <PrettoSlider
        valueLabelDisplay="auto"
        aria-label="pretto slider"
        defaultValue={20}
      />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>Tooltip value label</Typography>
      <Slider
        valueLabelDisplay="auto"
        slots={{
          valueLabel: ValueLabelComponent,
        }}
        aria-label="custom thumb label"
        defaultValue={20}
      />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>Airbnb</Typography>
      <AirbnbSlider
        slots={{ thumb: AirbnbThumbComponent }}
        getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
        defaultValue={[20, 40]}
      />
    </Box>
  );
}
```
:::

### 音楽プレーヤー（Music player）

デモ「MusicPlayerSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#music-player)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><div class="x3"><div class="x4"><img alt="can't win - Chilling Sunday" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="x5"><span class="x6">Jun Pulse</span><p class="x7"><b>คนเก่าเขาทำไว้ดี (Can't win)</b></p><p class="x8">Chilling Sunday — คนเก่าเขาทำไว้ดี</p></div></div><span class="x9"><span class="MuiSlider-rail xa"></span><span class="MuiSlider-track xb" style="left: 0%; width: 16%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb xc" style="left: 16%;"></span></span><div class="xd"><p class="xe">0:32</p><p class="xe">-2:48</p></div><div class="xf"><span class="x0" aria-label="previous song" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 16.07V7.93c0-.81-.91-1.28-1.58-.82l-5.77 4.07c-.56.4-.56 1.24 0 1.63l5.77 4.07c.67.47 1.58 0 1.58-.81m1.66-3.25 5.77 4.07c.66.47 1.58-.01 1.58-.82V7.93c0-.81-.91-1.28-1.58-.82l-5.77 4.07c-.57.4-.57 1.24 0 1.64"></path></svg></span><span class="x0" aria-label="pause" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 19c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2s-2 .9-2 2v10c0 1.1.9 2 2 2m6-12v10c0 1.1.9 2 2 2s2-.9 2-2V7c0-1.1-.9-2-2-2s-2 .9-2 2"></path></svg></span><span class="x0" aria-label="next song" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="m5.58 16.89 5.77-4.07c.56-.4.56-1.24 0-1.63L5.58 7.11C4.91 6.65 4 7.12 4 7.93v8.14c0 .81.91 1.28 1.58.82M13 7.93v8.14c0 .81.91 1.28 1.58.82l5.77-4.07c.56-.4.56-1.24 0-1.63l-5.77-4.07c-.67-.47-1.58 0-1.58.81"></path></svg></span></div><div class="xi"><svg class="xj" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M5 10v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71V6.41c0-.89-1.08-1.34-1.71-.71L9 9H6c-.55 0-1 .45-1 1"></path></svg><span class="xk"><span class="MuiSlider-rail xa"></span><span class="MuiSlider-track xl" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb xm" style="left: 30%;"></span></span><svg class="xj" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71V6.41c0-.89-1.08-1.34-1.71-.71L7 9H4c-.55 0-1 .45-1 1m13.5 2c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M14 4.45v.2c0 .38.25.71.6.85C17.18 6.53 19 9.06 19 12s-1.82 5.47-4.4 6.5c-.36.14-.6.47-.6.85v.2c0 .63.63 1.07 1.21.85C18.6 19.11 21 15.84 21 12s-2.4-7.11-5.79-8.4c-.58-.23-1.21.22-1.21.85"></path></svg></div></div><div class="xn"></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:100%;overflow:hidden;position:relative;padding:calc(3 * var(--mui-spacing))}.x2{padding:16px;border-radius:16px;width:343px;max-width:100%;margin:auto;position:relative;z-index:1;background-color:rgba(255,255,255,0.4);backdrop-filter:blur(40px)}.x3,.xd,.xf,.xi{display:flex}.x3,.xd,.xf{align-items:center}.xd{justify-content:space-between;margin-top:calc(-2 * var(--mui-spacing))}.xf{justify-content:center;margin-top:calc(-1 * var(--mui-spacing))}.xi{flex-direction:row;align-items:center;margin-bottom:var(--mui-spacing);padding-left:var(--mui-spacing);padding-right:var(--mui-spacing)}.x4{width:100px;height:100px;object-fit:cover;overflow:hidden;flex-shrink:0;border-radius:8px;background-color:rgba(0,0,0,0.08)}.x5{margin-left:calc(1.5 * var(--mui-spacing));min-width:0}.x6,.x7,.x8,.xe{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x6{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-text-secondary);font-weight:500}.x7,.x8,.xe{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7,.x8{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.x8{letter-spacing:-0.25px}.xe{font-size:0.75rem;opacity:0.38;font-weight:500;letter-spacing:0.2px}.x9,.xk{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x9{height:2px;color:rgba(0,0,0,0.87);height:4px}.xk{color:rgba(0,0,0,0.87)}.xa,.xb,.xl{display:block;position:absolute;border-radius:inherit}.xa{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.xb,.xl{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.xc,.xm,.xn{position:absolute}.xc,.xm{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center}.xc{width:12px;height:12px;top:50%;transform:translate(-50%,-50%)}.xm{top:50%;transform:translate(-50%,-50%)}.xn{width:100%;height:100%;top:0;left:0;overflow:hidden;background:linear-gradient(rgb(255,38,142) 0%,rgb(255,105,79) 100%)}.xg,.xj,.xh{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xg{font-size:2.1875rem}.xj,.xh{font-size:1.5rem}.xh{font-size:3rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x2{background-color:rgba(0,0,0,0.6)}.x4>img{width:100%}@media (pointer: coarse){.x9{padding:20px 0}}.x9 .MuiSlider-thumb{width:8px;height:8px}.x9 .MuiSlider-thumb::before{box-shadow:0 2px 12px 0 rgba(0,0,0,0.4)}.x9 .MuiSlider-rail{opacity:0.28}*:where([data-theme="dark"]) .x9{color:#fff}@media (forced-colors: active){.xa{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: none){.xb{border:none}}@media (forced-colors: active){.xc{border:1px solid ButtonBorder}}.xc::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xc::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xc::before{box-shadow:none}.xf svg{color:#000}*:where([data-theme="dark"]) .xf svg{color:#fff}.xi>:not(style):not(style){margin:0}.xi>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.xi>svg{color:rgba(0,0,0,0.4)}*:where([data-theme="dark"]) .xi>svg{color:rgba(255,255,255,0.4)}@media (pointer: coarse){.xk{padding:20px 0}}.xk .MuiSlider-track{border:none}.xk .MuiSlider-thumb{width:24px;height:24px;background-color:#fff}.xk .MuiSlider-thumb::before{box-shadow:0 4px 8px rgba(0,0,0,0.4)}*:where([data-theme="dark"]) .xk{color:#fff}@media (forced-colors: active){.xm{border:1px solid ButtonBorder}}.xm::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xm::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xn::before{content:"";width:140%;height:140%;position:absolute;top:-40%;right:-50%;background:radial-gradient(at center center,rgb(62,79,249) 0%,rgba(62,79,249,0) 64%)}.xn::after{content:"";width:140%;height:140%;position:absolute;bottom:-50%;left:-30%;background:radial-gradient(at center center,rgb(247,237,225) 0%,rgba(247,237,225,0) 70%);transform:rotate(30deg)}</style>
```

コードは241行あるので載せていません。[MusicPlayerSlider.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/slider/MusicPlayerSlider.tsx)

## 縦のスライダー（Vertical sliders）

`orientation`のpropを`"vertical"`にすると、縦のスライダーになります。つまみは、横ではなく縦の動きに合わせて動きます。
