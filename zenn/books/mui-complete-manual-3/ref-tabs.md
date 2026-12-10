---
title: "部品：Tabs（1/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tabs](https://mui.com/material-ui/react-tabs/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# タブ（Tabs）

タブを使うと、いくつかの表示を見て回ったり切り替えたりしやすくなります。

タブは、互いに関係があり、階層が同じ内容のまとまりを整理し、その間を行き来できるようにします。

:::message
【この本の注釈】このページの要点
- タブは`Tabs`と`Tab`で作り、`@mui/lab`の`TabContext`・`TabList`・`TabPanel`を使うとアクセシビリティの属性が自動で付きます
- 幅の使い方は`variant`（`fullWidth`、`scrollable`）と`centered`で決め、スクロールボタンは`scrollButtons`で制御します
- 縦のタブは`orientation="vertical"`、アイコンの位置は`iconPosition`で決めます
- キーボードの操作は既定で手動の選択で、`selectionFollowsFocus`でフォーカスに選択が付いてくる動きにできます
:::

## はじめに（Introduction）

タブは、関連するコンポーネントの集まりで作られています。

- `<Tab />` - タブの要素。タブをクリックすると、対応するパネルが表示されます。
- `<Tabs />` - タブを入れるコンテナー。タブの間のフォーカスとキーボードのナビゲーションを受け持ちます。

デモ「BasicTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#introduction)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><div class="x3" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="basic tabs example" role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true" id="simple-tab-0" aria-controls="simple-tabpanel-0">Item One</span><span class="x5" role="tab" aria-selected="false" id="simple-tab-1" aria-controls="simple-tabpanel-1">Item Two</span><span class="x5" role="tab" aria-selected="false" id="simple-tab-2" aria-controls="simple-tabpanel-2">Item Three</span></div><span class="x6" style="left: 0px; width: 102.875px;"></span></div></div></div><div role="tabpanel" tabindex="0" id="simple-tabpanel-0" aria-labelledby="simple-tab-0"><div class="x7">Item One</div></div><div role="tabpanel" hidden="" tabindex="0" id="simple-tabpanel-1" aria-labelledby="simple-tab-1"></div><div role="tabpanel" hidden="" tabindex="0" id="simple-tabpanel-2" aria-labelledby="simple-tab-2"></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{border-bottom:1px solid;border-color:var(--mui-palette-divider)}.x2{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x4{display:flex}.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.x7{padding:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
  <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
    <Tab label="Item One" {...a11yProps(0)} />
    <Tab label="Item Two" {...a11yProps(1)} />
    <Tab label="Item Three" {...a11yProps(2)} />
  </Tabs>
</Box>
<CustomTabPanel value={value} index={0}>
  Item One
</CustomTabPanel>
<CustomTabPanel value={value} index={1}>
  Item Two
</CustomTabPanel>
<CustomTabPanel value={value} index={2}>
  Item Three
</CustomTabPanel>
```

:::details BasicTabs.tsx（コードの全体、63行）
```tsx:BasicTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      tabIndex={0}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Item One" {...a11yProps(0)} />
          <Tab label="Item Two" {...a11yProps(1)} />
          <Tab label="Item Three" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        Item One
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        Item Two
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        Item Three
      </CustomTabPanel>
    </Box>
  );
}
```
:::

## 基本（Basics）

```jsx
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
```

## 実験的なAPI（Experimental API）

`@mui/lab`は、[WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)に沿ったアクセシブルなタブを実装するために、propsを注入する補助のコンポーネントを提供しています。

- `<TabList />` - タブを入れるコンテナー。タブの間のフォーカスとキーボードのナビゲーションを受け持ちます。
- `<TabPanel />` - タブに対応する内容を入れるカード。
- `<TabContext />` - Tab ListとTab Panelのコンポーネントを包む、最上位のコンポーネント。

デモ「LabTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#experimental-api)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="lab tabs" role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true" aria-controls="mui-p-24808-P-1" id="mui-p-24808-T-1">Item One</span><span class="x4" role="tab" aria-selected="false" aria-controls="mui-p-24808-P-2" id="mui-p-24808-T-2">Item Two</span></div><span class="x5" style="left: 0px; width: 102.875px;"></span></div></div><div class="x6" role="tabpanel" tabindex="0" aria-labelledby="mui-p-24808-T-1" id="mui-p-24808-P-1">Item One</div><div class="x6" hidden="" role="tabpanel" tabindex="0" aria-labelledby="mui-p-24808-T-2" id="mui-p-24808-P-2"></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;border-bottom:1px solid;border-color:var(--mui-palette-divider)}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.x6{padding:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<TabContext value={value}>
  <TabList
    onChange={handleChange}
    aria-label="lab tabs"
    sx={{ borderBottom: 1, borderColor: 'divider' }}
  >
    <Tab label="Item One" value="1" />
    <Tab label="Item Two" value="2" />
  </TabList>
  <TabPanel value="1" tabIndex={0}>
    Item One
  </TabPanel>
  <TabPanel value="2" tabIndex={0}>
    Item Two
  </TabPanel>
</TabContext>
```

