---
title: "部品：Autocomplete（6/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは6章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「Sizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#sizes)）

```html-embed
<div class="mui-demo"><div class="x6"><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon x7"><div class="x8"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="true" for="size-small-standard" id="size-small-standard-label">Size small</label><div class="MuiInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot xa"><span aria-invalid="false" id="size-small-standard" class="MuiInput-input MuiAutocomplete-input xb" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="MuiAutocomplete-endAdornment xc"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon xf"><div class="x8"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="true" for="size-small-standard-multi" id="size-small-standard-multi-label">Size small</label><div class="MuiInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot xa"><div class="MuiAutocomplete-tag xg" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="xh">Inception</span><svg class="MuiChip-deleteIcon xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="size-small-standard-multi" class="MuiInput-input MuiAutocomplete-input xb" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment xc"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon x7"><div class="x8"><label class="MuiInputLabel-root MuiInputLabel-root xi" data-shrink="true" for="size-small-outlined" id="size-small-outlined-label">Size small</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot x2"><span aria-invalid="false" id="size-small-outlined" class="MuiAutocomplete-input xj" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="MuiAutocomplete-endAdornment xc"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="xk"><legend class="xl"><span>Size small</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon xf"><div class="x8"><label class="MuiInputLabel-root MuiInputLabel-root xi" data-shrink="true" for="size-small-outlined-multi" id="size-small-outlined-multi-label">Size small</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot x3"><div class="MuiAutocomplete-tag xg" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="xh">Inception</span><svg class="MuiChip-deleteIcon xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="size-small-outlined-multi" class="MuiAutocomplete-input xm" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment xc"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="xk"><legend class="xl"><span>Size small</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon x7"><div class="x8"><label class="MuiInputLabel-root MuiInputLabel-root xn" data-shrink="true" for="size-small-filled" id="size-small-filled-label">Size small</label><div class="MuiFilledInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot x4"><span aria-invalid="false" id="size-small-filled" class="MuiFilledInput-input MuiAutocomplete-input xo" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="MuiAutocomplete-endAdornment xc"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon xf"><div class="x8"><label class="MuiInputLabel-root MuiInputLabel-root xn" data-shrink="true" for="size-small-filled-multi" id="size-small-filled-multi-label">Size small</label><div class="MuiFilledInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot x5"><div class="MuiAutocomplete-tag xp" tabindex="-1" role="button" aria-description="Press Backspace or Delete to remove" data-item-index="0"><span class="xq">Inception</span><svg class="MuiChip-deleteIcon xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="size-small-filled-multi" class="MuiFilledInput-input MuiAutocomplete-input xr" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment xc"><span class="x0" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.x0,.x1,.xg,.xp,.x8{display:inline-flex}.x0,.x1,.xg,.xp{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x0,.x1{border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active)}.x0{padding:4px;visibility:hidden}.x1{padding:2px}.xg,.xp{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.xp{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x8{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x2,.x3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}.x2{padding-right:var(--_trailingPad)}.x3{padding-left:14px;padding-right:var(--_trailingPad)}.x4,.x5{--_trailingPad:12px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x4{padding-right:var(--_trailingPad)}.x5{padding-left:12px;padding-right:var(--_trailingPad)}.mui-demo{justify-content:center;padding:24px;display:flex}.x6{display:flex;flex-direction:column;width:500px}.x9,.xi,.xn{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.xi{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xn{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,13px) scale(1);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px);transform:translate(12px,4px) scale(0.75)}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative}.xb,.xj,.xm,.xo,.xr{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px}.xj,.xm{padding:16.5px 14px;padding:8.5px 14px}.xj{padding-right:0}.xm{padding-left:0;padding-right:0}.xo,.xr{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-top:21px;padding-bottom:4px}.xo{padding-right:0}.xr{padding-left:0;padding-right:0}.xc{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.xd,.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xd{font-size:1.25rem}.xe{font-size:1.5rem}.xh,.xq{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xh{padding-left:8px;padding-right:8px}.xq{padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}.xk{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xl{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6>:not(style):not(style){margin:0}.x6>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x7 .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.x7 .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.x7 .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x7 .MuiAutocomplete-inputRoot{padding-right:56px}.x7 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x7 .MuiInput-root{padding-bottom:1px}.x7 .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.x7 .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.x7 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x7 .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.x7 .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x7 .MuiOutlinedInput-root{padding-right:65px}.x7 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x7 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x7 .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.x7 .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.x7 .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.x7 .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.x7 .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x7 .MuiFilledInput-root{padding-right:65px}.x7 .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.x7 .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.x7 .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.x7 .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.x7 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x7 .MuiAutocomplete-tag{margin:2px;max-width:calc(100% - 4px)}.x7 .MuiAutocomplete-input{opacity:1}label+.xa,.MuiInputLabel-root+.xa{margin-top:16px}.xa::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xa::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xa::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xb::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xb::-webkit-input-placeholder{opacity:0!important}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xf .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.xf .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.xf .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xf .MuiAutocomplete-inputRoot{padding-right:56px}.xf .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.xf .MuiInput-root{padding-bottom:1px}.xf .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.xf .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.xf .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.xf .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.xf .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xf .MuiOutlinedInput-root{padding-right:65px}.xf .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.xf .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.xf .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.xf .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.xf .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.xf .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.xf .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xf .MuiFilledInput-root{padding-right:65px}.xf .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.xf .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.xf .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.xf .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.xf .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.xf .MuiAutocomplete-tag{margin:2px;max-width:calc(100% - 4px)}.xf .MuiAutocomplete-input{opacity:1}.xf .MuiAutocomplete-inputRoot{flex-wrap:wrap}.xg .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.xg .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.xj::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xj:invalid{box-shadow:none}.xj::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xj::-webkit-input-placeholder{opacity:0!important}.xj:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xj:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xj:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xl>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xm::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xm:invalid{box-shadow:none}.xm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xm::-webkit-input-placeholder{opacity:0!important}.xm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xm:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xm:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x4::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x4::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x4::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xo::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xo:invalid{box-shadow:none}.xo::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xo::-webkit-input-placeholder{opacity:0!important}.xo:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xo:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xo:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x5::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x5::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x5::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xp .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.xp .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.xp .MuiChip-deleteIcon{margin-right:5px}.xp .MuiChip-deleteIcon{margin-right:3px}.xr::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xr:invalid{box-shadow:none}.xr::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xr::-webkit-input-placeholder{opacity:0!important}.xr:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xr:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xr:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}</style>
```

