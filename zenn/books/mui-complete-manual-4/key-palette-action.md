---
title: "テーマのキー：palette.action"
---

`palette.action`は、操作できる部品の状態ごとの見た目を決める値です。ポインターを乗せたとき、選択中、フォーカスしたとき、無効のときに、部品の地や文字をどれだけ濃く、または薄くするかが、ここに入っています。この章では、`palette.action`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.action.active` | `rgba(0, 0, 0, 0.54)` | `#fff` | `--mui-palette-action-active` |
| `palette.action.hover` | `rgba(0, 0, 0, 0.04)` | `rgba(255, 255, 255, 0.08)` | `--mui-palette-action-hover` |
| `palette.action.hoverOpacity` | `0.04` | `0.08` | `--mui-palette-action-hoverOpacity` |
| `palette.action.selected` | `rgba(0, 0, 0, 0.08)` | `rgba(255, 255, 255, 0.16)` | `--mui-palette-action-selected` |
| `palette.action.selectedOpacity` | `0.08` | `0.16` | `--mui-palette-action-selectedOpacity` |
| `palette.action.disabled` | `rgba(0, 0, 0, 0.26)` | `rgba(255, 255, 255, 0.3)` | `--mui-palette-action-disabled` |
| `palette.action.disabledBackground` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | `--mui-palette-action-disabledBackground` |
| `palette.action.disabledOpacity` | `0.38` | ライトと同じ | `--mui-palette-action-disabledOpacity` |
| `palette.action.focus` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | `--mui-palette-action-focus` |
| `palette.action.focusOpacity` | `0.12` | ライトと同じ | `--mui-palette-action-focusOpacity` |
| `palette.action.activatedOpacity` | `0.12` | `0.24` | `--mui-palette-action-activatedOpacity` |
| `palette.action.activeChannel` | `0 0 0` | `255 255 255` | `--mui-palette-action-activeChannel` |
| `palette.action.selectedChannel` | `0 0 0` | `255 255 255` | `--mui-palette-action-selectedChannel` |

`activeChannel`と`selectedChannel`の2つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.action.active</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.54)"></span><span class="val">rgba(0, 0, 0, 0.54)</span></div><div class="cell d"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div></div><div class="row"><code class="name">palette.action.hover</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.04)"></span><span class="val">rgba(0, 0, 0, 0.04)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.08)"></span><span class="val">rgba(255, 255, 255, 0.08)</span></div></div><div class="row"><code class="name">palette.action.selected</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.08)"></span><span class="val">rgba(0, 0, 0, 0.08)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.16)"></span><span class="val">rgba(255, 255, 255, 0.16)</span></div></div><div class="row"><code class="name">palette.action.disabled</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.26)"></span><span class="val">rgba(0, 0, 0, 0.26)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.3)"></span><span class="val">rgba(255, 255, 255, 0.3)</span></div></div><div class="row"><code class="name">palette.action.disabledBackground</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.12)"></span><span class="val">rgba(0, 0, 0, 0.12)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.12)"></span><span class="val">rgba(255, 255, 255, 0.12)</span></div></div><div class="row"><code class="name">palette.action.focus</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.12)"></span><span class="val">rgba(0, 0, 0, 0.12)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.12)"></span><span class="val">rgba(255, 255, 255, 0.12)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

キーには2つの種類があります。

- 色のキー（`active`、`hover`、`selected`、`disabled`、`disabledBackground`、`focus`）。ライトでは黒、ダークでは白の濃さを変えた色で、そのまま地や文字に使います
- 濃さのキー（`Opacity`で終わる5つ）。0から1の数です。部品は、自分の色（`palette.primary.main`など）にこの濃さを掛けて、状態の色を作ります

2つの種類は、互いに計算されません。たとえば`hoverOpacity`を変えても、`hover`の色は変わりません。どちらを使うかは部品ごとに決まっているので、両方を合わせて変えます。

## 状態ごとの見た目

次の見本は、同じ部品を状態ごとに並べたものです。見本は動かないので、ポインターを乗せたときとフォーカスしたときの見た目は、部品が使うのと同じ値を最初から当てて描いています。

