---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（6/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは6章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Toggle Button](https://mui.com/material-ui/react-toggle-button/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 縦に並べたボタン（Vertical buttons）

`orientation` propを"vertical"にすると、ボタンを縦に積み重ねられます。

デモ「VerticalToggleButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#vertical-buttons)）

```html-embed
<div class="mui-demo"><div role="group" class="x0"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x1" aria-pressed="true" aria-label="list" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 14h4v-4H3zm0 5h4v-4H3zM3 9h4V5H3zm5 5h13v-4H8zm0 5h13v-4H8zM8 5v4h13V5z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="module" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M14.67 5v6.5H9.33V5zm1 6.5H21V5h-5.33zm-1 7.5v-6.5H9.33V19zm1-6.5V19H21v-6.5zm-7.34 0H3V19h5.33zm0-1V5H3v6.5z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x1" aria-pressed="false" aria-label="quilt" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M21 5v6.5H9.33V5zm-6.33 14v-6.5H9.33V19zm1-6.5V19H21v-6.5zM8.33 19V5H3v14z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{border-radius:var(--mui-shape-borderRadius);flex-direction:column}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-top:0;margin-top:0}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-bottom-left-radius:0;border-bottom-right-radius:0}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{margin-top:-1px;border-top:1px solid transparent;border-top-left-radius:0;border-top-right-radius:0}.x1.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

```tsx
<ToggleButtonGroup
  orientation="vertical"
  value={view}
  exclusive
  onChange={handleChange}
>
  <ToggleButton value="list" aria-label="list">
    <ViewListIcon />
  </ToggleButton>
  <ToggleButton value="module" aria-label="module">
    <ViewModuleIcon />
  </ToggleButton>
  <ToggleButton value="quilt" aria-label="quilt">
    <ViewQuiltIcon />
  </ToggleButton>
</ToggleButtonGroup>
```

:::details VerticalToggleButtons.tsx（コードの全体、33行）
```tsx:VerticalToggleButtons.tsx
import * as React from 'react';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewQuiltIcon from '@mui/icons-material/ViewQuilt';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function VerticalToggleButtons() {
  const [view, setView] = React.useState('list');

  const handleChange = (event: React.MouseEvent<HTMLElement>, nextView: string) => {
    setView(nextView);
  };

  return (
    <ToggleButtonGroup
      orientation="vertical"
      value={view}
      exclusive
      onChange={handleChange}
    >
      <ToggleButton value="list" aria-label="list">
        <ViewListIcon />
      </ToggleButton>
      <ToggleButton value="module" aria-label="module">
        <ViewModuleIcon />
      </ToggleButton>
      <ToggleButton value="quilt" aria-label="quilt">
        <ViewQuiltIcon />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
```
:::

## 値が必ずある状態にする（Enforce value set）

少なくとも1つのボタンが必ず選ばれているようにしたいときは、handleChange関数を書き換えます。

```jsx
const handleAlignment = (event, newAlignment) => {
  if (newAlignment !== null) {
    setAlignment(newAlignment);
  }
};

const handleDevices = (event, newDevices) => {
  if (newDevices.length) {
    setDevices(newDevices);
  }
};
```

デモ「ToggleButtonNotEmpty」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#enforce-value-set)）

```html-embed
<div class="mui-demo"><div class="x0"><div role="group" class="x1" aria-label="text alignment"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x2" aria-pressed="true" aria-label="left aligned" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="false" aria-label="centered" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x2" aria-pressed="false" aria-label="right aligned" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span></div><div role="group" class="x1" aria-label="device"><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x2" aria-pressed="false" aria-label="laptop" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2zM4 6h16v10H4z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="false" aria-label="tv" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2m0 14H3V5h18z"></path></svg></span><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x2" aria-pressed="true" aria-label="phone" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 1H8C6.34 1 5 2.34 5 4v16c0 1.66 1.34 3 3 3h8c1.66 0 3-1.34 3-3V4c0-1.66-1.34-3-3-3m-2 20h-4v-1h4zm3.25-3H6.75V4h10.5z"></path></svg></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x2{display:inline-flex}.x1{border-radius:var(--mui-shape-borderRadius)}.x2{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(4 * var(--mui-spacing))}.x1 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.x1 .MuiToggleButtonGroup-firstButton,.x1 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x1 .MuiToggleButtonGroup-lastButton,.x1 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.x2.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

:::details ToggleButtonNotEmpty.tsx（コード、70行）
```tsx:ToggleButtonNotEmpty.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import LaptopIcon from '@mui/icons-material/Laptop';
import TvIcon from '@mui/icons-material/Tv';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtonNotEmpty() {
  const [alignment, setAlignment] = React.useState('left');
  const [devices, setDevices] = React.useState(() => ['phone']);

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    if (newAlignment !== null) {
      setAlignment(newAlignment);
    }
  };

  const handleDevices = (
    event: React.MouseEvent<HTMLElement>,
    newDevices: string[],
  ) => {
    if (newDevices.length) {
      setDevices(newDevices);
    }
  };

  return (
    <Stack direction="row" spacing={4}>
      <ToggleButtonGroup
        value={alignment}
        exclusive
        onChange={handleAlignment}
        aria-label="text alignment"
      >
        <ToggleButton value="left" aria-label="left aligned">
          <FormatAlignLeftIcon />
        </ToggleButton>
        <ToggleButton value="center" aria-label="centered">
          <FormatAlignCenterIcon />
        </ToggleButton>
        <ToggleButton value="right" aria-label="right aligned">
          <FormatAlignRightIcon />
        </ToggleButton>
      </ToggleButtonGroup>

      <ToggleButtonGroup
        value={devices}
        onChange={handleDevices}
        aria-label="device"
      >
        <ToggleButton value="laptop" aria-label="laptop">
          <LaptopIcon />
        </ToggleButton>
        <ToggleButton value="tv" aria-label="tv">
          <TvIcon />
        </ToggleButton>
        <ToggleButton value="phone" aria-label="phone">
          <PhoneAndroidIcon />
        </ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}
```
:::

## 単独のトグルボタン（Standalone toggle button）

デモ「StandaloneToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#standalone-toggle-button)）

```html-embed
<div class="mui-demo"><span class="x0" aria-pressed="false" aria-label="mark as done" role="button" style="text-align: center;"><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg></span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x1{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<ToggleButton
  value="check"
  selected={selected}
  onChange={() => setSelected((prevSelected) => !prevSelected)}
  aria-label="mark as done"
>
  <CheckIcon />
</ToggleButton>
```

:::details StandaloneToggleButton.tsx（コードの全体、18行）
```tsx:StandaloneToggleButton.tsx
import * as React from 'react';
import CheckIcon from '@mui/icons-material/Check';
import ToggleButton from '@mui/material/ToggleButton';

export default function StandaloneToggleButton() {
  const [selected, setSelected] = React.useState(false);

  return (
    <ToggleButton
      value="check"
      selected={selected}
      onChange={() => setSelected((prevSelected) => !prevSelected)}
      aria-label="mark as done"
    >
      <CheckIcon />
    </ToggleButton>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)で詳しく説明しています。

デモ「CustomizedDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#customization)）

```html-embed
<div class="mui-demo"><div><div class="x0" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div role="group" class="x1" aria-label="text alignment"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x2" aria-pressed="true" aria-label="left aligned" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="false" aria-label="centered" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="false" aria-label="right aligned" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span><span class="Mui-disabled MuiToggleButtonGroup-grouped Mui-disabled MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x2" aria-pressed="false" aria-label="justified" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm0-4h18v-2H3zm0-4h18v-2H3zm0-4h18V7H3zm0-6v2h18V3z"></path></svg></span></div><div class="x4" role="separator" aria-orientation="vertical"></div><div role="group" class="x1" aria-label="text formatting"><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x2" aria-pressed="false" aria-label="bold" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg></span><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="true" aria-label="italic" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="false" aria-label="underlined" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6m-7 2v2h14v-2z"></path></svg></span><span class="Mui-disabled MuiToggleButtonGroup-grouped Mui-disabled MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x2" aria-pressed="false" aria-label="color" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.56 8.94 7.62 0 6.21 1.41l2.38 2.38-5.15 5.15c-.59.59-.59 1.54 0 2.12l5.5 5.5c.29.29.68.44 1.06.44s.77-.15 1.06-.44l5.5-5.5c.59-.58.59-1.53 0-2.12M5.21 10 10 5.21 14.79 10zM19 11.5s-2 2.17-2 3.5c0 1.1.9 2 2 2s2-.9 2-2c0-1.33-2-3.5-2-3.5M2 20h20v4H2z"></path></svg><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5z"></path></svg></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;border:1px solid rgba(0,0,0,0.12);flex-wrap:wrap}.x1,.x2{display:inline-flex}.x1{border-radius:var(--mui-shape-borderRadius)}.x2{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active);padding:7px;font-size:0.8125rem}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto;margin-left:calc(0.5 * var(--mui-spacing));margin-right:calc(0.5 * var(--mui-spacing));margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.x1 .MuiToggleButtonGroup-firstButton,.x1 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x1 .MuiToggleButtonGroup-lastButton,.x1 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.x1 .MuiToggleButtonGroup-lastButton.Mui-disabled,.x1 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.x1 .MuiToggleButtonGroup-grouped{margin:calc(0.5 * var(--mui-spacing));border:0;border-radius:4px}.x1 .MuiToggleButtonGroup-grouped.Mui-disabled{border:0}.x1 .MuiToggleButtonGroup-middleButton,.x1 .MuiToggleButtonGroup-lastButton{margin-left:-1px;border-left:1px solid transparent}.x2.Mui-disabled{color:var(--mui-palette-action-disabled);border:1px solid var(--mui-palette-action-disabledBackground)}.x2.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

:::details CustomizedDividers.tsx（コード、107行）
```tsx:CustomizedDividers.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatColorFillIcon from '@mui/icons-material/FormatColorFill';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  [`& .${toggleButtonGroupClasses.grouped}`]: {
    margin: theme.spacing(0.5),
    border: 0,
    borderRadius: theme.shape.borderRadius,
    [`&.${toggleButtonGroupClasses.disabled}`]: {
      border: 0,
    },
  },
  [`& .${toggleButtonGroupClasses.middleButton},& .${toggleButtonGroupClasses.lastButton}`]:
    {
      marginLeft: -1,
      borderLeft: '1px solid transparent',
    },
}));

export default function CustomizedDividers() {
  const [alignment, setAlignment] = React.useState('left');
  const [formats, setFormats] = React.useState(() => ['italic']);

  const handleFormat = (
    event: React.MouseEvent<HTMLElement>,
    newFormats: string[],
  ) => {
    setFormats(newFormats);
  };

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <div>
      <Paper
        elevation={0}
        sx={(theme) => ({
          display: 'flex',
          border: `1px solid ${theme.palette.divider}`,
          flexWrap: 'wrap',
        })}
      >
        <StyledToggleButtonGroup
          size="small"
          value={alignment}
          exclusive
          onChange={handleAlignment}
          aria-label="text alignment"
        >
          <ToggleButton value="left" aria-label="left aligned">
            <FormatAlignLeftIcon />
          </ToggleButton>
          <ToggleButton value="center" aria-label="centered">
            <FormatAlignCenterIcon />
          </ToggleButton>
          <ToggleButton value="right" aria-label="right aligned">
            <FormatAlignRightIcon />
          </ToggleButton>
          <ToggleButton value="justify" aria-label="justified" disabled>
            <FormatAlignJustifyIcon />
          </ToggleButton>
        </StyledToggleButtonGroup>
        <Divider flexItem orientation="vertical" sx={{ mx: 0.5, my: 1 }} />
        <StyledToggleButtonGroup
          size="small"
          value={formats}
          onChange={handleFormat}
          aria-label="text formatting"
        >
          <ToggleButton value="bold" aria-label="bold">
            <FormatBoldIcon />
          </ToggleButton>
          <ToggleButton value="italic" aria-label="italic">
            <FormatItalicIcon />
          </ToggleButton>
          <ToggleButton value="underlined" aria-label="underlined">
            <FormatUnderlinedIcon />
          </ToggleButton>
          <ToggleButton value="color" aria-label="color" disabled>
            <FormatColorFillIcon />
            <ArrowDropDownIcon />
          </ToggleButton>
        </StyledToggleButtonGroup>
      </Paper>
    </div>
  );
}
```
:::

### 間隔（Spacing）

次のデモでは、横向きと縦向きのそれぞれで、トグルボタンの間の間隔を調整する方法を示します。

#### 横の間隔（Horizontal Spacing）

デモ「HorizontalSpacingToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#horizontal-spacing)）

```html-embed
<div class="mui-demo"><div role="group" class="x0" aria-label="text alignment"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x1" aria-pressed="true" aria-label="left aligned" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="centered" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="right aligned" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span><span class="Mui-disabled MuiToggleButtonGroup-grouped Mui-disabled MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x1" aria-pressed="false" aria-label="justified" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm0-4h18v-2H3zm0-4h18v-2H3zm0-4h18V7H3zm0-6v2h18V3z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{border-radius:var(--mui-shape-borderRadius);gap:2rem}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.x0 .MuiToggleButtonGroup-lastButton.Mui-disabled,.x0 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-top-right-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{border-top-left-radius:var(--mui-shape-borderRadius);border-bottom-left-radius:var(--mui-shape-borderRadius);border-left:1px solid var(--mui-palette-divider)}.x0 .MuiToggleButtonGroup-lastButton.Mui-disabled,.x0 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid var(--mui-palette-action-disabledBackground)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);border:1px solid var(--mui-palette-action-disabledBackground)}.x1.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

:::details HorizontalSpacingToggleButton.tsx（コード、62行）
```tsx:HorizontalSpacingToggleButton.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToggleButton, { toggleButtonClasses } from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';
import { styled } from '@mui/material/styles';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  gap: '2rem',
  [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
    },
  [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderLeft: `1px solid ${(theme.vars || theme).palette.divider}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
    {
      borderLeft: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`,
    },
}));

export default function HorizontalSpacingToggleButton() {
  const [alignment, setAlignment] = React.useState<string | null>('left');

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <StyledToggleButtonGroup
      value={alignment}
      exclusive
      onChange={handleAlignment}
      aria-label="text alignment"
    >
      <ToggleButton value="left" aria-label="left aligned">
        <FormatAlignLeftIcon />
      </ToggleButton>
      <ToggleButton value="center" aria-label="centered">
        <FormatAlignCenterIcon />
      </ToggleButton>
      <ToggleButton value="right" aria-label="right aligned">
        <FormatAlignRightIcon />
      </ToggleButton>
      <ToggleButton value="justify" aria-label="justified" disabled>
        <FormatAlignJustifyIcon />
      </ToggleButton>
    </StyledToggleButtonGroup>
  );
}
```
:::
