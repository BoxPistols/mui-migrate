---
title: "部品：Text Field・Textarea Autosize（1/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# テキストフィールド（Text Field）

テキストフィールドを使うと、利用者は文字を入力し、編集できます。

テキストフィールドは、利用者がUIに文字を入力するためのものです。通常はフォームやダイアログの中に置かれます。

:::message
【この本の注釈】このページの要点
- `TextField`は、ラベル・入力欄・補助テキストをまとめたフォームの部品で、`outlined`（既定）・`filled`・`standard`の3つのバリアントがあります
- 中の`<input>`要素に属性を渡すときは`slotProps.htmlInput`を使い、`slotProps.input`（Inputコンポーネント）と区別します
- `multiline`で複数行、`select`で選択式になり、`InputAdornment`で前後に文字やアイコンを置けます
- 細かく組み立てたいときは、`FormControl`・`InputLabel`・`Input`・`FormHelperText`などの小さなコンポーネントを直接使います
:::

:::message
【この本の注釈】補足：この本でのラベルの扱い
- このページの見本は、公式のデモを既定のテーマで描いたものです。ラベルは枠の中から浮き上がります
- この本が勧めるのは、ラベルを入力欄の外の上に置く形です。空の欄と値の入った欄でラベルの場所と大きさが変わらず、`placeholder`が空の欄でも見えます
- 理由、得るものと失うもの、テーマの設定は、「MUIリセット：入力欄のラベルを枠の外に置く」の章（4冊め）にあります
:::

## 基本のTextField（Basic TextField）

ラッパーである`TextField`コンポーネントは、ラベル、入力欄、補助テキストを含む、完結したフォームの部品です。outlined（既定）、filled、standardの3つのバリアントがあります。

デモ「BasicTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#basic-textfield)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="false" for="outlined-basic" id="outlined-basic-label">Outlined</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-basic" class="x4" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="x5"><legend class="x6"><span>Outlined</span></legend></fieldset></div></div><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x7" data-shrink="false" for="filled-basic" id="filled-basic-label">Filled</label><div class="MuiInputBase-formControl x8"><span aria-invalid="false" id="filled-basic" class="x9" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root xa" data-shrink="false" for="standard-basic" id="standard-basic-label">Standard</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="standard-basic" class="xc" style="overflow: hidden; white-space: nowrap;"></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xa,.x2,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x7{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px)}.xb,.x3,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x3{border-radius:var(--mui-shape-borderRadius)}.x8{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xc,.x4,.x9{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x4{padding:16.5px 14px}.x9{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing);width:25ch}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x8::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x8::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x8::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x9::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x9:invalid{box-shadow:none}.x9::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x9::-webkit-input-placeholder{opacity:0!important}.x9:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x9:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x9:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}label+.xb,.MuiInputLabel-root+.xb{margin-top:16px}.xb::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xb::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xb::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

```tsx
<TextField id="outlined-basic" label="Outlined" variant="outlined" />
<TextField id="filled-basic" label="Filled" variant="filled" />
<TextField id="standard-basic" label="Standard" variant="standard" />
```

:::details BasicTextFields.tsx（コードの全体、17行）
```tsx:BasicTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function BasicTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label="Outlined" variant="outlined" />
      <TextField id="filled-basic" label="Filled" variant="filled" />
      <TextField id="standard-basic" label="Standard" variant="standard" />
    </Box>
  );
}
```
:::

