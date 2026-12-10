---
title: "MUIリセット：大きさを詰める（1/2）"
---

この章では、ボタン、入力欄、表、一覧などの部品を、テーマだけで1段階小さくする方法を説明します。読み終えると、`size="small"`や`dense`を`defaultProps`で既定にする書き方、部品ごとに何pxから何pxになるか、v9.6.0で足された`unstable_enhanceDensity`との使い分け、指で操作する画面での注意が分かります。値はMaterial UI v9.6.0のものです。

この章の設定は、道具`mui-migrate modernize`の`compact`のレシピと同じ値です。

## 得るものと失うもの

得るものは次のとおりです。

- 1画面に入る行と入力欄が増える（Tableの本文の行は53pxから33px、TextFieldは56pxから40px）
- 画面のコードに`size="small"`や`dense`を書かなくて済む

失うものは次のとおりです。

- 指で押しやすい大きさ。Buttonは30.75px、IconButtonは34px、Checkboxは38pxになる
- 文字の大きさの一部。Buttonの文字は14pxから13px、ListとMenuItemの文字は16pxから14pxになる
- CheckboxとRadioのアイコンの大きさ。24pxから20pxになる

入力欄のラベルを枠の外の上に置く設定（「MUIリセット：入力欄のラベルを枠の外に置く」の章）と合わせると、ラベルのぶんの25pxが入力欄の上に加わります。40pxの入力欄は、ラベルを含めて65pxです。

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

