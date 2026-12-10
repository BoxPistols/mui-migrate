---
title: "部品：Text Field・Textarea Autosize（4/8）大きさ（Sizes）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 大きさ（Sizes）

小さめの入力欄にしたいときは、`size` propを使います。

デモ「TextFieldSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#sizes)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="outlined-size-small" id="outlined-size-small-label">Size</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-size-small" class="x4" style="overflow: hidden; white-space: nowrap;">Small</span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Size</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x7" data-shrink="true" for="outlined-size-normal" id="outlined-size-normal-label">Size</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-size-normal" class="x8" style="overflow: hidden; white-space: nowrap;">Normal</span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Size</span></legend></fieldset></div></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="true" for="filled-size-small" id="filled-size-small-label">Size</label><div class="MuiInputBase-formControl xa"><span aria-invalid="false" id="filled-size-small" class="xb" style="overflow: hidden; white-space: nowrap;">Small</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xc" data-shrink="true" for="filled-size-normal" id="filled-size-normal-label">Size</label><div class="MuiInputBase-formControl xa"><span aria-invalid="false" id="filled-size-normal" class="xd" style="overflow: hidden; white-space: nowrap;">Normal</span></div></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xe" data-shrink="true" for="standard-size-small" id="standard-size-small-label">Size</label><div class="MuiInputBase-formControl xf"><span aria-invalid="false" id="standard-size-small" class="xg" style="overflow: hidden; white-space: nowrap;">Small</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xh" data-shrink="true" for="standard-size-normal" id="standard-size-normal-label">Size</label><div class="MuiInputBase-formControl xf"><span aria-invalid="false" id="standard-size-normal" class="xi" style="overflow: hidden; white-space: nowrap;">Normal</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xe,.x2,.x9,.xh,.x7,.xc{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xe,.x2,.x9{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x9{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,13px) scale(1);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px);transform:translate(12px,4px) scale(0.75)}.xh,.x7,.xc{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x7{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xc{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xf,.x3,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x3{border-radius:var(--mui-shape-borderRadius)}.xa{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xi,.xg,.x4,.xb,.x8,.xd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xg,.x4,.xb{padding-top:1px}.x4{padding:16.5px 14px;padding:8.5px 14px}.xb{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-top:21px;padding-bottom:4px}.x8{padding:16.5px 14px}.xd{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTextField-root{margin:var(--mui-spacing);width:25ch}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x8::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x8:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xa::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xa::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xa::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xb::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xb::-webkit-input-placeholder{opacity:0!important}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xb:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xb:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xd:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}label+.xf,.MuiInputLabel-root+.xf{margin-top:16px}.xf::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xf::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xf::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xg::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xg:invalid{box-shadow:none}.xg::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xg::-webkit-input-placeholder{opacity:0!important}.xg:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xi::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xi:invalid{box-shadow:none}.xi::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xi::-webkit-input-placeholder{opacity:0!important}.xi:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

:::details TextFieldSizes.tsx（コード、53行）
```tsx:TextFieldSizes.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function TextFieldSizes() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          label="Size"
          id="outlined-size-small"
          defaultValue="Small"
          size="small"
        />
        <TextField label="Size" id="outlined-size-normal" defaultValue="Normal" />
      </div>
      <div>
        <TextField
          label="Size"
          id="filled-size-small"
          defaultValue="Small"
          variant="filled"
          size="small"
        />
        <TextField
          label="Size"
          id="filled-size-normal"
          defaultValue="Normal"
          variant="filled"
        />
      </div>
      <div>
        <TextField
          label="Size"
          id="standard-size-small"
          defaultValue="Small"
          size="small"
          variant="standard"
        />
        <TextField
          label="Size"
          id="standard-size-normal"
          defaultValue="Normal"
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::

`filled`バリアントの入力欄は、ラベルを入力欄の外にレンダーすると、高さをさらに小さくできます。

デモ「TextFieldHiddenLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#sizes)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div class="x1"><div class="MuiInputBase-formControl x2"><span aria-invalid="false" id="filled-hidden-label-small" class="x3" style="overflow: hidden; white-space: nowrap;">Small</span></div></div><div class="x1"><div class="MuiInputBase-formControl x2"><span aria-invalid="false" id="filled-hidden-label-normal" class="x4" style="overflow: hidden; white-space: nowrap;">Normal</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:25ch}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x3,.x4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x3{padding-top:1px;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-top:21px;padding-bottom:4px;padding-top:16px;padding-bottom:17px;padding-top:8px;padding-bottom:9px}.x4{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-top:16px;padding-bottom:17px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x2::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x2::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x3::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x3:invalid{box-shadow:none}.x3::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x3::-webkit-input-placeholder{opacity:0!important}.x3:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x3:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x3:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

```tsx
<TextField
  hiddenLabel
  id="filled-hidden-label-small"
  defaultValue="Small"
  variant="filled"
  size="small"
