---
title: "MUIリセット：1つのテーマにまとめて、段階的に入れる（1/2）"
---

この章では、「MUIリセット」の5つの章の設定を1つのテーマにまとめ、既存のプロジェクトに少しずつ入れる手順を説明します。読み終えると、そのまま使えるテーマのファイルを置き、すでにあるテーマの上に重ね、入れるたびに何を確かめればよいかが分かります。道具`mui-migrate modernize`で、同じ設定のファイルを作る方法も説明します。値はMaterial UI v9.6.0のものです。

## 得るものと失うもの

設定を1つのテーマにまとめて重ねるやり方で、得るものは次のとおりです。

- 見た目の指定が1つのファイルに集まる。画面のコードは書き換えない
- レシピごとに入れたり外したりできるので、1つ入れるたびに画面を確かめられる
- すでにあるテーマの色、角、フォントは残る

失うものは次のとおりです。

- すでにあるテーマの`shadows`と、関数で書いた`styleOverrides`は、同じ場所にリセットの値があると丸ごと置き換わる
- 画面のコードに書いた値は変わらないので、テーマと合わなくなった箇所を自分で探して直す手間が要る
- テーマは自分たちで持つ設定になる。MUIのバージョンを上げるときに、上書きした部品の見た目を確かめる

直すことごとの得るものと失うものは、「MUIリセット：既定の見た目のどこを直すか」の章の表にまとめています。

## テーマの全体

次のファイルは、5つの章の設定をすべて入れたものです。`mui-migrate modernize`の8つのレシピ（flat、ripple、compact、corners、text、spacing、label、motion）を、v9.4以降向け（フォーカスの輪郭はテーマの`focusVisible`）で出したものと同じ値です。v9.6.0の型で確かめてあります。

```ts
// src/theme/reset.ts
import { createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる（flat）
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const SMALL = { defaultProps: { size: 'small' } } as const;

export const resetOptions: ThemeOptions = {
  // 影を輪郭に替える（flat）
  shadows: softShadows(),
  // リップルの代わりに、キーボードのフォーカスの輪郭を出す（ripple）
  focusVisible: true,
  // ボタンの大文字をやめる（text）
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
  // 動きを短くし、OSで動きを減らす設定の人には止める（motion）
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: {
      shortest: 100,
      shorter: 120,
      short: 150,
      standard: 200,
      complex: 250,
      enteringScreen: 150,
      leavingScreen: 120,
    },
  },
  components: {
    // flat
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiButtonGroup: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `1px solid ${(theme.vars || theme).palette.divider}`,
        }),
      },
    },
    // ripple
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    // compact
    MuiIconButton: SMALL,
    MuiFab: SMALL,
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: SMALL,
    MuiCheckbox: SMALL,
    MuiRadio: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButton: SMALL,
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
    MuiTable: SMALL,
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    // compact と corners
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
    // text
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    // spacing: Cardの最後の要素の下の余白（既定は24px）を、上と同じ16pxにする
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }),
      },
    },
    // label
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
    MuiFormHelperText: {
      styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } },
    },
    // motion
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
};

// 自分のテーマの設定（色やフォント）を渡すと、その上にリセットを重ねたテーマを返す
export function createResetTheme(base: ThemeOptions = {}) {
  return createTheme(base, resetOptions);
}
```

使う側では、作ったテーマを`ThemeProvider`に渡します。

```tsx
// src/App.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { createResetTheme } from './theme/reset';

const theme = createResetTheme({
  palette: { primary: { main: '#00695c' } },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* 画面 */}
    </ThemeProvider>
  );
}
```

`spacing`のレシピは、ほかの章では扱っていない1つの設定です。CardContentは、最後の子のとき下のpaddingを24pxにします（上と左右は16px）。業務の画面ではカードの上下の余白をそろえたいことが多いので、16pxにしています。

