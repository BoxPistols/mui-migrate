---
title: "部品：Text Field・Textarea Autosize（5/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ComposedTextField」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#components)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="_r_1_-input">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_1_-input" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Composed TextField</span></div></div><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="_r_2_-input">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="_r_2_-helper-text" id="_r_2_-input" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Composed TextField</span></div><p class="x5" id="_r_2_-helper-text">Some important helper text</p></div><div class="x1"><label class="MuiInputLabel-root Mui-disabled MuiInputLabel-root x2" data-shrink="true" for="_r_3_-input">Name</label><div class="Mui-disabled MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_3_-input" class="Mui-disabled x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Composed TextField</span></div><p class="Mui-disabled x5">Disabled</p></div><div class="x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root x2" data-shrink="true" for="_r_4_-input">Name</label><div class="Mui-error MuiInputBase-formControl x3"><span aria-invalid="true" aria-describedby="_r_4_-error-text" id="_r_4_-input" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Composed TextField</span></div><p class="Mui-error x5" id="_r_4_-error-text">Error</p></div><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x6" data-shrink="true" for="_r_5_-input">Name</label><div class="MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_5_-input" class="x8" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Composed TextField</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x9"><legend class="xa"><span>Name</span></legend></fieldset></div></div><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root xb" data-shrink="true" for="_r_6_-input">Name</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_6_-input" class="xd" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Composed TextField</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-FilledInput-disabledBg:rgba(0,0,0,0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-FilledInput-disabledBg:rgba(255,255,255,0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2,.x6,.xb,.x5{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2,.x6,.xb{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x6{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xb{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.x5{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.x3,.x7,.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x7{border-radius:var(--mui-shape-borderRadius)}.xc{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x4,.x8,.xd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x8{padding:16.5px 14px}.xd{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x9{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xa{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}.x2.Mui-disabled{color:var(--mui-palette-text-disabled)}.x2.Mui-error{color:var(--mui-palette-error-main)}.x3.Mui-disabled{color:var(--mui-palette-text-disabled)}label+.x3,.MuiInputLabel-root+.x3{margin-top:16px}.x3::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x3.Mui-error::before,.x3.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.x3::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x3.Mui-disabled:before{border-bottom-style:dotted}.x3::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5.Mui-disabled{color:var(--mui-palette-text-disabled)}.x5.Mui-error{color:var(--mui-palette-error-main)}.x6.Mui-disabled{color:var(--mui-palette-text-disabled)}.x6.Mui-error{color:var(--mui-palette-error-main)}.x7.Mui-disabled{color:var(--mui-palette-text-disabled)}.x7.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x7.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.x8::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x8:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xa>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xb.Mui-disabled{color:var(--mui-palette-text-disabled)}.xb.Mui-error{color:var(--mui-palette-error-main)}.xc.Mui-disabled{color:var(--mui-palette-text-disabled)}.xc.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.xc::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xc.Mui-error::before,.xc.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.xc::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xc.Mui-disabled:before{border-bottom-style:dotted}.xc::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xd:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

