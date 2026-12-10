---
title: "部品：Text Field・Textarea Autosize（2/8）複数行（Multiline）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 複数行（Multiline）

`multiline` propを付けると、テキストフィールドは[Textarea Autosize](https://mui.com/material-ui/react-textarea-autosize/)の要素に変わります。`rows` propを設定しない限り、テキストフィールドの高さは内容に合わせて動的に変わります。`minRows`と`maxRows`のpropsで、高さの範囲を決められます。

デモ「MultilineTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#multiline)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="false" for="outlined-multiline-flexible" id="outlined-multiline-flexible-label">Multiline</label><div class="MuiInputBase-formControl x3"><div aria-invalid="false" id="outlined-multiline-flexible" class="x4" style="height: 23px; overflow: hidden; white-space: pre-wrap; overflow-wrap: break-word;"></div><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Multiline</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="false" for="outlined-textarea" id="outlined-textarea-label">Multiline Placeholder</label><div class="MuiInputBase-formControl x3"><div aria-invalid="false" id="outlined-textarea" class="x4" style="height: 23px; overflow: hidden; white-space: pre-wrap; overflow-wrap: break-word;"></div><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Multiline Placeholder</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x7" data-shrink="true" for="outlined-multiline-static" id="outlined-multiline-static-label">Multiline</label><div class="MuiInputBase-formControl x3"><div aria-invalid="false" id="outlined-multiline-static" class="x4" style="height: 92px; white-space: pre-wrap; overflow: auto; overflow-wrap: break-word;">Default Value</div><fieldset aria-hidden="true" class="x5"><legend class="x8"><span>Multiline</span></legend></fieldset></div></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="false" for="filled-multiline-flexible" id="filled-multiline-flexible-label">Multiline</label><div class="MuiInputBase-formControl xa"><div aria-invalid="false" id="filled-multiline-flexible" class="xb" style="height: 23px; overflow: hidden; white-space: pre-wrap; overflow-wrap: break-word;"></div></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="false" for="filled-textarea" id="filled-textarea-label">Multiline Placeholder</label><div class="MuiInputBase-formControl xa"><div aria-invalid="false" id="filled-textarea" class="xb" style="height: 23px; overflow: hidden; white-space: pre-wrap; overflow-wrap: break-word;"></div></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xc" data-shrink="true" for="filled-multiline-static" id="filled-multiline-static-label">Multiline</label><div class="MuiInputBase-formControl xa"><div aria-invalid="false" id="filled-multiline-static" class="xb" style="height: 92px; white-space: pre-wrap; overflow: auto; overflow-wrap: break-word;">Default Value</div></div></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xd" data-shrink="false" for="standard-multiline-flexible" id="standard-multiline-flexible-label">Multiline</label><div class="MuiInputBase-formControl xe"><div aria-invalid="false" id="standard-multiline-flexible" class="xf" style="height: 23px; overflow: hidden; white-space: pre-wrap; overflow-wrap: break-word;"></div></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xd" data-shrink="false" for="standard-textarea" id="standard-textarea-label">Multiline Placeholder</label><div class="MuiInputBase-formControl xe"><div aria-invalid="false" id="standard-textarea" class="xf" style="height: 23px; overflow: hidden; white-space: pre-wrap; overflow-wrap: break-word;"></div></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xg" data-shrink="true" for="standard-multiline-static" id="standard-multiline-static-label">Multiline</label><div class="MuiInputBase-formControl xe"><div aria-invalid="false" id="standard-multiline-static" class="xf" style="height: 92px; white-space: pre-wrap; overflow: auto; overflow-wrap: break-word;">Default Value</div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xd,.x2,.x9,.xg,.x7,.xc{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x9{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px)}.xg,.x7,.xc{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x7{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xc{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xe,.x3,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;padding:4px 0 5px;position:relative}.x3{border-radius:var(--mui-shape-borderRadius);padding:16.5px 14px}.xa{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);padding:25px 12px 8px}.xf,.x4,.xb{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;height:auto;resize:none;padding:0;padding-top:0}.x4{padding:16.5px 14px;padding:0}.xb{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-top:0;padding-bottom:0;padding-left:0;padding-right:0}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6,.x8{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x8{max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTextField-root{margin:var(--mui-spacing);width:25ch}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x8>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xa::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xa::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xa::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xb::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xb::-webkit-input-placeholder{opacity:0!important}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xb:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xb:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}label+.xe,.MuiInputLabel-root+.xe{margin-top:16px}.xe::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xe::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xe::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xf::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xf:invalid{box-shadow:none}.xf::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xf::-webkit-input-placeholder{opacity:0!important}.xf:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

:::details MultilineTextFields.tsx（コード、83行）
```tsx:MultilineTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function MultilineTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-multiline-flexible"
          label="Multiline"
          multiline
          maxRows={4}
        />
        <TextField
          id="outlined-textarea"
          label="Multiline Placeholder"
          placeholder="Placeholder"
          multiline
        />
        <TextField
          id="outlined-multiline-static"
          label="Multiline"
          multiline
          rows={4}
          defaultValue="Default Value"
        />
      </div>
      <div>
        <TextField
          id="filled-multiline-flexible"
          label="Multiline"
          multiline
          maxRows={4}
          variant="filled"
        />
        <TextField
          id="filled-textarea"
          label="Multiline Placeholder"
          placeholder="Placeholder"
          multiline
          variant="filled"
        />
        <TextField
          id="filled-multiline-static"
          label="Multiline"
          multiline
          rows={4}
          defaultValue="Default Value"
          variant="filled"
        />
      </div>
      <div>
        <TextField
          id="standard-multiline-flexible"
          label="Multiline"
          multiline
          maxRows={4}
          variant="standard"
        />
        <TextField
          id="standard-textarea"
          label="Multiline Placeholder"
          placeholder="Placeholder"
          multiline
          variant="standard"
        />
        <TextField
          id="standard-multiline-static"
          label="Multiline"
          multiline
          rows={4}
          defaultValue="Default Value"
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::

## 選択式（Select）

`select` propを付けると、テキストフィールドは内部で[Select](https://mui.com/material-ui/react-select/)コンポーネントを使います。

デモ「SelectTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#select)）

```html-embed
<div class="mui-demo"><div class="x6" novalidate=""><div><div class="MuiTextField-root x7"><div class="MuiInputLabel-root MuiInputLabel-root xi" data-shrink="true" id="outlined-select-currency-label">Select</div><div class="MuiInputBase-root MuiInputBase-formControl x8"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="outlined-select-currency-label" aria-describedby="outlined-select-currency-helper-text" id="outlined-select-currency" class="MuiSelect-select x0">€</div><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xa"><legend class="xj"><span>Select</span></legend></fieldset></div><p class="xb" id="outlined-select-currency-helper-text">Please select your currency</p></div><div class="MuiTextField-root x7"><label class="MuiInputLabel-root MuiInputLabel-root xi" data-shrink="true" for="outlined-select-currency-native" id="outlined-select-currency-native-label">Native select</label><div class="MuiInputBase-root MuiInputBase-formControl x8"><span class="x1" aria-invalid="false" aria-describedby="outlined-select-currency-native-helper-text" id="outlined-select-currency-native" style="white-space: nowrap; align-items: center; overflow: hidden;">€</span><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xa"><legend class="xj"><span>Native select</span></legend></fieldset></div><p class="xb" id="outlined-select-currency-native-helper-text">Please select your currency</p></div></div><div><div class="MuiTextField-root x7"><div class="MuiInputLabel-root MuiInputLabel-root xk" data-shrink="true" id="filled-select-currency-label">Select</div><div class="MuiInputBase-root MuiInputBase-formControl xd"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="filled-select-currency-label" aria-describedby="filled-select-currency-helper-text" id="filled-select-currency" class="MuiSelect-select x2">€</div><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xb" id="filled-select-currency-helper-text">Please select your currency</p></div><div class="MuiTextField-root x7"><label class="MuiInputLabel-root MuiInputLabel-root xk" data-shrink="true" for="filled-select-currency-native" id="filled-select-currency-native-label">Native select</label><div class="MuiInputBase-root MuiInputBase-formControl xd"><span class="x3" aria-invalid="false" aria-describedby="filled-select-currency-native-helper-text" id="filled-select-currency-native" style="white-space: nowrap; align-items: center; overflow: hidden;">€</span><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xb" id="filled-select-currency-native-helper-text">Please select your currency</p></div></div><div><div class="MuiTextField-root x7"><div class="MuiInputLabel-root MuiInputLabel-root xl" data-shrink="true" id="standard-select-currency-label">Select</div><div class="MuiInputBase-root MuiInputBase-formControl xe"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="standard-select-currency-label" aria-describedby="standard-select-currency-helper-text" id="standard-select-currency" class="MuiSelect-select x4">€</div><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xg" id="standard-select-currency-helper-text">Please select your currency</p></div><div class="MuiTextField-root x7"><label class="MuiInputLabel-root MuiInputLabel-root xl" data-shrink="true" for="standard-select-currency-native" id="standard-select-currency-native-label">Native select</label><div class="MuiInputBase-root MuiInputBase-formControl xe"><span class="x5" aria-invalid="false" aria-describedby="standard-select-currency-native-helper-text" id="standard-select-currency-native" style="white-space: nowrap; align-items: center; overflow: hidden;">€</span><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xg" id="standard-select-currency-native-helper-text">Please select your currency</p></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x1){--_endAdornment:0px}.MuiInputBase-root:has(> .x1){--_caret:32px}.MuiInputBase-root:has(> .x1 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x2){--_endAdornment:0px}.MuiInputBase-root:has(> .x2){--_caret:32px}.MuiInputBase-root:has(> .x2 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x3){--_endAdornment:0px}.MuiInputBase-root:has(> .x3){--_caret:32px}.MuiInputBase-root:has(> .x3 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x4){--_endAdornment:0px}.MuiInputBase-root:has(> .x4){--_caret:24px}.MuiInputBase-root:has(> .x4 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x5){--_endAdornment:0px}.MuiInputBase-root:has(> .x5){--_caret:24px}.MuiInputBase-root:has(> .x5 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x7{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xe,.x8,.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x8{border-radius:var(--mui-shape-borderRadius)}.xd{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x0,.x1,.x4,.x5,.x2,.x3{-moz-appearance:none;-webkit-appearance:none;border-radius:0}.x0,.x1{border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x4,.x5,.x2,.x3{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x2,.x3{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.xf,.xh,.x9,.xc{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}.x9,.xc{right:7px}.xa{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xg,.xb,.xl,.xi,.xk{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xg,.xb{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.xb{margin-left:14px;margin-right:14px}.xl,.xi,.xk{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.xi{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xk{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xj{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6 .MuiTextField-root{margin:var(--mui-spacing);width:25ch}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x1[multiple]{height:auto}.x1:not([multiple]) option,.x1:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x1.x1.x1{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x1::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x1:invalid{box-shadow:none}.x1::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x1::-webkit-input-placeholder{opacity:0!important}.x1:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x1:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x1:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xd::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xd::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xd::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x2[multiple]{height:auto}.x2:not([multiple]) option,.x2:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x2.x2.x2{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x2.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x2::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x2:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x2:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x3[multiple]{height:auto}.x3:not([multiple]) option,.x3:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x3.x3.x3{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x3::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x3:invalid{box-shadow:none}.x3::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x3::-webkit-input-placeholder{opacity:0!important}.x3:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x3:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x3:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}label+.xe,.MuiInputLabel-root+.xe{margin-top:16px}.xe::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xe::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xe::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x4[multiple]{height:auto}.x4:not([multiple]) option,.x4:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x4.x4.x4{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x4.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5[multiple]{height:auto}.x5:not([multiple]) option,.x5:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x5.x5.x5{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x5::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xj>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

:::details SelectTextFields.tsx（コード、137行）
```tsx:SelectTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';

const currencies = [
  {
    value: 'USD',
    label: '$',
  },
  {
    value: 'EUR',
    label: '€',
  },
  {
    value: 'BTC',
    label: '฿',
  },
  {
    value: 'JPY',
    label: '¥',
  },
];

export default function SelectTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-select-currency"
          select
          label="Select"
          defaultValue="EUR"
          helperText="Please select your currency"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id="outlined-select-currency-native"
          select
          label="Native select"
          defaultValue="EUR"
          slotProps={{
            select: {
              native: true,
            },
          }}
          helperText="Please select your currency"
        >
          {currencies.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
      </div>
      <div>
        <TextField
          id="filled-select-currency"
          select
          label="Select"
          defaultValue="EUR"
          helperText="Please select your currency"
          variant="filled"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id="filled-select-currency-native"
          select
          label="Native select"
          defaultValue="EUR"
          slotProps={{
            select: {
              native: true,
            },
          }}
          helperText="Please select your currency"
          variant="filled"
        >
          {currencies.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
      </div>
      <div>
        <TextField
          id="standard-select-currency"
          select
          label="Select"
          defaultValue="EUR"
          helperText="Please select your currency"
          variant="standard"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id="standard-select-currency-native"
          select
          label="Native select"
          defaultValue="EUR"
          slotProps={{
            select: {
              native: true,
            },
          }}
          helperText="Please select your currency"
          variant="standard"
        >
          {currencies.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
      </div>
    </Box>
  );
}
```
:::

## アイコン（Icons）

テキストフィールドにアイコンを表示する方法はいくつかあります。

デモ「InputWithIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#icons)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="_r_1_-input">With a start adornment</label><div class="MuiInputBase-formControl x3"><div class="x4"><span aria-hidden="true">​</span><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6m0 14c-2.03 0-4.43-.82-6.14-2.88C7.55 15.8 9.68 15 12 15s4.45.8 6.14 2.12C16.43 19.18 14.03 20 12 20"></path></svg></div><span aria-invalid="false" id="_r_1_-input" class="x6" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span></div></div><div class="x7"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="_r_2_-input" id="_r_2_-input-label">TextField</label><div class="MuiInputBase-formControl x3"><div class="x4"><span aria-hidden="true">​</span><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6m0 14c-2.03 0-4.43-.82-6.14-2.88C7.55 15.8 9.68 15 12 15s4.45.8 6.14 2.12C16.43 19.18 14.03 20 12 20"></path></svg></div><span aria-invalid="false" id="_r_2_-input" class="x6" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span></div></div><div class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6m0 14c-2.03 0-4.43-.82-6.14-2.88C7.55 15.8 9.68 15 12 15s4.45.8 6.14 2.12C16.43 19.18 14.03 20 12 20"></path></svg><div class="x7"><label class="MuiInputLabel-root MuiInputLabel-root xa" data-shrink="false" for="_r_3_-input" id="_r_3_-input-label">With sx</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_3_-input" class="x6" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x7{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xa,.x2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x2{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x4,.x8{display:flex}.x4{max-height:2em;align-items:center;white-space:nowrap;color:var(--mui-palette-action-active);margin-right:8px}.x8{align-items:flex-end}.x5,.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x9{color:var(--mui-palette-action-active);margin-right:var(--mui-spacing);margin-top:calc(0.5 * var(--mui-spacing));margin-bottom:calc(0.5 * var(--mui-spacing))}.x6{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}label+.x3,.MuiInputLabel-root+.x3{margin-top:16px}.x3::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x3::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x3::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x6::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

```tsx:InputWithIcon.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import AccountCircle from '@mui/icons-material/AccountCircle';

export default function InputWithIcon() {
  const adornmentId = React.useId();
  const textFieldId = React.useId();
  const sxId = React.useId();
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <FormControl variant="standard">
        <InputLabel htmlFor={`${adornmentId}-input`}>
          With a start adornment
        </InputLabel>
        <Input
          id={`${adornmentId}-input`}
          startAdornment={
            <InputAdornment position="start">
              <AccountCircle />
            </InputAdornment>
          }
        />
      </FormControl>
      <TextField
        id={`${textFieldId}-input`}
        label="TextField"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircle />
              </InputAdornment>
            ),
          },
        }}
        variant="standard"
      />
      <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
        <AccountCircle sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
        <TextField id={`${sxId}-input`} label="With sx" variant="standard" />
      </Box>
    </Box>
  );
}
```
