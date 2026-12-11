---
title: "MUIリセット：新しいプロジェクトで通してやってみる"
---

この章は、手を動かして進めるチュートリアルです。新しいプロジェクトにタスクの画面を1つ作り、MUIの既定の見た目を、テーマの設定を6回に分けて足しながら直します。画面のコード（JSX）は最初に書いたまま変えません。終えると、テーマに何を書くと画面のどこが変わるのかを、自分の画面で確かめた状態になります。

所要時間の目安は30分です。Node.jsが入っていて、ReactとTypeScriptの基本が分かっていれば進められます。

この章の手順は、2026年12月に、Vite 8.4、React 19.3、TypeScript 7.0、Material UI 9.6.0の新しいプロジェクトで実行しました。手順ごとに型の検査とビルド（`npm run build`）が通ることと、本文に書いた寸法を、幅700pxの画面で確かめています。

## 作るもの

最初に作る画面は、次の見本です。テーマには何も渡していないので、MUIの既定の見た目です。面に影が付き、ボタンの文字は大文字で、空の入力欄のラベルは枠の中にあります。

```html-embed
<div class="mui-demo"><div class="x4"><p class="x5">Default theme: createTheme()</p><div><header class="x0" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="x6"><h6 class="x7">Tasks</h6><span class="x1" aria-label="Download the list as CSV" role="button" style="text-align: center;">Export</span></div></header><div class="x8"><div class="x9"><div class="xa" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xb"><div class="xc"><p class="xd">Open</p><h6 class="xe">12</h6></div></div></div><div class="xa" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xb"><div class="xc"><p class="xd">Due this week</p><h6 class="xe">5</h6></div></div></div><div class="xa" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xb"><div class="xc"><p class="xd">Done</p><h6 class="xe">31</h6></div></div></div></div><div class="xf"><div class="xg"><label class="xh" data-shrink="false" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl xi"><span aria-invalid="false" id="_r_4_" class="xj" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xk"><legend class="xl"><span>Title</span></legend></fieldset></div></div><div class="xm"><div class="x15" data-shrink="true" id="_r_5_-label">Status</div><div class="MuiInputBase-root MuiInputBase-formControl xi"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_5_-label" id="_r_5_" class="MuiSelect-select x2">Not started</div><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xk"><legend class="x16"><span>Status</span></legend></fieldset></div></div><span class="x3" role="button" style="text-align: center;">Add task</span></div><div class="xo" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><table class="xp" aria-label="Tasks"><thead class="xq"><tr class="xr"><th class="xs" scope="col"></th><th class="xt" scope="col">Task</th><th class="xt" scope="col">Status</th><th class="xu" scope="col">Due</th></tr></thead><tbody class="xv"><tr class="xr"><td class="xw"><span class="xx"><input data-indeterminate="false" aria-label="Select Write the weekly report" class="xy" type="checkbox" style=""><svg class="xz" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><td class="x10">Write the weekly report</td><td class="x10"><div class="x11"><span class="x12">In progress</span></div></td><td class="x13">Jan 15</td></tr><tr class="xr"><td class="xw"><span class="Mui-checked xx"><input data-indeterminate="false" aria-label="Select Book the meeting room" class="xy" type="checkbox" checked="" style=""><svg class="xz" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></td><td class="x10">Book the meeting room</td><td class="x10"><div class="x14"><span class="x12">Done</span></div></td><td class="x13">Jan 9</td></tr></tbody></table></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1{--variant-containedBg:#e0e0e0;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;padding:6px 8px;background-color:var(--variant-textBg);color:inherit}.x3{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;color:rgba(0,0,0,0.87);background-color:#fff}.x5,.xi,.x10,.xt,.xs,.xu,.xw,.x13{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;margin:0;padding:4px 16px;color:rgba(0,0,0,0.6)}.xi{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.x10,.xt,.xs,.xu,.xw,.x13{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87)}.xt,.xs,.xu{line-height:1.5rem;font-weight:500}.xs{width:48px;padding:0 0 0 4px}.xu{text-align:right;flex-direction:row-reverse}.xw{width:48px;padding:0 0 0 4px}.x13{text-align:right;flex-direction:row-reverse}.x6{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px}.x7,.xe,.xd{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x7,.xe{font-weight:500}.x7{font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;flex-grow:1}.xe{font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.xd{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0,0,0,0.6)}.x8,.xc,.xf{display:flex}.x8{flex-direction:column;padding:12px}.xc,.xf{flex-direction:row}.xc{align-items:baseline;justify-content:space-between}.xf{align-items:flex-end}.x9{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.xa,.xo{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.xa{overflow:hidden}.xo{width:100%;overflow-x:auto}.xb{padding:16px}.xg,.xm,.xx{display:inline-flex}.xg,.xm{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xg{flex:1}.xm{width:160px}.xx{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.xh,.x15{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xh{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x15{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xj{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xk{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xl,.x16{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x16{max-width:100%}.x2{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xz,.xn{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xn{position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}.xp{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xq{display:table-header-group}.xr{color:inherit;display:table-row;vertical-align:middle}.xv{display:table-row-group}.xy{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x11,.x14{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x11{background-color:#1976d2;color:#fff}.x14{background-color:#2e7d32;color:#fff}.x12{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.MuiInputBase-root:has(> .x2){--_endAdornment:0px}.MuiInputBase-root:has(> .x2){--_caret:32px}.MuiInputBase-root:has(> .x2 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x6{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.x6{min-height:48px}}}@media (min-width:600px){.x6{min-height:64px}}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:12px}.xb:last-child{padding-bottom:24px}.xf>:not(style):not(style){margin:0}.xf>:not(style)~:not(style){margin-left:12px}.xj::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xj:invalid{box-shadow:none}.xj::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xj::-webkit-input-placeholder{opacity:0!important}.xj:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xj:-webkit-autofill{border-radius:inherit}.xl>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x2[multiple]{height:auto}.x2:not([multiple]) option,.x2:not([multiple]) optgroup{background-color:#fff}.x2.x2.x2{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x2.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x2::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x2:-webkit-autofill{border-radius:inherit}.xp caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}.xx.Mui-checked{color:#1976d2}.x16>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx:Start.tsx
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { TaskBoard } from './TaskBoard';

// 何も渡さないテーマ。MUIの既定の見た目になる
const theme = createTheme();

// 見本の箱。読んでいるページがダークでも、このテーマの地の色と文字の色で描く
const Frame = styled('div')(({ theme }) => ({
  width: '100%',
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.default,
}));

const Caption = styled('p')(({ theme }) => ({
  ...theme.typography.caption,
  margin: 0,
  padding: theme.spacing(0.5, 2),
  color: theme.palette.text.secondary,
}));

export default function Start() {
  return (
    <ThemeProvider theme={theme}>
      <Frame>
        <Caption>Default theme: createTheme()</Caption>
        <TaskBoard />
      </Frame>
    </ThemeProvider>
  );
}
```