:::details ComposedTextField.tsx（コード、67行）
```tsx:ComposedTextField.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import FilledInput from '@mui/material/FilledInput';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

export default function ComposedTextField() {
  const simpleId = React.useId();
  const helperId = React.useId();
  const disabledId = React.useId();
  const errorId = React.useId();
  const outlinedId = React.useId();
  const filledId = React.useId();
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1 } }}
      noValidate
      autoComplete="off"
    >
      <FormControl variant="standard">
        <InputLabel htmlFor={`${simpleId}-input`}>Name</InputLabel>
        <Input id={`${simpleId}-input`} defaultValue="Composed TextField" />
      </FormControl>
      <FormControl variant="standard">
        <InputLabel htmlFor={`${helperId}-input`}>Name</InputLabel>
        <Input
          id={`${helperId}-input`}
          defaultValue="Composed TextField"
          aria-describedby={`${helperId}-helper-text`}
        />
        <FormHelperText id={`${helperId}-helper-text`}>
          Some important helper text
        </FormHelperText>
      </FormControl>
      <FormControl disabled variant="standard">
        <InputLabel htmlFor={`${disabledId}-input`}>Name</InputLabel>
        <Input id={`${disabledId}-input`} defaultValue="Composed TextField" />
        <FormHelperText>Disabled</FormHelperText>
      </FormControl>
      <FormControl error variant="standard">
        <InputLabel htmlFor={`${errorId}-input`}>Name</InputLabel>
        <Input
          id={`${errorId}-input`}
          defaultValue="Composed TextField"
          aria-describedby={`${errorId}-error-text`}
        />
        <FormHelperText id={`${errorId}-error-text`}>Error</FormHelperText>
      </FormControl>
      <FormControl>
        <InputLabel htmlFor={`${outlinedId}-input`}>Name</InputLabel>
        <OutlinedInput
          id={`${outlinedId}-input`}
          defaultValue="Composed TextField"
          label="Name"
        />
      </FormControl>
      <FormControl variant="filled">
        <InputLabel htmlFor={`${filledId}-input`}>Name</InputLabel>
        <FilledInput id={`${filledId}-input`} defaultValue="Composed TextField" />
      </FormControl>
    </Box>
  );
}
```
:::

## 入力欄（Inputs）

デモ「Inputs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#inputs)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div class="x1"><span aria-label="description" class="x2" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Hello world</span></div><div class="x1"><span aria-label="description" class="x2" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"><span style="opacity: 0.42;">Placeholder</span></span></div><div class="Mui-disabled x1"><span aria-label="description" class="Mui-disabled x2" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Disabled</span></div><div class="Mui-error x1"><span aria-invalid="true" aria-label="description" class="x2" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Error</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x2{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}.x1.Mui-disabled{color:var(--mui-palette-text-disabled)}.x1::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x1.Mui-error::before,.x1.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.x1::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x1.Mui-disabled:before{border-bottom-style:dotted}.x1::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x2::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}.x2.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

```tsx
<Input defaultValue="Hello world" inputProps={ariaLabel} />
<Input placeholder="Placeholder" inputProps={ariaLabel} />
<Input disabled defaultValue="Disabled" inputProps={ariaLabel} />
<Input defaultValue="Error" error inputProps={ariaLabel} />
```

:::details Inputs.tsx（コードの全体、20行）
```tsx:Inputs.tsx
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';

const ariaLabel = { 'aria-label': 'description' };

export default function Inputs() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1 } }}
      noValidate
      autoComplete="off"
    >
      <Input defaultValue="Hello world" inputProps={ariaLabel} />
      <Input placeholder="Placeholder" inputProps={ariaLabel} />
      <Input disabled defaultValue="Disabled" inputProps={ariaLabel} />
      <Input defaultValue="Error" error inputProps={ariaLabel} />
    </Box>
  );
}
```
:::

## 色（Color）

`color` propは、フォーカスしたときのテキストフィールドの強調色を変えます。

デモ「ColorTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#color)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div class="x1"><label class="MuiInputLabel-root Mui-focused MuiInputLabel-root x2" data-shrink="true" for="_r_1_" id="_r_1_-label">Outlined secondary</label><div class="Mui-focused MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_1_" class="x4" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Outlined secondary</span></legend></fieldset></div></div><div class="x1"><label class="MuiInputLabel-root Mui-focused MuiInputLabel-root x7" data-shrink="true" for="_r_2_" id="_r_2_-label">Filled success</label><div class="Mui-focused MuiInputBase-formControl x8"><span aria-invalid="false" id="_r_2_" class="x9" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="x1"><label class="MuiInputLabel-root Mui-focused MuiInputLabel-root xa" data-shrink="true" for="_r_3_" id="_r_3_-label">Standard warning</label><div class="Mui-focused MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_3_" class="xc" style="overflow: hidden; white-space: nowrap;"></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-secondary-main:#9c27b0;--mui-palette-warning-main:#ed6c02;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-secondary-main:#ce93d8;--mui-palette-warning-main:#ffa726;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xa,.x2,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x7{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xb,.x3,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x3{border-radius:var(--mui-shape-borderRadius)}.x8{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xc,.x4,.x9{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x4{padding:16.5px 14px}.x9{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing);width:25ch}.x2.Mui-focused{color:var(--mui-palette-secondary-main)}.x3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.x3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-secondary-main)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x7.Mui-focused{color:var(--mui-palette-success-main)}.x8.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.x8::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x8.Mui-focused:after{transform:scaleX(1) translateX(0)}.x8::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x8::after{border-bottom:2px solid var(--mui-palette-success-main)}.x9::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x9:invalid{box-shadow:none}.x9::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x9::-webkit-input-placeholder{opacity:0!important}.x9:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x9:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x9:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xa.Mui-focused{color:var(--mui-palette-warning-main)}label+.xb,.MuiInputLabel-root+.xb{margin-top:16px}.xb::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xb.Mui-focused:after{transform:scaleX(1) translateX(0)}.xb::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xb::after{border-bottom:2px solid var(--mui-palette-warning-main)}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

