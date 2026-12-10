---
title: "部品：Tabs（3/4）縦のタブ（Vertical tabs）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tabs](https://mui.com/material-ui/react-tabs/)
- [Tab API](https://mui.com/material-ui/api/tab/)
- [TabContext API](https://mui.com/material-ui/api/tab-context/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 縦のタブ（Vertical tabs）

既定の横のタブではなく縦のタブにするには、`orientation="vertical"`を使います。

デモ「VerticalTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#vertical-tabs)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="Mui-disabled MuiTabs-scrollButtons x9" style="--TabScrollButton-svgRotate: rotate(90deg);"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></div><div class="x2" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="x3" style="margin-right: 0px;"><div aria-label="Vertical tabs example" aria-orientation="vertical" role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true" id="vertical-tab-0" aria-controls="vertical-tabpanel-0">Item One</span><span class="x5" role="tab" aria-selected="false" id="vertical-tab-1" aria-controls="vertical-tabpanel-1">Item Two</span><span class="x5" role="tab" aria-selected="false" id="vertical-tab-2" aria-controls="vertical-tabpanel-2">Item Three</span><span class="x5" role="tab" aria-selected="false" id="vertical-tab-3" aria-controls="vertical-tabpanel-3">Item Four</span><span class="x5" role="tab" aria-selected="false" id="vertical-tab-4" aria-controls="vertical-tabpanel-4">Item Five</span><span class="x5" role="tab" aria-selected="false" id="vertical-tab-5" aria-controls="vertical-tabpanel-5">Item Six</span><span class="x5" role="tab" aria-selected="false" id="vertical-tab-6" aria-controls="vertical-tabpanel-6">Item Seven</span></div><span class="x6" style="top: 0px; height: 48px;"></span></div><div class="MuiTabs-scrollButtons x9" style="--TabScrollButton-svgRotate: rotate(90deg);"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></div></div><div role="tabpanel" tabindex="0" id="vertical-tabpanel-0" aria-labelledby="vertical-tab-0"><div class="x7"><p class="x8">Item One</p></div></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-1" aria-labelledby="vertical-tab-1"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-2" aria-labelledby="vertical-tab-2"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-3" aria-labelledby="vertical-tab-3"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-4" aria-labelledby="vertical-tab-4"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-5" aria-labelledby="vertical-tab-5"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-6" aria-labelledby="vertical-tab-6"></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{flex-grow:1;background-color:var(--mui-palette-background-paper);display:flex;height:224px}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;border-right:1px solid;border-color:var(--mui-palette-divider)}.x2{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-y:auto;overflow-x:hidden}.x4{display:flex;flex-direction:column}.x5,.x9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x9{width:40px;flex-shrink:0;opacity:0.8;width:100%;height:40px}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main);height:100%;width:2px;right:0}.x7{padding:calc(3 * var(--mui-spacing))}.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.25rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (max-width:599.95px){.x1 .MuiTabs-scrollButtons{display:none}}.x2::-webkit-scrollbar{display:none}.x3::-webkit-scrollbar{display:none}.x5.Mui-selected{color:var(--mui-palette-primary-main)}.x5.Mui-disabled{color:var(--mui-palette-text-disabled)}.x9.Mui-disabled{opacity:0}.x9 svg{transform:var(--TabScrollButton-svgRotate)}</style>
```

:::details VerticalTabs.tsx（コード、91行）
```tsx:VerticalTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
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
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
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
    id: `vertical-tab-${index}`,
    'aria-controls': `vertical-tabpanel-${index}`,
  };
}

