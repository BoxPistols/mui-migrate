---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（5/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Floating Action Button](https://mui.com/material-ui/react-floating-action-button/)
- [Toggle Button](https://mui.com/material-ui/react-toggle-button/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「FloatingActionButtonExtendedSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#size)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"></path></svg>Extended</span><span class="x3" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"></path></svg>Extended</span><span class="x4" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"></path></svg>Extended</span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x3,.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300)}.x1{width:40px;height:40px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 8px;border-radius:17px;min-width:34px;height:34px;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.x3{width:48px;height:48px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 16px;border-radius:20px;min-width:40px;height:40px;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.x4{border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;margin-right:var(--mui-spacing)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}</style>
```

```tsx
<Fab variant="extended" size="small" color="primary">
  <NavigationIcon sx={{ mr: 1 }} />
  Extended
</Fab>
<Fab variant="extended" size="medium" color="primary">
  <NavigationIcon sx={{ mr: 1 }} />
  Extended
</Fab>
<Fab variant="extended" color="primary">
  <NavigationIcon sx={{ mr: 1 }} />
  Extended
</Fab>
```

:::details FloatingActionButtonExtendedSize.tsx（コードの全体、22行）
```tsx:FloatingActionButtonExtendedSize.tsx
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import NavigationIcon from '@mui/icons-material/Navigation';

export default function FloatingActionButtonExtendedSize() {
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <Fab variant="extended" size="small" color="primary">
        <NavigationIcon sx={{ mr: 1 }} />
        Extended
      </Fab>
      <Fab variant="extended" size="medium" color="primary">
        <NavigationIcon sx={{ mr: 1 }} />
        Extended
      </Fab>
      <Fab variant="extended" color="primary">
        <NavigationIcon sx={{ mr: 1 }} />
        Extended
      </Fab>
    </Box>
  );
}
```
:::

## アニメーション（Animation）

既定では、フローティングアクションボタンは、広がっていく素材の一片のようなアニメーションで画面に現れます。

複数の横に並んだ画面（タブで切り替える画面など）にまたがって表示するフローティングアクションボタンは、操作が変わる場合に、いったん短い間消えてから、もう一度現れるようにします。

これにはZoomのトランジションを使えます。なお、出ていくアニメーションと入ってくるアニメーションが同時に始まるため、`enterDelay`を使って、出ていくフローティングアクションボタンのアニメーションが終わってから新しいものが入ってくるようにしています。

デモ「FloatingActionButtonZoom」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#animation)）

```html-embed
<div class="mui-demo"><div class="x1"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x2"><div class="x3" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="action tabs example" role="tablist" class="x4"><span class="Mui-selected x5" role="tab" aria-selected="true" id="action-tab-0" aria-controls="action-tabpanel-0">Item One</span><span class="x5" role="tab" aria-selected="false" id="action-tab-1" aria-controls="action-tabpanel-1">Item Two</span><span class="x5" role="tab" aria-selected="false" id="action-tab-2" aria-controls="action-tabpanel-2">Item Three</span></div><span class="x6" style="left: 0px; width: 166.656px;"></span></div></div></header><div class="x7" role="tabpanel" id="action-tabpanel-0" aria-labelledby="action-tab-0" dir="ltr"><div class="x8">Item One</div></div><div class="x7" role="tabpanel" hidden="" id="action-tabpanel-1" aria-labelledby="action-tab-1" dir="ltr"></div><div class="x7" role="tabpanel" hidden="" id="action-tabpanel-2" aria-labelledby="action-tab-2" dir="ltr"></div><span class="x9" aria-label="Add" style="transform: none; transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1) 195ms; text-align: center;" role="button"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-AppBar-defaultBg:var(--mui-palette-grey-100,#f5f5f5);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-AppBar-defaultBg:var(--mui-palette-grey-900,#212121);--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-AppBar-defaultBg);--AppBar-color:var(--mui-palette-text-primary);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{background-color:var(--mui-palette-background-paper);width:500px;position:relative;min-height:200px}.x2{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x4{display:flex}.x5,.x9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem}.x5{line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary);flex-shrink:1;flex-grow:1;flex-basis:0;max-width:none}.x9{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main);position:absolute;bottom:16px;right:16px}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x8{padding:calc(3 * var(--mui-spacing))}.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}:where([data-theme="dark"]) .x0{--AppBar-background:var(--mui-palette-AppBar-defaultBg);--AppBar-color:var(--mui-palette-text-primary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}.x5.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