次の見本は、このテーマのライトとダークです。ダークのテーマは`createTheme({ palette: { mode: 'dark' } }, resetOptions)`で作っています。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">Reset theme (light)</code><div class="x7"><div class="x8"><div class="x9"><div class="xa"><label class="xb" data-shrink="true" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_2_" class="xd" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><div class="xh"><span class="xi">Open</span></div><div class="xj"><span class="x0" role="button" style="text-align: center;">Cancel</span><span class="x1" role="button" style="text-align: center;">Save</span></div></div></div></div></div><table class="xk"><tbody class="xl"><tr class="xm"><td class="MuiTableCell-paddingCheckbox xn"><span class="Mui-checked xo"><input data-indeterminate="false" aria-label="Done" class="xp" type="checkbox" checked="" style=""><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></td><td class="xr">Review budget</td></tr><tr class="xm"><td class="MuiTableCell-paddingCheckbox xn"><span class="xo"><input data-indeterminate="false" aria-label="Done" class="xp" type="checkbox" style=""><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><td class="xr">Plan sprint</td></tr></tbody></table><div class="xs" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 6px 15px rgba(0, 0, 0, 0.072);"><ul class="xt" role="menu" tabindex="-1"><li class="xu" tabindex="0" role="menuitem">Edit</li><li class="xu" tabindex="-1" role="menuitem">Archive</li></ul></div></div><div class="xv"><code class="xw">Reset theme (dark)</code><div class="xx"><div class="x8"><div class="x9"><div class="xa"><label class="xy" data-shrink="true" for="_r_8_" id="_r_8_-label">Title</label><div class="MuiInputBase-formControl xz"><span aria-invalid="false" id="_r_8_" class="x10" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="x11"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><div class="x12"><span class="xi">Open</span></div><div class="xj"><span class="x2" role="button" style="text-align: center;">Cancel</span><span class="x3" role="button" style="text-align: center;">Save</span></div></div></div></div></div><table class="x13"><tbody class="xl"><tr class="x14"><td class="MuiTableCell-paddingCheckbox x15"><span class="Mui-checked x16"><input data-indeterminate="false" aria-label="Done" class="xp" type="checkbox" checked="" style=""><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></td><td class="x17">Review budget</td></tr><tr class="x14"><td class="MuiTableCell-paddingCheckbox x15"><span class="x16"><input data-indeterminate="false" aria-label="Done" class="xp" type="checkbox" style=""><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><td class="x17">Plan sprint</td></tr></tbody></table><div class="x18" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 6px 15px rgba(0, 0, 0, 0.072); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.119), rgba(255, 255, 255, 0.119));"><ul class="xt" role="menu" tabindex="-1"><li class="x19" tabindex="0" role="menuitem">Edit</li><li class="x19" tabindex="-1" role="menuitem">Archive</li></ul></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0px;text-transform:none;min-width:64px}.x0{border-radius:4px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;box-shadow:none}.x1{border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.x2,.x3{--variant-outlinedColor:#90caf9;--variant-outlinedBorder:rgba(144,202,249,0.5);--variant-containedColor:rgba(0,0,0,0.87);--variant-containedBg:#90caf9;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0px;text-transform:none;min-width:64px}.x2{border-radius:4px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;box-shadow:none}.x3{border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}.xj,.x4,.xg,.x9,.x5,.xv{display:flex}.xj,.x4,.xg{flex-direction:row}.x4{gap:calc(2 * var(--mui-spacing));width:100%}.xg{align-items:center;justify-content:space-between}.x9,.x5,.xv{flex-direction:column}.x5,.xv{flex:1;min-width:0;padding:16px}.x5{color:rgba(0,0,0,0.87);background-color:#fff}.xv{color:#fff;background-color:#121212}.x6,.xw{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x6{color:rgba(0,0,0,0.6)}.xw{color:rgba(255,255,255,0.7)}.x7,.xs{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.x7{border:1px solid rgba(0,0,0,0.12);background-image:none;overflow:hidden}.xs{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-image:none}.x8{padding:16px}.xa,.xo,.x16,.xu,.x19{display:inline-flex}.xa{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xo,.x16,.xu,.x19{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xo,.x16{padding:9px;border-radius:50%}.xo{color:rgba(0,0,0,0.6)}.x16{color:rgba(255,255,255,0.7)}.xu,.x19{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;min-height:32px;padding-top:4px;padding-bottom:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xb{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xc,.xz,.xr,.xn,.x17,.x15{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xc,.xz{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em}.xc{color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xz{color:#fff;box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xr,.xn,.x17,.x15{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit}.xr,.xn{border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87);padding:6px 16px}.xn{width:48px;padding:0 0 0 4px}.x17,.x15{border-bottom:1px solid rgba(81,81,81,1);text-align:left;padding:16px;color:#fff;padding:6px 16px}.x15{width:48px;padding:0 0 0 4px}.xd,.x10{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xe,.x11{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%}.xe{border-color:rgba(0,0,0,0.23)}.x11{border-color:rgba(255,255,255,0.23)}.xf{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xh,.x12{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5}.xh{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px;background-color:#1976d2;color:#fff;border-radius:4px}.x12{color:#fff;background-color:rgba(255,255,255,0.16);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px;background-color:#90caf9;color:rgba(0,0,0,0.87);border-radius:4px}.xi{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}.xk,.x13{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xl{display:table-row-group}.xm,.x14{color:inherit;display:table-row;vertical-align:middle}.xp{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xq{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.25rem}.xt{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.xx,.x18{background-color:#121212;color:#fff;border-radius:4px}.xx{border:1px solid rgba(255,255,255,0.12);background-image:none;overflow:hidden}.x18{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-image:none}.xy{color:rgba(255,255,255,0.7);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:16px}.x8:last-child{padding-bottom:24px}.x8:last-child{padding-bottom:16px}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-top:12px}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xj>:not(style):not(style){margin:0}.xj>:not(style)~:not(style){margin-left:8px}.xk caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}.xn.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.xn.MuiTableCell-paddingCheckbox>*{padding:0}.xo.Mui-checked{color:#1976d2}.xr.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.xr.MuiTableCell-paddingCheckbox>*{padding:0}.xv>:not(style):not(style){margin:0}.xv>:not(style)~:not(style){margin-top:16px}.x10::-webkit-input-placeholder{color:currentColor;opacity:0.5}.x10:invalid{box-shadow:none}.x10::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x10::-webkit-input-placeholder{opacity:0!important}.x10:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x10:-webkit-autofill{-webkit-box-shadow:0 0 0 100px #266798 inset;-webkit-text-fill-color:#fff;caret-color:#fff;border-radius:inherit}.x13 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(255,255,255,0.7);text-align:left;caption-side:bottom}.x15.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.x15.MuiTableCell-paddingCheckbox>*{padding:0}.x16.Mui-checked{color:#90caf9}.x17.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.x17.MuiTableCell-paddingCheckbox>*{padding:0}</style>
```

:::details LightDark.tsx（コード、168行）
```tsx:LightDark.tsx
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme, ThemeOptions } from '@mui/material/styles';

// 「MUIリセット」の6章で作ったテーマの設定。mui-migrate modernize の全レシピ（focusRing は theme）と同じ値
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const SMALL = { defaultProps: { size: 'small' } } as const;

const resetOptions: ThemeOptions = {
  shadows: softShadows(),
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiButtonGroup: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }) },
    },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiIconButton: SMALL,
    MuiFab: SMALL,
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: SMALL,
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) },
    },
    MuiCheckbox: SMALL,
    MuiRadio: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButton: SMALL,
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
    MuiTable: SMALL,
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    MuiCardContent: { styleOverrides: { root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }) } },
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
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
};

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Reset theme (light)', theme: createTheme({ palette: { mode: 'light' } }, resetOptions) },
  { label: 'Reset theme (dark)', theme: createTheme({ palette: { mode: 'dark' } }, resetOptions) },
];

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

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

