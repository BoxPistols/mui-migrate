---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（3/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Button](https://mui.com/material-ui/react-button/)
- [Button Group](https://mui.com/material-ui/react-button-group/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「LoadingButtonsTransition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#loading-2)）

```html-embed
<div class="mui-demo"><div><label class="x6"><span class="x7"><span class="Mui-checked Mui-checked Mui-checked x8"><input role="switch" class="MuiSwitch-input x9" type="checkbox" checked="" style=""><span class="xa"></span></span><span class="MuiSwitch-track xb"></span></span><span class="MuiFormControlLabel-label xc">Loading</span></label><div class="xd"><span class="Mui-disabled MuiButton-loading x0" id="_r_1_" role="button" style="text-align: center; margin: 8px;"><span style="display: contents;"><span class="xe"><span class="xf" role="progressbar" aria-labelledby="_r_1_" style="width: 16px; height: 16px;"><svg class="xg" viewBox="22 22 44 44"><circle class="xh" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Disabled</span><span class="Mui-disabled MuiButton-loading x0" id="_r_2_" role="button" style="text-align: center; margin: 8px;"><span style="display: contents;"><span class="xe">Loading…</span></span>Fetch data</span><span class="Mui-disabled MuiButton-loading x1" id="_r_3_" role="button" style="text-align: center; margin: 8px;">Send<span style="display: contents;"><span class="xi"><span class="xf" role="progressbar" aria-labelledby="_r_3_" style="width: 16px; height: 16px;"><svg class="xg" viewBox="22 22 44 44"><circle class="xh" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span><span class="xj"><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"></path></svg></span></span><span class="Mui-disabled MuiButton-loading x2" id="_r_4_" role="button" style="text-align: center; margin: 8px;"><span class="xl"><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span style="display: contents;"><span class="xm"><span class="xf" role="progressbar" aria-labelledby="_r_4_" style="width: 16px; height: 16px;"><svg class="xg" viewBox="22 22 44 44"><circle class="xh" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Save</span></div><div class="xd"><span class="Mui-disabled MuiButton-loading x3" id="_r_5_" role="button" style="text-align: center; margin: 8px;"><span style="display: contents;"><span class="xe"><span class="xf" role="progressbar" aria-labelledby="_r_5_" style="width: 16px; height: 16px;"><svg class="xg" viewBox="22 22 44 44"><circle class="xh" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Disabled</span><span class="Mui-disabled MuiButton-loading x3" id="_r_6_" role="button" style="text-align: center; margin: 8px;"><span style="display: contents;"><span class="xe">Loading…</span></span>Fetch data</span><span class="Mui-disabled MuiButton-loading x4" id="_r_7_" role="button" style="text-align: center; margin: 8px;">Send<span style="display: contents;"><span class="xn"><span class="xf" role="progressbar" aria-labelledby="_r_7_" style="width: 16px; height: 16px;"><svg class="xg" viewBox="22 22 44 44"><circle class="xh" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span><span class="xo"><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"></path></svg></span></span><span class="Mui-disabled MuiButton-loading x5" id="_r_8_" role="button" style="text-align: center; margin: 8px;"><span class="xp"><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span style="display: contents;"><span class="xq"><span class="xf" role="progressbar" aria-labelledby="_r_8_" style="width: 16px; height: 16px;"><svg class="xg" viewBox="22 22 44 44"><circle class="xh" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Save</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167,202,237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600,#757575);--mui-palette-Switch-primaryDisabledColor:rgb(64,90,112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.x0,.x1,.x3,.x4{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0,.x1{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border-radius:var(--mui-shape-borderRadius);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem}.x1{border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.x3,.x4{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x3{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x4{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x2,.x5{--variant-outlinedColor:var(--mui-palette-secondary-main);--variant-outlinedBorder:rgba(var(--mui-palette-secondary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-secondary-contrastText);--variant-containedBg:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x2{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.x5{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x6,.x8,.x7{display:inline-flex}.x6,.x8{align-items:center}.x6{vertical-align:middle;margin-left:-11px;margin-right:16px;display:block}.x8{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x7{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x9{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xa{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xb{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.xc{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xe,.xn,.xi,.xq,.xm{display:none;position:absolute;visibility:visible;display:flex}.xe{left:50%;transform:translate(-50%);color:var(--mui-palette-action-disabled)}.xn,.xi{right:14px}.xi{right:10px}.xq,.xm{left:14px}.xm{left:10px}.xf{display:inline-block;animation:animation-61bdi0 1.4s linear infinite}.xg{display:block}.xh{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}.xj,.xo,.xl,.xp{display:inherit}.xj,.xo{margin-right:-4px;margin-left:8px}.xj{margin-right:-2px;opacity:0}.xo{opacity:0}.xl,.xp{align-items:center;margin-right:8px;margin-left:-4px}.xl{margin-left:-2px;opacity:0}.xp{opacity:0}.xk{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6 .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.x8.Mui-checked{transform:translateX(20px)}.x8.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.x8.Mui-checked+.MuiSwitch-track{opacity:0.5}.x8.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.x8 .MuiSwitch-input{left:-100%;width:300%}.x8.Mui-checked{color:var(--mui-palette-primary-main)}.x8.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.x8.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.xb{box-sizing:border-box;border:1px solid ButtonBorder}}.xd>button{margin:var(--mui-spacing)}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x0.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x0.MuiButton-loading{color:transparent}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.xj>*:nth-of-type(1){font-size:18px}.x2.Mui-disabled{color:var(--mui-palette-action-disabled)}.x2.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.xl::before{content:"\200b";width:0;overflow:hidden}.xl>*:nth-of-type(1){font-size:18px}.x3.Mui-disabled{color:var(--mui-palette-action-disabled)}.x3.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x3.MuiButton-loading{color:transparent}.x4.Mui-disabled{color:var(--mui-palette-action-disabled)}.x4.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.xo>*:nth-of-type(1){font-size:20px}.x5.Mui-disabled{color:var(--mui-palette-action-disabled)}.x5.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.xp::before{content:"\200b";width:0;overflow:hidden}.xp>*:nth-of-type(1){font-size:20px}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

:::details LoadingButtonsTransition.tsx（コード、104行）
```tsx:LoadingButtonsTransition.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';

export default function LoadingButtonsTransition() {
  const [loading, setLoading] = React.useState(true);
  function handleClick() {
    setLoading(true);
  }

  return (
    <div>
      <FormControlLabel
        sx={{ display: 'block' }}
        control={
          <Switch
            checked={loading}
            onChange={() => setLoading(!loading)}
            name="loading"
            color="primary"
          />
        }
        label="Loading"
      />
      <Box sx={{ '& > button': { m: 1 } }}>
        <Button
          size="small"
          onClick={handleClick}
          loading={loading}
          variant="outlined"
          disabled
        >
          Disabled
        </Button>
        <Button
          size="small"
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </Button>
        <Button
          size="small"
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </Button>
        <Button
          size="small"
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </Button>
      </Box>
      <Box sx={{ '& > button': { m: 1 } }}>
        <Button onClick={handleClick} loading={loading} variant="outlined" disabled>
          Disabled
        </Button>
        <Button
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </Button>
        <Button
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </Button>
        <Button
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </Button>
      </Box>
    </div>
  );
}
```
:::

:::message alert
`loading` propに`boolean`を設定すると、[Google翻訳によるクラッシュ](https://github.com/mui/material-ui/issues/27853)を防ぐため、読み込み中の表示のラッパーが常にDOMに置かれます。

`loading`の値は、常に`null`か`boolean`にしてください。次の書き方はGoogle翻訳によるクラッシュを起こすことがあるため、勧めません。

```jsx
<Button {...(isFetching && { loading: true })}> // ❌ Don't do this
```

:::

## ネイティブでないボタンをレンダーする（Rendering non-native buttons）

`<div>`のような操作できない要素をレンダーするReactコンポーネントを[`component`](https://mui.com/material-ui/guides/composition/#passing-other-react-components) propに渡すとき、`nativeButton` propを使うと、ボタンをキーボードで操作できるままにできます。

```jsx
const CustomButton = React.forwardRef(function CustomButton(props, ref) {
  return <div ref={ref} {...props} />;
})

<Button component={CustomButton} nativeButton={false}>
  OK
</Button>
```

:::message
【この本の注釈】補足：`nativeButton`は、`component`や`slots`に渡したReactコンポーネントがネイティブの`<button>`要素をレンダーするかどうかを、MUIに伝えるpropです。`component`に文字列のタグ名を渡したときは、それが`'button'`かどうかでMUIが判断します（根拠：MUI v9.6.0のButtonBaseの型と実装）。
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を見てください。

デモ「CustomizedButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#customization)）

```html-embed
<div class="mui-demo"><div class="x2"><span class="x0" role="button" style="text-align: center;">Custom CSS</span><span class="x1" role="button" style="text-align: center;">Bootstrap</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:var(--mui-palette-primary-contrastText);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none}.x0{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2);color:rgb(255,255,255);background-color:rgb(156,39,176)}.x1{font-weight:500;letter-spacing:0.02857em;min-width:64px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);box-shadow:none;text-transform:none;font-size:16px;padding:6px 12px;border:1px solid rgb(0,99,204);line-height:1.5;background-color:rgb(0,99,204);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:row}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<ColorButton variant="contained">Custom CSS</ColorButton>
<BootstrapButton variant="contained" disableRipple>
  Bootstrap
