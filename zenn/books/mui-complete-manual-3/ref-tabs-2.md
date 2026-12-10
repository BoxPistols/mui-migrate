---
title: "部品：Tabs（2/4）固定のタブ（Fixed tabs）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tabs](https://mui.com/material-ui/react-tabs/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 固定のタブ（Fixed tabs）

固定のタブは、タブの数が限られていて、位置が変わらないことで利用者が手の動きで覚えやすくなる場合に使います。

### 全幅（Full width）

小さな表示領域では、`variant="fullWidth"`のpropを使います。

デモ「FullWidthTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#full-width)）

```html-embed
<div class="mui-demo"><div class="x1"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x2"><div class="x3" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="full width tabs example" role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true" id="full-width-tab-0" aria-controls="full-width-tabpanel-0">Item One</span><span class="x5" role="tab" aria-selected="false" id="full-width-tab-1" aria-controls="full-width-tabpanel-1">Item Two</span><span class="x5" role="tab" aria-selected="false" id="full-width-tab-2" aria-controls="full-width-tabpanel-2">Item Three</span></div><span class="x6" style="left: 0px; width: 166.656px;"></span></div></div></header><div role="tabpanel" tabindex="0" id="full-width-tabpanel-0" aria-labelledby="full-width-tab-0" dir="ltr"><div class="x7"><p class="x8">Item One</p></div></div><div role="tabpanel" hidden="" tabindex="0" id="full-width-tabpanel-1" aria-labelledby="full-width-tab-1" dir="ltr"></div><div role="tabpanel" hidden="" tabindex="0" id="full-width-tabpanel-2" aria-labelledby="full-width-tab-2" dir="ltr"></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{background-color:var(--mui-palette-background-paper);width:500px}.x2{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x4{display:flex}.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:inherit;opacity:0.6;flex-shrink:1;flex-grow:1;flex-basis:0;max-width:none}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-secondary-main)}.x7{padding:calc(3 * var(--mui-spacing))}.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}.x5.Mui-selected{opacity:1}</style>
```

:::details FullWidthTabs.tsx（コード、79行）
```tsx:FullWidthTabs.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      tabIndex={0}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  };
}

export default function FullWidthTabs() {
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ bgcolor: 'background.paper', width: 500 }}>
      <AppBar position="static">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="secondary"
          textColor="inherit"
          variant="fullWidth"
          aria-label="full width tabs example"
        >
          <Tab label="Item One" {...a11yProps(0)} />
          <Tab label="Item Two" {...a11yProps(1)} />
          <Tab label="Item Three" {...a11yProps(2)} />
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0} dir={theme.direction}>
        Item One
      </TabPanel>
      <TabPanel value={value} index={1} dir={theme.direction}>
        Item Two
      </TabPanel>
      <TabPanel value={value} index={2} dir={theme.direction}>
        Item Three
      </TabPanel>
    </Box>
  );
}
```
:::

### 中央揃え（Centered）

大きな表示領域では、`centered`のpropを使います。