export default function LightDark() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Actions direction="row">
                    <Chip label="Open" color="primary" />
                    <Stack direction="row" spacing={1}>
                      <Button variant="outlined">Cancel</Button>
                      <Button variant="contained">Save</Button>
                    </Stack>
                  </Actions>
                </Stack>
              </CardContent>
            </Card>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
                  </TableCell>
                  <TableCell>Review budget</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox slotProps={{ input: { 'aria-label': 'Done' } }} />
                  </TableCell>
                  <TableCell>Plan sprint</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            {/* Menu（8段）は別の場所に描かれるので、同じ段のPaperで見せる */}
            <Paper elevation={8}>
              <MenuList>
                <MenuItem>Edit</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuList>
            </Paper>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## すでにテーマがあるプロジェクトに重ねる

### createTheme(base, reset)

`createTheme()`は、1つめの引数のあとに渡したものを、順に深く重ねます（後ろが勝ちます）。すでにあるテーマの設定を1つめ、リセットを2つめに渡すと、色やフォントを保ったまま、リセットの設定が上に乗ります。

```ts
import { createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { resetOptions } from './theme/reset';

// プロジェクトにすでにあるテーマの設定
const base: ThemeOptions = {
  palette: { primary: { main: '#00695c' }, secondary: { main: '#6a1b9a' } },
  shape: { borderRadius: 6 },
  typography: { fontFamily: 'system-ui, sans-serif' },
};

export const theme = createTheme(base, resetOptions);
```