次の見本は、操作の部品を既定と小さくした後で並べたものです。左の数は測った高さ（px）です。入力欄は、枠の高さだけを比べるためにラベルを付けていません。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">Default (medium)</code><div class="x7"><code class="x8">36.5</code><span class="x0" role="button" style="text-align: center;">Save</span></div><div class="x7"><code class="x8">40</code><span class="x1" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div><div class="x7"><code class="x8">56</code><div class="xa"><div class="MuiInputBase-formControl xb"><span aria-invalid="false" aria-label="Title" id="_r_4_" class="xc" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xd"><legend class="xe"><span aria-hidden="true">​</span></legend></fieldset></div></div></div><div class="x7"><code class="x8">32</code><div class="xf"><span class="xg">Open</span></div></div><div class="x7"><code class="x8">42</code><span class="Mui-checked xh"><input data-indeterminate="false" aria-label="Done" class="xi" type="checkbox" checked="" style=""><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="x7"><code class="x8">38</code><span class="xj"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked xk"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xi" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb xl"></span></span><span class="MuiSwitch-track xm"></span></span></div><div class="x7"><code class="x8">48.5</code><div role="group" class="xn" aria-label="View"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xo" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xo" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div><div class="x7"><code class="x8">32</code><nav aria-label="pagination navigation"><ul class="xp"><li><span class="Mui-disabled Mui-disabled xq" aria-label="Go to previous page" role="button"><svg class="xr" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xq" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xq" aria-label="Go to page 2" role="button">2</span></li><li><span class="xq" aria-label="Go to page 3" role="button">3</span></li><li><span class="xq" aria-label="Go to next page" role="button"><svg class="xr" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><div class="x5"><code class="x6">compact recipe (small)</code><div class="x7"><code class="x8">30.75</code><span class="x2" role="button" style="text-align: center;">Save</span></div><div class="x7"><code class="x8">34</code><span class="x3" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div><div class="x7"><code class="x8">40</code><div class="xa"><div class="MuiInputBase-formControl xb"><span aria-invalid="false" aria-label="Title" id="_r_8_" class="xs" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xd"><legend class="xe"><span aria-hidden="true">​</span></legend></fieldset></div></div></div><div class="x7"><code class="x8">24</code><div class="xt"><span class="xu">Open</span></div></div><div class="x7"><code class="x8">38</code><span class="Mui-checked xh"><input data-indeterminate="false" aria-label="Done" class="xi" type="checkbox" checked="" style=""><svg class="xv" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="x7"><code class="x8">24</code><span class="xw"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked xk"><input role="switch" aria-label="Notify me" class="MuiSwitch-input xi" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb xl"></span></span><span class="MuiSwitch-track xm"></span></span></div><div class="x7"><code class="x8">38.75</code><div role="group" class="xn" aria-label="View"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xx" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xx" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div><div class="x7"><code class="x8">26</code><nav aria-label="pagination navigation"><ul class="xp"><li><span class="Mui-disabled Mui-disabled xy" aria-label="Go to previous page" role="button"><svg class="xz" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xy" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xy" aria-label="Go to page 2" role="button">2</span></li><li><span class="xy" aria-label="Go to page 3" role="button">3</span></li><li><span class="xy" aria-label="Go to next page" role="button"><svg class="xz" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x2{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x2{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x1,.x3,.xh,.xk,.xo,.xx,.xq,.xy,.xa,.xj,.xw,.xn{display:inline-flex}.x1,.x3,.xh,.xk,.xo,.xx,.xq,.xy{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x1,.x3{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto}.x1{font-size:1.5rem;padding:8px;border-radius:50%;color:rgba(0,0,0,0.54)}.x3{border-radius:50%;color:rgba(0,0,0,0.54);padding:5px;font-size:1.125rem}.xh,.xk,.xo,.xx,.xq,.xy{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xh,.xk{padding:9px;border-radius:50%}.xh{color:rgba(0,0,0,0.6)}.xk{position:absolute;top:0;left:0;z-index:1;color:#fff}.xo,.xx,.xq,.xy{font-family:"Roboto","Helvetica","Arial",sans-serif}.xo,.xx{font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:4px;padding:11px;border:1px solid rgba(0,0,0,0.12);color:rgba(0,0,0,0.54)}.xx{padding:7px;font-size:0.8125rem}.xq,.xy{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:rgba(0,0,0,0.87)}.xy{min-width:26px;height:26px;border-radius:13px;margin:0 1px;padding:0 4px}.xa{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:150px}.xj,.xw{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xw{width:40px;height:24px;padding:7px}.xn{border-radius:4px}.mui-demo{justify-content:center;padding:24px;display:flex}.x4,.x7,.x5,.xp{display:flex}.x4,.x7{flex-direction:row}.x4{gap:calc(2 * var(--mui-spacing));width:100%}.x7{align-items:center}.x5{flex-direction:column;flex:1;min-width:0;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.xp{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x6,.x8{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x6{color:rgba(0,0,0,0.6)}.x8{width:44px;flex-shrink:0;color:rgba(0,0,0,0.6)}.x9,.xr,.xz,.xv{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x9,.xr,.xz{font-size:1.5rem}.xr,.xz{font-size:1.25rem;margin:0 -8px}.xz{font-size:1.125rem}.xv{font-size:1.25rem}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xc,.xs{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xc{padding:16.5px 14px}.xs{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xd{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xe{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.xf,.xt{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xt{height:24px}.xg,.xu{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xu{padding-left:8px;padding-right:8px}.xi{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xl{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xm{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:#000;opacity:0.38}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:8px}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-left:8px}.x0.Mui-disabled{color:rgba(0,0,0,0.26)}.x0.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x1.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xb.Mui-disabled{color:rgba(0,0,0,0.38)}.xb.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xc::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit}.xf.Mui-disabled{opacity:0.38}.xh.Mui-checked{color:#1976d2}.xh.Mui-disabled{color:rgba(0,0,0,0.26)}.xk.Mui-checked{transform:translateX(20px)}.xk.Mui-disabled{color:#f5f5f5}.xk.Mui-checked+.MuiSwitch-track{opacity:0.5}.xk.Mui-disabled+.MuiSwitch-track{opacity:0.12}.xk .MuiSwitch-input{left:-100%;width:300%}.xk.Mui-checked{color:#1976d2}.xk.Mui-checked.Mui-disabled{color:rgb(167,202,237)}.xk.Mui-checked+.MuiSwitch-track{background-color:#1976d2}@media (forced-colors: active){.xm{box-sizing:border-box;border:1px solid ButtonBorder}}.xn .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xn .MuiToggleButtonGroup-firstButton{border-top-right-radius:0;border-bottom-right-radius:0}.xn .MuiToggleButtonGroup-lastButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xn .MuiToggleButtonGroup-lastButton.Mui-disabled{border-left:1px solid transparent}.xo.Mui-disabled{color:rgba(0,0,0,0.26);border:1px solid rgba(0,0,0,0.12)}.xo.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xq.Mui-disabled{opacity:0.38}.xq.Mui-selected{background-color:rgba(0,0,0,0.08)}.xq.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.xq.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}.x2.Mui-disabled{color:rgba(0,0,0,0.26)}.x2.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x3.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xs::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xs:invalid{box-shadow:none}.xs::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xs::-webkit-input-placeholder{opacity:0!important}.xs.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xs:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xs:-webkit-autofill{border-radius:inherit}.xt.Mui-disabled{opacity:0.38}.xw .MuiSwitch-thumb{width:16px;height:16px}.xw .MuiSwitch-switchBase{padding:4px}.xw .MuiSwitch-switchBase.Mui-checked{transform:translateX(16px)}.xx.Mui-disabled{color:rgba(0,0,0,0.26);border:1px solid rgba(0,0,0,0.12)}.xx.Mui-selected{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08)}.xy.Mui-disabled{opacity:0.38}.xy.Mui-selected{background-color:rgba(0,0,0,0.08)}.xy.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.xy.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}</style>
```

:::details Sizes.tsx（コード、110行）
```tsx:Sizes.tsx
import DeleteIcon from '@mui/icons-material/Delete';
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
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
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

// 入力欄の幅（px）。高さだけを比べるので、幅は左右で同じにする
const FIELD_WIDTH = 150;

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 測った高さと部品を横に並べる1行
const SizeRow = styled(Stack)({
  alignItems: 'center',
});

// 測った高さ（px）
const Height = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  width: theme.spacing(5.5),
  flexShrink: 0,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄の高さだけを比べるので、ラベルは付けない（読み上げ用の名前はaria-labelで付ける）
const TitleField = styled(TextField)({
  width: FIELD_WIDTH,
});

const PARTS = [
  <Button key="button" variant="contained">
    Save
  </Button>,
  <IconButton key="icon-button" aria-label="Delete task">
    <DeleteIcon />
  </IconButton>,
  <TitleField key="text-field" defaultValue="Write report" slotProps={{ htmlInput: { 'aria-label': 'Title' } }} />,
  <Chip key="chip" label="Open" />,
  <Checkbox key="checkbox" defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />,
  <Switch key="switch" defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />,
  <ToggleButtonGroup key="toggle" value="list" aria-label="View">
    <ToggleButton value="list">List</ToggleButton>
    <ToggleButton value="board">Board</ToggleButton>
  </ToggleButtonGroup>,
  <Pagination key="pagination" count={3} page={1} />,
];

export default function Sizes() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {COLUMNS.map(({ label, theme, heights }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <ThemeName>{label}</ThemeName>
            {PARTS.map((part, index) => (
              <SizeRow key={part.key} direction="row" spacing={1}>
                <Height>{heights[index]}</Height>
                {part}
              </SizeRow>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

表、一覧、Toolbarは次のとおりです。Tableの見出しの行と本文の行は、それぞれ20px低くなります。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><code class="x3">Default</code><header class="x0" style="--Paper-shadow: none;"><div class="x4">Tasks</div></header><table class="x5"><thead class="x6"><tr class="x7"><th class="x8" scope="col">Task</th><th class="x8" scope="col">Owner</th><th class="x8" scope="col">Due</th></tr></thead><tbody class="x9"><tr class="x7"><td class="xa">Write report</td><td class="xa">Alex</td><td class="xa">Fri</td></tr><tr class="x7"><td class="xa">Review budget</td><td class="xa">Sam</td><td class="xa">Mon</td></tr></tbody></table><div class="xb"><ul class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Write report</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Fri</p></div></div><div class="xd" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Review budget</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Mon</p></div></div></ul></div></div><div class="x2"><code class="x3">compact recipe</code><header class="x0" style="--Paper-shadow: none;"><div class="xh">Tasks</div></header><table class="x5"><thead class="x6"><tr class="x7"><th class="xi" scope="col">Task</th><th class="xi" scope="col">Owner</th><th class="xi" scope="col">Due</th></tr></thead><tbody class="x9"><tr class="x7"><td class="xj">Write report</td><td class="xj">Alex</td><td class="xj">Fri</td></tr><tr class="x7"><td class="xj">Review budget</td><td class="xj">Sam</td><td class="xj">Mon</td></tr></tbody></table><div class="xb"><ul class="xc"><div class="xk" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xl">Write report</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Fri</p></div></div><div class="xk" tabindex="0" role="button"><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xl">Review budget</span><p class="MuiTypography-root MuiListItemText-secondary xg">Due Mon</p></div></div></ul></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x2{display:flex}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));width:100%}.x2{flex-direction:column;flex:1;min-width:0;padding:8px;color:rgba(0,0,0,0.87);background-color:#fff}.x3{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x4,.xh{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px}.x4{min-height:56px}.xh{min-height:48px}.x5{display:table;width:100%;border-collapse:collapse;border-spacing:0}.x6{display:table-header-group}.x7{color:inherit;display:table-row;vertical-align:middle}.xa,.x8,.xi,.xj{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87)}.x8,.xi{line-height:1.5rem;font-weight:500}.xi{padding:6px 16px}.xj{padding:6px 16px}.x9{display:table-row-group}.xb{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12)}.xc{list-style:none;margin:0;padding:0;position:relative}.xd,.xk{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.xk{padding-top:4px;padding-bottom:4px}.xe{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.xf,.xl,.xg{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xf{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xl,.xg{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xg{color:rgba(0,0,0,0.6)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:12px}@media (min-width:600px){.x4{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.x4{min-height:48px}}}@media (min-width:600px){.x4{min-height:64px}}.x5 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}.MuiTypography-root:where(.xe .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xe .MuiListItemText-secondary){display:block}@media (min-width:600px){.xh{padding-left:24px;padding-right:24px}}</style>
```

:::details TableList.tsx（コード、94行）
```tsx:TableList.tsx
import AppBar from '@mui/material/AppBar';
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
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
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

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function TableList() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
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
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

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