デモ「CenteredTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#centered)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true">Item One</span><span class="x4" role="tab" aria-selected="false">Item Two</span><span class="x4" role="tab" aria-selected="false">Item Three</span></div><span class="x5" style="left: 161.812px; width: 102.875px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;background-color:var(--mui-palette-background-paper)}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex;justify-content:center}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs value={value} onChange={handleChange} centered>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details CenteredTabs.tsx（コードの全体、22行）
```tsx:CenteredTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function CenteredTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%', bgcolor: 'background.paper' }}>
      <Tabs value={value} onChange={handleChange} centered>
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

## スクロールできるタブ（Scrollable tabs）

### 自動のスクロールボタン（Automatic scroll buttons）

`variant="scrollable"`と`scrollButtons="auto"`のpropsを使うと、デスクトップでは左右のスクロールボタンを表示し、モバイルでは隠します。

デモ「ScrollableTabsButtonAuto」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#automatic-scroll-buttons)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="Mui-disabled MuiTabs-scrollButtons x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></div><div class="x2" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="x3" style="margin-bottom: 0px;"><div aria-label="scrollable auto tabs example" role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true">Item One</span><span class="x5" role="tab" aria-selected="false">Item Two</span><span class="x5" role="tab" aria-selected="false">Item Three</span><span class="x5" role="tab" aria-selected="false">Item Four</span><span class="x5" role="tab" aria-selected="false">Item Five</span><span class="x5" role="tab" aria-selected="false">Item Six</span><span class="x5" role="tab" aria-selected="false">Item Seven</span></div><span class="x6" style="left: 0px; width: 102.875px;"></span></div><div class="MuiTabs-scrollButtons x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper)}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-x:auto;overflow-y:hidden}.x4{display:flex}.x5,.x7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x7{width:40px;flex-shrink:0;opacity:0.8}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.25rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:0px){.x0{max-width:320px}}@media (min-width:600px){.x0{max-width:480px}}@media (max-width:599.95px){.x1 .MuiTabs-scrollButtons{display:none}}.x2::-webkit-scrollbar{display:none}.x3::-webkit-scrollbar{display:none}.x5.Mui-selected{color:var(--mui-palette-primary-main)}.x5.Mui-disabled{color:var(--mui-palette-text-disabled)}.x7.Mui-disabled{opacity:0}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons="auto"
  aria-label="scrollable auto tabs example"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
  <Tab label="Item Four" />
  <Tab label="Item Five" />
  <Tab label="Item Six" />
  <Tab label="Item Seven" />
</Tabs>
```

:::details ScrollableTabsButtonAuto.tsx（コードの全体、32行）
```tsx:ScrollableTabsButtonAuto.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ScrollableTabsButtonAuto() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable auto tabs example"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```
:::

### スクロールボタンを常に出す（Forced scroll buttons）

`scrollButtons={true}`と`allowScrollButtonsMobile`のpropを使うと、どの表示領域でも左右のスクロールボタンを表示します。

デモ「ScrollableTabsButtonForce」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#forced-scroll-buttons)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="Mui-disabled x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></div><div class="x4" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="x5" style="margin-bottom: 0px;"><div aria-label="scrollable force tabs example" role="tablist" class="x6"><span class="Mui-selected x7" role="tab" aria-selected="true">Item One</span><span class="x7" role="tab" aria-selected="false">Item Two</span><span class="x7" role="tab" aria-selected="false">Item Three</span><span class="x7" role="tab" aria-selected="false">Item Four</span><span class="x7" role="tab" aria-selected="false">Item Five</span><span class="x7" role="tab" aria-selected="false">Item Six</span><span class="x7" role="tab" aria-selected="false">Item Seven</span></div><span class="x8" style="left: 0px; width: 102.875px;"></span></div><div class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper)}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2,.x7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x2{width:40px;flex-shrink:0;opacity:0.8}.x7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.25rem}.x4{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.x5{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-x:auto;overflow-y:hidden}.x6{display:flex}.x8{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:0px){.x0{max-width:320px}}@media (min-width:600px){.x0{max-width:480px}}.x2.Mui-disabled{opacity:0}.x4::-webkit-scrollbar{display:none}.x5::-webkit-scrollbar{display:none}.x7.Mui-selected{color:var(--mui-palette-primary-main)}.x7.Mui-disabled{color:var(--mui-palette-text-disabled)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons
  allowScrollButtonsMobile
  aria-label="scrollable force tabs example"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
  <Tab label="Item Four" />
  <Tab label="Item Five" />
  <Tab label="Item Six" />
  <Tab label="Item Seven" />