:::message
テキストフィールドのstandardバリアントは、[Material Designのガイドライン](https://m2.material.io/)には載らなくなりました（[理由はこの記事で説明されています](https://medium.com/google-design/the-evolution-of-material-designs-text-fields-603688b3fe03)）。ただし、Material UIは今後もこのバリアントに対応します。
:::

## フォームのprops（Form props）

`required`、`disabled`、`type`など、フォームの標準の属性に対応しています。また、入力欄の文脈（入力した内容がどう使われるかなど）を伝えるための`helperText`にも対応しています。

デモ「FormPropsTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#form-props)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="outlined-required" id="outlined-required-label">Required<span aria-hidden="true"> *</span></label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-required" class="x4" style="overflow: hidden; white-space: nowrap;">Hello World</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Required *</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-disabled MuiInputLabel-root x2" data-shrink="true" for="outlined-disabled" id="outlined-disabled-label">Disabled</label><div class="Mui-disabled MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-disabled" class="Mui-disabled x4" style="overflow: hidden; white-space: nowrap;">Hello World</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Disabled</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x7" data-shrink="false" for="outlined-password-input" id="outlined-password-input-label">Password</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-password-input" class="x4" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x8"><span>Password</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="outlined-read-only-input" id="outlined-read-only-input-label">Read Only</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-read-only-input" class="x4" style="overflow: hidden; white-space: nowrap;">Hello World</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Read Only</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x7" data-shrink="false" for="outlined-search" id="outlined-search-label">Search field</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="outlined-search" class="x9" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x8"><span>Search field</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="outlined-helperText" id="outlined-helperText-label">Helper text</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="outlined-helperText-helper-text" id="outlined-helperText" class="x4" style="overflow: hidden; white-space: nowrap;">Default Value</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Helper text</span></legend></fieldset></div><p class="xa" id="outlined-helperText-helper-text">Some important text</p></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xb" data-shrink="true" for="filled-required" id="filled-required-label">Required<span aria-hidden="true"> *</span></label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="filled-required" class="xd" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-disabled MuiInputLabel-root xb" data-shrink="true" for="filled-disabled" id="filled-disabled-label">Disabled</label><div class="Mui-disabled MuiInputBase-formControl xc"><span aria-invalid="false" id="filled-disabled" class="Mui-disabled xd" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xe" data-shrink="false" for="filled-password-input" id="filled-password-input-label">Password</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="filled-password-input" class="xd" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xb" data-shrink="true" for="filled-read-only-input" id="filled-read-only-input-label">Read Only</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="filled-read-only-input" class="xd" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xe" data-shrink="false" for="filled-search" id="filled-search-label">Search field</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="filled-search" class="xf" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xb" data-shrink="true" for="filled-helperText" id="filled-helperText-label">Helper text</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" aria-describedby="filled-helperText-helper-text" id="filled-helperText" class="xd" style="overflow: hidden; white-space: nowrap;">Default Value</span></div><p class="xa" id="filled-helperText-helper-text">Some important text</p></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xg" data-shrink="true" for="standard-required" id="standard-required-label">Required<span aria-hidden="true"> *</span></label><div class="MuiInputBase-formControl xh"><span aria-invalid="false" id="standard-required" class="xi" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-disabled MuiInputLabel-root xg" data-shrink="true" for="standard-disabled" id="standard-disabled-label">Disabled</label><div class="Mui-disabled MuiInputBase-formControl xh"><span aria-invalid="false" id="standard-disabled" class="Mui-disabled xi" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xj" data-shrink="false" for="standard-password-input" id="standard-password-input-label">Password</label><div class="MuiInputBase-formControl xh"><span aria-invalid="false" id="standard-password-input" class="xi" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xg" data-shrink="true" for="standard-read-only-input" id="standard-read-only-input-label">Read Only</label><div class="MuiInputBase-formControl xh"><span aria-invalid="false" id="standard-read-only-input" class="xi" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xj" data-shrink="false" for="standard-search" id="standard-search-label">Search field</label><div class="MuiInputBase-formControl xh"><span aria-invalid="false" id="standard-search" class="xk" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root MuiInputLabel-root xg" data-shrink="true" for="standard-helperText" id="standard-helperText-label">Helper text</label><div class="MuiInputBase-formControl xh"><span aria-invalid="false" aria-describedby="standard-helperText-helper-text" id="standard-helperText" class="xi" style="overflow: hidden; white-space: nowrap;">Default Value</span></div><p class="xl" id="standard-helperText-helper-text">Some important text</p></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-FilledInput-disabledBg:rgba(0,0,0,0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-FilledInput-disabledBg:rgba(255,255,255,0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xj,.xg,.x2,.xb,.x7,.xe,.xl,.xa{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xj,.xg,.x2,.xb,.x7,.xe{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xg,.x2,.xb{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xb{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.x7{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xe{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px)}.xl,.xa{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.xa{margin-left:14px;margin-right:14px}.xh,.x3,.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x3{border-radius:var(--mui-shape-borderRadius)}.xc{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xi,.x4,.xk,.x9,.xf,.xd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x4{padding:16.5px 14px}.xk,.x9,.xf{-moz-appearance:textfield}.x9{padding:16.5px 14px}.xf{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.xd{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x8,.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x6{max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTextField-root{margin:var(--mui-spacing);width:25ch}.x2.Mui-disabled{color:var(--mui-palette-text-disabled)}.x3.Mui-disabled{color:var(--mui-palette-text-disabled)}.x3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x7.Mui-disabled{color:var(--mui-palette-text-disabled)}.x8>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x9::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x9:invalid{box-shadow:none}.x9::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x9::-webkit-input-placeholder{opacity:0!important}.x9.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x9:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x9:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x9:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xa.Mui-disabled{color:var(--mui-palette-text-disabled)}.xb.Mui-disabled{color:var(--mui-palette-text-disabled)}.xc.Mui-disabled{color:var(--mui-palette-text-disabled)}.xc.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.xc::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xc::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xc.Mui-disabled:before{border-bottom-style:dotted}.xc::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xd:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xe.Mui-disabled{color:var(--mui-palette-text-disabled)}.xf::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xf:invalid{box-shadow:none}.xf::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xf::-webkit-input-placeholder{opacity:0!important}.xf.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xf:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xf:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xf:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xg.Mui-disabled{color:var(--mui-palette-text-disabled)}.xh.Mui-disabled{color:var(--mui-palette-text-disabled)}label+.xh,.MuiInputLabel-root+.xh{margin-top:16px}.xh::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xh::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xh.Mui-disabled:before{border-bottom-style:dotted}.xh::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xi::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xi:invalid{box-shadow:none}.xi::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xi::-webkit-input-placeholder{opacity:0!important}.xi.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xi:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xj.Mui-disabled{color:var(--mui-palette-text-disabled)}.xk::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xk:invalid{box-shadow:none}.xk::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xk::-webkit-input-placeholder{opacity:0!important}.xk.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.xk:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xl.Mui-disabled{color:var(--mui-palette-text-disabled)}</style>
```

:::details FormPropsTextFields.tsx（コード、145行）
```tsx:FormPropsTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function FormPropsTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          id="outlined-required"
          label="Required"
          defaultValue="Hello World"
        />
        <TextField
          disabled
          id="outlined-disabled"
          label="Disabled"
          defaultValue="Hello World"
        />
        <TextField
          id="outlined-password-input"
          label="Password"
          type="password"
          autoComplete="current-password"
        />
        <TextField
          id="outlined-read-only-input"
          label="Read Only"
          defaultValue="Hello World"
          slotProps={{
            input: {
              readOnly: true,
            },
          }}
        />
        <TextField id="outlined-search" label="Search field" type="search" />
        <TextField
          id="outlined-helperText"
          label="Helper text"
          defaultValue="Default Value"
          helperText="Some important text"
        />
      </div>
      <div>
        <TextField
          required
          id="filled-required"
          label="Required"
          defaultValue="Hello World"
          variant="filled"
        />
        <TextField
          disabled
          id="filled-disabled"
          label="Disabled"
          defaultValue="Hello World"
          variant="filled"
        />
        <TextField
          id="filled-password-input"
          label="Password"
          type="password"
          autoComplete="current-password"
          variant="filled"
        />
        <TextField
          id="filled-read-only-input"
          label="Read Only"
          defaultValue="Hello World"
          variant="filled"
          slotProps={{
            input: {
              readOnly: true,
            },
          }}
        />
        <TextField
          id="filled-search"
          label="Search field"
          type="search"
          variant="filled"
        />
        <TextField
          id="filled-helperText"
          label="Helper text"
          defaultValue="Default Value"
          helperText="Some important text"
          variant="filled"
        />
      </div>
      <div>
        <TextField
          required
          id="standard-required"
          label="Required"
          defaultValue="Hello World"
          variant="standard"
        />
        <TextField
          disabled
          id="standard-disabled"
          label="Disabled"
          defaultValue="Hello World"
          variant="standard"
        />
        <TextField
          id="standard-password-input"
          label="Password"
          type="password"
          autoComplete="current-password"
          variant="standard"
        />
        <TextField
          id="standard-read-only-input"
          label="Read Only"
          defaultValue="Hello World"
          variant="standard"
          slotProps={{
            input: {
              readOnly: true,
            },
          }}
        />
        <TextField
          id="standard-search"
          label="Search field"
          type="search"
          variant="standard"
        />
        <TextField
          id="standard-helperText"
          label="Helper text"
          defaultValue="Default Value"
          helperText="Some important text"
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::

## HTMLのinput要素を制御する（Controlling the HTML input）

中にある`<input>`要素に属性を渡すには、`slotProps.htmlInput`を使います。

```jsx
<TextField slotProps={{ htmlInput: { 'data-testid': '…' } }} />
```

レンダーされるHTMLのinput要素は次のようになります。

```html
<input
  aria-invalid="false"
  class="MuiInputBase-input MuiOutlinedInput-input"
  type="text"
  data-testid="…"
/>
```

:::message alert
`slotProps.htmlInput`と`slotProps.input`は別のものです。`slotProps.input`は、指定した`variant` propに応じてレンダーされるReactの`<Input />`コンポーネントを指します。`slotProps.htmlInput`は、バリアントにかかわらず、そのInputコンポーネントの中にレンダーされるHTMLの`<input>`要素を指します。
:::

## 入力値の検証（Validation）

`error` propで見た目のエラーの状態を切り替え、エラーの内容を説明する`helperText`のメッセージと組み合わせます。

デモ「ValidationTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#validation)）

```html-embed
<div class="mui-demo"><div class="x0" novalidate=""><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root x2" data-shrink="true" for="outlined-error" id="outlined-error-label">Error</label><div class="Mui-error MuiInputBase-formControl x3"><span aria-invalid="true" id="outlined-error" class="x4" style="overflow: hidden; white-space: nowrap;">Hello World</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Error</span></legend></fieldset></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root x2" data-shrink="true" for="outlined-error-helper-text" id="outlined-error-helper-text-label">Error</label><div class="Mui-error MuiInputBase-formControl x3"><span aria-invalid="true" aria-describedby="outlined-error-helper-text-helper-text" id="outlined-error-helper-text" class="x4" style="overflow: hidden; white-space: nowrap;">Hello World</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Error</span></legend></fieldset></div><p class="Mui-error x7" id="outlined-error-helper-text-helper-text">Incorrect entry.</p></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root x8" data-shrink="true" for="filled-error" id="filled-error-label">Error</label><div class="Mui-error MuiInputBase-formControl x9"><span aria-invalid="true" id="filled-error" class="xa" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root x8" data-shrink="true" for="filled-error-helper-text" id="filled-error-helper-text-label">Error</label><div class="Mui-error MuiInputBase-formControl x9"><span aria-invalid="true" aria-describedby="filled-error-helper-text-helper-text" id="filled-error-helper-text" class="xa" style="overflow: hidden; white-space: nowrap;">Hello World</span></div><p class="Mui-error x7" id="filled-error-helper-text-helper-text">Incorrect entry.</p></div></div><div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root xb" data-shrink="true" for="standard-error" id="standard-error-label">Error</label><div class="Mui-error MuiInputBase-formControl xc"><span aria-invalid="true" id="standard-error" class="xd" style="overflow: hidden; white-space: nowrap;">Hello World</span></div></div><div class="MuiTextField-root x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root xb" data-shrink="true" for="standard-error-helper-text" id="standard-error-helper-text-label">Error</label><div class="Mui-error MuiInputBase-formControl xc"><span aria-invalid="true" aria-describedby="standard-error-helper-text-helper-text" id="standard-error-helper-text" class="xd" style="overflow: hidden; white-space: nowrap;">Hello World</span></div><p class="Mui-error xe" id="standard-error-helper-text-helper-text">Incorrect entry.</p></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xb,.x2,.x8,.xe,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xb,.x2,.x8{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x8{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xe,.x7{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.x7{margin-left:14px;margin-right:14px}.xc,.x3,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x3{border-radius:var(--mui-shape-borderRadius)}.x9{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xd,.x4,.xa{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x4{padding:16.5px 14px}.xa{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTextField-root{margin:var(--mui-spacing);width:25ch}.x2.Mui-error{color:var(--mui-palette-error-main)}.x3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x7.Mui-error{color:var(--mui-palette-error-main)}.x8.Mui-error{color:var(--mui-palette-error-main)}.x9::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x9.Mui-error::before,.x9.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.x9::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x9::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xa::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xa:invalid{box-shadow:none}.xa::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xa::-webkit-input-placeholder{opacity:0!important}.xa:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xa:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xa:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xb.Mui-error{color:var(--mui-palette-error-main)}label+.xc,.MuiInputLabel-root+.xc{margin-top:16px}.xc::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xc.Mui-error::before,.xc.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.xc::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xc::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe.Mui-error{color:var(--mui-palette-error-main)}</style>
```

:::details ValidationTextFields.tsx（コード、63行）
```tsx:ValidationTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function ValidationTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          error
          id="outlined-error"
          label="Error"
          defaultValue="Hello World"
        />
        <TextField
          error
          id="outlined-error-helper-text"
          label="Error"
          defaultValue="Hello World"
          helperText="Incorrect entry."
        />
      </div>
      <div>
        <TextField
          error
          id="filled-error"
          label="Error"
          defaultValue="Hello World"
          variant="filled"
        />
        <TextField
          error
          id="filled-error-helper-text"
          label="Error"
          defaultValue="Hello World"
          helperText="Incorrect entry."
          variant="filled"
        />
      </div>
      <div>
        <TextField
          error
          id="standard-error"
          label="Error"
          defaultValue="Hello World"
          variant="standard"
        />
        <TextField
          error
          id="standard-error-helper-text"
          label="Error"
          defaultValue="Hello World"
          helperText="Incorrect entry."
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::