:::details LabTabs.tsx（コードの全体、35行）
```tsx:LabTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

export default function LabTabs() {
  const [value, setValue] = React.useState('1');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={value}>
        <TabList
          onChange={handleChange}
          aria-label="lab tabs"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Item One" value="1" />
          <Tab label="Item Two" value="2" />
        </TabList>
        <TabPanel value="1" tabIndex={0}>
          Item One
        </TabPanel>
        <TabPanel value="2" tabIndex={0}>
          Item Two
        </TabPanel>
      </TabContext>
    </Box>
  );
}
```
:::

## パネルを常にマウントしておく（Keep panels always mounted）

パネルをマウントしたままにすると、状態が保たれ、2回目以降のタブの切り替えが速くなります。ただし、最初の読み込みですべてのパネルがレンダーされ、メモリーを使い、隠れている間もエフェクトが動き続けることがあります。状態を持つパネルや、よく開くパネルに絞って使ってください。

### labのAPIで（With lab API）

`@mui/lab`のAPIを使うときは、各`TabPanel`に`keepMounted`を渡します。

デモ「KeepMountedLabTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#with-lab-api)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="keep mounted tabs example" role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true" aria-controls="mui-p-71634-P-1" id="mui-p-71634-T-1">Item One</span><span class="x4" role="tab" aria-selected="false" aria-controls="mui-p-71634-P-2" id="mui-p-71634-T-2">Item Two</span></div><span class="x5" style="left: 0px; width: 102.875px;"></span></div></div><div class="x6" role="tabpanel" aria-labelledby="mui-p-71634-T-1" id="mui-p-71634-P-1"><div class="x7"><label class="x8" data-shrink="false" for="_r_1_" id="_r_1_-label">Item One input</label><div class="MuiInputBase-formControl x9"><span aria-invalid="false" id="_r_1_" class="xa" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="xb"><legend class="xc"><span>Item One input</span></legend></fieldset></div></div></div><div class="x6" hidden="" role="tabpanel" aria-labelledby="mui-p-71634-T-2" id="mui-p-71634-P-2"><div class="x7"><label class="x8" data-shrink="false" for="_r_2_" id="_r_2_-label">Item Two input</label><div class="MuiInputBase-formControl x9"><span aria-invalid="false" id="_r_2_" class="xa" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xb"><legend class="xc"><span>Item Two input</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;border-bottom:1px solid;border-color:var(--mui-palette-divider)}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x4,.x7{display:inline-flex}.x4{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x7{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.x6{padding:calc(3 * var(--mui-spacing))}.x8{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.xa{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xb{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xc{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}.xa::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xa:invalid{box-shadow:none}.xa::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xa::-webkit-input-placeholder{opacity:0!important}.xa:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xa:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xa:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xc>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<TabContext value={value}>
  <TabList
    onChange={handleChange}
    aria-label="keep mounted tabs example"
    sx={{ borderBottom: 1, borderColor: 'divider' }}
  >
    <Tab label="Item One" value="1" />
    <Tab label="Item Two" value="2" />
  </TabList>
  <TabPanel value="1" keepMounted>
    <TextField label="Item One input" />
  </TabPanel>
  <TabPanel value="2" keepMounted>
    <TextField label="Item Two input" />
  </TabPanel>
