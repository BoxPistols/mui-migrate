---
title: "MUIリセット：入力欄のラベルを動かさない（2/2）"
---

次の見本は、既定のテーマと、`label`と`compact`のレシピを入れたテーマで、同じフォームを描いたものです。必須の欄、Select、エラーとhelperTextのある欄、Autocomplete、無効の欄を並べています。

```html-embed
<div class="mui-demo"><div class="x5"><div class="x6"><code class="x7">Default</code><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_2_" id="_r_2_-label">Title<span aria-hidden="true" class="xb"> *</span></label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_2_" class="xd" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Title *</span></legend></fieldset></div></div><div class="xg"><div class="xl" data-shrink="true" id="_r_3_-label">Status</div><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiSelect-root xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_3_-label" id="_r_3_" class="MuiSelect-select x0">Open</div><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xq"><span>Status</span></legend></fieldset></div></div><div class="xg"><label class="Mui-error xa" data-shrink="false" for="_r_6_" id="_r_6_-label">Due</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-error MuiInputBase-formControl xc"><span aria-invalid="true" aria-describedby="_r_6_-helper-text" id="_r_6_" class="xd" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Due</span></legend></fieldset></div><p class="Mui-error xi" id="_r_6_-helper-text">Enter a date</p></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon xj"><div class="xk"><label class="xl" data-shrink="true" for="_r_7_" id="_r_7_-label">Tag</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x1"><span aria-invalid="false" id="_r_7_" class="MuiAutocomplete-input xm" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Design</span><div class="MuiAutocomplete-endAdornment xn"><span class="x2" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x3" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xp" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xq"><span>Tag</span></legend></fieldset></div></div></div><div class="xg"><label class="Mui-disabled xl" data-shrink="true" for="_r_b_" id="_r_b_-label">Owner</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-disabled MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_b_" class="Mui-disabled xd" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xq"><span>Owner</span></legend></fieldset></div></div></div></div><div class="x6"><code class="x7">label + compact recipes</code><div class="x8"><div class="x9"><label class="xr" data-shrink="true" for="_r_d_" id="_r_d_-label">Title<span aria-hidden="true" class="xb"> *</span></label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall xc"><span aria-invalid="false" id="_r_d_" class="xs" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">What needs doing</span></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Title *</span></legend></fieldset></div></div><div class="xg"><div class="xr" data-shrink="true" id="_r_e_-label">Status</div><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiSelect-root xc"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_e_-label" id="_r_e_" class="MuiSelect-select x4">Open</div><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Status</span></legend></fieldset></div></div><div class="xg"><label class="Mui-error xr" data-shrink="true" for="_r_h_" id="_r_h_-label">Due</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-error MuiInputBase-formControl MuiInputBase-sizeSmall xc"><span aria-invalid="true" aria-describedby="_r_h_-helper-text" id="_r_h_" class="xs" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Due</span></legend></fieldset></div><p class="Mui-error xt" id="_r_h_-helper-text">Enter a date</p></div><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon xu"><div class="xk"><label class="xr" data-shrink="true" for="_r_i_" id="_r_i_-label">Tag</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiInputBase-sizeSmall MuiAutocomplete-inputRoot x1"><span aria-invalid="false" id="_r_i_" class="MuiAutocomplete-input xv" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Design</span><div class="MuiAutocomplete-endAdornment xn"><span class="x2" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x3" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xp" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Tag</span></legend></fieldset></div></div></div><div class="xg"><label class="Mui-disabled xr" data-shrink="true" for="_r_m_" id="_r_m_-label">Owner</label><div class="MuiInputBase-root MuiOutlinedInput-root Mui-disabled MuiInputBase-formControl MuiInputBase-sizeSmall xc"><span aria-invalid="false" id="_r_m_" class="Mui-disabled xs" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Owner</span></legend></fieldset></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:4px;padding-right:var(--_trailingPad)}.x2,.x3,.xg,.x9,.xk{display:inline-flex}.x2,.x3{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:rgba(0,0,0,0.54)}.x2{padding:4px;visibility:hidden}.x3{padding:2px}.xg,.x9,.xk{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x9{grid-column:1/-1}.xk{width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x5{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x6{padding:16px;background-color:#fff;color:rgba(0,0,0,0.87);min-width:0}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:12px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x8{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}.xa,.xl,.xr,.xi,.xt{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xa,.xl,.xr{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xa{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xl{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xr{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xi,.xt{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.xi{margin-left:14px;margin-right:14px}.xt{margin-top:4px;margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xd,.xm,.xs,.xv{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xd,.xm{padding:16.5px 14px}.xm{padding-right:0}.xs,.xv{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xv{padding-right:0}.xe{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xf,.xq{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xq{max-width:100%}.x0,.x4{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x0{padding:16.5px 14px}.x4{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xp,.xh,.xo{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xp,.xh{font-size:1.5rem}.xh{position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}.xo{font-size:1.25rem}.xn{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x1.MuiSelect-root{--_trailingPad:0px}.MuiInputBase-root:has(> .x4){--_endAdornment:0px}.MuiInputBase-root:has(> .x4){--_caret:32px}.MuiInputBase-root:has(> .x4 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.xa.Mui-disabled{color:rgba(0,0,0,0.38)}.xa.Mui-error{color:#d32f2f}.xb.Mui-error{color:#d32f2f}.xc.Mui-disabled{color:rgba(0,0,0,0.38)}.xc.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.xc.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:#fff}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit}.xh.Mui-disabled{color:rgba(0,0,0,0.26)}.xi.Mui-disabled{color:rgba(0,0,0,0.38)}.xi.Mui-error{color:#d32f2f}.MuiAutocomplete-hasPopupIcon.xj .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.xj .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xj .MuiAutocomplete-inputRoot{padding-right:56px}.xj .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.xj .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.xj .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.xj .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xj .MuiOutlinedInput-root{padding-right:65px}.xj .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.xj .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.xj .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.xj .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.xj .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.xj .MuiAutocomplete-input{opacity:1}.xl.Mui-disabled{color:rgba(0,0,0,0.38)}.xl.Mui-error{color:#d32f2f}.x1.Mui-disabled{color:rgba(0,0,0,0.38)}.x1.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.x1.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xm::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xm:invalid{box-shadow:none}.xm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xm::-webkit-input-placeholder{opacity:0!important}.xm.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xm:-webkit-autofill{border-radius:inherit}.x2.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.x3.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xq>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xr.Mui-disabled{color:rgba(0,0,0,0.38)}.xr.Mui-error{color:#d32f2f}.xs::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xs:invalid{box-shadow:none}.xs::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xs::-webkit-input-placeholder{opacity:0!important}.xs.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xs:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xs:-webkit-autofill{border-radius:inherit}.x4[multiple]{height:auto}.x4:not([multiple]) option,.x4:not([multiple]) optgroup{background-color:#fff}.x4.x4.x4{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x4.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x4::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit}.xt.Mui-disabled{color:rgba(0,0,0,0.38)}.xt.Mui-error{color:#d32f2f}.MuiAutocomplete-hasPopupIcon.xu .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.xu .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xu .MuiAutocomplete-inputRoot{padding-right:56px}.xu .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.xu .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.xu .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.xu .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.xu .MuiOutlinedInput-root{padding-right:65px}.xu .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.xu .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.xu .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.xu .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.xu .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.xu .MuiAutocomplete-input{opacity:1}.xv::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xv:invalid{box-shadow:none}.xv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xv::-webkit-input-placeholder{opacity:0!important}.xv.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xv:-webkit-autofill{border-radius:inherit}</style>
```