```html-embed
<div class="mui-demo"><div class="x3"><div class="x4"><ul class="x5" aria-label="Task states"><div class="x6" tabindex="0" role="button"><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Default</span><p class="MuiTypography-root MuiListItemText-secondary x9">no state</p></div></div><div class="xa" tabindex="0" role="button"><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Hover</span><p class="MuiTypography-root MuiListItemText-secondary x9">action.hover</p></div></div><div class="Mui-focusVisible x6" tabindex="0" role="button"><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Focus</span><p class="MuiTypography-root MuiListItemText-secondary x9">action.focus</p></div></div><div class="Mui-selected x6" tabindex="0" role="button"><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Selected</span><p class="MuiTypography-root MuiListItemText-secondary x9">primary.main × selectedOpacity</p></div></div><div class="Mui-selected Mui-focusVisible x6" tabindex="0" role="button"><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Selected + focus</span><p class="MuiTypography-root MuiListItemText-secondary x9">selectedOpacity + focusOpacity</p></div></div><div class="Mui-disabled Mui-disabled x6" tabindex="-1" role="button" aria-disabled="true"><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Disabled</span><p class="MuiTypography-root MuiListItemText-secondary x9">opacity: disabledOpacity</p></div></div></ul></div><div class="xb"><p class="MuiTypography-root x9">Disabled: action.disabled and action.disabledBackground</p><div class="xc"><span class="Mui-disabled x0" role="button" style="text-align: center;">Save</span><span class="Mui-disabled x1" role="button" style="text-align: center;">Cancel</span><span class="Mui-disabled Mui-disabled x2" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span><span class="Mui-checked Mui-disabled xe"><input disabled="" data-indeterminate="false" aria-label="Done" class="xf" type="checkbox" checked="" style=""><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><div class="Mui-disabled xg"><span class="xh">Archived</span></div></div><p class="MuiTypography-root x9">Active and selected: action.active and action.selected</p><div class="xc"><span class="x2" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span><div class="xg"><span class="xh">Backlog</span></div><div role="group" class="xi" aria-label="Range"><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton xj" aria-pressed="false" role="button" style="text-align: center;">Day</span><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton xj" aria-pressed="true" role="button" style="text-align: center;">Week</span><span class="Mui-disabled MuiToggleButtonGroup-grouped Mui-disabled MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton xj" aria-pressed="false" role="button" style="text-align: center;">Month</span></div></div><nav aria-label="Task pages"><ul class="xk"><li><span class="xl" aria-label="Go to previous page" role="button"><svg class="xm" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="xl" aria-label="Go to page 1" role="button">1</span></li><li><span class="Mui-selected xl" aria-current="page" aria-label="page 2" role="button">2</span></li><li><span class="xl" aria-label="Go to page 3" role="button">3</span></li><li><span class="xl" aria-label="Go to page 4" role="button">4</span></li><li><span class="xl" aria-label="Go to page 5" role="button">5</span></li><li><span class="xl" aria-label="Go to next page" role="button"><svg class="xm" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-hover:rgba(0,0,0,0.04);--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0,0,0,0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255,255,255,0.08);--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255,255,255,0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.x0,.x1{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2,.x6,.xa,.xe,.xj,.xl,.xi{display:inline-flex}.x2,.x6,.xa,.xe,.xj,.xl{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x2{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.x6,.xa,.xe,.xj,.xl{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x6,.xa{display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-top:4px;padding-bottom:4px}.xa{background-color:var(--mui-palette-action-hover)}.xe{padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.xj,.xl{font-family:"Roboto","Helvetica","Arial",sans-serif}.xj{font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active);padding:7px;font-size:0.8125rem}.xl{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);min-width:26px;height:26px;border-radius:13px;margin:0 1px;padding:0 4px}.xi{border-radius:var(--mui-shape-borderRadius)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing));align-items:start}.x4{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider)}.x5{list-style:none;margin:0;padding:0;position:relative}.x7{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.x8,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x9{color:var(--mui-palette-text-secondary)}.xb,.xc,.xk{display:flex}.xb{flex-direction:column}.xc{flex-direction:row;gap:var(--mui-spacing);flex-wrap:wrap;align-items:center}.xk{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.xd,.xm{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xm{font-size:1.25rem;margin:0 -8px;font-size:1.125rem}.xf{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xg{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xh{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.x6.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.x6.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.x6.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.MuiTypography-root:where(.x7 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x7 .MuiListItemText-secondary){display:block}.xa.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.xa.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.xa.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.xa.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.xb>:not(style):not(style){margin:0}.xb>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x0.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.x0.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x2.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.xe.Mui-checked{color:var(--mui-palette-primary-main)}.xe.Mui-disabled{color:var(--mui-palette-action-disabled)}.xg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.xi .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.xi .MuiToggleButtonGroup-firstButton,.xi .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.xi .MuiToggleButtonGroup-lastButton,.xi .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.xi .MuiToggleButtonGroup-lastButton.Mui-disabled,.xi .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.xj.Mui-disabled{color:var(--mui-palette-action-disabled);border:1px solid var(--mui-palette-action-disabledBackground)}.xj.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.xl.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.xl.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.xl.Mui-selected{background-color:var(--mui-palette-action-selected)}.xl.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.xl.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.xl.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

:::details States.tsx（コード、93行）
```tsx:States.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 左右に同じ幅で並べる2列。列の高さは中身に合わせ、上でそろえる
const TwoColumns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