</TabContext>
```

:::details KeepMountedLabTabs.tsx（コードの全体、36行）
```tsx:KeepMountedLabTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TextField from '@mui/material/TextField';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

export default function KeepMountedLabTabs() {
  const [value, setValue] = React.useState('1');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <TabContext value={value}>
        <TabList
          onChange={handleChange}
          aria-label="keep mounted tabs example"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Item One" value="1" />
          <Tab label="Item Two" value="2" />
        </TabList>
        <TabPanel value="1" keepMounted>
          <TextField label="Item One input" />
        </TabPanel>
        <TabPanel value="2" keepMounted>
          <TextField label="Item Two input" />
        </TabPanel>
      </TabContext>
    </Box>
  );
}
```
:::

### 標準のAPIで（With standard API）

標準のAPIでは、パネルの子要素を条件なしでレンダーし、表示するかどうかはhidden属性で制御します。

デモ「KeepMountedStandardTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#with-standard-api)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="keep mounted tabs example" role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true" id="keep-mounted-tab-0" aria-controls="keep-mounted-tabpanel-0">Item One</span><span class="x4" role="tab" aria-selected="false" id="keep-mounted-tab-1" aria-controls="keep-mounted-tabpanel-1">Item Two</span></div><span class="x5" style="left: 0px; width: 102.875px;"></span></div></div><div role="tabpanel" id="keep-mounted-tabpanel-0" aria-labelledby="keep-mounted-tab-0"><div class="x6"><div class="x7"><label class="x8" data-shrink="false" for="_r_1_" id="_r_1_-label">Item One input</label><div class="MuiInputBase-formControl x9"><span aria-invalid="false" id="_r_1_" class="xa" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="xb"><legend class="xc"><span>Item One input</span></legend></fieldset></div></div></div></div><div role="tabpanel" hidden="" id="keep-mounted-tabpanel-1" aria-labelledby="keep-mounted-tab-1"><div class="x6"><div class="x7"><label class="x8" data-shrink="false" for="_r_2_" id="_r_2_-label">Item Two input</label><div class="MuiInputBase-formControl x9"><span aria-invalid="false" id="_r_2_" class="xa" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xb"><legend class="xc"><span>Item Two input</span></legend></fieldset></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;border-bottom:1px solid;border-color:var(--mui-palette-divider)}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x4,.x7{display:inline-flex}.x4{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x7{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.x6{padding:calc(3 * var(--mui-spacing))}.x8{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.xa{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xb{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xc{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}.xa::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xa:invalid{box-shadow:none}.xa::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xa::-webkit-input-placeholder{opacity:0!important}.xa:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xa:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xa:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xc>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="keep mounted tabs example"
  sx={{ borderBottom: 1, borderColor: 'divider' }}
>
  <Tab label="Item One" {...a11yProps(0)} />
  <Tab label="Item Two" {...a11yProps(1)} />
</Tabs>
<CustomTabPanel value={value} index={0}>
  <TextField label="Item One input" />
</CustomTabPanel>
<CustomTabPanel value={value} index={1}>
  <TextField label="Item Two input" />
</CustomTabPanel>
```

:::details KeepMountedStandardTabs.tsx（コードの全体、62行）
```tsx:KeepMountedStandardTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`keep-mounted-tabpanel-${index}`}
      aria-labelledby={`keep-mounted-tab-${index}`}
      {...other}
    >
      <Box sx={{ p: 3 }}>{children}</Box>
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `keep-mounted-tab-${index}`,
    'aria-controls': `keep-mounted-tabpanel-${index}`,
  };
}

export default function KeepMountedStandardTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="keep mounted tabs example"
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab label="Item One" {...a11yProps(0)} />
        <Tab label="Item Two" {...a11yProps(1)} />
      </Tabs>
      <CustomTabPanel value={value} index={0}>
        <TextField label="Item One input" />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <TextField label="Item Two input" />
      </CustomTabPanel>
    </Box>
  );
}
```
:::