/>
<TextField
  hiddenLabel
  id="filled-hidden-label-normal"
  defaultValue="Normal"
  variant="filled"
/>
```

:::details TextFieldHiddenLabel.tsx（コードの全体、28行）
```tsx:TextFieldHiddenLabel.tsx
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

export default function TextFieldHiddenLabel() {
  return (
    <Stack
      component="form"
      sx={{ width: '25ch' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField
        hiddenLabel
        id="filled-hidden-label-small"
        defaultValue="Small"
        variant="filled"
        size="small"
      />
      <TextField
        hiddenLabel
        id="filled-hidden-label-normal"
        defaultValue="Normal"
        variant="filled"
      />
    </Stack>
  );
}
```
:::

## 余白（Margin）

`margin` propで、テキストフィールドの上下の余白を変えられます。`none`（既定）では`FormControl`に余白を付けず、`dense`と`normal`では付けます。

デモ「LayoutTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#margin)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"></div><div class="MuiTextField-root x2"><label class="x3" data-shrink="false" for="margin-none" id="margin-none-label">margin="none"</label><div class="MuiInputBase-formControl x4"><span aria-invalid="false" id="margin-none" class="x5" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x6"><legend class="x7"><span>margin="none"</span></legend></fieldset></div></div><div class="x1"></div><div class="MuiTextField-root x8"><label class="x3" data-shrink="false" for="margin-dense" id="margin-dense-label">margin="dense"</label><div class="MuiInputBase-formControl x4"><span aria-invalid="false" id="margin-dense" class="x5" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x6"><legend class="x7"><span>margin="dense"</span></legend></fieldset></div></div><div class="x1"></div><div class="MuiTextField-root x9"><label class="x3" data-shrink="false" for="margin-normal" id="margin-normal-label">margin="normal"</label><div class="MuiInputBase-formControl x4"><span aria-invalid="false" id="margin-normal" class="x5" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x6"><legend class="x7"><span>margin="normal"</span></legend></fieldset></div></div><div class="x1"></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column}.x1{height:20px;background-color:rgba(255,0,0,0.1)}.x2,.x8,.x9{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x8{margin-top:8px;margin-bottom:4px}.x9{margin-top:16px;margin-bottom:8px}.x3{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x6{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x7{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTextField-root{width:25ch}*:where([data-theme="dark"]) .x1{background-color:rgb(255 132 132 / 25%)}.x5::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x5:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x7>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<RedBar />
<TextField label={'margin="none"'} id="margin-none" />
<RedBar />
<TextField label={'margin="dense"'} id="margin-dense" margin="dense" />
<RedBar />
<TextField label={'margin="normal"'} id="margin-normal" margin="normal" />
<RedBar />
```

:::details LayoutTextFields.tsx（コードの全体、36行）
```tsx:LayoutTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

function RedBar() {
  return (
    <Box
      sx={(theme) => ({
        height: 20,
        backgroundColor: 'rgba(255, 0, 0, 0.1)',
        ...theme.applyStyles('dark', {
          backgroundColor: 'rgb(255 132 132 / 25%)',
        }),
      })}
    />
  );
}

export default function LayoutTextFields() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        '& .MuiTextField-root': { width: '25ch' },
      }}
    >
      <RedBar />
      <TextField label={'margin="none"'} id="margin-none" />
      <RedBar />
      <TextField label={'margin="dense"'} id="margin-dense" margin="dense" />
      <RedBar />
      <TextField label={'margin="normal"'} id="margin-normal" margin="normal" />
      <RedBar />
    </Box>
  );
}
```
:::

## 幅いっぱい（Full width）

`fullWidth`を使うと、入力欄をコンテナの幅いっぱいに広げられます。

デモ「FullWidthTextField」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#full-width)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="x2" data-shrink="false" for="fullWidth" id="fullWidth-label">fullWidth</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="fullWidth" class="x4" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>fullWidth</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:500px;max-width:100%}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}.x4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<TextField fullWidth label="fullWidth" id="fullWidth" />
```

:::details FullWidthTextField.tsx（コードの全体、10行）
```tsx:FullWidthTextField.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function FullWidthTextField() {
  return (
    <Box sx={{ width: 500, maxWidth: '100%' }}>
      <TextField fullWidth label="fullWidth" id="fullWidth" />
    </Box>
  );
}
```
:::

## 非制御と制御（Uncontrolled vs. Controlled）

このコンポーネントは、制御された使い方も、非制御の使い方もできます。

:::message

- 親がpropsで管理するコンポーネントは「制御された」コンポーネントです。
- 自身のローカルな状態で管理するコンポーネントは「非制御の」コンポーネントです。

制御されたコンポーネントと非制御のコンポーネントについては、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)で詳しく説明されています。
:::

デモ「StateTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#uncontrolled-vs-controlled)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div class="x1"><label class="x2" data-shrink="true" for="outlined-controlled" id="outlined-controlled-label">Controlled</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-controlled" class="x4" style="overflow: hidden; white-space: nowrap;">Cat in the Hat</span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Controlled</span></legend></fieldset></div></div><div class="x1"><label class="x2" data-shrink="true" for="outlined-uncontrolled" id="outlined-uncontrolled-label">Uncontrolled</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-uncontrolled" class="x4" style="overflow: hidden; white-space: nowrap;">foo</span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Uncontrolled</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing);width:25ch}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<TextField
  id="outlined-controlled"
  label="Controlled"
  value={name}
  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  }}
/>
<TextField
  id="outlined-uncontrolled"
  label="Uncontrolled"
  defaultValue="foo"
/>
```

:::details StateTextFields.tsx（コードの全体、30行）
```tsx:StateTextFields.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function StateTextFields() {
  const [name, setName] = React.useState('Cat in the Hat');

  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField
        id="outlined-controlled"
        label="Controlled"
        value={name}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setName(event.target.value);
        }}
      />
      <TextField
        id="outlined-uncontrolled"
        label="Uncontrolled"
        defaultValue="foo"
      />
    </Box>
  );
}
```
:::

## コンポーネント（Components）

`TextField`は、より小さなコンポーネント（[`FormControl`](https://mui.com/material-ui/api/form-control/)、[`Input`](https://mui.com/material-ui/api/input/)、[`FilledInput`](https://mui.com/material-ui/api/filled-input/)、[`InputLabel`](https://mui.com/material-ui/api/input-label/)、[`OutlinedInput`](https://mui.com/material-ui/api/outlined-input/)、[`FormHelperText`](https://mui.com/material-ui/api/form-helper-text/)）から組み立てられています。これらを直接使うと、フォームの入力欄を大きくカスタマイズできます。

`TextField`コンポーネントに、HTMLのinput要素のいくつかのネイティブの属性が無いことに気づいたかもしれません。これは意図したものです。このコンポーネントは、よく使われる属性を扱います。それ以外は、次のデモのように、中にあるコンポーネントを利用者が使います。それでも、決まりきった記述を避けたいときは、`slotProps.htmlInput`（と`slotProps.input`、`slotProps.inputLabel`）を使えます。