6つの手順を終えると、同じ画面が次の見本になります。`TaskBoard.tsx`は1文字も変えていません。変えたのは`theme.ts`だけです。

```html-embed
<div class="mui-demo"><div class="x4"><p class="x5">After the six steps: createTheme(reset)</p><div><header class="x0" style="--Paper-shadow: none;"><div class="x6"><h6 class="x7">Tasks</h6><span class="x1" aria-label="Download the list as CSV" role="button" style="text-align: center;">Export</span></div></header><div class="x8"><div class="x9"><div class="xa"><div class="xb"><div class="xc"><p class="xd">Open</p><h6 class="xe">12</h6></div></div></div><div class="xa"><div class="xb"><div class="xc"><p class="xd">Due this week</p><h6 class="xe">5</h6></div></div></div><div class="xa"><div class="xb"><div class="xc"><p class="xd">Done</p><h6 class="xe">31</h6></div></div></div></div><div class="xf"><div class="xg"><label class="xh" data-shrink="true" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl xi"><span aria-invalid="false" id="_r_4_" class="xj" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">What needs to be done?</span></span><fieldset aria-hidden="true" class="xk"><legend class="xl"><span>Title</span></legend></fieldset></div></div><div class="xm"><div class="xh" data-shrink="true" id="_r_5_-label">Status</div><div class="MuiInputBase-root MuiInputBase-formControl xi"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_5_-label" id="_r_5_" class="MuiSelect-select x2">Not started</div><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xk"><legend class="xl"><span>Status</span></legend></fieldset></div></div><span class="x3" role="button" style="text-align: center;">Add task</span></div><div class="xo" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><table class="xp" aria-label="Tasks"><thead class="xq"><tr class="xr"><th class="MuiTableCell-paddingCheckbox xs" scope="col"></th><th class="xt" scope="col">Task</th><th class="xt" scope="col">Status</th><th class="xu" scope="col">Due</th></tr></thead><tbody class="xv"><tr class="xr"><td class="MuiTableCell-paddingCheckbox xw"><span class="xx"><input data-indeterminate="false" aria-label="Select Write the weekly report" class="xy" type="checkbox" style=""><svg class="xz" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><td class="x10">Write the weekly report</td><td class="x10"><div class="x11"><span class="x12">In progress</span></div></td><td class="x13">Jan 15</td></tr><tr class="xr"><td class="MuiTableCell-paddingCheckbox xw"><span class="Mui-checked xx"><input data-indeterminate="false" aria-label="Select Book the meeting room" class="xy" type="checkbox" checked="" style=""><svg class="xz" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></td><td class="x10">Book the meeting room</td><td class="x10"><div class="x14"><span class="x12">Done</span></div></td><td class="x13">Jan 9</td></tr></tbody></table></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:none;display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color);border-bottom:1px solid rgba(0,0,0,0.12)}.x1{--variant-containedBg:#e0e0e0;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;min-width:64px;border:0px;border-radius:4px;background-color:var(--variant-textBg);color:inherit;padding:4px 5px;font-size:0.8125rem;box-shadow:none}.x3{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;color:rgba(0,0,0,0.87);background-color:#fff}.x5,.xi,.xt,.xs,.xu,.x10,.xw,.x13{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;margin:0;padding:4px 16px;color:rgba(0,0,0,0.6)}.xi{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xt,.xs,.xu,.x10,.xw,.x13{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87)}.xt,.xs,.xu{line-height:1.5rem;font-weight:500;padding:6px 16px}.xs{width:48px;padding:0 0 0 4px}.xu{text-align:right;flex-direction:row-reverse}.x10,.xw,.x13{padding:6px 16px}.xw{width:48px;padding:0 0 0 4px}.x13{text-align:right;flex-direction:row-reverse}.x6{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:48px}.x7,.xe,.xd{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x7,.xe{font-weight:500}.x7{font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;flex-grow:1}.xe{font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.xd{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0,0,0,0.6)}.x8,.xc,.xf{display:flex}.x8{flex-direction:column;padding:12px}.xc,.xf{flex-direction:row}.xc{align-items:baseline;justify-content:space-between}.xf{align-items:flex-end}.x9{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.xa,.xo{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.xa{border:1px solid rgba(0,0,0,0.12);background-image:none;overflow:hidden}.xo{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-image:none;width:100%;overflow-x:auto}.xb{padding:16px}.xg,.xm,.xx{display:inline-flex}.xg,.xm{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xg{flex:1}.xm{width:160px}.xx{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.xh{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xj{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xk{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xl{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x2{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xn,.xz{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xn{font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}.xz{font-size:1.25rem}.xp{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xq{display:table-header-group}.xr{color:inherit;display:table-row;vertical-align:middle}.xv{display:table-row-group}.xy{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x11,.x14{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.x11{background-color:#1976d2;color:#fff;border-radius:4px}.x14{background-color:#2e7d32;color:#fff;border-radius:4px}.x12{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}.MuiInputBase-root:has(> .x2){--_endAdornment:0px}.MuiInputBase-root:has(> .x2){--_caret:32px}.MuiInputBase-root:has(> .x2 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x6{padding-left:24px;padding-right:24px}}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:12px}.xb:last-child{padding-bottom:24px}.xb:last-child{padding-bottom:16px}.xf>:not(style):not(style){margin:0}.xf>:not(style)~:not(style){margin-left:12px}.xj::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xj:invalid{box-shadow:none}.xj::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xj::-webkit-input-placeholder{opacity:0!important}.xj:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xj:-webkit-autofill{border-radius:inherit}.xl>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x2[multiple]{height:auto}.x2:not([multiple]) option,.x2:not([multiple]) optgroup{background-color:#fff}.x2.x2.x2{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x2.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x2::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x2:-webkit-autofill{border-radius:inherit}.xp caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}.xs.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.xs.MuiTableCell-paddingCheckbox>*{padding:0}.xt.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.xt.MuiTableCell-paddingCheckbox>*{padding:0}.xu.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.xu.MuiTableCell-paddingCheckbox>*{padding:0}.xw.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.xw.MuiTableCell-paddingCheckbox>*{padding:0}.xx.Mui-checked{color:#1976d2}.x10.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.x10.MuiTableCell-paddingCheckbox>*{padding:0}.x13.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.x13.MuiTableCell-paddingCheckbox>*{padding:0}</style>
```