export default function States() {
  return (
    <TwoColumns>
      <Paper variant="outlined">
        <List dense disablePadding aria-label="Task states">
          <ListItemButton>
            <ListItemText primary="Default" secondary="no state" />
          </ListItemButton>
          {/* 見本は動かないので、ポインターを乗せたときの地をsxで当てる */}
          <ListItemButton sx={{ bgcolor: 'action.hover' }}>
            <ListItemText primary="Hover" secondary="action.hover" />
          </ListItemButton>
          {/* Mui-focusVisibleのクラスを付けると、キーボードでフォーカスしたときの地になる */}
          <ListItemButton className="Mui-focusVisible">
            <ListItemText primary="Focus" secondary="action.focus" />
          </ListItemButton>
          <ListItemButton selected>
            <ListItemText primary="Selected" secondary="primary.main × selectedOpacity" />
          </ListItemButton>
          <ListItemButton selected className="Mui-focusVisible">
            <ListItemText primary="Selected + focus" secondary="selectedOpacity + focusOpacity" />
          </ListItemButton>
          <ListItemButton disabled>
            <ListItemText primary="Disabled" secondary="opacity: disabledOpacity" />
          </ListItemButton>
        </List>
      </Paper>
      <Stack spacing={2}>
        <Typography variant="body2" color="textSecondary">
          Disabled: action.disabled and action.disabledBackground
        </Typography>
        <ControlRow direction="row" spacing={1} useFlexGap>
          <Button variant="contained" disabled>
            Save
          </Button>
          <Button variant="outlined" disabled>
            Cancel
          </Button>
          <IconButton disabled aria-label="Delete task">
            <DeleteIcon />
          </IconButton>
          <Checkbox disabled defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
          <Chip label="Archived" disabled />
        </ControlRow>
        <Typography variant="body2" color="textSecondary">
          Active and selected: action.active and action.selected
        </Typography>
        <ControlRow direction="row" spacing={1} useFlexGap>
          <IconButton aria-label="Delete task">
            <DeleteIcon />
          </IconButton>
          <Chip label="Backlog" />
          <ToggleButtonGroup value="week" exclusive size="small" aria-label="Range">
            <ToggleButton value="day">Day</ToggleButton>
            <ToggleButton value="week">Week</ToggleButton>
            <ToggleButton value="month" disabled>
              Month
            </ToggleButton>
          </ToggleButtonGroup>
        </ControlRow>
        <Pagination count={5} page={2} size="small" aria-label="Task pages" />
      </Stack>
    </TwoColumns>
  );
}
```
:::

選択中の部品にポインターを乗せたときと、フォーカスしたときは、2つの濃さを足して使います。たとえば選択中のListItemButtonにポインターを乗せると、地は`palette.primary.main`に`selectedOpacity + hoverOpacity`（ライトで`0.12`）の濃さを掛けた色です。次の見本は、部品が作る色を、濃さの組み合わせごとに並べたものです。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="--state-opacity: 0.04;">Hover</div><div class="x3">hoverOpacity = 0.04</div></div><div class="x1"><div class="x2" style="--state-opacity: 0.08;">Selected</div><div class="x3">selectedOpacity = 0.08</div></div><div class="x1"><div class="x2" style="--state-opacity: 0.12;">Selected + hover</div><div class="x3">selectedOpacity + hoverOpacity = 0.12</div></div><div class="x1"><div class="x2" style="--state-opacity: 0.12;">Focus</div><div class="x3">focusOpacity = 0.12</div></div><div class="x1"><div class="x2" style="--state-opacity: 0.2;">Selected + focus</div><div class="x3">selectedOpacity + focusOpacity = 0.2</div></div><div class="x1"><div class="x2" style="--state-opacity: 0.12;">Activated</div><div class="x3">activatedOpacity = 0.12</div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column;width:100%;max-width:560px}.x1{flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.x2{flex:0 0 160px;padding:calc(1.5 * var(--mui-spacing)) calc(2 * var(--mui-spacing));border-radius:4px;color:var(--mui-palette-primary-main);font-weight:500;background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--state-opacity)))}.x3{font-size:0.8125rem;min-width:0;overflow-wrap:anywhere}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:var(--mui-spacing)}</style>
```

