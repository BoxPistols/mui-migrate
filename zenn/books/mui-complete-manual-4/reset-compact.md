---
title: "MUIリセット：大きさを詰める（1/2）"
---

この章では、ボタン、入力欄、表、一覧などの部品を、テーマだけで1段階小さくする方法を説明します。読み終えると、`size="small"`や`dense`を`defaultProps`で既定にする書き方、部品ごとに何pxから何pxになるか、v9.6.0で足された`unstable_enhanceDensity`との使い分け、指で操作する画面での注意が分かります。値はMaterial UI v9.6.0のものです。

この章の設定は、道具`mui-migrate modernize`の`compact`のレシピと同じ値です。

## 2つのやり方

部品を小さくするやり方は2つあります。

1. 部品の`size`、`dense`、`variant`のpropsの既定値を、`defaultProps`で小さいほうに変える。どのバージョンでも使える。部品ごとに用意された`small`などの寸法になる
2. v9.6.0で足された`unstable_enhanceDensity`でテーマを包む。部品の高さと余白が、共通の尺度（`touchTarget`と7段の余白）で決まるようになる。公式のドキュメントは、このAPIを「不安定な段階にあり、今後変わる可能性がある」としている

`compact`のレシピは、既定では1を使います。道具に`--density enhance`を付けると2を使います。

## defaultPropsでsmallを既定にする

### 書き方