```tsx:Finish.tsx
import { ThemeProvider, styled } from '@mui/material/styles';
import { TaskBoard } from './TaskBoard';
// この章の6つの手順を終えたときのテーマ
import { theme } from './theme';

// 見本の箱。読んでいるページがダークでも、このテーマの地の色と文字の色で描く
const Frame = styled('div')(({ theme }) => ({
  width: '100%',
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.default,
}));

const Caption = styled('p')(({ theme }) => ({
  ...theme.typography.caption,
  margin: 0,
  padding: theme.spacing(0.5, 2),
  color: theme.palette.text.secondary,
}));

export default function Finish() {
  return (
    <ThemeProvider theme={theme}>
      <Frame>
        <Caption>After the six steps: createTheme(reset)</Caption>
        <TaskBoard />
      </Frame>
    </ThemeProvider>
  );
}
```

## 準備：プロジェクトを作る

Viteのテンプレートでプロジェクトを作り、Material UIと、スタイルを書き出すEmotionを入れます。

```bash
npm create vite@latest task-board -- --template react-ts
cd task-board
npm install
npm install @mui/material @emotion/react @emotion/styled
```

テンプレートの見本の画面は使わないので、`src/App.tsx`、`src/App.css`、`src/index.css`と、`src/assets`のフォルダを消します。