</BootstrapButton>
```

:::details CustomizedButtons.tsx（コードの全体、60行）
```tsx:CustomizedButtons.tsx
import { styled } from '@mui/material/styles';
import type { ButtonProps } from '@mui/material/Button';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { purple } from '@mui/material/colors';

const BootstrapButton = styled(Button)({
  boxShadow: 'none',
  textTransform: 'none',
  fontSize: 16,
  padding: '6px 12px',
  border: '1px solid',
  lineHeight: 1.5,
  backgroundColor: '#0063cc',
  borderColor: '#0063cc',
  fontFamily: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  '&:hover': {
    backgroundColor: '#0069d9',
    borderColor: '#0062cc',
    boxShadow: 'none',
  },
  '&:active': {
    boxShadow: 'none',
    backgroundColor: '#0062cc',
    borderColor: '#005cbf',
  },
  '&:focus': {
    boxShadow: '0 0 0 0.2rem rgba(0,123,255,.5)',
  },
});

const ColorButton = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(purple[500]),
  backgroundColor: purple[500],
  '&:hover': {
    backgroundColor: purple[700],
  },
}));

export default function CustomizedButtons() {
  return (
    <Stack spacing={2} direction="row">
      <ColorButton variant="contained">Custom CSS</ColorButton>
      <BootstrapButton variant="contained" disableRipple>
        Bootstrap
      </BootstrapButton>
    </Stack>
  );
}
```
:::

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/button)を見てください。

## 複雑なボタン（Complex button）

テキストボタン、塗りつぶしのボタン、フローティングアクションボタン、アイコンボタンは、どれも同じコンポーネントである`ButtonBase`の上に作られています。この低いレベルのコンポーネントを使うと、独自の操作を作れます。

デモ「ButtonBaseDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#complex-button)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" style="width: 40%; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;" role="button"><span class="x2" style="background-image: url(&quot;data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E&quot;);"></span><span class="x3"></span><span class="x4"><span class="x5">Breakfast<span class="x6"></span></span></span></span><span class="x1" style="width: 30%; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;" role="button"><span class="x2" style="background-image: url(&quot;data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E&quot;);"></span><span class="x3"></span><span class="x4"><span class="x5">Burgers<span class="x6"></span></span></span></span><span class="x1" style="width: 30%; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;" role="button"><span class="x2" style="background-image: url(&quot;data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E&quot;);"></span><span class="x3"></span><span class="x4"><span class="x5">Camera<span class="x6"></span></span></span></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-wrap:wrap;min-width:300px;width:100%}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;position:relative;height:200px}.x2,.x3,.x4{position:absolute;left:0;right:0;top:0;bottom:0}.x2{background-size:cover;background-position:center 40%}.x3{background-color:#000;opacity:0.4}.x4{display:flex;align-items:center;justify-content:center;color:#fff}.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.75;letter-spacing:0.00938em;color:inherit;position:relative;padding:calc(4 * var(--mui-spacing));padding-top:calc(2 * var(--mui-spacing));padding-bottom:calc(var(--mui-spacing) + 6px)}.x6{height:3px;width:18px;background-color:#fff;position:absolute;bottom:-2px;left:calc(50% - 9px)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (max-width:599.95px){.x1{width:100%!important;height:100px}}</style>
```