```tsx:LabelAboveForm.tsx
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

// label レシピと compact レシピ（入力欄のぶん）を合わせたテーマ。画面のコードは左右で同じ
const reset = createTheme({
  components: {
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: SMALL,
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'label + compact recipes', theme: reset },
];

const TAGS = ['Design', 'Finance', 'Support'];

export default function LabelAboveForm() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
              <TextField label="Title" required placeholder="What needs doing" sx={{ gridColumn: '1 / -1' }} />
              <TextField select label="Status" defaultValue="open">
                <MenuItem value="open">Open</MenuItem>
                <MenuItem value="done">Done</MenuItem>
              </TextField>
              <TextField label="Due" error helperText="Enter a date" />
              <Autocomplete
                options={TAGS}
                defaultValue="Design"
                renderInput={(params) => <TextField {...params} label="Tag" />}
              />
              <TextField label="Owner" defaultValue="Alex" disabled />
            </Box>
          </Box>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

### variantをそろえる

`label`のレシピは、`variant="outlined"`を前提にしています。`filled`のFilledInputは、ラベルのぶんの余白（上のpadding 25px）を入力欄の中に持ち、`standard`のInputは`label + &`で上に16pxの余白を取ります。ラベルを外に出すと、この余白が残ります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">variant="outlined"</code><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="true" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-formControl x5"><span aria-invalid="false" id="_r_2_" class="x6" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="x7"><legend class="x8"><span>Title</span></legend></fieldset></div></div></div><div class="x1"><code class="x2">variant="filled"</code><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="true" for="_r_3_" id="_r_3_-label">Title</label><div class="MuiInputBase-formControl xa"><span aria-invalid="false" id="_r_3_" class="xb" style="overflow: hidden; white-space: nowrap;">Write report</span></div></div></div><div class="x1"><code class="x2">variant="standard"</code><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root xc" data-shrink="true" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-formControl xd"><span aria-invalid="false" id="_r_4_" class="xe" style="overflow: hidden; white-space: nowrap;">Write report</span></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87);align-items:start}.x1{min-width:0}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:12px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x3{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x4,.x9,.xc{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x4{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.x9{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xc{position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xd,.x5,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative}.x5{border-radius:4px}.xa{background-color:rgba(0,0,0,0.06);border-top-left-radius:4px;border-top-right-radius:4px}.xe,.x6,.xb{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x6{padding:16.5px 14px}.xb{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x7{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x8{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x6:-webkit-autofill{border-radius:inherit}.x8>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xa::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xa::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xa::after{border-bottom:2px solid #1976d2}.xb::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xb::-webkit-input-placeholder{opacity:0!important}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xb:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit}label+.xd,.MuiInputLabel-root+.xd{margin-top:16px}.xd::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xd::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xd::after{border-bottom:2px solid #1976d2}.xe::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xe:invalid{box-shadow:none}.xe::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xe::-webkit-input-placeholder{opacity:0!important}.xe:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

```tsx:Variants.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// label レシピを、3つの variant に当てる。filled と standard は入力欄の側にもラベルのぶんの余白があるので、
// ラベルを枠の外に出すと余白が残る
const theme = createTheme({
  components: {
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
  },
});