MUIの既定のフォントはRobotoです。入れるときは、公式の「Installation」のページ（https://mui.com/material-ui/getting-started/installation/ ）のとおり、`npm install @fontsource/roboto`を実行し、`src/main.tsx`の先頭で太さごとのCSS（300、400、500、700）を読み込みます。入れなくても動きます。そのときは、次の候補のHelveticaやArialで描かれます。

## 既定の画面を作る

ファイルを3つ書きます。1つめはテーマです。まだ何も渡しません。

```ts:src/theme.ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme();
```

2つめは入口です。`ThemeProvider`でテーマを渡し、`CssBaseline`でブラウザごとの差をならします。

```tsx:src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { TaskBoard } from './TaskBoard';
import { theme } from './theme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TaskBoard />
    </ThemeProvider>
  </StrictMode>,
);
```

3つめは画面です。上のバー、件数のカード、タスクを足す行、タスクの表を並べます。

```tsx:src/TaskBoard.tsx
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import type { ChipProps } from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const SUMMARY = [
  { label: 'Open', count: 12 },
  { label: 'Due this week', count: 5 },
  { label: 'Done', count: 31 },
];

type Task = { id: string; name: string; status: string; tone: ChipProps['color']; due: string; done: boolean };

const TASKS: Task[] = [
  { id: 'a', name: 'Write the weekly report', status: 'In progress', tone: 'primary', due: 'Jan 15', done: false },
  { id: 'b', name: 'Book the meeting room', status: 'Done', tone: 'success', due: 'Jan 9', done: true },
];

// 上のバーの題。残りの幅を取り、ボタンを右に寄せる
const Title = styled(Typography)({
  flexGrow: 1,
});

// 上のバーの下に並ぶ中身
const Content = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

// 件数のカードを、幅を等分して横に並べる
const SummaryGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: theme.spacing(1.5),
}));

// 件数のカードの中身。左に名前、右に数を置く
const SummaryRow = styled(Stack)({
  alignItems: 'baseline',
  justifyContent: 'space-between',
});

// 入力欄とボタンの行。高さの違う部品の下の辺をそろえる
const FormRow = styled(Stack)({
  alignItems: 'flex-end',
});

// 残りの幅を取る入力欄
const GrowField = styled(TextField)({
  flex: 1,
});

// 選ぶ値の長さに合わせた、幅の決まった入力欄
const StatusField = styled(TextField)(({ theme }) => ({
  width: theme.spacing(20),
}));

export function TaskBoard() {
  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Title variant="h6">Tasks</Title>
          <Tooltip title="Download the list as CSV">
            <Button color="inherit">Export</Button>
          </Tooltip>
        </Toolbar>
      </AppBar>
      <Content spacing={1.5}>
        <SummaryGrid>
          {SUMMARY.map((item) => (
            <Card key={item.label}>
              <CardContent>
                <SummaryRow direction="row">
                  <Typography variant="body2" color="textSecondary">
                    {item.label}
                  </Typography>
                  <Typography variant="subtitle2">{item.count}</Typography>
                </SummaryRow>
              </CardContent>
            </Card>
          ))}
        </SummaryGrid>
        <FormRow direction="row" spacing={1.5}>
          <GrowField label="Title" placeholder="What needs to be done?" />
          <StatusField select label="Status" defaultValue="open">
            <MenuItem value="open">Not started</MenuItem>
            <MenuItem value="progress">In progress</MenuItem>
            <MenuItem value="done">Done</MenuItem>
          </StatusField>
          <Button variant="contained">Add task</Button>
        </FormRow>
        <TableContainer component={Paper}>
          <Table aria-label="Tasks">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox" />
                <TableCell>Task</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Due</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {TASKS.map((task) => (
                <TableRow key={task.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox defaultChecked={task.done} slotProps={{ input: { 'aria-label': `Select ${task.name}` } }} />
                  </TableCell>
                  <TableCell>{task.name}</TableCell>
                  <TableCell>
                    <Chip label={task.status} color={task.tone} />
                  </TableCell>
                  <TableCell align="right">{task.due}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Content>
    </div>
  );
}
```