export default function VerticalTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{ flexGrow: 1, bgcolor: 'background.paper', display: 'flex', height: 224 }}
    >
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs example"
        sx={{ borderRight: 1, borderColor: 'divider' }}
      >
        <Tab label="Item One" {...a11yProps(0)} />
        <Tab label="Item Two" {...a11yProps(1)} />
        <Tab label="Item Three" {...a11yProps(2)} />
        <Tab label="Item Four" {...a11yProps(3)} />
        <Tab label="Item Five" {...a11yProps(4)} />
        <Tab label="Item Six" {...a11yProps(5)} />
        <Tab label="Item Seven" {...a11yProps(6)} />
      </Tabs>
      <TabPanel value={value} index={0}>
        Item One
      </TabPanel>
      <TabPanel value={value} index={1}>
        Item Two
      </TabPanel>
      <TabPanel value={value} index={2}>
        Item Three
      </TabPanel>
      <TabPanel value={value} index={3}>
        Item Four
      </TabPanel>
      <TabPanel value={value} index={4}>
        Item Five
      </TabPanel>
      <TabPanel value={value} index={5}>
        Item Six
      </TabPanel>
      <TabPanel value={value} index={6}>
        Item Seven
      </TabPanel>
    </Box>
  );
}
```
:::

`visibleScrollbar`で、スクロールバーを表示できる点も覚えておいてください。

## ナビゲーションのタブ（Nav tabs）

既定では、タブは`button`の要素を使いますが、独自のタグやコンポーネントを渡せます。タブによるナビゲーションを実装する例を示します。

デモ「NavTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#nav-tabs)）

```html-embed
<div class="mui-demo"><div class="x0"><div role="navigation" class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="nav tabs example" role="tablist" class="x3"><a class="Mui-selected x4" tabindex="0" role="tab" aria-selected="true" aria-current="page">Page One</a><a class="x4" tabindex="-1" role="tab" aria-selected="false" aria-current="false">Page Two</a><a class="x4" tabindex="-1" role="tab" aria-selected="false" aria-current="false">Page Three</a></div><span class="x5" style="left: 0px; width: 107.312px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="nav tabs example"
  role="navigation"
>
  <LinkTab label="Page One" href="/drafts" />
  <LinkTab label="Page Two" href="/trash" />
  <LinkTab label="Page Three" href="/spam" />
</Tabs>
```

:::details NavTabs.tsx（コードの全体、74行）
```tsx:NavTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

function samePageLinkNavigation(
  event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 || // ignore everything but left-click
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  ) {
    return false;
  }
  return true;
}

interface LinkTabProps {
  label?: string;
  href?: string;
  selected?: boolean;
}

function LinkTab(props: LinkTabProps) {
  return (
    <Tab
      component="a"
      onClick={(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        // Routing libraries handle this, you can remove the onClick handle when using them.
        if (samePageLinkNavigation(event)) {
          event.preventDefault();
        }
      }}
      aria-current={props.selected && 'page'}
      {...props}
    />
  );
}

export default function NavTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    // event.type can be equal to focus with selectionFollowsFocus.
    if (
      event.type !== 'click' ||
      (event.type === 'click' &&
        samePageLinkNavigation(
          event as React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        ))
    ) {
      setValue(newValue);
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="nav tabs example"
        role="navigation"
      >
        <LinkTab label="Page One" href="/drafts" />
        <LinkTab label="Page Two" href="/trash" />
        <LinkTab label="Page Three" href="/spam" />
      </Tabs>
    </Box>
  );
}
```
:::

### 外部のルーティングライブラリ（Third-party routing library）

よくある用途の1つは、サーバーへのHTTPの往復をせずに、クライアントだけでナビゲーションを行うことです。`Tab`コンポーネントは、この用途のために`component`のpropを用意しています。[より詳しいガイド](https://mui.com/material-ui/integrations/routing/#tabs)を参照してください。

## アイコンのタブ（Icon tabs）

タブのラベルは、すべてアイコンにするか、すべて文字にします。

デモ「IconTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-tabs)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="icon tabs example" role="tablist" class="x2"><span class="Mui-selected x3" role="tab" aria-selected="true" aria-label="phone"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"></path></svg></span><span class="x3" role="tab" aria-selected="false" aria-label="favorite"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="x3" role="tab" aria-selected="false" aria-label="person"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9m0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3m0 14.3c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22"></path></svg></span></div><span class="x5" style="left: 0px; width: 90px;"></span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x1{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x2{display:flex}.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;color:var(--mui-palette-text-secondary)}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs value={value} onChange={handleChange} aria-label="icon tabs example">
  <Tab icon={<PhoneIcon />} aria-label="phone" />
  <Tab icon={<FavoriteIcon />} aria-label="favorite" />
  <Tab icon={<PersonPinIcon />} aria-label="person" />
</Tabs>
```

:::details IconTabs.tsx（コードの全体、22行）
```tsx:IconTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';

export default function IconTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="icon tabs example">
      <Tab icon={<PhoneIcon />} aria-label="phone" />
      <Tab icon={<FavoriteIcon />} aria-label="favorite" />
      <Tab icon={<PersonPinIcon />} aria-label="person" />
    </Tabs>
  );
}
```
:::