:::details ButtonBaseDemo.tsx（コード、125行）
```tsx:ButtonBaseDemo.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

const images = [
  {
    url: '/static/images/buttons/breakfast.jpg',
    title: 'Breakfast',
    width: '40%',
  },
  {
    url: '/static/images/buttons/burgers.jpg',
    title: 'Burgers',
    width: '30%',
  },
  {
    url: '/static/images/buttons/camera.jpg',
    title: 'Camera',
    width: '30%',
  },
];

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: 'relative',
  height: 200,
  [theme.breakpoints.down('sm')]: {
    width: '100% !important', // Overrides inline-style
    height: 100,
  },
  '&:hover, &.Mui-focusVisible': {
    zIndex: 1,
    '& .MuiImageBackdrop-root': {
      opacity: 0.15,
    },
    '& .MuiImageMarked-root': {
      opacity: 0,
    },
    '& .MuiTypography-root': {
      border: '4px solid currentColor',
    },
  },
}));

const ImageSrc = styled('span')({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center 40%',
});

const Image = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.common.white,
}));

const ImageBackdrop = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create('opacity'),
}));

const ImageMarked = styled('span')(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: 'absolute',
  bottom: -2,
  left: 'calc(50% - 9px)',
  transition: theme.transitions.create('opacity'),
}));

export default function ButtonBaseDemo() {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', minWidth: 300, width: '100%' }}>
      {images.map((image) => (
        <ImageButton
          focusRipple
          key={image.title}
          style={{
            width: image.width,
          }}
        >
          <ImageSrc style={{ backgroundImage: `url(${image.url})` }} />
          <ImageBackdrop className="MuiImageBackdrop-root" />
          <Image>
            <Typography
              component="span"
              variant="subtitle1"
              sx={[
                {
                  color: 'inherit',
                },
                (theme) => ({
                  position: 'relative',
                  p: 4,
                  pt: 2,
                  pb: `calc(${theme.spacing(1)} + 6px)`,
                }),
              ]}
            >
              {image.title}
              <ImageMarked className="MuiImageMarked-root" />
            </Typography>
          </Image>
        </ImageButton>
      ))}
    </Box>
  );
}
```
:::