このコードには、あとの手順のために守っていることが2つあります。

- 部品の大きさ、影、角、文字の指定を書いていない。`size="small"`や`elevation={0}`のようにJSXに書いた値は、テーマの既定値より優先されるので、書くとテーマを変えても動かなくなる
- 並べ方と余白は、役目で名前を付けた`styled`の部品（`Content`、`SummaryGrid`、`FormRow`など）に、テーマの値（`theme.spacing()`）で書いている

`npm run dev`で開発用のサーバーを起動し、表示されたURLを開きます。「作るもの」の1つめの見本と同じ画面が出れば、準備は終わりです。

幅600px以上の画面で、主な部品の大きさは次のとおりです。あとの手順で、この値がどう変わるかを見ていきます。

| 部品 | 既定の大きさ |
| --- | --- |
| 上のバー | 高さ64px。下に影 |
| 件数のカード | 影。中身の余白は上と左右が16px、下だけ24px |
| 入力欄 | 高さ56px |
| ボタン | 高さ36.5px。文字は大文字 |
| Chip | 高さ32px、角の丸みは16px |
| 表 | 見出しの行が56.5px、中身の行が65px |
| 表のチェックボックス | 押せる範囲が42px四方 |

## 手順1：影を輪郭に替える

`src/theme.ts`を次の内容に書き換えます。あとの手順では、この`reset`に設定を足していきます。

```ts:src/theme.ts
import { createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const reset: ThemeOptions = {
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }),
      },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
};

export const theme = createTheme(reset);
```

保存すると、画面は次のように変わります。

- 上のバーの影が消え、下に1pxの線が付く（高さは線のぶん65pxになる）
- 件数のカードの影が消え、1pxの枠線になる
- Add taskのボタンの影が消える
- 表を載せた面（Paper）の影が、1pxの輪郭とごく薄い落ち影になる

書いた設定は2種類です。`shadows`は、テーマが持つ25段の影の値そのものを置き換えます。`components`の`defaultProps`は、部品のpropsの既定値を変えます。`MuiCard`に`variant: 'outlined'`を書くと、画面の`<Card>`は`<Card variant="outlined">`と書いたのと同じになります。