const VARIANTS = ['outlined', 'filled', 'standard'] as const;

export default function Variants() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 2,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
          alignItems: 'start',
        }}
      >
        {VARIANTS.map((variant) => (
          <Box key={variant} sx={{ minWidth: 0 }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              variant="{variant}"
            </Typography>
            <TextField variant={variant} label="Title" defaultValue="Write report" fullWidth />
          </Box>
        ))}
      </Box>
    </ThemeProvider>
  );
}
```

画面のコードで`variant="filled"`や`variant="standard"`を書いているところは、`outlined`に直します。`outlined`はTextFieldとSelectの`variant`の既定値なので、`variant`を書かないのがいちばん簡単です。テーマで`MuiTextField`の`defaultProps`に`variant: 'outlined'`を書いても、画面のコードに書いた`variant`は変わりません。

## どの形を選ぶか

| 形 | 書く場所 | 向いている画面 |
| --- | --- | --- |
| 既定（浮き上がる） | なし | 入力欄が少なく、Material Designの見た目に合わせる画面 |
| 枠の線の上に固定 | `MuiInputLabel`の`shrink`と`MuiOutlinedInput`の`notched` | 既定の見た目を大きく変えたくないが、ラベルの動きと重なりをなくしたい画面 |
| 枠の外（上）に置く | `label`のレシピ | 入力欄の多い業務の画面。ラベルが14pxのまま読め、`placeholder`も見える |

## 確かめること

- 空の欄、値の入った欄、フォーカスした欄で、ラベルの場所が同じか
- FormControlとSelectで組んだ欄、Autocomplete、日付などのほかのライブラリーの入力欄で、ラベルが同じ場所に来るか
- ラベルのある欄とラベルの無い欄を横に並べたところで、枠の上がずれていないか。枠の外にラベルを置くと、ラベルのぶん（約25px）だけ欄が高くなる
- helperTextのある欄と無い欄を横に並べたところで、高さの違いが気にならないか
- 画面のコードに`shrink`、`variant="filled"`、`variant="standard"`が残っていないか