:::details FloatingActionButtonZoom.tsx（コード、144行）
```tsx:FloatingActionButtonZoom.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Zoom from '@mui/material/Zoom';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import UpIcon from '@mui/icons-material/KeyboardArrowUp';
import { green } from '@mui/material/colors';
import Box from '@mui/material/Box';
import type { SxProps } from '@mui/system';

interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <Typography
      component="div"
      role="tabpanel"
      hidden={value !== index}
      id={`action-tabpanel-${index}`}
      aria-labelledby={`action-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </Typography>
  );
}

function a11yProps(index: any) {
  return {
    id: `action-tab-${index}`,
    'aria-controls': `action-tabpanel-${index}`,
  };
}

const fabStyle = {
  position: 'absolute',
  bottom: 16,
  right: 16,
};

const fabGreenStyle = {
  color: 'common.white',
  bgcolor: green[500],
  '&:hover': {
    bgcolor: green[600],
  },
};

export default function FloatingActionButtonZoom() {
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event: unknown, newValue: number) => {
    setValue(newValue);
  };

  const transitionDuration = {
    enter: theme.transitions.duration.enteringScreen,
    exit: theme.transitions.duration.leavingScreen,
  };

  const fabs = [
    {
      color: 'primary' as const,
      sx: fabStyle as SxProps,
      icon: <AddIcon />,
      label: 'Add',
    },
    {
      color: 'secondary' as const,
      sx: fabStyle as SxProps,
      icon: <EditIcon />,
      label: 'Edit',
    },
    {
      color: 'inherit' as const,
      sx: { ...fabStyle, ...fabGreenStyle } as SxProps,
      icon: <UpIcon />,
      label: 'Expand',
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        width: 500,
        position: 'relative',
        minHeight: 200,
      }}
    >
      <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          aria-label="action tabs example"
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
      {fabs.map((fab, index) => (
        <Zoom
          key={fab.color}
          in={value === index}
          timeout={transitionDuration}
          style={{
            transitionDelay: `${value === index ? transitionDuration.exit : 0}ms`,
          }}
          unmountOnExit
        >
          <Fab sx={fab.sx} aria-label={fab.label} color={fab.color}>
            {fab.icon}
          </Fab>
        </Zoom>
      ))}
    </Box>
  );
}
```
:::

:::message
【この本の注釈】補足：原文では`enterDelay`を使うとありますが、v9.6.0のZoomには`enterDelay`というpropはありません。デモでは、入ってくるFabの`style`の`transitionDelay`に、出ていくトランジションの時間を設定して遅らせています（根拠：公式のこのページのデモFloatingActionButtonZoomとMUI v9.6.0のZoomの型）。
:::

# トグルボタン（Toggle Button）

トグルボタンを使うと、関係のある選択肢をまとめられます。

関係のあるトグルボタンのまとまりを目立たせるには、まとまりで1つのコンテナを共有します。`ToggleButtonGroup`は、自身に`value` propを渡されると、子のボタンの選択の状態を制御します。

:::message
【この本の注釈】このページの要点
- `ToggleButtonGroup`に`exclusive`を付けると1つだけを選ぶ形、付けないと複数を選べる形になります
- 選択の状態はグループの`value`で決まり、変更は`onChange`で受け取ります
- 少なくとも1つを選んだままにしたいときは、`onChange`の中で`null`や空の配列を無視します
- 向きは`orientation`、大きさは`size`で変えます
:::

## 1つだけを選ぶ（Exclusive selection）

1つだけを選ぶ形では、ある選択肢を選ぶと、ほかの選択肢の選択は外れます。

この例では、文字の揃え方のトグルボタンが、左揃え、中央揃え、右揃え、両端揃え（無効）の選択肢を示し、一度に選べるのは1つだけです。

注：1つだけを選ぶ形でも、どれかのボタンが必ず選ばれているとは限りません。そうしたいときは、[値が必ずある状態にする](https://mui.com/material-ui/react-toggle-button/#enforce-value-set)を見てください。

デモ「ToggleButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#exclusive-selection)）

```html-embed
<div class="mui-demo"><div role="group" class="x0" aria-label="text alignment"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x1" aria-pressed="true" aria-label="left aligned" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="centered" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="right aligned" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span><span class="Mui-disabled MuiToggleButtonGroup-grouped Mui-disabled MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x1" aria-pressed="false" aria-label="justified" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm0-4h18v-2H3zm0-4h18v-2H3zm0-4h18V7H3zm0-6v2h18V3z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{border-radius:var(--mui-shape-borderRadius)}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.x0 .MuiToggleButtonGroup-lastButton.Mui-disabled,.x0 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);border:1px solid var(--mui-palette-action-disabledBackground)}.x1.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