:::details Sizes.tsx（コード、174行）
```tsx:Sizes.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const removeDescription = 'Press Backspace or Delete to remove';

function getInputDescription(valueLength: number) {
  return valueLength > 0
    ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
    : undefined;
}

export default function Sizes() {
  const [standardValue, setStandardValue] = React.useState([top100Films[13]]);
  const [outlinedValue, setOutlinedValue] = React.useState([top100Films[13]]);
  const [filledValue, setFilledValue] = React.useState([top100Films[13]]);

  return (
    <Stack spacing={2} sx={{ width: 500 }}>
      <Autocomplete
        id="size-small-standard"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Size small"
            placeholder="Favorites"
          />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-standard-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={standardValue}
        onChange={(event, newValue) => {
          setStandardValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(standardValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="size-small-outlined"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField {...params} label="Size small" placeholder="Favorites" />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-outlined-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={outlinedValue}
        onChange={(event, newValue) => {
          setOutlinedValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(outlinedValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="size-small-filled"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="Size small"
            placeholder="Favorites"
          />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-filled-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={filledValue}
        onChange={(event, newValue) => {
          setFilledValue(newValue);
        }}
        renderValue={(values, getItemProps) =>
          values.map((option, index) => {
            const { key, ...itemProps } = getItemProps({ index });
            return (
              <Chip
                key={key}
                variant="outlined"
                label={option.title}
                size="small"
                aria-description={removeDescription}
                {...itemProps}
              />
            );
          })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(filledValue.length),
              },
            }}
          />
        )}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## カスタマイズ（Customization）

### 独自の入力欄（Custom input）

`renderInput` propを使うと、レンダーする入力欄をカスタマイズできます。その引数には、そのまま渡さなければならないpropsが入っています。特に、`params.slotProps.input`（その`ref`を含む）と`params.slotProps.htmlInput`に注意してください。

Autocompleteは、選んだ値を`params.slotProps.input.startAdornment`を通してレンダーします。独自の先頭の装飾を足すときは、渡された装飾も残してください。

```tsx
const getInputSlotProps = (params) => ({
  ...params.slotProps.input,
  startAdornment: (
    <>
      {customStartAdornment}
      {params.slotProps.input.startAdornment}
    </>
  ),
});

