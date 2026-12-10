---
title: "部品：Select・Number Field（4/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [NativeSelect API](https://mui.com/material-ui/api/native-select/)
- [Select API](https://mui.com/material-ui/api/select/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「FieldDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#outlined-field)）

```html-embed
<div class="mui-demo"><div class="x3"><div class="x4"><label class="x5" data-shrink="false" for="_r_1_">Number Field</label><div class="MuiInputBase-formControl x0"><span aria-describedby="_r_1_-helper-text" id="_r_1_" autocorrect="off" aria-roledescription="Number field" class="x6" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><div class="x7"><span class="x1" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path></svg></span><span class="x1" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xa"><legend class="xb"><span>Number Field</span></legend></fieldset></div><p class="xc" id="_r_1_-helper-text">Enter value between 10 and 40</p></div><div class="x4"><label class="xd" data-shrink="false" for="_r_5_">Number Field (Small)</label><div class="MuiInputBase-formControl x0"><span aria-describedby="_r_5_-helper-text" id="_r_5_" autocorrect="off" aria-roledescription="Number field" class="xe" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x2" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path></svg></span><span class="x2" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xa"><legend class="xb"><span>Number Field (Small)</span></legend></fieldset></div><p class="xh" id="_r_5_-helper-text">Enter value between 10 and 40</p></div><div class="x4"><label class="Mui-error xi" data-shrink="true" for="_r_9_">Number Field with Error</label><div class="Mui-error MuiInputBase-formControl x0"><span aria-describedby="_r_9_-helper-text" id="_r_9_" autocorrect="off" aria-roledescription="Number field" class="xe" style="overflow: hidden; white-space: nowrap;">100</span><div class="x7"><span class="Mui-disabled Mui-disabled x2" aria-label="Increase" data-disabled="" aria-disabled="true" aria-controls="base-ui-_r_a_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path></svg></span><span class="x2" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_a_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xa"><legend class="xj"><span>Number Field with Error</span></legend></fieldset></div><p class="Mui-error xh" id="_r_9_-helper-text">Enter value between 10 and 40</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:0px}.x1,.x2,.x4{display:inline-flex}.x1,.x2{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto}.x1{font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.x2{border-radius:50%;color:var(--mui-palette-action-active);padding:5px;font-size:1.125rem}.x4{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{display:grid;gap:calc(4 * var(--mui-spacing))}.x5,.xd,.xi,.xc,.xh{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5,.xd,.xi{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x5{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xd,.xi{transform:translate(0,17px) scale(1)}.xd{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xi{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xc,.xh{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.xc{margin-left:14px;margin-right:14px;margin-left:0}.xh{margin-top:4px;margin-left:14px;margin-right:14px;margin-left:0}.x6,.xe{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x6{padding:16.5px 14px;padding-right:0}.xe{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px;padding-right:0}.x7{display:flex;max-height:2em;align-items:center;white-space:nowrap;color:var(--mui-palette-action-active);margin-left:8px;flex-direction:column;max-height:unset;align-self:stretch;border-left:1px solid;border-color:var(--mui-palette-divider);margin-left:0}.x8,.x9,.xf,.xg{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x8,.x9{font-size:1.5rem}.x8{transform:translateY(2px)}.x9{transform:translateY(-2px)}.xf,.xg{font-size:1.25rem}.xf{transform:translateY(2px)}.xg{transform:translateY(-2px)}.xa{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xb,.xj{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xj{max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-disabled{color:var(--mui-palette-text-disabled)}.x5.Mui-error{color:var(--mui-palette-error-main)}.x0.Mui-disabled{color:var(--mui-palette-text-disabled)}.x0.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x0.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.x6::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x6:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x6:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x7 button{padding-top:0;padding-bottom:0;flex:1;border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.x1.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.xb>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xc.Mui-disabled{color:var(--mui-palette-text-disabled)}.xc.Mui-error{color:var(--mui-palette-error-main)}.xc:empty{margin-top:0}.xd.Mui-disabled{color:var(--mui-palette-text-disabled)}.xd.Mui-error{color:var(--mui-palette-error-main)}.xe::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xe:invalid{box-shadow:none}.xe::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xe::-webkit-input-placeholder{opacity:0!important}.xe.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xe:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xe:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x2.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.xh.Mui-disabled{color:var(--mui-palette-text-disabled)}.xh.Mui-error{color:var(--mui-palette-error-main)}.xh:empty{margin-top:0}.xi.Mui-disabled{color:var(--mui-palette-text-disabled)}.xi.Mui-error{color:var(--mui-palette-error-main)}.xj>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<NumberField label="Number Field" min={10} max={40} />
<NumberField label="Number Field (Small)" size="small" />
<NumberField
  label="Number Field with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details FieldDemo.tsx（コードの全体、20行）
```tsx:FieldDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberField from './components/NumberField';

export default function FieldDemo() {
  return (
    <Box sx={{ display: 'grid', gap: 4 }}>
      <NumberField label="Number Field" min={10} max={40} />
      <NumberField label="Number Field (Small)" size="small" />
      <NumberField
        label="Number Field with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## スピナーの入力欄（Spinner field）

スピナーの入力欄のコンポーネントでは、増やすボタンと減らすボタンを枠付きの入力欄の横に置きます。タッチの端末や、値の範囲が狭い場合に向いています。

デモ「SpinnerDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#spinner-field)）

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><span class="x6" role="presentation" style="touch-action: none; user-select: none;"><label class="x7" for="_r_1_">Number Spinner</label></span><div class="x8"><span class="MuiButton-root x0" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; text-align: center;" role="button"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13H5v-2h14z"></path></svg></span><div class="MuiInputBase-formControl xa"><span id="_r_1_" autocorrect="off" aria-roledescription="Number field" class="xb" style="overflow: hidden; white-space: nowrap; width: 30px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xc"><legend class="xd"><span aria-hidden="true">​</span></legend></fieldset></div><span class="MuiButton-root x1" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; text-align: center;" role="button"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div><div class="x5"><span class="x6" role="presentation" style="touch-action: none; user-select: none;"><label class="x7" for="_r_5_">Number Spinner (Small)</label></span><div class="x8"><span class="MuiButton-root x2" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; text-align: center;" role="button"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13H5v-2h14z"></path></svg></span><div class="MuiInputBase-formControl xa"><span id="_r_5_" autocorrect="off" aria-roledescription="Number field" class="xf" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xc"><legend class="xd"><span aria-hidden="true">​</span></legend></fieldset></div><span class="MuiButton-root x3" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; text-align: center;" role="button"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div><div class="x5"><span class="x6" role="presentation" style="touch-action: none; user-select: none;"><label class="Mui-error x7" for="_r_9_">Spinner with Error</label></span><div class="x8"><span class="MuiButton-root x2" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_a_" style="user-select: none; text-align: center;" role="button"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13H5v-2h14z"></path></svg></span><div class="Mui-error MuiInputBase-formControl xa"><span id="_r_9_" autocorrect="off" aria-roledescription="Number field" class="xf" style="overflow: hidden; white-space: nowrap;">100</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xc"><legend class="xd"><span aria-hidden="true">​</span></legend></fieldset></div><span class="Mui-disabled MuiButton-root x3" aria-label="Increase" data-disabled="" aria-disabled="true" aria-controls="base-ui-_r_a_" style="user-select: none; text-align: center;" role="button"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0,0,0,0.04);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255,255,255,0.08);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0,.x1,.x2,.x3{--variant-outlinedColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0,.x1{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border-top-left-radius:;border-bottom-left-radius:;padding:5px 15px;border-width:1px 0px 1px 1px;border-style:solid none solid solid;border-image:none;border-top-color:;border-bottom-color:;border-left-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);border-top-right-radius:0px;border-bottom-right-radius:0px;border-right-color:currentcolor}.x1{border-top-right-radius:;border-bottom-right-radius:;padding:5px 15px;border-width:1px 1px 1px 0px;border-style:solid solid solid none;border-image:none;border-top-color:;border-right-color:;border-bottom-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);border-top-left-radius:0px;border-bottom-left-radius:0px;border-left-color:currentcolor}.x2,.x3{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x2{border-top-left-radius:;border-bottom-left-radius:;border-width:1px 0px 1px 1px;border-style:solid none solid solid;border-image:none;border-top-color:;border-bottom-color:;border-left-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;border-top-right-radius:0px;border-bottom-right-radius:0px;border-right-color:currentcolor}.x3{border-top-right-radius:;border-bottom-right-radius:;border-width:1px 1px 1px 0px;border-style:solid solid solid none;border-image:none;border-top-color:;border-right-color:;border-bottom-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;border-top-left-radius:0px;border-bottom-left-radius:0px;border-left-color:currentcolor}.mui-demo{justify-content:center;padding:24px;display:flex}.x8,.x4{display:flex}.x4{flex-direction:column;gap:calc(4 * var(--mui-spacing));justify-content:center}.x5{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x6{width:max-content}.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:inline-block;font-size:0.875rem;color:var(--mui-palette-text-primary);font-weight:500;line-height:1.5;margin-bottom:calc(0.5 * var(--mui-spacing))}.x9,.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x9{font-size:1.5rem}.xe{font-size:1.25rem}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:0;border-radius:0;flex:1}.xb,.xf{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xb{padding:16.5px 14px;text-align:center}.xf{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px;text-align:center}.xc{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xd{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5 .MuiButton-root{border-color:var(--mui-palette-divider);min-width:0;background-color:var(--mui-palette-action-hover)}.x5 .MuiButton-root:not(.Mui-disabled){color:var(--mui-palette-text-primary)}.x7.Mui-disabled{color:var(--mui-palette-text-disabled)}.x7.Mui-error{color:var(--mui-palette-error-main)}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x0.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x0.Mui-disabled{border-right:0px}.xa.Mui-disabled{color:var(--mui-palette-text-disabled)}.xa.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.xa.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.xb::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xb::-webkit-input-placeholder{opacity:0!important}.xb.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xb:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xb:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x1.Mui-disabled{border-left:0px}.x2.Mui-disabled{color:var(--mui-palette-action-disabled)}.x2.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x2.Mui-disabled{border-right:0px}.xf::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xf:invalid{box-shadow:none}.xf::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xf::-webkit-input-placeholder{opacity:0!important}.xf.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xf:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xf:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xf:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x3.Mui-disabled{color:var(--mui-palette-action-disabled)}.x3.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x3.Mui-disabled{border-left:0px}</style>
```

```tsx
<NumberSpinner label="Number Spinner" min={10} max={40} />
<NumberSpinner label="Number Spinner (Small)" size="small" />
<NumberSpinner
  label="Spinner with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details SpinnerDemo.tsx（コードの全体、27行）
```tsx:SpinnerDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberSpinner from './components/NumberSpinner';

export default function SpinnerDemo() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        justifyContent: 'center',
      }}
    >
      <NumberSpinner label="Number Spinner" min={10} max={40} />
      <NumberSpinner label="Number Spinner (Small)" size="small" />
      <NumberSpinner
        label="Spinner with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## 単位と通貨（Units and currency）

上の2つの入力欄は、どちらも入力欄の末尾の装飾を増やすボタンと減らすボタンに使っているため、そのスロットを単位や通貨の記号には使えません。代わりに[`format`](https://base-ui.com/react/components/number-field#NumberFieldRoot-format) propを使ってください。このpropは[`Intl.NumberFormatOptions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options)を受け取り、Base UIの`NumberField.Root`へ渡されます。

```jsx
<NumberField label="Price" format={{ style: 'currency', currency: 'USD' }} />
```

## Base UIのAPI（Base UI API）

すべてのpropsの完全なリファレンスは、次のドキュメントを見てください。

- [`NumberField`](https://base-ui.com/react/components/number-field#api-reference)

# APIリファレンス

## NativeSelect API

ReactのNativeSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](https://mui.com/material-ui/react-select/)

### インポート（Import）
```jsx
import NativeSelect from '@mui/material/NativeSelect';
// or
import { NativeSelect } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`<Select native />`の代わりになるもので、バンドルの大きさがずっと小さく済みます。

### Props
[Input](https://mui.com/material-ui/api/input/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | selectに入れる選択肢の要素です。<option>要素を渡せます。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| input | element | <Input /> | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | select要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select#attributes)です。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLSelectElement>) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（string）で取り出せます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 入力の値です。DOMのAPIはこれを文字列に変換します。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、NativeSelectでも[Input](https://mui.com/material-ui/api/input/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiNativeSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | selectコンポーネントのerrorのクラスに適用される状態のクラスです。 |
| .MuiNativeSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconFilled | iconFilled | variant="filled"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconOutlined | iconOutlined | variant="outlined"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconStandard | iconStandard | variant="standard"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiNativeSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiNativeSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/NativeSelect/NativeSelect.js)を見ることを検討してください。

## Select API

ReactのSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](https://mui.com/material-ui/react-select/)

### インポート（Import）
```jsx
import Select from '@mui/material/Select';
// or
import { Select } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[OutlinedInput](https://mui.com/material-ui/api/outlined-input/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoWidth | bool | false | trueの場合、ポップオーバーの幅をメニューの中の項目に合わせて自動で決めます。そうでなければ、少なくともセレクトの入力欄の幅になります。 |
| children | node | \- | selectに入れる選択肢の要素です。nativeがfalseのときはMenuItemを、nativeがtrueのときはoptionを渡せます。⚠️nativeがfalseのとき、MenuItem要素は直接の子孫でなければなりません。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| defaultOpen | bool | false | trueの場合、コンポーネントを最初から開いた状態にします。コンポーネントの開閉の状態を制御しないとき（つまりopen propを指定しないとき）に使います。native propがfalse（既定）のときだけ使えます。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| displayEmpty | bool | false | trueの場合、何も選ばれていなくても値を表示します。意味のある値を表示するには、何も選ばれていないときに表示する値を返す関数をrenderValue propに渡せます。⚠️ このpropを使うときは、ラベルが空の表示値と重ならないようにしてください。ラベルは隠すか、縮んだ状態に固定してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| id | string | \- | ラッパー要素のid、またはnativeの場合はselect要素のidです。 |
| input | element | \- | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | input要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。nativeがtrueの場合は、select要素に適用されます。 |
| label | node | \- | [OutlinedInput#label](https://mui.com/material-ui/api/outlined-input/#props)を見てください。 |
| labelId | string | \- | 追加のラベルとして働く要素のIDです。Selectには、この追加のラベルと選択された値がラベルとして付きます。 |
| MenuProps | object | \- | [Menu](https://mui.com/material-ui/api/menu/)要素に適用されるpropsです。 |
| multiple | bool | false | trueの場合、valueは配列でなければならず、メニューで複数の項目を選べるようになります。 |
| native | bool | false | trueの場合、コンポーネントはネイティブのselect要素を使います。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: SelectChangeEvent<Value>, child?: object) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（any）で取り出せます。警告: ブラウザの自動入力で起きた場合を除き、これはchangeイベントではなく汎用のイベントです。child nativeがfalse（既定）のときに選ばれたReact要素です。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが閉じたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが開いたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| open | bool | \- | trueの場合、コンポーネントを表示します。native propがfalse（既定）のときだけ使えます。 |
| renderValue | func | \- | 選ばれた値をレンダーします。native propがfalse（既定）のときだけ使えます。シグネチャ:function(value: any) => ReactNodevalue: コンポーネントに渡された値です。 |
| SelectDisplayProps | object | \- | クリックできるdiv要素に適用されるpropsです。 |
| size | 'medium'\| 'small'\| string | \- | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | ''\| any | \- | 入力の値です。空の文字列を渡すと、どの選択肢も選択されません。使える選択肢をどれも選択したくない場合は、空の文字列''にしてください。値がオブジェクトの場合、選択されるには選択肢と参照として等しい必要があります。値がオブジェクトでない場合、選択されるには、その文字列表現が選択肢の文字列表現と一致する必要があります。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Selectでも[OutlinedInput](https://mui.com/material-ui/api/outlined-input/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | フォーカスがある場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-iconOpen | iconOpen | ポップアップが開いている場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Select/Select.js)を見ることを検討してください。