```tsx:ToggleButtons.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtons() {
  const [alignment, setAlignment] = React.useState<string | null>('left');

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    setAlignment(newAlignment);
  };

  return (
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
      <ToggleButton value="justify" aria-label="justified" disabled>
        <FormatAlignJustifyIcon />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
```

## 複数を選ぶ（Multiple selection）

複数を選ぶ形では、太字、斜体、下線のように論理的にまとまった選択肢から、複数を選べます。

デモ「ToggleButtonsMultiple」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#multiple-selection)）

```html-embed
<div class="mui-demo"><div role="group" class="x0" aria-label="text formatting"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x1" aria-pressed="true" aria-label="bold" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg></span><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="true" aria-label="italic" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" aria-label="underlined" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6m-7 2v2h14v-2z"></path></svg></span><span class="Mui-disabled MuiToggleButtonGroup-grouped Mui-disabled MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x1" aria-pressed="false" aria-label="color" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.56 8.94 7.62 0 6.21 1.41l2.38 2.38-5.15 5.15c-.59.59-.59 1.54 0 2.12l5.5 5.5c.29.29.68.44 1.06.44s.77-.15 1.06-.44l5.5-5.5c.59-.58.59-1.53 0-2.12M5.21 10 10 5.21 14.79 10zM19 11.5s-2 2.17-2 3.5c0 1.1.9 2 2 2s2-.9 2-2c0-1.33-2-3.5-2-3.5M2 20h20v4H2z"></path></svg><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{border-radius:var(--mui-shape-borderRadius)}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.x0 .MuiToggleButtonGroup-lastButton.Mui-disabled,.x0 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);border:1px solid var(--mui-palette-action-disabledBackground)}.x1.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

```tsx:ToggleButtonsMultiple.tsx
import * as React from 'react';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatColorFillIcon from '@mui/icons-material/FormatColorFill';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtonsMultiple() {
  const [formats, setFormats] = React.useState(() => ['bold', 'italic']);

  const handleFormat = (
    event: React.MouseEvent<HTMLElement>,
    newFormats: string[],
  ) => {
    setFormats(newFormats);
  };

  return (
    <ToggleButtonGroup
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
    </ToggleButtonGroup>
  );
}
```

## 大きさ（Size）

ボタンを大きく、または小さくするには、`size` propを使います。

デモ「ToggleButtonSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#size)）

```html-embed
<div class="mui-demo"><div class="x0"><div role="group" class="x1" aria-label="Small sizes"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x2" aria-pressed="true" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x2" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x2" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm0-4h18v-2H3zm0-4h18v-2H3zm0-4h18V7H3zm0-6v2h18V3z"></path></svg></span></div><div role="group" class="x1" aria-label="Medium sizes"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x4" aria-pressed="true" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x4" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x4" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x4" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm0-4h18v-2H3zm0-4h18v-2H3zm0-4h18V7H3zm0-6v2h18V3z"></path></svg></span></div><div role="group" class="x1" aria-label="Large sizes"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x5" aria-pressed="true" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x5" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x5" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg></span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x5" aria-pressed="false" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm0-4h18v-2H3zm0-4h18v-2H3zm0-4h18V7H3zm0-6v2h18V3z"></path></svg></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;align-items:center}.x1,.x4,.x2,.x5{display:inline-flex}.x1{border-radius:var(--mui-shape-borderRadius)}.x4,.x2,.x5{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}.x2{padding:7px;font-size:0.8125rem}.x5{padding:15px;font-size:0.9375rem}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.x1 .MuiToggleButtonGroup-firstButton,.x1 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x1 .MuiToggleButtonGroup-lastButton,.x1 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.x2.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.x4.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.x5.Mui-selected{color:var(--mui-palette-text-primary);background-color:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

```tsx
<ToggleButtonGroup size="small" {...control} aria-label="Small sizes">
  {children}
</ToggleButtonGroup>
<ToggleButtonGroup {...control} aria-label="Medium sizes">
  {children}
</ToggleButtonGroup>
<ToggleButtonGroup size="large" {...control} aria-label="Large sizes">
  {children}
</ToggleButtonGroup>
```

:::details ToggleButtonSizes.tsx（コードの全体、54行）
```tsx:ToggleButtonSizes.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtonSizes() {
  const [alignment, setAlignment] = React.useState('left');

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  const children = [
    <ToggleButton value="left" key="left">
      <FormatAlignLeftIcon />
    </ToggleButton>,
    <ToggleButton value="center" key="center">
      <FormatAlignCenterIcon />
    </ToggleButton>,
    <ToggleButton value="right" key="right">
      <FormatAlignRightIcon />
    </ToggleButton>,
    <ToggleButton value="justify" key="justify">
      <FormatAlignJustifyIcon />
    </ToggleButton>,
  ];

  const control = {
    value: alignment,
    onChange: handleChange,
    exclusive: true,
  };

  return (
    <Stack spacing={2} sx={{ alignItems: 'center' }}>
      <ToggleButtonGroup size="small" {...control} aria-label="Small sizes">
        {children}
      </ToggleButtonGroup>
      <ToggleButtonGroup {...control} aria-label="Medium sizes">
        {children}
      </ToggleButtonGroup>
      <ToggleButtonGroup size="large" {...control} aria-label="Large sizes">
        {children}
      </ToggleButtonGroup>
    </Stack>
  );
}
```
:::

## 色（Color）

デモ「ColorToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#color)）

```html-embed
<div class="mui-demo"><div role="group" class="x0" aria-label="Platform"><span class="MuiToggleButtonGroup-grouped Mui-selected MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton x1" aria-pressed="true" role="button" style="text-align: center;">Web</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton x1" aria-pressed="false" role="button" style="text-align: center;">Android</span><span class="MuiToggleButtonGroup-grouped MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton x1" aria-pressed="false" role="button" style="text-align: center;">iOS</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{border-radius:var(--mui-shape-borderRadius)}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--mui-shape-borderRadius);padding:11px;border:1px solid var(--mui-palette-divider);color:var(--mui-palette-action-active)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.x0 .MuiToggleButtonGroup-firstButton,.x0 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x0 .MuiToggleButtonGroup-lastButton,.x0 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.x1.Mui-selected{color:var(--mui-palette-primary-main);background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

```tsx
<ToggleButtonGroup
  color="primary"
  value={alignment}
  exclusive
  onChange={handleChange}
  aria-label="Platform"
>
  <ToggleButton value="web">Web</ToggleButton>
  <ToggleButton value="android">Android</ToggleButton>
  <ToggleButton value="ios">iOS</ToggleButton>
</ToggleButtonGroup>
```

:::details ColorToggleButton.tsx（コードの全体、28行）
```tsx:ColorToggleButton.tsx
import * as React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ColorToggleButton() {
  const [alignment, setAlignment] = React.useState('web');

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <ToggleButtonGroup
      color="primary"
      value={alignment}
      exclusive
      onChange={handleChange}
      aria-label="Platform"
    >
      <ToggleButton value="web">Web</ToggleButton>
      <ToggleButton value="android">Android</ToggleButton>
      <ToggleButton value="ios">iOS</ToggleButton>
    </ToggleButtonGroup>
  );
}
```
:::