```tsx
<TextField label="Outlined secondary" color="secondary" focused />
<TextField label="Filled success" variant="filled" color="success" focused />
<TextField
  label="Standard warning"
  variant="standard"
  color="warning"
  focused
/>
```

:::details ColorTextFields.tsx（コードの全体、22行）
```tsx:ColorTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function ColorTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField label="Outlined secondary" color="secondary" focused />
      <TextField label="Filled success" variant="filled" color="success" focused />
      <TextField
        label="Standard warning"
        variant="standard"
        color="warning"
        focused
      />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例をいくつか示します。カスタマイズについては、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)で詳しく説明しています。

### styled APIを使う（Using the styled API）

デモ「CustomizedInputsStyled」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#using-the-styled-api)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div class="x1"><label class="x2" data-shrink="true" for="_r_1_-input">Bootstrap</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_1_-input" class="MuiInputBase-input x4" style="overflow: hidden; white-space: nowrap; width: 175px; max-width: 100%;">react-bootstrap</span></div></div><div class="x5" style="margin-top: 11px;"><label class="x6" data-shrink="true" for="_r_2_-input" id="_r_2_-input-label">Reddit</label><div class="MuiFilledInput-root MuiInputBase-formControl x7"><span aria-invalid="false" id="_r_2_-input" class="MuiInputBase-input x8" style="overflow: hidden; white-space: nowrap;">react-reddit</span></div></div><div class="x9"><label class="xa" data-shrink="false" for="_r_3_-input" id="_r_3_-input-label">Custom CSS</label><div class="MuiOutlinedInput-root MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_3_-input" class="MuiInputBase-input xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Custom CSS</span></legend></fieldset></div></div><div class="xf"><label class="xg" data-shrink="true" for="_r_4_-input" id="_r_4_-input-label">CSS validation style<span aria-hidden="true"> *</span></label><div class="MuiOutlinedInput-root MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_4_-input" class="MuiInputBase-input xc" style="overflow: hidden; white-space: nowrap;">Success</span><fieldset aria-hidden="true" class="xd"><legend class="xh"><span>CSS validation style *</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:grid;gap:calc(2 * var(--mui-spacing))}.x1,.x5,.x9,.xf{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2,.x6,.xg,.xa{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x2,.x6,.xg{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x6{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xg{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xa{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x3,.x7,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center}.x7,.xb{position:relative}.x7{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xb{border-radius:var(--mui-shape-borderRadius)}.x4,.x8,.xc{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x8{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.xc{padding:16.5px 14px}.xd{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xe,.xh{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xh{max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x0{grid-template-columns:1fr 1fr}}label+.x3{margin-top:calc(3 * var(--mui-spacing))}.x3 .MuiInputBase-input{border-radius:4px;position:relative;background-color:#F3F6F9;border:1px solid;border-color:#E0E3E7;font-size:16px;width:auto;padding:10px 12px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"}*:where([data-theme="dark"]) .x3 .MuiInputBase-input{background-color:#1A2027;border-color:#2D3843}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5 .MuiFilledInput-root{overflow:hidden;border-radius:4px;border:1px solid;background-color:#F3F6F9;border-color:#E0E3E7}*:where([data-theme="dark"]) .x5 .MuiFilledInput-root{background-color:#1A2027;border-color:#2D3843}.x8::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x8:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x9 .MuiOutlinedInput-root fieldset{border-color:#E0E3E7}*:where([data-theme="dark"]) .x9 .MuiOutlinedInput-root fieldset{border-color:#6F7E8C}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xc:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xe>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xf input:valid+fieldset{border-color:var(--mui-palette-divider);border-width:1px}.xf input:invalid+fieldset{border-color:var(--mui-palette-error-main);border-width:1px}.xh>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

:::details CustomizedInputsStyled.tsx（コード、169行）
```tsx:CustomizedInputsStyled.tsx
import * as React from 'react';
import { alpha, styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import type { TextFieldProps } from '@mui/material/TextField';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import type { OutlinedInputProps } from '@mui/material/OutlinedInput';

const CssTextField = styled(TextField)(({ theme }) => ({
  '& label.Mui-focused': {
    color: '#A0AAB4',
  },
  '& .MuiInput-underline:after': {
    borderBottomColor: '#B2BAC2',
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: '#E0E3E7',
    },
    '&:hover fieldset': {
      borderColor: '#B2BAC2',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#6F7E8C',
    },
  },
  ...theme.applyStyles('dark', {
    '& label.Mui-focused': {
      color: '#E0E3E7',
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: '#6F7E8C',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#E0E3E7',
      },
    },
  }),
}));

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3),
  },
  '& .MuiInputBase-input': {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: '#F3F6F9',
    border: '1px solid',
    borderColor: '#E0E3E7',
    fontSize: 16,
    width: 'auto',
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow',
    ]),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
      borderColor: '#2D3843',
    }),
  },
}));