:::details Opacities.tsx（コード、57行）
```tsx:Opacities.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import { styled, useTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

type Row = { label: string; keys: string; opacity: number };

// 見本の幅をそろえて、右の式の始まりを合わせる
const SWATCH_WIDTH = 160;

// 見本と式を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const StateRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

// 部品と同じ計算で、primary.mainに濃さを掛けた地を描く。
// 濃さは行ごとに違う連続した値なので、CSS変数で受け取る
const StateSwatch = styled('div')(({ theme }) => ({
  flex: `0 0 ${SWATCH_WIDTH}px`,
  padding: theme.spacing(1.5, 2),
  borderRadius: theme.shape.borderRadius,
  color: theme.vars.palette.primary.main,
  fontWeight: theme.typography.fontWeightMedium,
  backgroundColor: theme.alpha(theme.vars.palette.primary.main, 'var(--state-opacity)'),
}));

// 濃さを求める式。長い式が見本の幅からはみ出さないように、語の途中でも折り返す
const Formula = styled('div')(({ theme }) => ({
  fontSize: theme.typography.pxToRem(13),
  minWidth: 0,
  overflowWrap: 'anywhere',
}));

export default function Opacities() {
  const theme = useTheme();
  const { hoverOpacity, selectedOpacity, focusOpacity, activatedOpacity } = theme.palette.action;
  // 部品はprimary.mainなどにこの濃さを掛ける。選択中は2つの濃さを足す
  const rows: Row[] = [
    { label: 'Hover', keys: 'hoverOpacity', opacity: hoverOpacity },
    { label: 'Selected', keys: 'selectedOpacity', opacity: selectedOpacity },
    { label: 'Selected + hover', keys: 'selectedOpacity + hoverOpacity', opacity: selectedOpacity + hoverOpacity },
    { label: 'Focus', keys: 'focusOpacity', opacity: focusOpacity },
    { label: 'Selected + focus', keys: 'selectedOpacity + focusOpacity', opacity: selectedOpacity + focusOpacity },
    { label: 'Activated', keys: 'activatedOpacity', opacity: activatedOpacity },
  ];
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 560 }}>
      {rows.map((row) => (
        <StateRow key={row.label} direction="row" spacing={2} useFlexGap>
          <StateSwatch style={{ '--state-opacity': row.opacity } as CSSProperties}>{row.label}</StateSwatch>
          <Formula>
            {row.keys} = {Number(row.opacity.toFixed(2))}
          </Formula>
        </StateRow>
      ))}
    </Stack>
  );
}
```
:::

## `palette.action.active`

操作できるアイコンの色です。既定値は、ライトが`rgba(0, 0, 0, 0.54)`、ダークが`#fff`です。

v9.6.0の部品では、次のところに使われます。

- IconButton（`color="default"`）のアイコン
- ListItemIcon、InputAdornment、AccordionSummaryの開閉のアイコン、NativeSelectの矢印
- `color="action"`のIconとSvgIcon（`<DeleteIcon color="action" />`）
- 選択していない`color="standard"`のToggleButtonの文字
- ポインターを乗せたときの地の元の色。IconButton（`color="default"`）、Checkbox・Radio（`color="default"`）、選択していないSwitchの丸い地は、この色に`hoverOpacity`の濃さを掛けた色です

## `palette.action.hover`