デモ「IconLabelTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-tabs)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="icon label tabs example" role="tablist" class="x2"><span class="Mui-selected x3" role="tab" aria-selected="true"><svg class="MuiTab-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"></path></svg>RECENTS</span><span class="x3" role="tab" aria-selected="false"><svg class="MuiTab-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg>FAVORITES</span><span class="x3" role="tab" aria-selected="false"><svg class="MuiTab-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9m0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3m0 14.3c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22"></path></svg>NEARBY</span></div><span class="x5" style="left: 0px; width: 101.703px;"></span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x1{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x2{display:flex}.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>.MuiTab-icon{margin-bottom:6px}.x3.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
  <Tab icon={<PhoneIcon />} label="RECENTS" />
  <Tab icon={<FavoriteIcon />} label="FAVORITES" />
  <Tab icon={<PersonPinIcon />} label="NEARBY" />
</Tabs>
```

:::details IconLabelTabs.tsx（コードの全体、22行）
```tsx:IconLabelTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';

export default function IconLabelTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
      <Tab icon={<PhoneIcon />} label="RECENTS" />
      <Tab icon={<FavoriteIcon />} label="FAVORITES" />
      <Tab icon={<PersonPinIcon />} label="NEARBY" />
    </Tabs>
  );
}
```
:::

## アイコンの位置（Icon position）

既定では、アイコンはタブの`top`に置かれます。ほかに対応している位置は、`start`、`end`、`bottom`です。

デモ「IconPositionTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-position)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="icon position tabs example" role="tablist" class="x2"><span class="Mui-selected x3" role="tab" aria-selected="true"><svg class="MuiTab-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"></path></svg>top</span><span class="x6" role="tab" aria-selected="false"><svg class="MuiTab-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.5 5.5 12 11l7-7-1-1-6 6-4.5-4.5H11V3H5v6h1.5zm17.21 11.17C20.66 13.78 16.54 12 12 12S3.34 13.78.29 16.67c-.18.18-.29.43-.29.71s.11.53.29.71l2.48 2.48c.18.18.43.29.71.29.27 0 .52-.11.7-.28.79-.74 1.69-1.36 2.66-1.85.33-.16.56-.5.56-.9v-3.1c1.45-.48 3-.73 4.6-.73s3.15.25 4.6.72v3.1c0 .39.23.74.56.9.98.49 1.87 1.12 2.67 1.85.18.18.43.28.7.28.28 0 .53-.11.71-.29l2.48-2.48c.18-.18.29-.43.29-.71s-.12-.52-.3-.7"></path></svg>start</span><span class="x7" role="tab" aria-selected="false">end<svg class="MuiTab-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="x8" role="tab" aria-selected="false">bottom<svg class="MuiTab-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9m0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3m0 14.3c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22"></path></svg></span></div><span class="x5" style="left: 0px; width: 90px;"></span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x1{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x2{display:flex}.x3,.x8,.x6,.x7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center}.x3,.x8{flex-direction:column;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.x6,.x7{flex-direction:row;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>.MuiTab-icon{margin-bottom:6px}.x3.Mui-selected{color:var(--mui-palette-primary-main)}.x6>.MuiTab-icon{margin-right:var(--mui-spacing)}.x6.Mui-selected{color:var(--mui-palette-primary-main)}.x7>.MuiTab-icon{margin-left:var(--mui-spacing)}.x7.Mui-selected{color:var(--mui-palette-primary-main)}.x8>.MuiTab-icon{margin-top:6px}.x8.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="icon position tabs example"
>
  <Tab icon={<PhoneIcon />} label="top" />
  <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="start" />
  <Tab icon={<FavoriteIcon />} iconPosition="end" label="end" />
  <Tab icon={<PersonPinIcon />} iconPosition="bottom" label="bottom" />
</Tabs>
```