</Tabs>
```

:::details ScrollableTabsButtonForce.tsx（コードの全体、33行）
```tsx:ScrollableTabsButtonForce.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ScrollableTabsButtonForce() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        aria-label="scrollable force tabs example"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```
:::

ボタンが常に見えるようにしたい場合は、不透明度をカスタマイズしてください。

```css
.MuiTabs-scrollButtons.Mui-disabled {
  opacity: 0.3;
}
```

デモ「ScrollableTabsButtonVisible」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#forced-scroll-buttons)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="Mui-disabled MuiTabs-scrollButtons x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></div><div class="x4" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="x5" style="margin-bottom: 0px;"><div aria-label="visible arrows tabs example" role="tablist" class="x6"><span class="Mui-selected x7" role="tab" aria-selected="true">Item One</span><span class="x7" role="tab" aria-selected="false">Item Two</span><span class="x7" role="tab" aria-selected="false">Item Three</span><span class="x7" role="tab" aria-selected="false">Item Four</span><span class="x7" role="tab" aria-selected="false">Item Five</span><span class="x7" role="tab" aria-selected="false">Item Six</span><span class="x7" role="tab" aria-selected="false">Item Seven</span></div><span class="x8" style="left: 0px; width: 102.875px;"></span></div><div class="MuiTabs-scrollButtons x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{flex-grow:1;background-color:var(--mui-palette-background-paper)}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2,.x7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x2{width:40px;flex-shrink:0;opacity:0.8}.x7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.25rem}.x4{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.x5{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-x:auto;overflow-y:hidden}.x6{display:flex}.x8{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:0px){.x0{max-width:320px}}@media (min-width:600px){.x0{max-width:480px}}@media (max-width:599.95px){.x1 .MuiTabs-scrollButtons{display:none}}.x1 .MuiTabs-scrollButtons.Mui-disabled{opacity:0.3}.x2.Mui-disabled{opacity:0}.x4::-webkit-scrollbar{display:none}.x5::-webkit-scrollbar{display:none}.x7.Mui-selected{color:var(--mui-palette-primary-main)}.x7.Mui-disabled{color:var(--mui-palette-text-disabled)}</style>
```

```tsx:ScrollableTabsButtonVisible.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function ScrollableTabsButtonVisible() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        maxWidth: { xs: 320, sm: 480 },
        bgcolor: 'background.paper',
      }}
    >
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons
        aria-label="visible arrows tabs example"
        sx={{
          [`& .${tabsClasses.scrollButtons}`]: {
            '&.Mui-disabled': { opacity: 0.3 },
          },
        }}
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```

### スクロールボタンを出さない（Prevent scroll buttons）

`scrollButtons={false}`にすると、左右のスクロールボタンは表示されません。スクロールはすべて、ユーザーエージェントのスクロールの仕組み（たとえば左右のスワイプや、Shiftを押しながらのマウスホイールなど）で行います。

デモ「ScrollableTabsButtonPrevent」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#prevent-scroll-buttons)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="x3" style="margin-bottom: 0px;"><div aria-label="scrollable prevent tabs example" role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true">Item One</span><span class="x5" role="tab" aria-selected="false">Item Two</span><span class="x5" role="tab" aria-selected="false">Item Three</span><span class="x5" role="tab" aria-selected="false">Item Four</span><span class="x5" role="tab" aria-selected="false">Item Five</span><span class="x5" role="tab" aria-selected="false">Item Six</span><span class="x5" role="tab" aria-selected="false">Item Seven</span></div><span class="x6" style="left: 0px; width: 102.875px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper)}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-x:auto;overflow-y:hidden}.x4{display:flex}.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:0px){.x0{max-width:320px}}@media (min-width:600px){.x0{max-width:480px}}.x2::-webkit-scrollbar{display:none}.x3::-webkit-scrollbar{display:none}.x5.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons={false}
  aria-label="scrollable prevent tabs example"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
  <Tab label="Item Four" />
  <Tab label="Item Five" />
  <Tab label="Item Six" />
  <Tab label="Item Seven" />