ポインターを乗せたときの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.04)`、ダークが`rgba(255, 255, 255, 0.08)`です。

v9.6.0の部品では、次のところに使われます。

- ListItemButton、MenuItem、PaginationItemにポインターを乗せたときの地
- `hover`のpropを付けたTableRowにポインターを乗せたときの地
- `variant="outlined"`の押せるChip（`onClick`あり）にポインターを乗せたときの地
- Autocompleteの候補のうち、キーボードやポインターで選んでいる候補（`focused`）の地
- `animation="wave"`のSkeletonで、左から右へ流れる明るい部分

タッチの端末（`@media (hover: none)`）では、ポインターを乗せたときの地を消します。

## `palette.action.hoverOpacity`

ポインターを乗せたときの地の濃さです。既定値は、ライトが`0.04`、ダークが`0.08`です。

部品は、自分の色にこの濃さを掛けて地を作ります。

- Buttonの`text`と`outlined`の地。`palette[color].main`に掛けます（`color="inherit"`のときは`palette.text.primary`）
- IconButton、Checkbox、Radio、Switchの丸い地。`color`を指定したときは`palette[color].main`、`color="default"`のときは`palette.action.active`に掛けます
- ToggleButtonの地。`palette.text.primary`に掛けます
- 押せるChip（`variant="outlined"`で`color`を指定したもの）の地
- CardActionAreaで、ポインターを乗せたときに重ねる層（`focusHighlight`）の透明度
- 選択中のListItemButton、MenuItem、TableRow、ToggleButton、PaginationItem、Autocompleteの候補と、`color="default"`の押せるChipにポインターを乗せたとき。`selectedOpacity`に足します

## `palette.action.selected`

選択中の地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.08)`、ダークが`rgba(255, 255, 255, 0.16)`です。

この色をそのまま使うのは、色を持たない部品です。

- `color="default"`で`variant="filled"`のChipの地（選択中でなくても、この色です）
- `color="standard"`のPaginationの、選択中のページの地
- Autocompleteで、選択中かつ選んでいる（`focused`）候補を、タッチの端末で描くときの地

`color="default"`の押せるChipにポインターを乗せたときは、この色の濃さを`selectedOpacity + hoverOpacity`（ライトで`0.12`）に置き換えた色になります。削除できるChip（`onDelete`あり）と押せるChipにフォーカスしたときは、濃さを`selectedOpacity + focusOpacity`に置き換えます。

## `palette.action.selectedOpacity`

選択中の地の濃さです。既定値は、ライトが`0.08`、ダークが`0.16`です。

選択中のListItemButton、MenuItem、TableRowの地は、`palette.primary.main`にこの濃さを掛けた色です。ほかに、選択中のToggleButton（`palette[color].main`か`palette.text.primary`に掛けます）と、Autocompleteで選択中の候補の地に使われます。

## `palette.action.disabled`

無効のときの文字とアイコンの色です。既定値は、ライトが`rgba(0, 0, 0, 0.26)`、ダークが`rgba(255, 255, 255, 0.3)`です。

v9.6.0の部品では、次のところに使われます。

- `disabled`のButton（すべての`variant`）とFabの文字
- `disabled`のIconButton、Checkbox、Radio、ToggleButton、NativeSelectの矢印の色
- `disabled`のOutlinedInputの枠、ButtonGroupの区切りの線
- `color="disabled"`のIconとSvgIcon
- Ratingの空の星、MobileStepperの`dots`の点（現在位置でない点）
- `loading`のButtonとIconButtonの、回る印の色
- PaginationItemで、選択中かつ無効のページの文字

文字の部品（TextFieldのラベル、Tabなど）の無効の色は、`palette.text.disabled`です。

## `palette.action.disabledBackground`

無効のときの地と枠の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

- `disabled`の`variant="contained"`のButtonとFabの地
- `disabled`の`variant="outlined"`のButtonとToggleButtonの枠
- `disabled`のAccordionの地
- `variant="outlined"`のPaginationで、選択中かつ無効のページの枠

## `palette.action.disabledOpacity`

無効のときに、部品の全体に掛ける透明度です。既定値は、ライトとダークのどちらも`0.38`です。

次の部品は、無効のとき文字や地の色を変えず、全体を`opacity`で薄くします。

- ListItemButton、MenuItem、Chip、AccordionSummary、PaginationItem、Rating
- Autocompleteの無効の候補（`aria-disabled="true"`）
- `textColor="inherit"`のTab

## `palette.action.focus`

