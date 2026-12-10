---
title: "MUIリセット：既定の見た目のどこを直すか（2/2）直した結果"
---

## 直した結果

既定のテーマと、6章の設定を全部入れたテーマで、同じ画面（タスクの一覧、フォーム、カード）を描きました。左右で画面のコードは同じです。右のテーマは、道具`mui-migrate modernize`が作る設定（全レシピ）と同じ値です。設定の全体は「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章にあります。

```html-embed
<div class="mui-demo"><div class="xa"><div class="xb"><code class="xc">Default theme</code><div class="xd"><header class="x0" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="xe"><p class="xf">Tasks</p><span class="x1" role="button" style="text-align: center;">New task</span></div></header><div class="xg" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xh"><div class="xd"><div class="xi"><div class="xj"><label class="xk" data-shrink="true" for="_r_3_" id="_r_3_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl xl"><span aria-invalid="false" id="_r_3_" class="xm" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xn"><legend class="xo"><span>Title</span></legend></fieldset></div></div><div class="xj"><div class="xk" data-shrink="true" id="_r_4_-label">Status</div><div class="MuiInputBase-root MuiInputBase-formControl xl"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_4_-label" id="_r_4_" class="MuiSelect-select x2">Open</div><svg class="xp" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xn"><legend class="xo"><span>Status</span></legend></fieldset></div></div></div><div class="xq"><div class="xr"><span class="xs">Due Fri</span></div><div class="xi"><span class="x3" role="button" style="text-align: center;">Cancel</span><span class="x4" role="button" style="text-align: center;">Save</span></div></div></div></div></div><table class="xt"><thead class="xu"><tr class="xv"><th class="xw" scope="col">Task</th><th class="xw" scope="col">Status</th></tr></thead><tbody class="xx"><tr class="xv"><td class="xy">Write report</td><td class="xy">Open</td></tr><tr class="xv"><td class="xy">Review budget</td><td class="xy">Done</td></tr></tbody></table></div></div><div class="xb"><code class="xc">Reset theme</code><div class="xd"><header class="x5" style="--Paper-shadow: none;"><div class="xz"><p class="xf">Tasks</p><span class="x6" role="button" style="text-align: center;">New task</span></div></header><div class="x10"><div class="x11"><div class="xd"><div class="xi"><div class="xj"><label class="x12" data-shrink="true" for="_r_b_" id="_r_b_-label">Title</label><div class="MuiInputBase-root MuiInputBase-formControl xl"><span aria-invalid="false" id="_r_b_" class="x13" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xn"><legend class="x14"><span>Title</span></legend></fieldset></div></div><div class="xj"><div class="x12" data-shrink="true" id="_r_c_-label">Status</div><div class="MuiInputBase-root MuiInputBase-formControl xl"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_c_-label" id="_r_c_" class="MuiSelect-select x7">Open</div><svg class="x15" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xn"><legend class="x14"><span>Status</span></legend></fieldset></div></div></div><div class="xq"><div class="x16"><span class="x17">Due Fri</span></div><div class="xi"><span class="x8" role="button" style="text-align: center;">Cancel</span><span class="x9" role="button" style="text-align: center;">Save</span></div></div></div></div></div><table class="xt"><thead class="xu"><tr class="xv"><th class="x18" scope="col">Task</th><th class="x18" scope="col">Status</th></tr></thead><tbody class="xx"><tr class="xv"><td class="x19">Write report</td><td class="x19">Open</td></tr><tr class="xv"><td class="x19">Review budget</td><td class="x19">Done</td></tr></tbody></table></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x5{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow)}.x0{background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x5{background-image:none;display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color);border-bottom:1px solid rgba(0,0,0,0.12)}.x1,.x6{--variant-containedBg:#e0e0e0;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none}.x1{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;padding:6px 8px;background-color:var(--variant-textBg);color:inherit}.x6{text-transform:none;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;min-width:64px;border:0px;border-radius:4px;background-color:var(--variant-textBg);color:inherit;padding:4px 5px;font-size:0.8125rem;box-shadow:none}.x3,.x4,.x8,.x9{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none}.x3,.x4{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x3{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x4{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x8,.x9{text-transform:none;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;min-width:64px}.x8{border-radius:4px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;box-shadow:none}.x9{border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}.xi,.xa,.xq,.xd,.xb{display:flex}.xi,.xa,.xq{flex-direction:row}.xa{gap:calc(2 * var(--mui-spacing));width:100%}.xq{align-items:center;justify-content:space-between}.xd,.xb{flex-direction:column}.xb{flex:1;min-width:0;padding:8px;color:rgba(0,0,0,0.87);background-color:#fff}.xc{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.xe,.xz{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px}.xe{min-height:56px}.xz{min-height:48px}.xf{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex-grow:1}.xg,.x10{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.xg{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden}.x10{border:1px solid rgba(0,0,0,0.12);background-image:none;overflow:hidden}.xh,.x11{padding:16px}.xj{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;flex:1;min-width:0}.xk,.x12{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xk{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x12{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xl,.xy,.xw,.x18,.x19{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xl{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xy,.xw,.x18,.x19{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid rgba(224,224,224,1);text-align:left;padding:16px;color:rgba(0,0,0,0.87)}.xw,.x18{line-height:1.5rem;font-weight:500}.x18{padding:6px 16px}.x19{padding:6px 16px}.xm,.x13{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xm{padding:16.5px 14px}.x13{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xn{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x14,.xo{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xo{max-width:100%}.x2,.x7{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x2{padding:16.5px 14px}.x7{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xp,.x15{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}.xr,.x16{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x16{height:24px;border-radius:4px}.xs,.x17{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x17{padding-left:8px;padding-right:8px}.xt{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xu{display:table-header-group}.xv{color:inherit;display:table-row;vertical-align:middle}.xx{display:table-row-group}.MuiInputBase-root:has(> .x2){--_endAdornment:0px}.MuiInputBase-root:has(> .x2){--_caret:32px}.MuiInputBase-root:has(> .x2 ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .x7){--_endAdornment:0px}.MuiInputBase-root:has(> .x7){--_caret:32px}.MuiInputBase-root:has(> .x7 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.xb>:not(style):not(style){margin:0}.xb>:not(style)~:not(style){margin-top:8px}.xd>:not(style):not(style){margin:0}.xd>:not(style)~:not(style){margin-top:16px}@media (min-width:600px){.xe{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.xe{min-height:48px}}}@media (min-width:600px){.xe{min-height:64px}}.xh:last-child{padding-bottom:24px}.xi>:not(style):not(style){margin:0}.xi>:not(style)~:not(style){margin-left:8px}.xm::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xm:invalid{box-shadow:none}.xm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xm::-webkit-input-placeholder{opacity:0!important}.xm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xm:-webkit-autofill{border-radius:inherit}.xo>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x2[multiple]{height:auto}.x2:not([multiple]) option,.x2:not([multiple]) optgroup{background-color:#fff}.x2.x2.x2{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x2.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x2::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x2:-webkit-autofill{border-radius:inherit}.xt caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:16px;color:rgba(0,0,0,0.6);text-align:left;caption-side:bottom}@media (min-width:600px){.xz{padding-left:24px;padding-right:24px}}.x11:last-child{padding-bottom:24px}.x11:last-child{padding-bottom:16px}.x13::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x13:invalid{box-shadow:none}.x13::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x13::-webkit-input-placeholder{opacity:0!important}.x13:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x13:-webkit-autofill{border-radius:inherit}.x14>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x7[multiple]{height:auto}.x7:not([multiple]) option,.x7:not([multiple]) optgroup{background-color:#fff}.x7.x7.x7{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x7.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x7::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x7:-webkit-autofill{border-radius:inherit}</style>
```