</Tabs>
```

:::details ScrollableTabsButtonPrevent.tsx（コードの全体、32行）
```tsx:ScrollableTabsButtonPrevent.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ScrollableTabsButtonPrevent() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons={false}
        aria-label="scrollable prevent tabs example"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#customization)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><div class="x3" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="ant example" role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true">Tab 1</span><span class="x5" role="tab" aria-selected="false">Tab 2</span><span class="x5" role="tab" aria-selected="false">Tab 3</span></div><span class="MuiTabs-indicator x6" style="left: 0px; width: 68.0781px;"></span></div></div><div class="x7"></div></div><div class="x8"><div class="x9"><div class="x3" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="styled tabs example" role="tablist" class="x4"><span class="Mui-selected xa" role="tab" aria-selected="true">Workflows</span><span class="xa" role="tab" aria-selected="false">Datasets</span><span class="xa" role="tab" aria-selected="false">Connections</span></div><span class="MuiTabs-indicator x6" style="left: 0px; width: 104.766px;"><span class="MuiTabs-indicatorSpan"></span></span></div></div><div class="x7"></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{background-color:#fff}.x9,.x2{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{border-bottom:1px solid #e8e8e8}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x4{display:flex}.x5,.xa{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary);text-transform:none}.x5{min-width:0;font-weight:400;margin-right:var(--mui-spacing);color:rgba(0,0,0,0.85);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"}.xa{font-weight:400;font-size:0.9375rem;margin-right:var(--mui-spacing);color:rgba(255,255,255,0.7)}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.x7{padding:calc(3 * var(--mui-spacing))}.x8{background-color:#2e1534}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 .MuiTabs-indicator{background-color:#1890ff}.x5.Mui-selected{color:var(--mui-palette-primary-main)}@media (min-width:600px){.x5{min-width:0}}.x5.Mui-selected{color:#1890ff;font-weight:500}.x9 .MuiTabs-indicator{display:flex;justify-content:center;background-color:transparent}.x9 .MuiTabs-indicatorSpan{max-width:40px;width:100%;background-color:#635ee7}.xa.Mui-selected{color:var(--mui-palette-primary-main)}.xa.Mui-selected{color:#fff}</style>
```

:::details CustomizedTabs.tsx（コード、127行）
```tsx:CustomizedTabs.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

const AntTabs = styled(Tabs)({
  borderBottom: '1px solid #e8e8e8',
  '& .MuiTabs-indicator': {
    backgroundColor: '#1890ff',
  },
});

const AntTab = styled((props: StyledTabProps) => <Tab disableRipple {...props} />)(
  ({ theme }) => ({
    textTransform: 'none',
    minWidth: 0,
    [theme.breakpoints.up('sm')]: {
      minWidth: 0,
    },
    fontWeight: theme.typography.fontWeightRegular,
    marginRight: theme.spacing(1),
    color: 'rgba(0, 0, 0, 0.85)',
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
      color: '#40a9ff',
      opacity: 1,
    },
    '&.Mui-selected': {
      color: '#1890ff',
      fontWeight: theme.typography.fontWeightMedium,
    },
    '&.Mui-focusVisible': {
      backgroundColor: '#d1eaff',
    },
  }),
);

interface StyledTabsProps {
  children?: React.ReactNode;
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
}

const StyledTabs = styled((props: StyledTabsProps) => (
  <Tabs
    {...props}
    slotProps={{
      indicator: { children: <span className="MuiTabs-indicatorSpan" /> },
    }}
  />
))({
  '& .MuiTabs-indicator': {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  '& .MuiTabs-indicatorSpan': {
    maxWidth: 40,
    width: '100%',
    backgroundColor: '#635ee7',
  },
});

interface StyledTabProps {
  label: string;
}

const StyledTab = styled((props: StyledTabProps) => (
  <Tab disableRipple {...props} />
))(({ theme }) => ({
  textTransform: 'none',
  fontWeight: theme.typography.fontWeightRegular,
  fontSize: theme.typography.pxToRem(15),
  marginRight: theme.spacing(1),
  color: 'rgba(255, 255, 255, 0.7)',
  '&.Mui-selected': {
    color: '#fff',
  },
  '&.Mui-focusVisible': {
    backgroundColor: 'rgba(100, 95, 228, 0.32)',
  },
}));

export default function CustomizedTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ bgcolor: '#fff' }}>
        <AntTabs value={value} onChange={handleChange} aria-label="ant example">
          <AntTab label="Tab 1" />
          <AntTab label="Tab 2" />
          <AntTab label="Tab 3" />
        </AntTabs>
        <Box sx={{ p: 3 }} />
      </Box>
      <Box sx={{ bgcolor: '#2e1534' }}>
        <StyledTabs
          value={value}
          onChange={handleChange}
          aria-label="styled tabs example"
        >
          <StyledTab label="Workflows" />
          <StyledTab label="Datasets" />
          <StyledTab label="Connections" />
        </StyledTabs>
        <Box sx={{ p: 3 }} />
      </Box>
    </Box>
  );
}
```
:::

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/tabs)を見られます。