フォーカスしたときの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

キーボードでフォーカスした（`focusVisible`）ListItemButton、MenuItem、AccordionSummary、PaginationItem、`variant="outlined"`の押せるChip、Autocompleteの候補の地に使われます。TablePaginationの行数のSelectにフォーカスしたときの地にも使われます。

テーマに`focusVisible`を指定すると、これらの部品はフォーカスの地の代わりに輪を描きます。既定のテーマには`focusVisible`が無いので、この地が使われます。

## `palette.action.focusOpacity`

フォーカスしたときの地の濃さです。既定値は、ライトとダークのどちらも`0.12`です。

- `variant="outlined"`で`color`を指定した押せるChipにフォーカスしたときの地。`palette[color].main`に掛けます（`filled`のChipは`palette[color].dark`が地になり、この値を使いません）
- `variant="outlined"`で`color`を指定したPaginationの選択中のページに、ポインターを乗せたときとフォーカスしたとき。`activatedOpacity`に足します
- 選択中のListItemButton、MenuItem、PaginationItem、Autocompleteの候補にフォーカスしたとき。`selectedOpacity`に足します
- `color="default"`の、削除できるChipと押せるChipにフォーカスしたとき。`selectedOpacity`に足し、`palette.action.selected`の濃さを置き換えます
- CardActionAreaにフォーカスしたときに重ねる層の透明度

## `palette.action.activatedOpacity`

有効になっている状態の濃さです。既定値は、ライトが`0.12`、ダークが`0.24`です。

v9.6.0の部品で使うのは2つです。

- `variant="outlined"`で`color`を指定したPaginationの、選択中のページの地。`palette[color].main`に掛けます。ポインターを乗せたときとフォーカスしたときは、`focusOpacity`を足します
- `enableTrackSlot`を付けたCircularProgressの、輪の下に敷く線の透明度

## 変え方

`createTheme()`の`palette.action`に、変えたいキーだけを渡します。色のキーと濃さのキーは互いに計算されないので、同じ状態の2つを合わせて変えます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    action: {
      hover: 'rgba(0, 0, 0, 0.06)',
      hoverOpacity: 0.06,
      selected: 'rgba(0, 0, 0, 0.12)',
      selectedOpacity: 0.12,
      focus: 'rgba(0, 0, 0, 0.16)',
      focusOpacity: 0.16,
      disabledOpacity: 0.5,
    },
  },
});
```

次の見本は、上のテーマで、状態ごとの見本と同じ部品を描いたものです。選択中の地が濃くなり、無効の項目が既定より濃く見えます。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><ul class="x4" aria-label="Task states"><div class="x5" tabindex="0" role="button"><div class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Default</span></div></div><div class="x8" tabindex="0" role="button"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary x7">Hover</span><p class="MuiTypography-root MuiListItemText-secondary xa">rgba(0, 0, 0, 0.06)</p></div></div><div class="Mui-focusVisible x5" tabindex="0" role="button"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary x7">Focus</span><p class="MuiTypography-root MuiListItemText-secondary xa">rgba(0, 0, 0, 0.16)</p></div></div><div class="Mui-selected x5" tabindex="0" role="button"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary x7">Selected</span><p class="MuiTypography-root MuiListItemText-secondary xa">selectedOpacity: 0.12</p></div></div><div class="Mui-disabled Mui-disabled x5" tabindex="-1" role="button" aria-disabled="true"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary x7">Disabled</span><p class="MuiTypography-root MuiListItemText-secondary xa">disabledOpacity: 0.5</p></div></div></ul></div><div class="xb"><span class="Mui-disabled x0" role="button" style="text-align: center;">Save</span><span class="Mui-disabled x1" role="button" style="text-align: center;">Cancel</span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87);width:100%;max-width:560px}.x3{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12)}.x4{list-style:none;margin:0;padding:0;position:relative}.x5,.x8{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x8{background-color:rgba(0,0,0,0.06)}.x6,.x9{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x9{margin-top:6px;margin-bottom:6px}.x7,.xa{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x7{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xa{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0,0,0,0.6)}.xb{display:flex;flex-direction:row;gap:8px;margin-top:16px;flex-wrap:wrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-selected{background-color:rgba(25,118,210,0.12)}.x5.Mui-selected.Mui-focusVisible{background-color:rgba(25,118,210,0.28)}.x5.Mui-focusVisible{background-color:rgba(0,0,0,0.16)}.x5.Mui-disabled{opacity:0.5}.MuiTypography-root:where(.x6 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x6 .MuiListItemText-secondary){display:block}.x8.Mui-selected{background-color:rgba(25,118,210,0.12)}.x8.Mui-selected.Mui-focusVisible{background-color:rgba(25,118,210,0.28)}.x8.Mui-focusVisible{background-color:rgba(0,0,0,0.16)}.x8.Mui-disabled{opacity:0.5}.MuiTypography-root:where(.x9 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x9 .MuiListItemText-secondary){display:block}.x0.Mui-disabled{color:rgba(0,0,0,0.26)}.x0.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.x0.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x1.Mui-disabled{color:rgba(0,0,0,0.26)}.x1.Mui-disabled{border:1px solid rgba(0,0,0,0.12)}</style>
```