## 他社製のルーティングライブラリ（Third-party routing library）

よくある使い方の1つに、サーバーとのHTTPのやり取りをせず、クライアントの中だけでページを移ることがあります。`ButtonBase`コンポーネントは、この使い方のために`component` propを持っています。[詳しいガイド](https://mui.com/material-ui/integrations/routing/#button)もあります。

## 制約（Limitations）

### カーソルのnot-allowed（Cursor not-allowed）

ButtonBaseコンポーネントは、無効のボタンに`pointer-events: none;`を設定します。このため、無効を示すカーソルが表示されません。

`not-allowed`を使いたい場合は、2つの方法があります。

1. 「CSSだけ」。`<button>`要素の無効の状態で、pointer-eventsのスタイルを外します。

```css
.MuiButtonBase-root:disabled {
  cursor: not-allowed;
  pointer-events: auto;
}
```

ただし、次の点に注意してください。

- [無効の要素にツールチップ](https://mui.com/material-ui/react-tooltip/#disabled-elements)を表示する必要があるときは、`pointer-events: none;`を戻してください。
- ボタン以外の要素、たとえばリンクの`<a>`要素をレンダーする場合は、カーソルが変わりません。

2. 「DOMを変える」。ボタンを包みます。

```jsx
<span style={{ cursor: 'not-allowed' }}>
  <Button component={Link} disabled>
    disabled
  </Button>
</span>
```

この方法には、どんな要素でも使えるという利点があります。たとえば、リンクの`<a>`要素にも使えます。

# ボタングループ（Button Group）

ButtonGroupコンポーネントを使うと、関連するボタンをまとめられます。

:::message
【この本の注釈】このページの要点
- ボタンを`ButtonGroup`で包むとまとまります。ボタンは直接の子にします
- `variant`・`size`・`color`・`orientation`で見た目と向きを変えます
- ドロップダウンと組み合わせて、分割ボタンを作れます
- `disableElevation`でエレベーションを無くし、`Button`の`loading`で読み込み中にできます
:::

## 基本のボタングループ（Basic button group）

ボタンは、`ButtonGroup`コンポーネントで包むとまとめられます。ボタンは直接の子である必要があります。

デモ「BasicButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#basic-button-group)）

```html-embed
<div class="mui-demo"><div role="group" class="x1" aria-label="Basic button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x0" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x0" role="button" style="text-align: center;">Three</span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 .MuiButtonGroup-grouped{min-width:40px}.x1 .MuiButtonGroup-grouped{box-shadow:none}.x1 .MuiButtonGroup-firstButton,.x1 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x1 .MuiButtonGroup-lastButton,.x1 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.x1 .MuiButtonGroup-firstButton,.x1 .MuiButtonGroup-middleButton{border-right:1px solid var(--mui-palette-grey-400)}.x1 .MuiButtonGroup-firstButton,.x1 .MuiButtonGroup-middleButton{border-color:var(--mui-palette-primary-dark)}</style>
```

```tsx
<ButtonGroup variant="contained" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
```

:::details BasicButtonGroup.tsx（コードの全体、12行）
```tsx:BasicButtonGroup.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

export default function BasicButtonGroup() {
  return (
    <ButtonGroup variant="contained" aria-label="Basic button group">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  );
}
```
:::

## ボタンのバリアント（Button variants）

標準のボタンのバリアントにすべて対応しています。

デモ「VariantButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#button-variants)）

```html-embed
<div class="mui-demo"><div class="x2"><div role="group" class="x3" aria-label="Basic button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x0" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x0" role="button" style="text-align: center;">Three</span></div><div role="group" class="x4" aria-label="Basic button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x1" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x1" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x1" role="button" style="text-align: center;">Three</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x1{border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;align-items:center}.x3,.x4{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>*{margin:var(--mui-spacing)}.x3 .MuiButtonGroup-grouped{min-width:40px}.x3 .MuiButtonGroup-firstButton,.x3 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x3 .MuiButtonGroup-lastButton,.x3 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.x3 .MuiButtonGroup-firstButton,.x3 .MuiButtonGroup-middleButton{border-right-color:transparent}.x3 .MuiButtonGroup-lastButton,.x3 .MuiButtonGroup-middleButton{margin-left:-1px}.x4 .MuiButtonGroup-grouped{min-width:40px}.x4 .MuiButtonGroup-firstButton,.x4 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x4 .MuiButtonGroup-lastButton,.x4 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.x4 .MuiButtonGroup-firstButton,.x4 .MuiButtonGroup-middleButton{border-right:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x4 .MuiButtonGroup-firstButton,.x4 .MuiButtonGroup-middleButton{border-color:rgba(var(--mui-palette-primary-mainChannel) / 0.5)}</style>
```

```tsx
<ButtonGroup variant="outlined" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
<ButtonGroup variant="text" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
```

:::details VariantButtonGroup.tsx（コードの全体、29行）
```tsx:VariantButtonGroup.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Box from '@mui/material/Box';

export default function VariantButtonGroup() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        '& > *': {
          m: 1,
        },
      }}
    >
      <ButtonGroup variant="outlined" aria-label="Basic button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup variant="text" aria-label="Basic button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    </Box>
  );
}
```
:::
