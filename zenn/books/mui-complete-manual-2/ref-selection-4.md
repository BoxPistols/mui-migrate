---
title: "部品：Checkbox・Radio Group・Switch（4/5）色（Color）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Switch](https://mui.com/material-ui/react-switch/)
- [Checkbox API](https://mui.com/material-ui/api/checkbox/)
- [FormControlLabel API](https://mui.com/material-ui/api/form-control-label/)
- [FormGroup API](https://mui.com/material-ui/api/form-group/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 色（Color）

デモ「ColorSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#color)）

```html-embed
<div class="mui-demo"><div><span class="x0"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x1"><input role="switch" aria-label="Color switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x0"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x5"><input role="switch" aria-label="Color switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x0"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x6"><input role="switch" aria-label="Color switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x0"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x7"><input role="switch" aria-label="Color switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x8"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x1"><input role="switch" aria-label="Color switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span></div></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-warning-main:#ed6c02;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-warning-main:#ffa726;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x8,.x1,.x5,.x6,.x7{display:inline-flex}.x0,.x8{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x1,.x5,.x6,.x7{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x2{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x3{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x4{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1.Mui-checked{transform:translateX(20px)}.x1.Mui-checked+.MuiSwitch-track{opacity:0.5}.x1 .MuiSwitch-input{left:-100%;width:300%}.x1.Mui-checked{color:var(--mui-palette-primary-main)}.x1.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.x4{box-sizing:border-box;border:1px solid ButtonBorder}}.x5.Mui-checked{transform:translateX(20px)}.x5.Mui-checked+.MuiSwitch-track{opacity:0.5}.x5 .MuiSwitch-input{left:-100%;width:300%}.x5.Mui-checked{color:var(--mui-palette-secondary-main)}.x5.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-secondary-main)}.x6.Mui-checked{transform:translateX(20px)}.x6.Mui-checked+.MuiSwitch-track{opacity:0.5}.x6 .MuiSwitch-input{left:-100%;width:300%}.x6.Mui-checked{color:var(--mui-palette-warning-main)}.x6.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-warning-main)}.x7.Mui-checked{transform:translateX(20px)}.x7.Mui-checked+.MuiSwitch-track{opacity:0.5}.x7 .MuiSwitch-input{left:-100%;width:300%}.x8 .MuiSwitch-switchBase.Mui-checked{color:#d81b60}.x8 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#d81b60}</style>
```

```tsx
<Switch {...label} defaultChecked />
<Switch {...label} defaultChecked color="secondary" />
<Switch {...label} defaultChecked color="warning" />
<Switch {...label} defaultChecked color="default" />
<PinkSwitch {...label} defaultChecked />
```

:::details ColorSwitches.tsx（コードの全体、29行）
```tsx:ColorSwitches.tsx
import { alpha, styled } from '@mui/material/styles';
import { pink } from '@mui/material/colors';
import Switch from '@mui/material/Switch';

const PinkSwitch = styled(Switch)(({ theme }) => ({
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: pink[600],
    '&:hover': {
      backgroundColor: alpha(pink[600], theme.palette.action.hoverOpacity),
    },
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundColor: pink[600],
  },
}));

const label = { slotProps: { input: { 'aria-label': 'Color switch demo' } } };

export default function ColorSwitches() {
  return (
    <div>
      <Switch {...label} defaultChecked />
      <Switch {...label} defaultChecked color="secondary" />
      <Switch {...label} defaultChecked color="warning" />
      <Switch {...label} defaultChecked color="default" />
      <PinkSwitch {...label} defaultChecked />
    </div>
  );
}
```
:::

## 制御（Controlled）

`checked`と`onChange`のpropsで、スイッチを制御できます。

デモ「ControlledSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#controlled)）

```html-embed
<div class="mui-demo"><span class="x0"><span class="Mui-checked Mui-checked Mui-checked x1"><input role="switch" aria-label="controlled" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x2{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x3{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x4{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1.Mui-checked{transform:translateX(20px)}.x1.Mui-checked+.MuiSwitch-track{opacity:0.5}.x1 .MuiSwitch-input{left:-100%;width:300%}.x1.Mui-checked{color:var(--mui-palette-primary-main)}.x1.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.x4{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<Switch
  checked={checked}
  onChange={handleChange}
  slotProps={{ input: { 'aria-label': 'controlled' } }}
/>
```

:::details ControlledSwitches.tsx（コードの全体、18行）
```tsx:ControlledSwitches.tsx
import * as React from 'react';
import Switch from '@mui/material/Switch';

export default function ControlledSwitches() {
  const [checked, setChecked] = React.useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <Switch
      checked={checked}
      onChange={handleChange}
      slotProps={{ input: { 'aria-label': 'controlled' } }}
    />
  );
}
```
:::

## FormGroupと組み合わせる（Switches with FormGroup）

`FormGroup`は、選択の操作のコンポーネントをまとめるのに使う便利なラッパーで、より簡単なAPIを提供します。ただし、関連する操作が複数要る場合は、代わりに[Checkbox](https://mui.com/material-ui/react-checkbox/)を使うことを勧めます。（[使いどころ](#%E4%BD%BF%E3%81%84%E3%81%A9%E3%81%93%E3%82%8D%EF%BC%88when-to-use%EF%BC%89)を参照してください。）

デモ「SwitchesGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#switches-with-formgroup)）

```html-embed
<div class="mui-demo"><fieldset class="x0"><legend class="x1">Assign responsibility</legend><div class="x2"><label class="x3"><span class="x4"><span class="Mui-checked Mui-checked Mui-checked x5"><input role="switch" class="MuiSwitch-input x6" type="checkbox" checked="" style=""><span class="x7"></span></span><span class="MuiSwitch-track x8"></span></span><span class="x9">Gilad Gray</span></label><label class="x3"><span class="x4"><span class="x5"><input role="switch" class="MuiSwitch-input x6" type="checkbox" style=""><span class="x7"></span></span><span class="MuiSwitch-track x8"></span></span><span class="x9">Jason Killian</span></label><label class="x3"><span class="x4"><span class="Mui-checked Mui-checked Mui-checked x5"><input role="switch" class="MuiSwitch-input x6" type="checkbox" checked="" style=""><span class="x7"></span></span><span class="MuiSwitch-track x8"></span></span><span class="x9">Antoine Llorca</span></label></div><p class="xa">Be careful</p></fieldset></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x5,.x4{display:inline-flex}.x0{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x3,.x5{align-items:center}.x3{vertical-align:middle;margin-left:-11px;margin-right:16px}.x5{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x4{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x1,.xa{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x1{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.xa{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.x2{display:flex;flex-direction:column;flex-wrap:wrap}.x6{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x7{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x8{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-checked{transform:translateX(20px)}.x5.Mui-checked+.MuiSwitch-track{opacity:0.5}.x5 .MuiSwitch-input{left:-100%;width:300%}.x5.Mui-checked{color:var(--mui-palette-primary-main)}.x5.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.x8{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:SwitchesGroup.tsx
import * as React from 'react';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Switch from '@mui/material/Switch';

export default function SwitchesGroup() {
  const [state, setState] = React.useState({
    gilad: true,
    jason: false,
    antoine: true,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState({
      ...state,
      [event.target.name]: event.target.checked,
    });
  };

  return (
    <FormControl component="fieldset" variant="standard">
      <FormLabel component="legend">Assign responsibility</FormLabel>
      <FormGroup>
        <FormControlLabel
          control={
            <Switch checked={state.gilad} onChange={handleChange} name="gilad" />
          }
          label="Gilad Gray"
        />
        <FormControlLabel
          control={
            <Switch checked={state.jason} onChange={handleChange} name="jason" />
          }
          label="Jason Killian"
        />
        <FormControlLabel
          control={
            <Switch checked={state.antoine} onChange={handleChange} name="antoine" />
          }
          label="Antoine Llorca"
        />
      </FormGroup>
      <FormHelperText>Be careful</FormHelperText>
    </FormControl>
  );
}
```

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#customization)）

```html-embed
<div class="mui-demo"><div class="x0"><label class="x1"><span class="x2"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x3"><input role="switch" class="MuiSwitch-input x4" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb x5"></span></span><span class="MuiSwitch-track x6"></span></span><span class="x7">MUI switch</span></label><label class="x1"><span class="x8"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x3"><input role="switch" class="MuiSwitch-input x4" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb x5"></span></span><span class="MuiSwitch-track x6"></span></span><span class="x7">Android 12</span></label><label class="x1"><span class="x9"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x3"><input role="switch" class="MuiSwitch-input x4" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb x5"></span></span><span class="MuiSwitch-track x6"></span></span><span class="x7">iOS style</span></label><div class="xa"><p class="x7">Off</p><span class="xb"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x3"><input role="switch" aria-label="ant design" class="MuiSwitch-input x4" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb x5"></span></span><span class="MuiSwitch-track x6"></span></span><p class="x7">On</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.xa{display:flex}.x0{flex-direction:column;flex-wrap:wrap}.xa{flex-direction:row;align-items:center}.x1,.x3,.x2,.x8,.x9,.xb{display:inline-flex}.x1,.x3{align-items:center}.x1{vertical-align:middle;margin-left:-11px;margin-right:16px}.x3{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x2,.x8,.x9,.xb{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x2{width:62px;height:34px;padding:7px;margin:var(--mui-spacing)}.x8{padding:8px}.x9{width:42px;height:26px;padding:0;margin:var(--mui-spacing)}.xb{width:28px;height:16px;padding:0;display:flex}.x4{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x5{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x6{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 .MuiSwitch-switchBase{margin:1px;padding:0;transform:translateX(6px)}.x2 .MuiSwitch-switchBase.Mui-checked{color:#fff;transform:translateX(22px)}.x2 .MuiSwitch-switchBase.Mui-checked .MuiSwitch-thumb:before{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="%23fff" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')}.x2 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{opacity:1;background-color:#aab4be}*:where([data-theme="dark"]) .x2 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#8796A5}.x2 .MuiSwitch-thumb{background-color:#001e3c;width:32px;height:32px}.x2 .MuiSwitch-thumb::before{content:'';position:absolute;width:100%;height:100%;left:0;top:0;background-repeat:no-repeat;background-position:center;background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="%23fff" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')}*:where([data-theme="dark"]) .x2 .MuiSwitch-thumb{background-color:#003892}.x2 .MuiSwitch-track{opacity:1;background-color:#aab4be;border-radius:10px}*:where([data-theme="dark"]) .x2 .MuiSwitch-track{background-color:#8796A5}.x3.Mui-checked{transform:translateX(20px)}.x3.Mui-checked+.MuiSwitch-track{opacity:0.5}.x3 .MuiSwitch-input{left:-100%;width:300%}.x3.Mui-checked{color:var(--mui-palette-primary-main)}.x3.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.x6{box-sizing:border-box;border:1px solid ButtonBorder}}.x8 .MuiSwitch-track{border-radius:11px}.x8 .MuiSwitch-track::before,.x8 .MuiSwitch-track::after{content:"";position:absolute;top:50%;transform:translateY(-50%);width:16px;height:16px}.x8 .MuiSwitch-track::before{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="%23fff" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/></svg>');left:12px}.x8 .MuiSwitch-track::after{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="%23fff" d="M19,13H5V11H19V13Z" /></svg>');right:12px}.x8 .MuiSwitch-thumb{box-shadow:none;width:16px;height:16px;margin:2px}.x9 .MuiSwitch-switchBase{padding:0;margin:2px}.x9 .MuiSwitch-switchBase.Mui-checked{transform:translateX(16px);color:#fff}.x9 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#65C466;opacity:1;border:0}*:where([data-theme="dark"]) .x9 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#2ECA45}.x9 .MuiSwitch-thumb{box-sizing:border-box;width:22px;height:22px}.x9 .MuiSwitch-track{border-radius:13px;background-color:#E9E9EA;opacity:1}*:where([data-theme="dark"]) .x9 .MuiSwitch-track{background-color:#39393D}.xa>:not(style):not(style){margin:0}.xa>:not(style)~:not(style){margin-left:var(--mui-spacing)}.xb .MuiSwitch-switchBase{padding:2px}.xb .MuiSwitch-switchBase.Mui-checked{transform:translateX(12px);color:#fff}.xb .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{opacity:1;background-color:#1890ff}*:where([data-theme="dark"]) .xb .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#177ddc}.xb .MuiSwitch-thumb{box-shadow:0 2px 4px 0 rgb(0 35 11 / 20%);width:12px;height:12px;border-radius:6px}.xb .MuiSwitch-track{border-radius:8px;opacity:1;background-color:rgba(0,0,0,.25);box-sizing:border-box}*:where([data-theme="dark"]) .xb .MuiSwitch-track{background-color:rgba(255,255,255,.35)}</style>
```

コードは230行あるので載せていません。[CustomizedSwitches.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/switches/CustomizedSwitches.tsx)

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/switch)を見られます。

## ラベルの配置（Label placement）

ラベルの配置を変えられます。

デモ「FormControlLabelPosition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#label-placement)）

```html-embed
<div class="mui-demo"><fieldset class="x0"><legend class="x1">Label placement</legend><div class="x2" aria-label="position"><label class="x3"><span class="x4"><span class="x5"><input role="switch" class="MuiSwitch-input x6" type="checkbox" style=""><span class="x7"></span></span><span class="x8"></span></span><span class="x9">Bottom</span></label><label class="xa"><span class="x4"><span class="x5"><input role="switch" class="MuiSwitch-input x6" type="checkbox" style=""><span class="x7"></span></span><span class="x8"></span></span><span class="x9">End</span></label></div></fieldset></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.xa,.x3,.x5,.x4{display:inline-flex}.x0{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xa,.x3,.x5{align-items:center}.xa,.x3{vertical-align:middle;margin-left:-11px;margin-right:16px}.x3{flex-direction:column;margin-left:16px}.x5{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x4{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x1{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.x2{display:flex;flex-direction:column;flex-wrap:wrap;flex-direction:row}.x6{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x7{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x8{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5 .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.x8{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:FormControlLabelPosition.tsx
import Switch from '@mui/material/Switch';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPosition() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend">Label placement</FormLabel>
      <FormGroup aria-label="position" row>
        <FormControlLabel
          value="bottom"
          control={<Switch color="primary" />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<Switch color="primary" />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </FormControl>
  );
}
```

## 使いどころ（When to use）

- [CheckboxとSwitchの使い分け](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

- フォームのすべての操作には、ラベルが要ります。ラジオボタン、チェックボックス、スイッチも含みます。多くの場合、ラベルは`<label>`の要素（[FormControlLabel](#formcontrollabel-api)）で付けます。
- ラベルを使えない場合は、入力のコンポーネントに直接属性を足す必要があります。その場合は、`slotProps.input`のpropを通して、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を渡せます。

```jsx
<Switch value="checkedA" slotProps={{ input: { 'aria-label': 'Switch A' } }} />
```

# APIリファレンス

## Checkbox API

ReactのCheckboxコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

### インポート（Import）
```jsx
import Checkbox from '@mui/material/Checkbox';
// or
import { Checkbox } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | <CheckBoxIcon /> | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultChecked | bool | \- | 既定のチェックの状態です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| icon | node | <CheckBoxOutlineBlankIcon /> | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| indeterminate | bool | false | trueの場合、コンポーネントを不確定の状態で表示します。ネイティブのinput要素をindeterminateにし、inputにdata-indeterminate属性も付けます。 |
| indeterminateIcon | node | <IndeterminateCheckBoxIcon /> | コンポーネントが不確定（indeterminate）のときに表示するアイコンです。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたチェックボックスのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。ブラウザーは既定値として"on"を使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Checkboxでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCheckbox`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCheckbox-root | SwitchBase | ルートのスロットをレンダーするコンポーネントです。 |
| input |  | SwitchBase's input | inputスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | checked={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-indeterminate | indeterminate | indeterminate={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Checkbox/Checkbox.js)を見ることを検討してください。

## FormControlLabel API

ReactのFormControlLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](https://mui.com/material-ui/react-switch/)

### インポート（Import）
```jsx
import FormControlLabel from '@mui/material/FormControlLabel';
// or
import { FormControlLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`Radio`、`Switch`、`Checkbox`コンポーネントをそのまま置き換えられるものです。追加のラベルを表示したいときにこのコンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| control\* | element | \- | コントロールの要素です。たとえばRadio、Switch、Checkboxです。 |
| checked | bool | \- | trueの場合、コンポーネントを選ばれた状態で表示します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| disabled | bool | \- | trueの場合、コントロールを無効にします。 |
| disableTypography | bool | \- | trueの場合、ラベルを渡されたとおりにレンダーし、タイポグラフィのノードを追加しません。 |
| label | node | \- | 囲みのlabel要素の中で使う文字列または要素です。 |
| labelPlacement | 'bottom'\| 'end'\| 'start'\| 'top' | 'end' | ラベルの位置です。 |
| name | string | \- | コントロールの名前です。コントロールが自身の名前を設定しないときに使われます。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | \- | trueの場合、ラベルはinputが必須であることを示します。 |
| slotProps | { typography?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { typography?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormControlLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| typography |  | Typography | ラベルを描画するコンポーネントです。disableTypographyがtrueの場合は使われません。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormControlLabel-asterisk | asterisk | アスタリスクの要素に適用されるスタイルです。 |
| .MuiFormControlLabel-label | label | ラベルのTypographyコンポーネントに適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementBottom | labelPlacementBottom | labelPlacement="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementEnd | labelPlacementEnd | labelPlacement="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementStart | labelPlacementStart | labelPlacement="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementTop | labelPlacementTop | labelPlacement="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormControlLabel/FormControlLabel.js)を見ることを検討してください。

## FormGroup API

ReactのFormGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Switch](https://mui.com/material-ui/react-switch/)

### インポート（Import）
```jsx
import FormGroup from '@mui/material/FormGroup';
// or
import { FormGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`FormGroup`は、`Checkbox`や`Switch`のようなコントロールを包みます。詰めた横並びのレイアウトにします。`Radio`には、このコンポーネントではなく`RadioGroup`コンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| row | bool | false | 要素のまとまりを詰めた1行で表示します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFormGroup-row | row | row={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormGroup/FormGroup.js)を見ることを検討してください。