## ラベルの折り返し（Wrapped labels）

長いラベルは、タブの中で自動で折り返されます。ラベルがタブに対して長すぎると、はみ出して文字が見えなくなります。

デモ「TabsWrappedLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#wrapped-labels)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="wrapped label tabs example" role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true">New Arrivals in the Longest Text of Nonfiction that should appear in the next line</span><span class="x6" role="tab" aria-selected="false">Item Two</span><span class="x6" role="tab" aria-selected="false">Item Three</span></div><span class="x5" style="left: 0px; width: 360px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x6,.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x4{font-size:0.75rem}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-primary-main)}.x6.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="wrapped label tabs example"
>
  <Tab
    value="one"
    label="New Arrivals in the Longest Text of Nonfiction that should appear in the next line"
    wrapped
  />
  <Tab value="two" label="Item Two" />
  <Tab value="three" label="Item Three" />
</Tabs>
```

:::details TabsWrappedLabel.tsx（コードの全体、30行）
```tsx:TabsWrappedLabel.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function TabsWrappedLabel() {
  const [value, setValue] = React.useState('one');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="wrapped label tabs example"
      >
        <Tab
          value="one"
          label="New Arrivals in the Longest Text of Nonfiction that should appear in the next line"
          wrapped
        />
        <Tab value="two" label="Item Two" />
        <Tab value="three" label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

## 色つきのタブ（Colored tab）

デモ「ColorTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#colored-tab)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="secondary tabs example" role="tablist" class="x3"><span class="Mui-selected x4" role="tab" aria-selected="true">Item One</span><span class="x4" role="tab" aria-selected="false">Item Two</span><span class="x4" role="tab" aria-selected="false">Item Three</span></div><span class="x5" style="left: 0px; width: 102.875px;"></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x2{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x3{display:flex}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x5{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-secondary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-selected{color:var(--mui-palette-secondary-main)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  textColor="secondary"
  indicatorColor="secondary"
  aria-label="secondary tabs example"
>
  <Tab value="one" label="Item One" />
  <Tab value="two" label="Item Two" />
  <Tab value="three" label="Item Three" />
</Tabs>
```

:::details ColorTabs.tsx（コードの全体、28行）
```tsx:ColorTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ColorTabs() {
  const [value, setValue] = React.useState('one');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        textColor="secondary"
        indicatorColor="secondary"
        aria-label="secondary tabs example"
      >
        <Tab value="one" label="Item One" />
        <Tab value="two" label="Item Two" />
        <Tab value="three" label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

## 無効なタブ（Disabled tab）

`disabled`のpropを設定すると、タブを無効にできます。

デモ「DisabledTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#disabled-tab)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="disabled tabs example" role="tablist" class="x2"><span class="x3" role="tab" aria-selected="false">Active</span><span class="Mui-disabled Mui-disabled x3" role="tab" aria-selected="false">Disabled</span><span class="Mui-selected x3" role="tab" aria-selected="true">Active</span></div><span class="x4" style="left: 194.453px; width: 90px;"></span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x1{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x2{display:flex}.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x4{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3.Mui-selected{color:var(--mui-palette-primary-main)}.x3.Mui-disabled{color:var(--mui-palette-text-disabled)}</style>
```

```tsx
<Tabs value={value} onChange={handleChange} aria-label="disabled tabs example">
  <Tab label="Active" />
  <Tab label="Disabled" disabled />
  <Tab label="Active" />
</Tabs>
```

:::details DisabledTabs.tsx（コードの全体、19行）
```tsx:DisabledTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function DisabledTabs() {
  const [value, setValue] = React.useState(2);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="disabled tabs example">
      <Tab label="Active" />
      <Tab label="Disabled" disabled />
      <Tab label="Active" />
    </Tabs>
  );
}
```
:::