<Autocomplete
  options={options}
  renderInput={(params) => (
    <TextField
      {...params}
      slotProps={{
        ...params.slotProps,
        input: getInputSlotProps(params),
      }}
    />
  )}
/>;
```

同じように、`params.slotProps.input.endAdornment`をカスタマイズするときも、渡されたものを残してください。ここにはAutocompleteに組み込まれた操作の部品が入っています。

:::message alert
Autocompleteの中で独自の入力のコンポーネントを使うときは、その下にあるDOM要素へrefを転送してください。
:::

デモ「CustomInputAutocomplete」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#custom-input)）

```tsx:CustomInputAutocomplete.tsx
import Autocomplete from '@mui/material/Autocomplete';

const options = ['Option 1', 'Option 2'];

export default function CustomInputAutocomplete() {
  return (
    <label>
      Value:{' '}
      <Autocomplete
        sx={(theme) => ({
          display: 'inline-block',
          '& input': {
            width: 200,
            bgcolor: 'background.paper',
            color: theme.palette.getContrastText(theme.palette.background.paper),
          },
        })}
        id="custom-input-demo"
        options={options}
        renderInput={(params) => (
          <div ref={params.slotProps.input.ref}>
            <input type="text" {...params.slotProps.htmlInput} />
          </div>
        )}
      />
    </label>
  );
}
```

### `styled()`で包む（Wrapping with `styled()`）

Autocompleteはジェネリックなコンポーネントです。TypeScriptは`options` propから選択肢の型を推論し、その型を`getOptionLabel`、`renderOption`、`onChange`などのpropsの型付けに使います。`styled()`ユーティリティで包むと、これらのジェネリックの型が失われ、選択肢の型は`unknown`になります。型を残すには、スタイルを当てたコンポーネントを`typeof Autocomplete`にキャストし直します。

```tsx
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

interface Film {
  label: string;
  year: number;
}

const StyledAutocomplete = styled(Autocomplete)({
  // your custom styles go here
}) as typeof Autocomplete;

function FilmPicker({ films }: { films: Film[] }) {
  return (
    <StyledAutocomplete
      options={films}
      getOptionLabel={(option) => option.label} // option is typed as Film
      renderInput={(params) => <TextField {...params} label="Film" />}
    />
  );
}
```

### 選択肢をアプリ全体でカスタマイズする（Globally customized options）

アプリのすべてのAutocompleteの選択肢をまとめてカスタマイズするには、[テーマの既定のprops](https://mui.com/material-ui/customization/theme-components/#theme-default-props)を使い、`defaultProps`のキーに`renderOption`のプロパティを設定します。`renderOption`のプロパティは、4つめの引数として`ownerState`を受け取ります。ここにはpropsとコンポーネントの内部の状態が入っています。ラベルを表示するには、`ownerState`の`getOptionLabel` propを使えます。この方法なら、選択肢のスタイルを揃えたまま、Autocompleteごとに違う選択肢を使えます。