:::details BeforeAfter.tsx（コード、195行）
```tsx:BeforeAfter.tsx
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる。mui-migrate modernize の flat レシピと同じ式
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

// mui-migrate modernize の全レシピ（flat、ripple、compact、corners、text、spacing、label、motion）と同じ設定
const reset = createTheme({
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
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'Reset theme', theme: reset },
];

const TASKS = [
  { title: 'Write report', status: 'Open' },
  { title: 'Review budget', status: 'Done' },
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

// 横に2つ並べ、幅を半分ずつ取る入力欄
const HalfField = styled(TextField)({
  flex: 1,
  minWidth: 0,
});

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

function Screen() {
  return (
    <Stack spacing={2}>
      <AppBar position="static">
        <Toolbar>
          {/* 題が残りの幅を取り、ボタンを右に寄せる */}
          <Typography sx={{ flexGrow: 1 }}>Tasks</Typography>
          <Button color="inherit">New task</Button>
        </Toolbar>
      </AppBar>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1}>
              <HalfField label="Title" defaultValue="Write report" />
              <HalfField select label="Status" defaultValue="open">
                <MenuItem value="open">Open</MenuItem>
                <MenuItem value="done">Done</MenuItem>
              </HalfField>
            </Stack>
            <Actions direction="row">
              <Chip label="Due Fri" />
              <Stack direction="row" spacing={1}>
                <Button variant="outlined">Cancel</Button>
                <Button variant="contained">Save</Button>
              </Stack>
            </Actions>
          </Stack>
        </CardContent>
      </Card>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {TASKS.map((task) => (
            <TableRow key={task.title}>
              <TableCell>{task.title}</TableCell>
              <TableCell>{task.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}

export default function BeforeAfter() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <ThemeName>{label}</ThemeName>
            <Screen />
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## テーマで直せることと直せないこと

テーマで直せるのは、部品が自分のスタイルとpropsの既定値で決めている見た目です。

- 部品の既定のprops（`size`、`variant`、`elevation`、`dense`、`disableElevation`、`disableRipple`など）は、`components.Mui部品名.defaultProps`で変えられる
- 部品のスタイルは、`components.Mui部品名.styleOverrides`で上書きできる
- 影、角、文字、動きの長さは、テーマのキー（`shadows`、`shape`、`typography`、`transitions`）で変えられる。部品はこれらのキーを読んでスタイルを作る

テーマで直せないのは、画面のコードに書いた値です。

- JSXに書いたprops（`size="medium"`、`elevation={3}`、`variant="filled"`など）は、`defaultProps`より優先される
- `sx`や`styled()`に直接書いた値（`boxShadow: '0 4px 12px …'`、`p: 3`、`height: 56`）はテーマの外にある。数で書いた`sx={{ boxShadow: 3 }}`だけは`theme.shadows[3]`になるので、`shadows`を変えると変わる
- MUIの部品でない要素のスタイル（自分で書いたCSS、ほかのライブラリーの部品）
- 部品の中に固定の値で書かれている寸法は、propsで選べる段（Chipならmediumの32pxとsmallの24px）のほかの値にしたいとき、`styleOverrides`でCSSを上書きするしかない

画面のコードに書いた値の探し方は「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章で説明します。