:::details CustomAction.tsx（コード、67行）
```tsx:CustomAction.tsx
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 色のキーと濃さのキーは互いに計算されないので、同じ状態の2つを合わせて変える
const theme = createTheme({
  palette: {
    action: {
      hover: 'rgba(0, 0, 0, 0.06)',
      hoverOpacity: 0.06,
      selected: 'rgba(0, 0, 0, 0.12)',
      selectedOpacity: 0.12,
      focus: 'rgba(0, 0, 0, 0.16)',
      focusOpacity: 0.16,
      disabledOpacity: 0.5,
    },
  },
});

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function CustomAction() {
  return (
    <ThemeProvider theme={theme}>
      <Surface sx={{ width: '100%', maxWidth: 560 }}>
        <Paper variant="outlined">
          <List disablePadding aria-label="Task states">
            <ListItemButton>
              <ListItemText primary="Default" />
            </ListItemButton>
            <ListItemButton sx={{ bgcolor: 'action.hover' }}>
              <ListItemText primary="Hover" secondary={theme.palette.action.hover} />
            </ListItemButton>
            <ListItemButton className="Mui-focusVisible">
              <ListItemText primary="Focus" secondary={theme.palette.action.focus} />
            </ListItemButton>
            <ListItemButton selected>
              <ListItemText primary="Selected" secondary={`selectedOpacity: ${theme.palette.action.selectedOpacity}`} />
            </ListItemButton>
            <ListItemButton disabled>
              <ListItemText primary="Disabled" secondary={`disabledOpacity: ${theme.palette.action.disabledOpacity}`} />
            </ListItemButton>
          </List>
        </Paper>
        <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" disabled>
            Save
          </Button>
          <Button variant="outlined" disabled>
            Cancel
          </Button>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

ダークの値は別に決まっているので、ダークも変えるときは`colorSchemes.dark`の下に書きます。ライトの`palette.action`だけを変えても、ダークは既定値のままです。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { action: { selectedOpacity: 0.12 } } },
    dark: { palette: { action: { selectedOpacity: 0.24 } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、`active`と`selected`について、赤・緑・青の数値を空白で区切った文字が作られます。元の色の透明度は含みません。濃さのキーは、CSS変数（`--mui-palette-action-hoverOpacity`など）になるので、選択中にポインターを乗せたときの濃さは`calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity))`のようにCSSの中で足されます。

### `palette.action.activeChannel`

`active`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。IconButton、Checkbox、Radio（`color="default"`）とSwitchにポインターを乗せたときの地が、このキーを通して描かれます。

### `palette.action.selectedChannel`

`selected`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。`color="default"`のChipにポインターを乗せたときとフォーカスしたときの地、Paginationの選択中のページにポインターを乗せたときの地が、このキーを通して描かれます。

## 型

`palette.action`の型は`TypeAction`です。`createTheme()`に渡すときは`Partial<TypeAction>`で、どのキーも省けます。`Channel`のキーは、CSSテーマ変数のテーマの型（`PaletteActionChannel`）にあります。

```ts
interface TypeAction {
  active: string;
  hover: string;
  hoverOpacity: number;
  selected: string;
  selectedOpacity: number;
  disabled: string;
  disabledOpacity: number;
  disabledBackground: string;
  focus: string;
  focusOpacity: number;
  activatedOpacity: number;
}

interface PaletteActionChannel {
  activeChannel: string;
  selectedChannel: string;
}
```
