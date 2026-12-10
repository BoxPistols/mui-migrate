---
title: "テーマのキー：部品ごとの色（AlertからInputまで）（2/2）"
---

画面の一部だけ色を変えたいときは、テーマを作り直さずに、CSS変数を上書きできます。部品のスタイルは`var(--mui-palette-Alert-infoStandardBg)`のように変数を参照しているので、囲んだ要素で変数に値を入れると、その中の部品だけが変わります。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><div class="x3" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x6">Default info alert.</div></div><div class="x7"><span class="x8">Default chip</span></div><div class="x9"><label class="xa" data-shrink="true" for="_r_1_" id="_r_1_-label">Default field</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_1_" class="xc" style="overflow: hidden; white-space: nowrap;">Plan sprint</span></div></div></div><div class="x0"><div class="x3" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x6">Overridden info alert.</div></div><div class="x7"><span class="x8">Overridden chip</span></div><div class="x9"><label class="xa" data-shrink="true" for="_r_2_" id="_r_2_-label">Overridden field</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_2_" class="xc" style="overflow: hidden; white-space: nowrap;">Plan sprint</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-info-main:#0288d1;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Alert-infoColor:rgb(1,67,97);--mui-palette-Alert-infoStandardBg:rgb(229,246,253);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#0288d1);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-info-main:#29b6f6;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Alert-infoColor:rgb(184,231,251);--mui-palette-Alert-infoStandardBg:rgb(7,19,24);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#29b6f6);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;--mui-overlays-0:none;color-scheme:dark}.x0{--mui-palette-Alert-infoStandardBg:#ede7f6;--mui-palette-Alert-infoColor:#311b92;--mui-palette-Alert-infoIconColor:#5e35b1;--mui-palette-Chip-defaultBorder:#5e35b1;--mui-palette-FilledInput-bg:rgba(94,53,177,0.08);display:flex;flex-direction:column;flex:1 1 240px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x2{display:flex}.x1{flex-direction:row;gap:calc(3 * var(--mui-spacing));flex-wrap:wrap;width:100%}.x2{flex-direction:column;flex:1 1 240px}.x3{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-infoColor);background-color:var(--mui-palette-Alert-infoStandardBg)}.x4{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x6{padding:8px 0;min-width:0;overflow:auto}.x7{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder);align-self:flex-start}.x8{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.x9{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xa{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xc{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}:where([data-theme="dark"]) .x0{--mui-palette-Alert-infoStandardBg:#1f1633;--mui-palette-Alert-infoColor:#d1c4e9;--mui-palette-Alert-infoIconColor:#b39ddb;--mui-palette-Chip-defaultBorder:#b39ddb;--mui-palette-FilledInput-bg:rgba(179,157,219,0.12)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.x3 .MuiAlert-icon{color:var(--mui-palette-Alert-infoIconColor)}.xb::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xb::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xb::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xc::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xc:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}</style>
```

```tsx:OverrideTokens.tsx
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

export default function OverrideTokens() {
  return (
    <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Stack spacing={1.5} sx={{ flex: '1 1 240px' }}>
        <Alert severity="info">Default info alert.</Alert>
        <Chip variant="outlined" label="Default chip" sx={{ alignSelf: 'flex-start' }} />
        <TextField variant="filled" label="Default field" defaultValue="Plan sprint" />
      </Stack>
      {/* 部品ごとの色はCSS変数なので、囲んだ要素で変数を上書きすると中の部品だけが変わる */}
      <Stack
        spacing={1.5}
        sx={[
          {
            flex: '1 1 240px',
            '--mui-palette-Alert-infoStandardBg': '#ede7f6',
            '--mui-palette-Alert-infoColor': '#311b92',
            '--mui-palette-Alert-infoIconColor': '#5e35b1',
            '--mui-palette-Chip-defaultBorder': '#5e35b1',
            '--mui-palette-FilledInput-bg': 'rgba(94, 53, 177, 0.08)',
          },
          (theme) =>
            theme.applyStyles('dark', {
              '--mui-palette-Alert-infoStandardBg': '#1f1633',
              '--mui-palette-Alert-infoColor': '#d1c4e9',
              '--mui-palette-Alert-infoIconColor': '#b39ddb',
              '--mui-palette-Chip-defaultBorder': '#b39ddb',
              '--mui-palette-FilledInput-bg': 'rgba(179, 157, 219, 0.12)',
            }),
        ]}
      >
        <Alert severity="info">Overridden info alert.</Alert>
        <Chip variant="outlined" label="Overridden chip" sx={{ alignSelf: 'flex-start' }} />
        <TextField variant="filled" label="Overridden field" defaultValue="Plan sprint" />
      </Stack>
    </Stack>
  );
}
```

:::message
入れ子の`ThemeProvider`に、外と同じ接頭辞（`cssVarPrefix`）のCSSテーマ変数のテーマを渡すと、中の`ThemeProvider`はCSS変数を書き出しません（`@mui/system/cssVars/createCssVarsProvider.js`）。そのため、中のテーマで部品ごとの色を変えても画面に出ません。画面の一部だけ変えるときは、上のようにCSS変数を上書きするか、接頭辞を変えたテーマを使います。
:::

## 型

部品ごとの色の型は、部品ごとに`PaletteAlert`、`PaletteAppBar`のように分かれています。`createTheme()`の`colorSchemes`に渡すときは、どのキーも省けます（`Partial<PaletteAlert>`）。

```ts
interface PaletteAlert {
  errorColor: string;
  infoColor: string;
  successColor: string;
  warningColor: string;
  errorFilledBg: string;
  infoFilledBg: string;
  successFilledBg: string;
  warningFilledBg: string;
  errorFilledColor: string;
  infoFilledColor: string;
  successFilledColor: string;
  warningFilledColor: string;
  errorStandardBg: string;
  infoStandardBg: string;
  successStandardBg: string;
  warningStandardBg: string;
  errorIconColor: string;
  infoIconColor: string;
  successIconColor: string;
  warningIconColor: string;
}

interface PaletteAppBar {
  defaultBg: string;
  darkBg: string;
  darkColor: string;
}

interface PaletteAvatar {
  defaultBg: string;
}

interface PaletteButton {
  inheritContainedBg: string;
  inheritContainedHoverBg: string;
}

interface PaletteChip {
  defaultBorder: string;
  defaultAvatarColor: string;
  defaultIconColor: string;
}

interface PaletteFilledInput {
  bg: string;
  hoverBg: string;
  disabledBg: string;
}

interface PaletteInput {
  autofillWebkitBoxShadow: string;
}
```

`theme.palette.Alert`を型のうえで読むには、`CssThemeVariables`を広げて、CSSテーマ変数を使うことを宣言します。

```ts
declare module '@mui/material/styles' {
  interface CssThemeVariables {
    enabled: true;
  }
}
```