重なり方は次のとおりです。

- オブジェクトは、キーごとに重なる。`base`の`typography.fontFamily`は残り、`typography.button`だけがリセットの値になる
- `components.MuiButton`のように、両方に同じ部品があるときも、`defaultProps`と`styleOverrides`のキーごとに重なる
- 配列（`shadows`）と関数（`styleOverrides`の中の`({ theme }) => …`）は、丸ごと置き換わる。`base`の`components.MuiChip.styleOverrides.root`が関数なら、リセットの関数に置き換わる

`base`のほうを優先したい設定（たとえば`base`で決めたCardの`variant`）があるときは、3つめの引数に渡します。

```ts
import { createTheme } from '@mui/material/styles';
import { resetOptions } from './theme/reset';

export const theme = createTheme(
  { palette: { primary: { main: '#00695c' } } },
  resetOptions,
  { components: { MuiCard: { defaultProps: { variant: 'elevation' } } } },
);
```

次の見本は、`base`だけのテーマと、`createTheme(base, reset)`のテーマです。`reset`はリセットの設定の一部です。左は重ねる前なので、影、大きさ、入力欄のラベルはMUIの既定のままです。右では、色、角（6px）、フォントが`base`のまま残り、ラベルは枠の外の上に出ています。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">createTheme(base): MUI defaults</code><div class="x7" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="x8"><div class="x9"><div class="xa"><label class="xb" data-shrink="true" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_2_" class="xd" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><div class="xh"><span class="xi">Open</span></div><div class="xj"><span class="x0" role="button" style="letter-spacing: normal; text-align: center;">Cancel</span><span class="x1" role="button" style="letter-spacing: normal; text-align: center;">Save</span></div></div></div></div></div></div><div class="x5"><code class="x6">createTheme(base, reset)</code><div class="xk"><div class="x8"><div class="x9"><div class="xa"><label class="xl" data-shrink="true" for="_r_6_" id="_r_6_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_6_" class="xm" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xe"><legend class="xn"><span>Title</span></legend></fieldset></div></div><div class="xg"><div class="xo"><span class="xp">Open</span></div><div class="xj"><span class="x2" role="button" style="text-align: center;">Cancel</span><span class="x3" role="button" style="text-align: center;">Save</span></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2,.x3{--variant-outlinedColor:#00695c;--variant-outlinedBorder:rgba(0,105,92,0.5);--variant-containedColor:#fff;--variant-containedBg:#00695c;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:system-ui,sans-serif;font-weight:500}.x0,.x1{font-size:0.875rem;line-height:1.75;text-transform:uppercase;min-width:64px}.x0{border-radius:6px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x1{padding:6px 16px;border:0px;border-radius:6px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x2,.x3{line-height:1.75;text-transform:none;letter-spacing:0px;min-width:64px}.x2{border-radius:6px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;box-shadow:none}.x3{border:0px;border-radius:6px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}.xj,.x4,.xg,.x9,.x5{display:flex}.xj,.x4,.xg{flex-direction:row}.x4{gap:calc(2 * var(--mui-spacing));width:100%}.xg{align-items:center;justify-content:space-between}.x9,.x5{flex-direction:column}.x5{flex:1;min-width:0;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x6{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;color:rgba(0,0,0,0.6)}.x7,.xk{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:6px}.x7{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden}.xk{border:1px solid rgba(0,0,0,0.12);overflow:hidden}.x8{padding:16px}.xa{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xb,.xl{color:rgba(0,0,0,0.6);font-family:system-ui,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xb{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xl{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xc{font-family:system-ui,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:6px}.xd,.xm{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xd{padding:16.5px 14px}.xm{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xe{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xn,.xf{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xf{max-width:100%}.xh,.xo{max-width:100%;font-family:system-ui,sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xh{background-color:#6a1b9a;color:#fff}.xo{height:24px;background-color:#6a1b9a;color:#fff;border-radius:6px}.xi,.xp{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xp{padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:12px}.x8:last-child{padding-bottom:24px}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-top:12px}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xj>:not(style):not(style){margin:0}.xj>:not(style)~:not(style){margin-left:8px}.xm::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xm:invalid{box-shadow:none}.xm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xm::-webkit-input-placeholder{opacity:0!important}.xm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xm:-webkit-autofill{border-radius:inherit}.xn>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