`MuiPaper`の`backgroundImage: 'none'`は、ライトの画面では変化がありません。ダークで、影の段が大きい面ほど地が明るくなる仕組みを止める設定です。理由と値は「MUIリセット：影を輪郭に替え、角をそろえる」の章にあります。

## 手順2：角をそろえる

`components`に、Chipの設定を足します。

```ts
    // componentsの中に足す
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
```

表の状態のChipの角が、16pxから4pxになり、ボタンや入力欄の角とそろいます。4pxは、テーマの`shape.borderRadius`の既定値です。値を直接書かずにテーマの値を読んでいるので、あとで`shape.borderRadius`を変えると、Chipの角も一緒に変わります。

`styleOverrides`は、部品のスタイルを上書きする設定です。`defaultProps`で変えられるのは、部品がpropsとして用意している見た目だけなので、Chipの角のようにpropsが無いものは`styleOverrides`で書きます。

## 手順3：大きさを1段階小さくする

`MuiButton`と`MuiChip`に`size`を足し、ほかの部品の設定を足します。

```ts
    // MuiButtonのdefaultPropsに、sizeを足す
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    // MuiChipに、defaultPropsを足す
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
    // componentsの中に足す
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiCheckbox: { defaultProps: { size: 'small' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
```

この手順は、画面の配置がいちばん大きく変わります。

| 部品 | 手順2まで | 手順3のあと |
| --- | --- | --- |
| 上のバー（下の線を含む） | 65px | 49px |
| 入力欄 | 56px | 40px |
| ボタン | 36.5px | 30.75px |
| Chip | 32px | 24px |
| 表の見出しの行 | 56.5px | 36.5px |
| 表の中身の行 | 65px | 37px |
| 表のチェックボックスの押せる範囲 | 42px四方 | 20px四方 |
| Statusの一覧の項目 | 36px | 32px |

表のチェックボックスは、押せる範囲が20px四方まで小さくなります。マウスで操作する画面では行を詰められますが、指で操作する画面では押しにくくなります。どこまで詰めるかの考え方と、指で操作する画面への配慮は、「MUIリセット：大きさを詰める」の章にあります。

## 手順4：入力欄のラベルを枠の外の上に置く

`components`に、ラベルと入力欄の枠の設定を足します。

```ts
    // componentsの中に足す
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
```

変わるのは次の3つです。

- TitleとStatusのラベルが、枠の外の上に14pxで出る。空の欄でも値の入った欄でも、同じ場所にある
- 空のTitleの欄に、`placeholder`に書いた「What needs to be done?」が見える。手順3までは、同じ場所にラベルがあるので、フォーカスするまで見えなかった
- Statusの枠の上の辺にあった、ラベルのぶんの切れ目が無くなる

入力欄の枠の高さは40pxのままで、ラベルのぶん、1つの欄の高さは65pxになります。画面のコードは`<TextField label="Title" />`のままです。ラベルと入力欄の結び付き（Titleは`for`と`id`、Statusは`aria-labelledby`）は、TextFieldが付けたものがそのまま残ります。この設定の理由と、`filled`や`standard`の入力欄で合わない点は、「MUIリセット：入力欄のラベルを枠の外に置く」の章にあります。

## 手順5：リップルを止め、動きを短くする

`reset`の直下と`components`に、次の設定を足します。

```ts
  // resetの直下（shadowsと同じ階層）に足す
  focusVisible: true,
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
  },
```

```ts
    // componentsの中に足す
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
```

止まっている画面は変わりません。次の3つを操作して確かめます。

- ボタンを押す。押した場所から広がる波紋（リップル）が出なくなる
- Tabキーで画面の中を移動する。フォーカスのある部品に輪郭が出る
- Statusの一覧を開いて閉じる。開閉が短くなる

リップルは、キーボードのフォーカスの表示も兼ねています。`disableRipple`だけを書くと、Tabキーで移動したときにどこにフォーカスがあるのかが見えなくなるので、`focusVisible: true`と必ず一緒に入れます。`motion.reducedMotion`を`'system'`にすると、OSで動きを減らす設定にしている人には、開閉や色の変化の動きを止めます。`focusVisible`はv9.4から、`motion.reducedMotion`はv9.1からのキーです。それより前のバージョンでの書き方は、「MUIリセット：リップル・動き・文字」の章にあります。