const RedditTextField = styled((props: TextFieldProps) => (
  <TextField
    slotProps={{
      input: { disableUnderline: true } as Partial<OutlinedInputProps>,
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiFilledInput-root': {
    overflow: 'hidden',
    borderRadius: 4,
    border: '1px solid',
    backgroundColor: '#F3F6F9',
    borderColor: '#E0E3E7',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow',
    ]),
    '&:hover': {
      backgroundColor: 'transparent',
    },
    '&.Mui-focused': {
      backgroundColor: 'transparent',
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
      borderColor: theme.palette.primary.main,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
      borderColor: '#2D3843',
    }),
  },
}));

const ValidationTextField = styled(TextField)(({ theme }) => ({
  '& input:valid + fieldset': {
    borderColor: (theme.vars ?? theme).palette.divider,
    borderWidth: 1,
  },
  '& input:invalid + fieldset': {
    borderColor: (theme.vars ?? theme).palette.error.main,
    borderWidth: 1,
  },
  '& input:valid:focus + fieldset': {
    borderLeftWidth: 4,
    padding: '4px !important', // override inline-style
  },
}));

export default function CustomizedInputsStyled() {
  const bootstrapId = React.useId();
  const redditId = React.useId();
  const cssId = React.useId();
  const validationId = React.useId();
  return (
    <Box
      component="form"
      noValidate
      sx={{ display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, gap: 2 }}
    >
      <FormControl variant="standard">
        <InputLabel shrink htmlFor={`${bootstrapId}-input`}>
          Bootstrap
        </InputLabel>
        <BootstrapInput defaultValue="react-bootstrap" id={`${bootstrapId}-input`} />
      </FormControl>
      <RedditTextField
        label="Reddit"
        defaultValue="react-reddit"
        id={`${redditId}-input`}
        variant="filled"
        style={{ marginTop: 11 }}
      />
      <CssTextField label="Custom CSS" id={`${cssId}-input`} />
      <ValidationTextField
        label="CSS validation style"
        required
        variant="outlined"
        defaultValue="Success"
        id={`${validationId}-input`}
      />
    </Box>
  );
}
```
:::