:::details IconPositionTabs.tsx（コードの全体、28行）
```tsx:IconPositionTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import PhoneMissedIcon from '@mui/icons-material/PhoneMissed';

export default function IconPositionTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      aria-label="icon position tabs example"
    >
      <Tab icon={<PhoneIcon />} label="top" />
      <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="start" />
      <Tab icon={<FavoriteIcon />} iconPosition="end" label="end" />
      <Tab icon={<PersonPinIcon />} iconPosition="bottom" label="bottom" />
    </Tabs>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/）

支援技術に必要な情報を渡すには、次の手順が要ります。

1. `Tabs`に、`aria-label`か`aria-labelledby`でラベルを付けます。
2. 各`Tab`は、正しい`id`、`aria-controls`、`aria-labelledby`を設定して、対応する`[role="tabpanel"]`と結び付ける必要があります。
3. タブパネルにフォーカスできる内容が無い場合や、意味のある内容を持つ最初の要素がフォーカスできない場合は、パネルに`tabIndex={0}`を設定します。

いまの実装の例は、このページのデモにあります。`@mui/lab`には、追加の作業が要らない[実験的なAPI](https://mui.com/material-ui/react-tabs/#experimental-api)も公開しています。

### キーボードのナビゲーション（Keyboard navigation）

このコンポーネントは、「手動での選択」の動きでキーボードのナビゲーションを実装しています。「選択がフォーカスに自動で付いてくる」動きに切り替えたい場合は、`Tabs`コンポーネントに`selectionFollowsFocus`を渡します。WAI-ARIA Authoring Practicesには、[選択をフォーカスに自動で付いてこさせるかどうかの決め方](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#x6-4-deciding-when-to-make-selection-automatically-follow-focus)についての詳しいガイドがあります。

#### デモ（Demo）

次の2つのデモは、キーボードのナビゲーションの動きだけが違います。タブにフォーカスを置き、矢印キー（たとえば`Arrow Left`）で移動すると、違いが分かります。

```jsx
/* Tabs where selection follows focus */
<Tabs selectionFollowsFocus />
```

デモ「AccessibleTabs1」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#keyboard-navigation)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Tabs where selection follows focus" role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true">Item One</span><span class="x4" role="tab" aria-selected="false">Item Two</span><span class="x4" role="tab" aria-selected="false">Item Three</span></div><span class="x5" style="left: 0px; width: 102.875px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  onChange={handleChange}
  value={value}
  aria-label="Tabs where selection follows focus"
  selectionFollowsFocus
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details AccessibleTabs1.tsx（コードの全体、26行）
```tsx:AccessibleTabs1.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function AccessibleTabs1() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        onChange={handleChange}
        value={value}
        aria-label="Tabs where selection follows focus"
        selectionFollowsFocus
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

```jsx
/* Tabs where each tab needs to be selected manually */
<Tabs />
```

デモ「AccessibleTabs2」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#keyboard-navigation)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Tabs where each tab needs to be selected manually" role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true">Item One</span><span class="x4" role="tab" aria-selected="false">Item Two</span><span class="x4" role="tab" aria-selected="false">Item Three</span></div><span class="x5" style="left: 0px; width: 102.875px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  onChange={handleChange}
  value={value}
  aria-label="Tabs where each tab needs to be selected manually"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details AccessibleTabs2.tsx（コードの全体、25行）
```tsx:AccessibleTabs2.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function AccessibleTabs2() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        onChange={handleChange}
        value={value}
        aria-label="Tabs where each tab needs to be selected manually"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

# APIリファレンス

## Tab API

ReactのTabコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import Tab from '@mui/material/Tab';
// or
import { Tab } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| icon | element\| string | \- | 表示するアイコンです。 |
| iconPosition | 'bottom'\| 'end'\| 'start'\| 'top' | 'top' | ラベルを基準にしたアイコンの位置です。 |
| label | node | \- | ラベルの要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 独自の値を指定できます。指定しない場合は、子の位置のインデックスを使います。 |
| wrapped | bool | false | タブのラベルを1行に並べます。必要なら2行目を使えます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Tabでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiTab`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .MuiTab-fullWidth | fullWidth | fullWidth={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用されるスタイルです。 |
| .MuiTab-icon | icon | アイコンとラベルの両方が渡された場合に、アイコンのHTML要素に適用されるスタイルです。 |
| .MuiTab-labelIcon | labelIcon | アイコンとラベルの両方が渡された場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorInherit | textColorInherit | 親の[Tabs](https://mui.com/material-ui/api/tabs/)がtextColor="inherit"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorPrimary | textColorPrimary | 親の[Tabs](https://mui.com/material-ui/api/tabs/)がtextColor="primary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorSecondary | textColorSecondary | 親の[Tabs](https://mui.com/material-ui/api/tabs/)がtextColor="secondary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-wrapped | wrapped | wrapped={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tab/Tab.js)を見ることを検討してください。

## TabContext API

ReactのTabContextコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import TabContext from '@mui/lab/TabContext';
// or
import { TabContext } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| value\* | number\| string | 現在選択されているTabの値です。 |
| children | node | コンポーネントの中身です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabContext/TabContext.tsx)を見ることを検討してください。