## 手順6：文字と余白を直す

最後に、ボタンの文字、ツールチップの文字、カードの余白の3つを足します。

```ts
  // resetの直下に足す
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
```

```ts
    // componentsの中に足す
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }),
      },
    },
```

- ボタンの文字が、書いたとおりの「Export」「Add task」になる。手順5までは、大文字の「EXPORT」「ADD TASK」だった
- Exportにポインターを乗せると出るツールチップの文字が、11pxから12pxになる
- 件数のカードの下の余白が24pxから16pxになり、上と同じになる。カードの高さは8px減る

ここまでで、`src/theme.ts`は次の内容になっています。設定の並びが違っていても、同じキーがそろっていれば同じ画面になります。画面は「作るもの」の2つめの見本と同じです。

:::details src/theme.ts（6つの手順を終えたときの全体）
```ts:src/theme.ts
import { createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const reset: ThemeOptions = {
  // 手順1：影を輪郭に替える
  shadows: softShadows(),
  // 手順5：リップルの代わりに、キーボードのフォーカスの輪郭を出す
  focusVisible: true,
  // 手順5：OSで動きを減らす設定にしている人には、動きを止める
  motion: { reducedMotion: 'system' },
  // 手順5：動きを短くする
  transitions: {
    duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
  },
  // 手順6：ボタンの大文字をやめる
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
  components: {
    // 手順1：影
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }),
      },
    },
    // 手順1（影）と手順3（大きさ）
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    // 手順2（角）と手順3（大きさ）
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
    // 手順3：大きさ
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiCheckbox: { defaultProps: { size: 'small' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    // 手順4：ラベル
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
    // 手順5：リップルと動き
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    // 手順6：文字と余白
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }),
      },
    },
  },
};

export const theme = createTheme(reset);
```
:::

## 確かめる

型の検査とビルドを実行します。

```bash
npm run build
```

誤りが出なければ、次の2つを試します。どちらも、`src/theme.ts`の最後の1行だけを変えます。

### 自分の色を渡す

`reset`に自分の色を足した設定を、`createTheme()`に渡します。上のバーとボタンの色が変わり、大きさや影は変わりません。

```ts
export const theme = createTheme({ ...reset, palette: { primary: { main: '#00695c' } } });
```

`createTheme({ palette: … }, reset)`のように2つに分けて渡しても、色・大きさ・影は同じ結果になります。違うのは動きの長さです。`transitions.create()`の既定の長さは1つめの引数で決まるので、2つめに渡した`reset`の`standard: 200`は効かず、Paperの影やChipの地の色の変化が300msのまま残ります。すでにテーマがあるプロジェクトに重ねるときの書き方は、「MUIリセット：1つのテーマにまとめて、段階的に入れる」にあります。

### ダークにする

`reset`に`palette.mode: 'dark'`を足します。

```ts
export const theme = createTheme({ ...reset, palette: { mode: 'dark' } });
```

ダークでは、件数のカードと表の面が、輪郭で地と区別されます。手順1で`MuiPaper`に書いた`backgroundImage: 'none'`を外すと、表を載せた面の地が少し明るくなることも確かめられます。

## このチュートリアルで書かなかったこと

この章の`theme.ts`には、この画面で使っている部品の設定だけを書きました。実際のプロジェクトで使う全体の設定（IconButton、Switch、Radio、List、Autocomplete、Paginationなども含むもの）は、「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章にあります。その章には、すでにテーマがあるプロジェクトに重ねる方法と、同じファイルを道具`mui-migrate modernize`で作る方法も書いています。

同じ6つの設定を、もう少し大きい画面に1段ずつ足していく様子は、検証アプリ（https://mui-migrate.netlify.app/ ）でも見られます。

テーマで変わるのは、テーマの値を読んでいる箇所だけです。画面のコードに`sx`で直接書いた色や大きさは、テーマを変えても変わりません。続きの「チュートリアル：sxに書いた値を、styledとテーマに移す」の章では、このプロジェクトにそういうコードを足し、直していきます。