:::details Layering.tsx（コード、102行）
```tsx:Layering.tsx
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme, ThemeOptions } from '@mui/material/styles';

// プロジェクトにすでにあるテーマの設定（色・角・フォント）
const base: ThemeOptions = {
  palette: { primary: { main: '#00695c' }, secondary: { main: '#6a1b9a' } },
  shape: { borderRadius: 6 },
  typography: { fontFamily: 'system-ui, sans-serif' },
};

// リセットの設定の一部（flat、corners、compact、text、label のレシピから抜き出したもの）
const reset: ThemeOptions = {
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) },
    },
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
};

// 2つめの引数に渡したものが、1つめの上に深く重なる。typographyはfontFamilyを残したままbuttonだけが変わる。
// 左は重ねる前なので、影・大きさ・入力欄のラベルはMUIの既定のまま
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'createTheme(base): MUI defaults', theme: createTheme(base) },
  { label: 'createTheme(base, reset)', theme: createTheme(base, reset) },
];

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

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

export default function Layering() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Actions direction="row">
                    <Chip label="Open" color="secondary" />
                    <Stack direction="row" spacing={1}>
                      <Button variant="outlined">Cancel</Button>
                      <Button variant="contained">Save</Button>
                    </Stack>
                  </Actions>
                </Stack>
              </CardContent>
            </Card>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### 作ったテーマを渡すとき

1つめの引数には、`createTheme()`で作ったテーマそのものも渡せます。このとき、テーマの`focusVisible`の色は、作ったときのパレットから決めた色が残ります。公式の「Focus visible」のページ（https://mui.com/material-ui/customization/focus-visible/ ）は、パレットを変えて組み立て直すときは、同じ呼び出しで`focusVisible`をもう一度渡すように説明しています。`resetOptions`は`focusVisible: true`を持っているので、`createTheme(baseTheme, resetOptions)`の形なら、重ねたあとのパレットの色で輪郭が描かれます。

### unstable_enhanceDensityを使うとき

`compact`のレシピの代わりに`unstable_enhanceDensity`を使うときは、リセットを重ねたテーマを包みます。`resetOptions`から`size`と`dense`の`defaultProps`を外し、重ねたあとに包みます。包んだあとに`createTheme(enhancedTheme, …)`で`styleOverrides`を足すと、そのスロットの密度のスタイルが失われる、と公式のドキュメントは注意しています。

```ts
import { createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';

// size と dense の defaultProps を入れていない、リセットの設定（一部）
const resetWithoutSize: ThemeOptions = {
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
};

export const theme = enhanceDensity(createTheme({}, resetWithoutSize), { touchTarget: 32 });
```

## 1つずつ入れる順と、確かめること

既存の画面には、一度に全部を入れず、次の順に1つずつ入れて、そのたびに画面を確かめます。順の理由は「MUIリセット：既定の見た目のどこを直すか」の章にあります。

| 順 | 入れる設定 | 確かめること |
| --- | --- | --- |
| 1 | flat（`shadows`、Paper、Card、Button、AppBar） | ライトとダークで、Card、Menu、Dialogの面と地の境目が見えるか。`background.paper`を指定していれば、ダークでその色になるか |
| 2 | corners（Chip） | Chipと、同じ行のButtonやTextFieldの角がそろっているか |
| 3 | compact（`size`、`dense`、Toolbar） | 表と一覧のはみ出し、FormControlで組んだ入力欄の高さ、AppBarの下の余白、指で操作する端末での押しやすさ |
| 4 | label（InputLabel、OutlinedInput、FormHelperText） | 空の欄と値の入った欄でラベルの場所が同じか。Select、Autocomplete、ほかのライブラリーの入力欄。ラベルの無い欄と並べたところの揃い |
| 5 | ripple、motion（`focusVisible`、ButtonBase、`transitions`、Menu、Popover） | キーボードだけで操作して、フォーカスの場所が見えるか。MenuとDialogの開閉 |
| 6 | text（`typography.button`、Tooltip）、spacing（CardContent） | ボタンとタブの幅、Cardの下の余白 |

見た目の検査（ビジュアルリグレッションテスト）があるプロジェクトでは、1つ入れるごとに撮り直して、変わった画面が上の表の範囲に収まっているかを見ます。`motion: { reducedMotion: 'always' }`を検査のときだけ足すと、開閉の動きの途中を撮らずに済みます。

### 画面のコードに書いた値を探す

テーマは、画面のコードに書いた値を変えません。入れる前に、次の値が画面のコードに無いかを探します。

```bash
grep -rnE 'elevation=\{|size="(medium|large)"|variant="(filled|standard)"|disableElevation=\{false\}|disableRipple=\{false\}|shrink' src
grep -rnE "boxShadow: '|textTransform: 'uppercase'" src
```

見つかったものは、次のどれかにします。

- テーマと同じ値にしたいなら、画面のコードから消す
- そこだけ違う見た目にしたいなら、残す。理由をコメントに書く
- `sx`に文字で書いた`boxShadow`は、`boxShadow: 1`のように`shadows`の段の数に直すと、テーマの影に従う

## 道具で作る：mui-migrate modernize

### 使い方

:::message
道具mui-migrateのリポジトリは、この章を書いた時点（2026年12月）ではまだ公開していません。公開するまでは、この章の「テーマの全体」のファイルを写して使ってください。道具が作るファイルと同じ値です。
:::

道具`mui-migrate modernize`は、この章の`resetOptions`と同じ形のファイルを作ります。テーマを使うプロジェクトのルート（`@mui/material`が入っている場所）で実行します。

```bash
# レシピの一覧を表示する
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --list

# ファイルの中身を表示する（書き込まない）
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize

# ファイルに書く。あるときは --force を付けると上書きする
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --out src/theme/modern.ts
```

書いたファイルは、`modernThemeOptions`（`ThemeOptions`）と、`createModernTheme(base)`の関数をexportします。`createModernTheme`は、上の`createResetTheme`と同じく`createTheme(base, modernThemeOptions)`を返します。

```ts
import { createModernTheme } from './theme/modern';

const theme = createModernTheme({ palette: { primary: { main: '#00695c' } } });
```

### レシピ

`--list`で表示されるレシピと、この本の章の対応は次のとおりです。

| レシピ | 中身 | 章 |
| --- | --- | --- |
| `flat` | 影を輪郭に替える | 「MUIリセット：影を輪郭に替え、角をそろえる」 |
| `ripple` | リップルを止め、フォーカスの輪郭を出す | 「MUIリセット：リップル・動き・文字」 |
| `compact` | 大きさを1段階小さくする | 「MUIリセット：大きさを詰める」 |
| `corners` | 角の丸みをそろえる | 「MUIリセット：影を輪郭に替え、角をそろえる」 |
| `text` | ボタンの大文字とツールチップの文字を直す | 「MUIリセット：リップル・動き・文字」 |
| `spacing` | Cardの最後の要素の下の余白を直す | この章 |
| `label` | 入力欄のラベルを枠の外の上に置く | 「MUIリセット：入力欄のラベルを枠の外に置く」 |
| `motion` | 動きを短くする | 「MUIリセット：リップル・動き・文字」 |

### オプション

| オプション | 中身 |
| --- | --- |
| `--recipes flat,compact` | 入れるレシピをコンマで区切って選ぶ。付けなければ全部。1つずつ入れるときは、ここで足していく |
| `--density props` または `enhance` | `compact`のやり方。`props`（既定）は`defaultProps`で`small`にする。`enhance`は`unstable_enhanceDensity`で包む（v9.6以降。それより前のバージョンが入っていると止まる） |
| `--touch-target 32` | `enhance`のときの`touchTarget` |
| `--radius 6` | `shape.borderRadius`。付けなければテーマの値のまま |
| `--focus-ring theme` または `css` | フォーカスの輪郭の書き方。`theme`はテーマの`focusVisible`、`css`は`.Mui-focusVisible`に`outline`を書く。付けなければ、入っている`@mui/material`がv9.4以降なら`theme`、それより前か、見つからなければ`css` |

`motion`のレシピの`motion.reducedMotion`はv9.1からのキーです。道具は、入っている`@mui/material`がv9.1以降のときだけこのキーを書きます。それより前か、見つからないときは、動きの長さだけを書きます。

1つずつ入れるときは、たとえば次のように、`--recipes`に足しながら実行し直して、`--force`で上書きします。

```bash
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --recipes flat --out src/theme/modern.ts
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --recipes flat,corners --out src/theme/modern.ts --force
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --recipes flat,corners,compact --out src/theme/modern.ts --force
```