`components.Mui部品名.defaultProps`に書いたpropsは、その部品を使うすべての場所で既定値になります。画面のコードに同じpropsを書いたところは、そちらが優先されます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButton: { defaultProps: { size: 'small' } },
    MuiButtonGroup: { defaultProps: { size: 'small' } },
    MuiIconButton: { defaultProps: { size: 'small' } },
    MuiFab: { defaultProps: { size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiFormControl: { defaultProps: { size: 'small' } },
    MuiAutocomplete: { defaultProps: { size: 'small' } },
    MuiChip: { defaultProps: { size: 'small' } },
    MuiCheckbox: { defaultProps: { size: 'small' } },
    MuiRadio: { defaultProps: { size: 'small' } },
    MuiSwitch: { defaultProps: { size: 'small' } },
    MuiToggleButton: { defaultProps: { size: 'small' } },
    MuiToggleButtonGroup: { defaultProps: { size: 'small' } },
    MuiPagination: { defaultProps: { size: 'small' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
  },
});
```

`MuiTextField`と`MuiFormControl`の両方に書くのは、TextFieldを使わずに`FormControl`と`Select`で組んだ入力欄も小さくするためです。TextFieldは自分の`size`をFormControlに渡すので、TextFieldだけなら`MuiTextField`で足ります。`MuiList`の`dense`は、中のListItemとListItemTextにも伝わります。

### 部品ごとの大きさ

幅600px以上の画面で、Chromiumで測った高さです。高さは文字の行の高さで決まるので、フォントが変わっても変わりません（幅は変わります）。

| 部品 | 既定 | 小さくした後 | 変わるところ |
| --- | --- | --- | --- |
| Button（contained、text） | 36.5px | 30.75px | padding `6px 16px` → `4px 10px`（textは`6px 8px` → `4px 5px`）、文字14px → 13px |
| Button（outlined） | 36.5px | 30.75px | padding `5px 15px` → `3px 9px`、文字14px → 13px |
| IconButton | 40px | 34px | padding 8px → 5px。中のアイコンは24pxのまま |
| Fab | 56px | 40px | `size`の既定は`large`。`medium`は48px |
| TextField（outlined）、Select、Autocomplete | 56px | 40px | 入力欄のpadding `16.5px 14px` → `8.5px 14px` |
| TextField（filled） | 56px | 48px | |
| TextField（standard） | 48px | 45px | ラベルのぶんの16pxを含む |
| Chip | 32px | 24px | 角は16pxのまま |
| Checkbox、Radio | 42px | 38px | アイコン24px → 20px |
| Switch | 58×38px | 40×24px | |
| ToggleButton | 48.5px | 38.75px | padding 11px → 7px |
| PaginationItem | 32px | 26px | |
| Table（見出しの行） | 56.5px | 36.5px | セルのpadding 16px → `6px 16px` |
| Table（本文の行） | 53px | 33px | 同上 |
| ListItem、ListItemButton（1行） | 48px | 36px | padding 8px → 4px、文字16px → 14px |
| ListItemButton（2行） | 72px | 60px | |
| MenuItem | 36px（幅600px未満は48px） | 32px | `dense`では`minHeight: 32` |
| Toolbar | 64px（幅600px未満は56px、横向きの狭い画面は48px） | 48px | |
| Tabs | 48px | 48px | `size`のpropが無いので変わらない |

次の見本は、操作の部品を既定と小さくした後で並べたものです。左の数は測った高さ（px）です。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">Default (medium)</code><div class="x7"><div class="x8"><code class="x9">36.5</code><span class="x0" role="button" style="text-align: center;">Save</span></div><div class="x8"><code class="x9">40</code><span class="x1" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div><div class="x8"><code class="x9">56</code><div class="xb"><label class="xc" data-shrink="true" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-formControl xd"><span aria-invalid="false" id="_r_4_" class="xe" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xf"><legend class="xg"><span>Title</span></legend></fieldset></div></div></div><div class="x8"><code class="x9">32</code><div class="xh"><span class="xi">Open</span></div></div><div class="x8"><code class="x9">42</code><span class="Mui-checked xj"><input data-indeterminate="false" aria-label="Done" class="xk" type="checkbox" checked="" style=""><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="x8"><code class="x9">38</code><span class="xl"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked xm"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xk" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb xn"></span></span><span class="MuiSwitch-track xo"></span></span></div><div class="x8"><code class="x9">48.5</code><div role="group" class="xp" aria-label="View"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xq" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xq" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div><div class="x8"><code class="x9">32</code><nav aria-label="pagination navigation"><ul class="xr"><li><span class="Mui-disabled Mui-disabled xs" aria-label="Go to previous page" role="button"><svg class="xt" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xs" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xs" aria-label="Go to page 2" role="button">2</span></li><li><span class="xs" aria-label="Go to page 3" role="button">3</span></li><li><span class="xs" aria-label="Go to next page" role="button"><svg class="xt" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div></div><div class="x5"><code class="x6">compact recipe (small)</code><div class="x7"><div class="x8"><code class="x9">30.75</code><span class="x2" role="button" style="text-align: center;">Save</span></div><div class="x8"><code class="x9">34</code><span class="x3" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div><div class="x8"><code class="x9">40</code><div class="xb"><label class="xu" data-shrink="true" for="_r_8_" id="_r_8_-label">Title</label><div class="MuiInputBase-formControl xd"><span aria-invalid="false" id="_r_8_" class="xv" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xf"><legend class="xg"><span>Title</span></legend></fieldset></div></div></div><div class="x8"><code class="x9">24</code><div class="xw"><span class="xx">Open</span></div></div><div class="x8"><code class="x9">38</code><span class="Mui-checked xj"><input data-indeterminate="false" aria-label="Done" class="xk" type="checkbox" checked="" style=""><svg class="xy" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="x8"><code class="x9">24</code><span class="xz"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked xm"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xk" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb xn"></span></span><span class="MuiSwitch-track xo"></span></span></div><div class="x8"><code class="x9">38.75</code><div role="group" class="xp" aria-label="View"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x10" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x10" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div><div class="x8"><code class="x9">26</code><nav aria-label="pagination navigation"><ul class="xr"><li><span class="Mui-disabled Mui-disabled x11" aria-label="Go to previous page" role="button"><svg class="x12" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x11" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x11" aria-label="Go to page 2" role="button">2</span></li><li><span class="x11" aria-label="Go to page 3" role="button">3</span></li><li><span class="x11" aria-label="Go to next page" role="button"><svg class="x12" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x2{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x2{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x1,.x3,.xj,.xm,.xq,.x10,.xs,.x11,.xb,.xl,.xz,.xp{display:inline-flex}.x1,.x3,.xj,.xm,.xq,.x10,.xs,.x11{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x1,.x3{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto}.x1{font-size:1.5rem;padding:8px;border-radius:50%;color:rgba(0,0,0,0.54)}.x3{border-radius:50%;color:rgba(0,0,0,0.54);padding:5px;font-size:1.125rem}.xj,.xm,.xq,.x10,.xs,.x11{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xj,.xm{padding:9px;border-radius:50%}.xj{color:rgba(0,0,0,0.6)}.xm{position:absolute;top:0;left:0;z-index:1;color:#fff}.xq,.x10,.xs,.x11{font-family:"Roboto","Helvetica","Arial",sans-serif}.xq,.x10{font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54)}.x10{padding:7px;font-size:0.8125rem}.xs,.x11{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:rgba(0,0,0,0.87)}.x11{min-width:26px;height:26px;border-radius:13px;margin:0 1px;padding:0 4px}.xb{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:150px}.xl,.xz{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xz{width:40px;height:24px;padding:7px}.xp{border-radius:4px}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x5{padding:16px;background-color:#fff;color:rgba(0,0,0,0.87);min-width:0}.x6,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{display:block;margin-bottom:8px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x9{width:44px;flex-shrink:0;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x7,.x8,.xr{display:flex}.x7{flex-direction:column}.x8{flex-direction:row;align-items:center}.xr{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.xa,.xt,.x12,.xy{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xa,.xt,.x12{font-size:1.5rem}.xt,.x12{font-size:1.25rem;margin:0 -8px}.x12{font-size:1.125rem}.xy{font-size:1.25rem}.xc,.xu{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xc{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xu{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xe,.xv{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xe{padding:16.5px 14px}.xv{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xf{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xg{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xh,.xw{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xw{height:24px}.xi,.xx{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xx{padding-left:8px;padding-right:8px}.xk{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xn{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xo{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:#000;opacity:0.38}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:8px}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-left:8px}.x0.Mui-disabled{color:rgba(0,0,0,0.26)}.x0.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x1.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xc.Mui-disabled{color:rgba(0,0,0,0.38)}.xd.Mui-disabled{color:rgba(0,0,0,0.38)}.xd.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xe::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xe:invalid{box-shadow:none}.xe::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xe::-webkit-input-placeholder{opacity:0!important}.xe.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xe:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe:-webkit-autofill{border-radius:inherit}.xg>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xh.Mui-disabled{opacity:0.38}.xj.Mui-checked{color:#1976d2}.xj.Mui-disabled{color:rgba(0,0,0,0.26)}.xm.Mui-checked{transform:translateX(20px)}.xm.Mui-disabled{color:#f5f5f5}.xm.Mui-checked+.MuiSwitch-track{opacity:0.5}.xm.Mui-disabled+.MuiSwitch-track{opacity:0.12}.xm .MuiSwitch-input{left:-100%;width:300%}.xm.Mui-checked{color:#1976d2}.xm.Mui-checked.Mui-disabled{color:rgb(167,202,237)}.xm.Mui-checked+.MuiSwitch-track{background-color:#1976d2}@media (forced-colors: active){.xo{box-sizing:border-box;border:1px solid ButtonBorder}}.xp .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xp .MuiToggleButtonGroup-firstButton{border-top-right-radius:0;border-bottom-right-radius:0}.xp .MuiToggleButtonGroup-lastButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xp .MuiToggleButtonGroup-lastButton.Mui-disabled{border-left:1px solid transparent}.xq.Mui-disabled{color:rgba(0,0,0,0.26);border:1px solid rgba(0,0,0,0.12)}.xq.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xs.Mui-disabled{opacity:0.38}.xs.Mui-selected{background-color:rgba(0,0,0,0.08)}.xs.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.xs.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}.x2.Mui-disabled{color:rgba(0,0,0,0.26)}.x2.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x3.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xu.Mui-disabled{color:rgba(0,0,0,0.38)}.xv::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xv:invalid{box-shadow:none}.xv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xv::-webkit-input-placeholder{opacity:0!important}.xv.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xv:-webkit-autofill{border-radius:inherit}.xw.Mui-disabled{opacity:0.38}.xz .MuiSwitch-thumb{width:16px;height:16px}.xz .MuiSwitch-switchBase{padding:4px}.xz .MuiSwitch-switchBase.Mui-checked{transform:translateX(16px)}.x10.Mui-disabled{color:rgba(0,0,0,0.26);border:1px solid rgba(0,0,0,0.12)}.x10.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.x11.Mui-disabled{opacity:0.38}.x11.Mui-selected{background-color:rgba(0,0,0,0.08)}.x11.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.x11.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}</style>
```

```tsx:Sizes.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

// compact レシピのうち、ここに並べた部品のぶん。画面のコードには size を書いていない
const compact = createTheme({
  components: {
    MuiButton: SMALL,
    MuiIconButton: SMALL,
    MuiTextField: SMALL,
    MuiChip: SMALL,
    MuiCheckbox: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
  },
});

const COLUMNS: { label: string; theme: Theme; heights: string[] }[] = [
  { label: 'Default (medium)', theme: createTheme(), heights: ['36.5', '40', '56', '32', '42', '38', '48.5', '32'] },
  { label: 'compact recipe (small)', theme: compact, heights: ['30.75', '34', '40', '24', '38', '24', '38.75', '26'] },
];

export default function Sizes() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme, heights }) => {
        const rows = [
          <Button key="b" variant="contained">Save</Button>,
          <IconButton key="i" aria-label="Delete task"><DeleteIcon /></IconButton>,
          <TextField key="t" label="Title" defaultValue="Write report" sx={{ width: 150 }} />,
          <Chip key="c" label="Open" />,
          <Checkbox key="cb" defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />,
          <Switch key="s" defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />,
          <ToggleButtonGroup key="tg" value="list" aria-label="View">
            <ToggleButton value="list">List</ToggleButton>
            <ToggleButton value="board">Board</ToggleButton>
          </ToggleButtonGroup>,
          <Pagination key="p" count={3} page={1} />,
        ];
        return (
          <ThemeProvider key={label} theme={theme}>
            <Box sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {label}
              </Typography>
              <Stack spacing={1}>
                {rows.map((node, index) => (
                  <Stack key={index} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Typography component="code" sx={{ width: 44, flexShrink: 0, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                      {heights[index]}
                    </Typography>
                    {node}
                  </Stack>
                ))}
              </Stack>
            </Box>
          </ThemeProvider>
        );
      })}
    </Box>
  );
}
```

表、一覧、Toolbarは次のとおりです。Tableの見出しの行と本文の行は、それぞれ20px低くなります。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><code class="MuiTypography-root x3">Default</code><header class="x0" style="--Paper-shadow: none;"><div class="x4">Tasks</div></header><table class="x5"><thead class="x6"><tr class="x7"><th class="x8" scope="col">Task</th><th class="x8" scope="col">Owner</th><th class="x8" scope="col">Due</th></tr></thead><tbody class="x9"><tr class="x7"><td class="xa">Write report</td><td class="xa">Alex</td><td class="xa">Fri</td></tr><tr class="x7"><td class="xa">Review budget</td><td class="xa">Sam</td><td class="xa">Mon</td></tr></tbody></table><div class="xb"><ul class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Write report</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Fri</p></div></div><div class="xd" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Review budget</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Mon</p></div></div></ul></div></div><div class="x2"><code class="MuiTypography-root x3">compact recipe</code><header class="x0" style="--Paper-shadow: none;"><div class="xh">Tasks</div></header><table class="x5"><thead class="x6"><tr class="x7"><th class="xi" scope="col">Task</th><th class="xi" scope="col">Owner</th><th class="xi" scope="col">Due</th></tr></thead><tbody class="x9"><tr class="x7"><td class="xj">Write report</td><td class="xj">Alex</td><td class="xj">Fri</td></tr><tr class="x7"><td class="xj">Review budget</td><td class="xj">Sam</td><td class="xj">Mon</td></tr></tbody></table><div class="xb"><ul class="xc"><div class="xk" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xl">Write report</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Fri</p></div></div><div class="xk" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xl">Review budget</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Mon</p></div></div></ul></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x2{display:flex;flex-direction:column;padding:8px;background-color:#fff;color:rgba(0,0,0,0.87);min-width:0}.xf,.x3,.xl,.xg{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xf,.x3{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x3{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.xl,.xg{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xg{color:rgba(0,0,0,0.6)}.x4,.xh{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px}.x4{min-height:56px}.xh{min-height:48px}.x5{display:table;width:100%;border-collapse:collapse;border-spacing:0}.x6{display:table-header-group}.x7{color:inherit;display:table-row;vertical-align:middle}.xa,.x8,.xi,.xj{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87)}.x8,.xi{line-height:1.5rem;font-weight:500}.xi{padding:6px 16px}.xj{padding:6px 16px}.x9{display:table-row-group}.xb{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12)}.xc{list-style:none;margin:0;padding:0;position:relative}.xd,.xk{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.xk{padding-top:4px;padding-bottom:4px}.xe{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:12px}@media (min-width:600px){.x4{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.x4{min-height:48px}}}@media (min-width:600px){.x4{min-height:64px}}.x5 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}.MuiTypography-root:where(.xe .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xe .MuiListItemText-secondary){display:block}@media (min-width:600px){.xh{padding-left:24px;padding-right:24px}}</style>
```

```tsx:TableList.tsx
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// compact レシピのうち、Toolbar・Table・List のぶん
const compact = createTheme({
  components: {
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'compact recipe', theme: compact },
];

const TASKS = [
  { title: 'Write report', owner: 'Alex', due: 'Fri' },
  { title: 'Review budget', owner: 'Sam', due: 'Mon' },
];

export default function TableList() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 1, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <AppBar position="static" elevation={0}>
              <Toolbar>Tasks</Toolbar>
            </AppBar>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Task</TableCell>
                  <TableCell>Owner</TableCell>
                  <TableCell>Due</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TASKS.map((task) => (
                  <TableRow key={task.title}>
                    <TableCell>{task.title}</TableCell>
                    <TableCell>{task.owner}</TableCell>
                    <TableCell>{task.due}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Paper variant="outlined">
              <List disablePadding>
                {TASKS.map((task) => (
                  <ListItemButton key={task.title}>
                    <ListItemText primary={task.title} secondary={`Due ${task.due}`} />
                  </ListItemButton>
                ))}
              </List>
            </Paper>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

### Toolbarと上のバー

`variant="dense"`のToolbarは、画面の幅に関係なく`minHeight: 48`です。既定（`regular`）のToolbarは`theme.mixins.toolbar`の値を使い、幅600px以上で64px、未満で56pxです。AppBarの下に中身を置くとき、`theme.mixins.toolbar`で上の余白を取っている画面は、denseにするとAppBarより余白のほうが大きくなります。`<Toolbar />`を空で置いて余白を取っている画面なら、同じdenseの高さになります。

### 余白（spacing）と文字の大きさ

`spacing`（既定は8px）を小さくしても、Button、TextField、Chip、Tableのセルなどの大きさは変わりません。これらの部品は、余白を`theme.spacing()`ではなく固定のpxで書いているためです。v9.6.0で`theme.spacing()`を使っている部品は、Toolbarの左右の余白、AccordionSummaryとAccordionDetailsの余白、ListItemIconの幅、Dividerの余白、MenuItemの区切り、Tabのアイコンの間隔などです。`spacing`が変えるのは主に、画面のコードの`sx`の`p: 2`やStackの`spacing={2}`、Gridの間隔です。

`typography.fontSize`（既定は14）を小さくすると、`typography`のすべてのバリアントが同じ割合で小さくなります。`pxToRem()`が`fontSize / 14`を掛けるためです。13にすると、body1が16px → 約14.9px、captionが12px → 約11.1pxになります。12pxを下回る文字が出るので、`typography.fontSize`は変えずに、部品の大きさで詰めることを勧めます。

## unstable_enhanceDensityとの使い分け

### 何が変わるか

`unstable_enhanceDensity`は、テーマを受け取って、部品の高さと余白を共通の尺度で決めるテーマに作り直す関数です。v9.6.0の公式のドキュメントの説明（https://mui.com/material-ui/experimental-api/enhance-density/ ）では、次のとおりです。

- `touchTarget`（既定は32px）が、`size="medium"`の操作の部品の高さになる。`small`はそこから4px引いた28px、`large`は12px足した44px
- `iconSize`（既定は16px）が、IconButton、Checkbox、Radio、Chipの中のアイコンの大きさになる
- 余白は`xxSmall`（4px）から`xxLarge`（48px）までの7段で決まり、`theme.spacing('small')`のように名前で読める
- ButtonとToggleButtonは、どの大きさでも`typography.button`の文字（14px）を使う

同じ条件で測った高さは次のとおりです（`touchTarget`は既定の32px）。

| 部品 | 既定 | `enhanceDensity` |
| --- | --- | --- |
| Button（medium） | 36.5px | 32px |
| Button（small、large） | 30.75px、42.25px | 28px、44px |
| IconButton | 40px | 32px |
| TextField（outlined）、Select、Autocomplete | 56px | 32px |
| TextField（filled） | 56px | 48px |
| Checkbox、Radio | 42px | 32px（アイコン16px） |
| Chip | 32px | 32px |
| Table（見出しと本文の行） | 56.5px、53px | 40px、40px |
| ListItemButton | 48px | 32px |
| MenuItem | 36px | 32px |
| Toolbar | 64px | 48px |
| Tabs | 48px | 32px |
