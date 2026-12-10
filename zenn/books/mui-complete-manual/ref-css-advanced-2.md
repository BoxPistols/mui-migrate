---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（2/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Right-to-left support](https://mui.com/material-ui/customization/right-to-left/)
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 局所的にRTLをやめる（Opting out of RTL locally）

特定のコンポーネントでRTLを無効にするには、テンプレートリテラルの構文を使い、`/* @noflip */`の指示を書きます。

```js
const LeftToRightTextInRtlApp = styled('div')`
  /* @noflip */
  text-align: left;
`;
```

デモ「RtlOptOut」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/right-to-left/#opting-out-of-rtl-locally)）

```html-embed
<div class="mui-demo"><div class="x0"><label class="x1"><span class="x2"><span class="x3"><input role="switch" class="MuiSwitch-input x4" type="checkbox" style=""><span class="x5"></span></span><span class="x6"></span></span><span class="x7">Toggle RTL</span></label><div class="mui-x3h0ex"><div class="mui-xd87ek">RTL normal behavior</div><div class="mui-107oghv">RTL noflip</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:flex}.x1,.x3,.x2{display:inline-flex}.x1,.x3{align-items:center}.x1{vertical-align:middle;margin-left:-11px;margin-right:16px}.x3{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x2{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x4{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x5{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x6{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.mui-x3h0ex{-webkit-box-flex:1;flex-grow:1;margin-left:calc(2 * var(--mui-spacing));margin-right:calc(2 * var(--mui-spacing))}.mui-xd87ek,.mui-107oghv{text-align:left}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3 .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.x6{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<FormControlLabel
  control={<Switch onChange={handleChange} />}
  label="Toggle RTL"
/>
<CacheProvider value={rtl ? rtlCache : ltrCache}>
  <Box sx={{ flexGrow: 1, mx: 2 }} dir={rtl ? 'rtl' : undefined}>
    <Normal>RTL normal behavior</Normal>
    <Noflip>RTL noflip</Noflip>
  </Box>
</CacheProvider>
```

:::details RtlOptOut.tsx（コードの全体、50行）
```tsx:RtlOptOut.tsx
import * as React from 'react';
import { prefixer } from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

const Normal = styled('div')`
  text-align: left;
`;

const Noflip = styled('div')`
  /* @noflip */
  text-align: left;
`;

const rtlCache = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

const ltrCache = createCache({
  key: 'mui',
});

export default function RtlOptOut() {
  const [rtl, setRtl] = React.useState(false);

  const handleChange = () => {
    setRtl(!rtl);
  };

  return (
    <Box sx={{ width: '100%', display: 'flex' }}>
      <FormControlLabel
        control={<Switch onChange={handleChange} />}
        label="Toggle RTL"
      />
      <CacheProvider value={rtl ? rtlCache : ltrCache}>
        <Box sx={{ flexGrow: 1, mx: 2 }} dir={rtl ? 'rtl' : undefined}>
          <Normal>RTL normal behavior</Normal>
          <Noflip>RTL noflip</Noflip>
        </Box>
      </CacheProvider>
    </Box>
  );
}
```
:::

# フォーカスの表示（Focus visible）

Material UIのコンポーネント全体に、キーボードでのフォーカスを示す外側の線または内側の線を当てます。

バージョン9.4から、Material UIは、キーボードでのフォーカスを目に見える形で示す表示に、CSSで組み込みの対応をしています。このページのデモは、フォーカスの表示だけを見せるために、リップルを無効にしています。

:::message
【この本の注釈】このページの要点
- テーマに`focusVisible: true`を指定すると、ButtonBaseから派生するコンポーネントに、キーボードでフォーカスしたときの表示が付きます
- 既定の表示は、`palette.primary.main`の色で2pxの実線を、2px離して描くoutlineです
- `focusVisible`にCSSのオブジェクトを渡すと、色を変えたり、box-shadowを重ねたり、outlineをbox-shadowに置き換えたりできます
- Tabのように内側に表示を描くコンポーネントは、`insetOverrides`で表示を変えます
- 有効にすると、Chipなどの半透明の背景によるフォーカスのスタイルは取り除かれ、テーマの表示に統一されます
:::

## 使い方（Usage）

テーマに`focusVisible: true`を設定すると、[ButtonBase](https://mui.com/material-ui/api/button-base/)から派生するすべてのコンポーネントに、キーボードでフォーカスを受けたとき（マウスなどではなく）に既定のフォーカスの表示が描かれます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({ focusVisible: true });
```

既定のフォーカスの表示は、`palette.primary.main`の色で2ピクセルの実線のoutlineを、2ピクセル離して描くものです。

デモ「FocusVisibleDefault」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#usage)）

```html-embed
<div class="mui-demo"><div class="x2"><p class="x3">Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.</p><div class="x4"><span class="x0" role="button" style="text-align: center;">Outlined</span><span class="x1" aria-label="delete" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:rgba(0,0,0,0.54)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x4{display:flex}.x2{flex-direction:column;align-items:center}.x4{flex-direction:row;align-items:center}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:16px}.x4>:not(style):not(style){margin:0}.x4>:not(style)~:not(style){margin-left:16px}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Stack spacing={2} sx={{ alignItems: 'center' }}>
    <Typography variant="body2" color="text.secondary">
      Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.
    </Typography>
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Button variant="outlined">Outlined</Button>
      <IconButton aria-label="delete">
        <DeleteIcon />
      </IconButton>
    </Stack>
  </Stack>
</ThemeProvider>
```

:::details FocusVisibleDefault.tsx（コードの全体、32行）
```tsx:FocusVisibleDefault.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleDefault() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.
        </Typography>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Button variant="outlined">Outlined</Button>
          <IconButton aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

:::message

outlineを使う理由

CSSの`outline`は、Webの標準にある最も一般的な表示で、ハイコントラストの配色モードを含むほとんどの環境で動きます。
:::

### 内側のフォーカスの表示（Inner focus indicator）

`Tab`などの一部のコンポーネントは、`overflow`で切り取るコンテナーに切られたり、ほかの要素と重なったりしないように、フォーカスの表示を内側に描きます。

デモ「FocusVisibleInner」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#inner-focus-indicator)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1">Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs scroller cannot clip it.</p><div class="x2"><div class="x3" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true">One</span><span class="x5" role="tab" aria-selected="false">Two</span><span class="x5" role="tab" aria-selected="false">Three</span></div><span class="x6" style="left: 0px; width: 90px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}.mui-demo{justify-content:center;padding:24px;display:flex}.x4,.x0{display:flex}.x0{flex-direction:column;align-items:center}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x2{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:#1976d2}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:16px}.x5.Mui-selected{color:#1976d2}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Stack spacing={2} sx={{ alignItems: 'center' }}>
    <Typography variant="body2" color="text.secondary">
      Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs
      scroller cannot clip it.
    </Typography>
    <Tabs value={value} onChange={handleChange}>
      <Tab label="One" />
      <Tab label="Two" />
      <Tab label="Three" />
    </Tabs>
  </Stack>
</ThemeProvider>
```

:::details FocusVisibleInner.tsx（コードの全体、35行）
```tsx:FocusVisibleInner.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleInner() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs
          scroller cannot clip it.
        </Typography>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="One" />
          <Tab label="Two" />
          <Tab label="Three" />
        </Tabs>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

内側にフォーカスの表示を描くコンポーネントの一覧は、下の[すべてのデモ](https://mui.com/material-ui/customization/focus-visible/#full-focus-visible-demo)を見てください。

### 色の付いた面のコンテナー（Colored surface container）

キーボードでのフォーカスの表示に対応するコンポーネントは、`AppBar`、`Alert`、`SnackbarContent`の中でレンダーされると、box-shadowによる表示をもう1層加えて描きます。これは、独自のbox-shadowを指定しない限り、フォーカスの表示の機能を有効にすると既定で付きます。

デモ「FocusVisibleColoredSurface」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#colored-surface-container)）

```html-embed
<div class="mui-demo"><div class="x8"><p class="x9">Press <kbd>Tab</kbd> — a background-colored box-shadow renders behind the outline so the ring stays visible on the colored surface.</p><header class="x0" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="xa"><span class="x1" aria-label="menu" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></span><div class="xc">Title</div><span class="x2" role="button" style="text-align: center;">Login</span><span class="x3" aria-label="add" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></header><div class="x4" role="alert" style="--Paper-shadow: none;"><div class="xd"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="xf">Something went wrong</div><div class="xg"><span class="x5" role="button" style="text-align: center;">UNDO</span><span class="x6" aria-label="close" role="button" style="font-family: Arial; font-weight: 400; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span></div></div><div class="x7" role="alert" style="--Paper-shadow: 0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);"><div class="xh">Message sent</div><div class="xi"><span class="x5" role="button" style="text-align: center;">UNDO</span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color);border-radius:4px}.x1,.x3,.x6,.x2,.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x1,.x3,.x6{background-color:transparent;border:0px}.x1{margin:0px 16px 0px -12px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:inherit}.x3,.x6{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto}.x3{font-size:1.5rem;padding:8px;border-radius:50%;color:inherit}.x6{border-radius:50%;color:inherit;padding:5px;font-size:1.125rem}.x2,.x5{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x2{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;padding:6px 8px;background-color:var(--variant-textBg);color:inherit}.x5{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;background-color:var(--variant-textBg);color:inherit;padding:4px 5px;font-size:0.8125rem}.x4,.x7{border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:Roboto,Helvetica,Arial,sans-serif}.x4{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:flex;padding:6px 16px;font-weight:500;background-color:rgb(211,47,47);color:rgb(255,255,255)}.x7{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgb(255,255,255);background-color:rgb(50,50,50);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.mui-demo{justify-content:center;padding:24px;display:flex}.x8,.xg,.xi{display:flex}.x8{flex-direction:column;align-items:center}.xg{align-items:flex-start;padding:4px 0 0 16px;margin-left:auto;margin-right:-8px}.xi{align-items:center;margin-left:auto;padding-left:16px;margin-right:-8px}.x9,.xc{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x9{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;align-self:center}.xc{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;flex-grow:1}.xa{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px}.xb,.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xb{font-size:1.5rem}.xe{font-size:inherit}.xd{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.xh,.xf{padding:8px 0}.xf{min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:24px}@media (min-width:600px){.xa{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.xa{min-height:48px}}}@media (min-width:600px){.xa{min-height:64px}}@media (min-width:600px){.x7{flex-grow:initial;min-width:288px}}</style>
```

:::details FocusVisibleColoredSurface.tsx（コード、80行）
```tsx:FocusVisibleColoredSurface.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import SnackbarContent from '@mui/material/SnackbarContent';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleColoredSurface() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={3} sx={{ alignItems: 'center' }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ alignSelf: 'center' }}
        >
          Press <kbd>Tab</kbd> — a background-colored box-shadow renders behind the
          outline so the ring stays visible on the colored surface.
        </Typography>
        <AppBar position="static" sx={{ borderRadius: 1 }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Title
            </Typography>
            <Button color="inherit">Login</Button>
            <IconButton color="inherit" aria-label="add">
              <AddIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Alert
          variant="filled"
          severity="error"
          action={
            <React.Fragment>
              <Button color="inherit" size="small">
                UNDO
              </Button>
              <IconButton color="inherit" size="small" aria-label="close">
                <CloseIcon fontSize="inherit" />
              </IconButton>
            </React.Fragment>
          }
        >
          Something went wrong
        </Alert>
        <SnackbarContent
          message="Message sent"
          action={
            <Button color="inherit" size="small">
              UNDO
            </Button>
          }
        />
      </Stack>
    </ThemeProvider>
  );
}
```
:::

## カスタマイズ（Customization）

`focusVisible`は、既定のスタイルとマージするCSSのオブジェクトを渡してカスタマイズできます。

### outlineの色を変える（Changing the outline color）

色を変えるなどしてoutlineをカスタマイズするには、outlineの色を指定したオブジェクトを`focusVisible`のノードに渡し、既定のoutlineのスタイルとマージします。

```js
// Recolor only; width and offset stay at the curated 2px.
createTheme({ focusVisible: { outlineColor: '#9c27b0' } });
```

デモ「FocusVisibleRecolor」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#changing-the-outline-color)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">Tab to me</span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Button variant="outlined">Tab to me</Button>
</ThemeProvider>
```

:::details FocusVisibleRecolor.tsx（コードの全体、19行）
```tsx:FocusVisibleRecolor.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

// Merge over the curated default: recolor only, width and offset stay at 2px.
const theme = createTheme({
  focusVisible: { outlineColor: '#9c27b0' },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleRecolor() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="outlined">Tab to me</Button>
    </ThemeProvider>
  );
}
```
:::

### box-shadowを2層めに使う（Use box-shadow as a second layer）

`boxShadow`は、outlineに置き換わるのではなく、outlineの上に加わります。これは、どの背景の上でも見える2色の輪（WCAGの達成方法[C40](https://www.w3.org/WAI/WCAG21/Techniques/css/C40)）を作るのに役立ちます。Material UIは、内側にフォーカスの表示を描くコンポーネントではbox-shadowを自動で内側に向けるので、1層だけの単純な値がどこでも使えます。

```js
createTheme({
  focusVisible: {
    /* inner indicator */
    outlineColor: '#F9F9F9',
    outlineOffset: 0,
    /* outer indicator */
    boxShadow: '0 0 0 4px #193146',
  },
});
```

:::message
自分でフォーカスのbox-shadowを持つコンポーネントは、両方の層を組み合わせます。たとえば、ButtonとFabは、フォーカスのときのエレベーションを保ったまま、その上に上のbox-shadowを一緒に描きます。
:::

:::message alert
box-shadowは1層だけにしてください。コンマで区切った値には対応していません。内側にフォーカスの表示を描くコンポーネントでは最初の層だけが内側に向けられ、それより後の層は外側に向いたまま切り取られて見えなくなります。これらのコンポーネントで複数の層を使うには、[`insetOverrides`](#%E5%86%85%E5%81%B4%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%82%92%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%99%E3%82%8B%EF%BC%88customizing-the-inner-focus-indicator%EF%BC%89)で設定します。

2色の輪を作るには、2つのbox-shadowの層を重ねるのではなく、上のように`outlineColor`と`boxShadow`を重ねます。
:::

デモ「FocusVisibleBoxShadow」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#use-box-shadow-as-a-second-layer)）

```html-embed
<div class="mui-demo"><div class="x3"><p class="x4">Press <kbd>Tab</kbd> — the light outline or the dark box-shadow keeps contrast on either background.</p><div class="x5" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><span class="x0" role="button" style="text-align: center;">Tab to me</span><div class="x6"><div class="x7" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="x8"><span class="Mui-selected x9" role="tab" aria-selected="true">Tab one</span><span class="x9" role="tab" aria-selected="false">Tab two</span></div><span class="xa" style="left: 0px; width: 95.2344px;"></span></div></div></div><header class="x1" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="xb"><span class="x2" role="button" style="text-align: center;">Tab to me</span><div class="x6"><div class="x7" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="x8"><span class="Mui-selected xc" role="tab" aria-selected="true">Tab one</span><span class="xc" role="tab" aria-selected="false">Tab two</span></div><span class="xd" style="left: 0px; width: 95.2344px;"></span></div></div></div></header></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x1{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color);border-radius:4px}.x2,.x9,.xc{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x2{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border:1px solid;background-color:var(--variant-outlinedBg);color:inherit}.x9,.xc{background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column}.x9{color:rgba(0,0,0,0.6)}.xc{color:inherit;opacity:0.6}.mui-demo{justify-content:center;padding:24px;display:flex}.x8,.x3{display:flex}.x3{flex-direction:column;width:100%}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x5{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden;padding-left:24px;padding-right:24px;min-height:64px;display:flex;align-items:center;gap:24px}.x6{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x7,.xb{position:relative}.x7{display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.xb{display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px;gap:24px}.xa,.xd{position:absolute;height:2px;bottom:0;width:100%}.xa{background-color:#1976d2}.xd{background-color:#9c27b0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:16px}.x9.Mui-selected{color:#1976d2}@media (min-width:600px){.xb{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.xb{min-height:48px}}}@media (min-width:600px){.xb{min-height:64px}}.xc.Mui-selected{opacity:1}</style>
```

:::details FocusVisibleBoxShadow.tsx（コード、75行）
```tsx:FocusVisibleBoxShadow.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

const theme = createTheme({
  focusVisible: {
    /* inner indicator */
    outlineColor: '#193146',
    outlineOffset: 2,
    /* outer indicator */
    boxShadow: '0 0 0 4px #FFF',
  },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleBoxShadow() {
  const [cardTab, setCardTab] = React.useState(0);
  const [appBarTab, setAppBarTab] = React.useState(0);
  const handleCardChange = (event: React.SyntheticEvent, newValue: number) => {
    setCardTab(newValue);
  };
  const handleAppBarChange = (event: React.SyntheticEvent, newValue: number) => {
    setAppBarTab(newValue);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> — the light outline or the dark box-shadow keeps
          contrast on either background.
        </Typography>
        <Card
          sx={{
            px: 3,
            minHeight: 64,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <Button variant="outlined">Tab to me</Button>
          <Tabs value={cardTab} onChange={handleCardChange}>
            <Tab label="Tab one" />
            <Tab label="Tab two" />
          </Tabs>
        </Card>
        <AppBar position="static" sx={{ borderRadius: 1 }}>
          <Toolbar sx={{ gap: 3 }}>
            <Button variant="outlined" color="inherit">
              Tab to me
            </Button>
            <Tabs
              value={appBarTab}
              onChange={handleAppBarChange}
              textColor="inherit"
              indicatorColor="secondary"
            >
              <Tab label="Tab one" />
              <Tab label="Tab two" />
            </Tabs>
          </Toolbar>
        </AppBar>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

内側にフォーカスの表示を描くコンポーネントで別のbox-shadowを描くには、[内側のフォーカスの表示をカスタマイズする](#%E5%86%85%E5%81%B4%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%82%92%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%99%E3%82%8B%EF%BC%88customizing-the-inner-focus-indicator%EF%BC%89)を見てください。

### outlineをbox-shadowに置き換える（Replace outline with box-shadow）

outlineをすべてbox-shadowによる表示に置き換えるには、`outlineColor: 'transparent'`でoutlineを隠します。

```js
createTheme({
  focusVisible: {
    outlineColor: 'transparent',
    boxShadow: '0 0 0 3px #1976d2',
  },
});
```

:::message
outlineは`outline: 'none'`ではなく`outlineColor: 'transparent'`で隠してください。[強制カラーモード](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)では、ブラウザがbox-shadowを取り除き、outlineをシステムの色に強制するので、透明にしたoutlineが表示としてふたたび現れます。`outline: 'none'`はoutlineを取り除くので、キーボードでのフォーカスの表示がまったく無くなります。
:::

### 内側のフォーカスの表示をカスタマイズする（Customizing the inner focus indicator）

バージョン9.6から、[内側にフォーカスの表示を描く](#%E5%86%85%E5%81%B4%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E8%A1%A8%E7%A4%BA%EF%BC%88inner-focus-indicator%EF%BC%89)コンポーネントの表示を変えるには`insetOverrides`を使います。CSSのプロパティを受け取り、それらのコンポーネントは、`focusVisible`の残りの指定の上にそれをマージします。

```js
createTheme({
  focusVisible: {
    outlineWidth: 2,
    outlineOffset: 1,
    boxShadow: '0 0 0 1px #fff',
    insetOverrides: {
      boxShadow: 'inset 0 0 0 3px #fff',
    },
  },
});
```
