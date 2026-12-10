---
title: "カスタマイズ：CSSテーマ変数（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ModernColorSpaces」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#modern-color-spaces)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><label class="x3">Main color</label><div class="x4" role="radiogroup"><label class="x5"><span class="Mui-checked x6"><input class="x7" type="radio" checked="" style=""><span class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xb">color(display-p3 0.7 0.5 0)</span></label><label class="x5"><span class="x6"><input class="x7" type="radio" style=""><span class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xb">oklch(0.62 0.25 29)</span></label><label class="x5"><span class="x6"><input class="x7" type="radio" style=""><span class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xb">oklab(0.59 0.1 -0.14)</span></label><label class="x5"><span class="x6"><input class="x7" type="radio" style=""><span class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xb">hsl(141, 70%, 48%)</span></label><label class="x5"><span class="x6"><input class="x7" type="radio" style=""><span class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xb">rgb(25, 118, 210)</span></label></div></div><span class="x0" role="button" style="text-align: center;">Button</span></div></div><style>:root{--modern-color-spaces-shape-borderRadius:4px;--modern-color-spaces-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root{--modern-color-spaces-palette-primary-main:color(display-p3 0.7 0.5 0);--modern-color-spaces-palette-primary-contrastText:oklch(from color(display-p3 0.7 0.5 0) var(--__l) 0 h / var(--__a));color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0,(l / var(--__l-threshold) - 1) * -infinity,1);--__a:clamp(0.87,(l / var(--__l-threshold) - 1) * -infinity,1)}:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--modern-color-spaces-palette-primary-contrastText);--variant-containedBg:var(--modern-color-spaces-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--modern-color-spaces-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--modern-color-spaces-shadows-2);padding:8px 22px;font-size:0.9375rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4{display:flex}.x1{gap:calc(3 * var(--mui-spacing));align-items:center;flex-wrap:wrap}.x4{flex-direction:column;flex-wrap:wrap}.x2,.x5,.x6{display:inline-flex}.x2{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x5,.x6{align-items:center}.x5{vertical-align:middle;margin-left:-11px;margin-right:16px}.x6{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x3{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.x7{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x8{position:relative;display:flex}.x9,.xc,.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x9{transform:scale(1)}.xc,.xa{left:0;position:absolute;transform:scale(0)}.xa{transform:scale(1)}.xb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6.Mui-checked{color:var(--mui-palette-primary-main)}</style>
```

:::details ModernColorSpaces.tsx（コード、64行）
```tsx:ModernColorSpaces.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

export default function ModernColorSpaces() {
  const colorSpaces = [
    'color(display-p3 0.7 0.5 0)', // Mud
    'oklch(0.62 0.25 29)', // Orange
    'oklab(0.59 0.1 -0.14)', // Purple
    'hsl(141, 70%, 48%)', // Green
    'rgb(25, 118, 210)', // Blue
  ];

  const [selectedColor, setSelectedColor] = React.useState(colorSpaces[0]);

  const theme = React.useMemo(
    () =>
      createTheme({
        cssVariables: {
          nativeColor: true,
          cssVarPrefix: 'modern-color-spaces',
        },
        palette: {
          primary: {
            main: selectedColor,
          },
        },
      }),
    [selectedColor],
  );

  return (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
      <FormControl>
        <FormLabel>Main color</FormLabel>
        <RadioGroup
          value={selectedColor}
          onChange={(event) => setSelectedColor(event.target.value)}
        >
          {colorSpaces.map((value) => (
            <FormControlLabel
              key={value}
              value={value}
              control={<Radio />}
              label={value}
            />
          ))}
        </RadioGroup>
      </FormControl>

      <ThemeProvider theme={theme}>
        <Button variant="contained" size="large">
          Button
        </Button>
      </ThemeProvider>
    </Box>
  );
}
```
:::

## 色の変数に別名を付ける（Aliasing color variables）

CSS変数で色を定義している場合は、その値をテーマのパレットのオプションに渡せます。

```js
const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});
```

デモ「AliasColorVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#aliasing-color-variables)）

```html-embed
<div class="mui-demo"><div><div class="x1"><span class="x0" role="button" style="text-align: center;">Branded Button</span></div></div></div><style>:root{--colors-brand-primary:oklch(0.85 0.2 83.89)}:root{--alias-spacing:8px;--alias-shape-borderRadius:4px;--alias-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root{--alias-palette-primary-main:var(--colors-brand-primary);--alias-palette-primary-contrastText:oklch(from var(--colors-brand-primary) var(--__l) 0 h / var(--__a));color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0,(l / var(--__l-threshold) - 1) * -infinity,1);--__a:clamp(0.87,(l / var(--__l-threshold) - 1) * -infinity,1)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--alias-palette-primary-contrastText);--variant-containedBg:var(--alias-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--alias-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--alias-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{padding:calc(2 * var(--alias-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
{/* This is just a demo to replicate the global CSS file */}
<GlobalStyles
  styles={{
    ':root': {
      '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
    },
  }}
/>

{/* Your App */}
<ThemeProvider theme={theme}>
  <Box sx={{ p: 2 }}>
    <Button variant="contained">Branded Button</Button>
  </Box>
</ThemeProvider>
```

:::details AliasColorVariables.tsx（コードの全体、38行）
```tsx:AliasColorVariables.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'alias', // This is for the demo only, you don't need to set this to use the feature
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});

export default function AliasColorVariables() {
  return (
    <div>
      {/* This is just a demo to replicate the global CSS file */}
      <GlobalStyles
        styles={{
          ':root': {
            '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
          },
        }}
      />

      {/* Your App */}
      <ThemeProvider theme={theme}>
        <Box sx={{ p: 2 }}>
          <Button variant="contained">Branded Button</Button>
        </Box>
      </ThemeProvider>
    </div>
  );
}
```
:::

## テーマの色の関数（Theme color functions）

テーマのオブジェクトには、`alpha()`、`lighten()`、`darken()`という色のユーティリティがあります。

ネイティブの色を有効にすると、これらの関数は、JavaScriptで色を操作する代わりに、CSSの`color-mix()`と相対カラー構文を使います。

デモ「ThemeColorFunctions」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#theme-color-functions)）

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><span class="x0" role="button" style="text-align: center;">#2196f3</span><span class="x1" role="button" style="text-align: center;">#9c27b0</span><span class="x2" role="button" style="text-align: center;">#f44336</span><span class="x3" role="button" style="text-align: center;">#6d4c41</span><span class="x4" role="button" style="text-align: center;">#43a047</span><span class="x5" role="button" style="text-align: center;">#ff9800</span></div><div class="x8"><div><h6 class="x9">theme.alpha(color, 0.5)</h6><div class="xa"><div class="xb"></div><span class="xc">oklch(from #2196f3 l c h / 0.5)</span></div></div><div><h6 class="x9">theme.lighten(color, 0.5)</h6><div class="xa"><div class="xd"></div><span class="xc">color-mix(in oklch, #2196f3, #fff 50%)</span></div></div><div><h6 class="x9">theme.darken(color, 0.5)</h6><div class="xa"><div class="xe"></div><span class="xc">color-mix(in oklch, #2196f3, #000 50%)</span></div></div></div></div></div><style>:root{--demo-spacing:8px;--demo-shape-borderRadius:4px;--demo-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-light]{--demo-palette-text-secondary:rgba(0,0,0,0.6);--demo-palette-divider:rgba(0,0,0,0.12);color-scheme:light}[data-dark]{--demo-palette-text-secondary:rgba(255,255,255,0.7);--demo-palette-divider:rgba(255,255,255,0.12);color-scheme:dark}:root{--__l-threshold:0.7;--__l:clamp(0,(l / var(--__l-threshold) - 1) * -infinity,1);--__a:clamp(0.87,(l / var(--__l-threshold) - 1) * -infinity,1)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}.x0,.x1,.x2,.x3,.x4,.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase}.x0{border:0px transparent;border-radius:var(--demo-shape-borderRadius);box-shadow:var(--demo-shadows-2);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:rgb(33,150,243);color:oklch(from #2196f3 var(--__l) 0 h / var(--__a))}.x1,.x2,.x3,.x4,.x5{border-radius:var(--demo-shape-borderRadius)}.x1{border:1px solid rgb(156,39,176);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(156,39,176)}.x2{border:1px solid rgb(244,67,54);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(244,67,54)}.x3{border:1px solid rgb(109,76,65);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(109,76,65)}.x4{border:1px solid rgb(67,160,71);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(67,160,71)}.x5{border:1px solid rgb(255,152,0);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(255,152,0)}.mui-demo{justify-content:center;padding:24px;display:flex}.x6{padding:calc(2 * var(--demo-spacing))}.x7,.xa{display:flex}.x7{gap:var(--demo-spacing);margin-bottom:calc(3 * var(--demo-spacing));flex-wrap:wrap}.xa{align-items:center;gap:calc(2 * var(--demo-spacing))}.x8{display:grid;gap:calc(2 * var(--demo-spacing));grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}.x9,.xc{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x9{font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;margin-bottom:0.35em;font-weight:500}.xc{font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--demo-palette-text-secondary);font-family:monospace;word-break:break-all}.xb,.xd,.xe{width:48px;height:48px}.xb{background-color:oklch(from #2196f3 l c h / 0.5);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}.xd{background-color:color-mix(in oklch,#2196f3,#fff 50%);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}.xe{background-color:color-mix(in oklch,#2196f3,#000 50%);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}</style>
```

:::details ThemeColorFunctions.tsx（コード、137行）
```tsx:ThemeColorFunctions.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { blue, purple, red, green, orange, brown } from '@mui/material/colors';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    // This is for the demo only, you don't need to set this to use the feature
    cssVarPrefix: 'demo',
    colorSchemeSelector: 'data',
  },
  colorSchemes: {
    light: true,
    dark: true,
  },
});

const colorSwatches = [
  { color: blue[500] },
  { color: purple[500] },
  { color: red[500] },
  { color: brown[600] },
  { color: green[600] },
  { color: orange[500] },
];

function ColorDisplay({ color }: { color: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          width: 48,
          height: 48,
          bgcolor: color,
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
        }}
      />
      <Typography
        variant="caption"
        sx={{
          color: 'text.secondary',
          fontFamily: 'monospace',
          wordBreak: 'break-all',
        }}
      >
        {color}
      </Typography>
    </Box>
  );
}

export default function ThemeColorFunctions() {
  const [selectedColor, setSelectedColor] = React.useState(colorSwatches[0]);

  const colorValues = {
    alpha: theme.alpha(selectedColor.color, 0.5),
    lighten: theme.lighten(selectedColor.color, 0.5),
    darken: theme.darken(selectedColor.color, 0.5),
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          {colorSwatches.map((swatch) => {
            const isSelected = selectedColor.color === swatch.color;
            return (
              <Button
                key={swatch.color}
                variant={isSelected ? 'contained' : 'outlined'}
                onClick={() => setSelectedColor(swatch)}
                sx={(t) => ({
                  width: 56,
                  height: 56,
                  minWidth: 56,
                  p: 0,
                  fontSize: '0.625rem',
                  fontFamily: 'monospace',
                  borderColor: isSelected ? 'transparent' : swatch.color,
                  bgcolor: isSelected ? swatch.color : 'transparent',
                  color: isSelected
                    ? t.palette.getContrastText(swatch.color)
                    : swatch.color,
                })}
              >
                {swatch.color}
              </Button>
            );
          })}
        </Box>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.alpha(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.alpha} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.lighten(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.lighten} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.darken(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.darken} />
          </div>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
テーマの色の関数には後方互換性があります。ネイティブの色を有効にしていない場合は、JavaScriptで色を操作する方法に戻ります。
:::

## コントラストの色の関数（Contrast color function）

`theme.palette.getContrastText()`関数は、コントラストのとれた色を返します。下のデモは、`theme.palette.getContrastText()`関数の結果を示しています。この関数は、選んだ背景をもとに文字の色を返します。

デモ「ContrastTextDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#contrast-color-function)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="x2">oklch(0.65 0.3 29)</p></div><div class="x3"><h6 class="x4">OKLCH</h6><div><p class="x5">Lightness: 0.65</p><span class="x6"><span class="x7"></span><span class="x8" style="left: 0%; width: 65%;"></span><span data-index="0" class="xa" style="left: 65%;"><span class="x9" aria-hidden="true"><span><span>0.65</span></span></span></span></span></div><div><p class="x5">Chroma: 0.3</p><span class="x6"><span class="x7"></span><span class="x8" style="left: 0%; width: 75%;"></span><span data-index="0" class="xa" style="left: 75%;"><span class="x9" aria-hidden="true"><span><span>0.3</span></span></span></span></span></div><div><p class="x5">Hue: 29°</p><span class="x6"><span class="x7"></span><span class="x8" style="left: 0%; width: 8.05556%;"></span><span data-index="0" class="xa" style="left: 8.05556%;"><span class="x9" aria-hidden="true"><span><span>29</span></span></span></span></span></div></div><div class="xb"><p class="x2"><b>Text color:</b> oklch(from oklch(0.65 0.3 29) var(--__l) 0 h / var(--__a))</p></div></div></div><style>:root{--contrast-spacing:8px;--contrast-shape-borderRadius:4px;--contrast-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root{--contrast-palette-common-white:#fff;--contrast-palette-primary-main:#1976d2;--contrast-palette-grey-600:#757575;--contrast-palette-divider:rgba(0,0,0,0.12);color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0,(l / var(--__l-threshold) - 1) * -infinity,1);--__a:clamp(0.87,(l / var(--__l-threshold) - 1) * -infinity,1)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.xb{padding:calc(2 * var(--contrast-spacing));display:flex}.x0{gap:calc(5 * var(--contrast-spacing));align-items:flex-start;justify-content:center;width:100%;flex-wrap:wrap}.xb{gap:calc(3 * var(--contrast-spacing))}.x1{margin-top:calc(2 * var(--contrast-spacing));width:200px;height:200px;background-color:oklch(0.65 0.3 29);color:oklch(from oklch(0.65 0.3 29) var(--__l) 0 h / var(--__a));display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border-radius:var(--contrast-shape-borderRadius);border:1px solid;border-color:var(--contrast-palette-divider);flex-shrink:0}.x2,.x5,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.x5{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x2{font-family:monospace}.x5{margin-bottom:0.35em}.x4{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:0.35em}.x3{flex:1 1 300px;max-width:400px}.x6{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--contrast-palette-primary-main);height:4px;width:100%;padding:13px 0}.x7,.x8{display:block;position:absolute;border-radius:inherit}.x7{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x8{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x9{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;position:absolute;background-color:var(--contrast-palette-grey-600);border-radius:2px;color:var(--contrast-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.xa{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x6{padding:20px 0}}@media (forced-colors: active){.x7{border:1px solid transparent;box-sizing:border-box}}.x9::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%,50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}@media (forced-colors: active){.xa{border:1px solid ButtonBorder}}.xa::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--contrast-shadows-2)}.xa::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

:::details ContrastTextDemo.tsx（コード、122行）
```tsx:ContrastTextDemo.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'contrast', // This is for the demo only, you don't need to set this to use the feature
  },
});

export default function ContrastTextDemo() {
  const [lightness, setLightness] = React.useState(0.65);
  const [chroma, setChroma] = React.useState(0.3);
  const [hue, setHue] = React.useState(29);

  // Create OKLCH color from slider values
  const backgroundColor = `oklch(${lightness} ${chroma} ${hue})`;

  // Get contrast text using theme function
  const contrastText = theme.palette.getContrastText(backgroundColor);

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          p: 2,
          display: 'flex',
          gap: 5,
          alignItems: 'flex-start',
          justifyContent: 'center',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        {/* Live Preview Square */}
        <Box
          sx={{
            mt: 2,
            width: 200,
            height: 200,
            bgcolor: backgroundColor,
            color: contrastText,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'divider',
            flexShrink: 0,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            {backgroundColor}
          </Typography>
        </Box>
        {/* Sliders */}
        <Box sx={{ flex: '1 1 300px', maxWidth: 400 }}>
          <Typography variant="h6" gutterBottom>
            OKLCH
          </Typography>
          <div>
            <Typography variant="body2" gutterBottom>
              Lightness: {lightness}
            </Typography>
            <Slider
              value={lightness}
              onChange={(_, value) => setLightness(value)}
              min={0}
              max={1}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Chroma: {chroma}
            </Typography>
            <Slider
              value={chroma}
              onChange={(_, value) => setChroma(value)}
              min={0}
              max={0.4}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Hue: {hue}°
            </Typography>
            <Slider
              value={hue}
              onChange={(_, value) => setHue(value)}
              min={0}
              max={360}
              step={1}
              valueLabelDisplay="auto"
            />
          </div>
        </Box>
        <Box
          sx={{
            p: 2,
            display: 'flex',
            gap: 3,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            <b>Text color:</b> {contrastText}
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
CSS変数の`--__l`と`--__a`は、Material UIがグローバルに設定する内部の変数です。

使っている計算式について詳しくは、[Lea Verouによる色のコントラストについての記事](https://lea.verou.me/blog/2024/contrast-color/)を見てください。
:::

## 注意点（Caveats）

- CSSとJavaScriptではコントラストの計算方法が違うため、CSSで得られる色が、置き換え前のJavaScriptで得られる色と完全には一致しないことがあります。
- 将来、ブラウザの対応が進んだら、相対カラー構文によるコントラストの計算は、ネイティブの[CSSの`contrast-color()`関数](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color)に置き換わる予定です。
- 相対カラー構文によるコントラストの計算では、内部で色空間が自動的に`oklch`に設定されます。いまはこれを変えられませんが、変える必要がある用途があれば[issueを作成](https://github.com/mui/material-ui/issues/new/)してください。
