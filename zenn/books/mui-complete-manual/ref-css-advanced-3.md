---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（3/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「FocusVisibleInsetOverrides」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#customizing-the-inner-focus-indicator)）

```html-embed
<div class="mui-demo"><div class="x1"><p class="MuiTypography-root x2">Click <strong>Reset focus</strong> in the toolbar below the demo, then press <kbd>Tab</kbd> to move focus.</p><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x4"><div class="x5" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Settings sections" role="tablist" class="x6"><span class="Mui-selected x7" role="tab" aria-selected="true">Account</span><span class="x7" role="tab" aria-selected="false">Notifications</span></div><span class="x8" style="left: 0px; width: 104.031px;"></span></div></div><hr class="x9"><nav class="xa" aria-label="Account settings"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Profile</span></div></div><div class="Mui-selected xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2m-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2m3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Security</span></div></div><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2m0 14H4v-6h16zm0-10H4V6h16z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Billing</span></div></div></nav><hr class="x9"><div class="xg"><span class="x0" role="button" style="text-align: center;">Save</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x6,.x1,.xg{display:flex}.x1{flex-direction:column;width:100%;align-items:center}.xg{align-items:center;padding:8px;justify-content:flex-end}.x2,.xf,.x9{margin:0}.x2,.xf{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xf{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x9{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x3{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden;width:100%;max-width:360px}.x4{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x5{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x7,.xb{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.xb{display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x8{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}.xa{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.xc{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.xd{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xe{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x7.Mui-selected{color:var(--mui-palette-primary-main)}.xb.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.MuiTypography-root:where(.xe .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xe .MuiListItemText-secondary){display:block}.xg>:not(style)~:not(style){margin-left:8px}</style>
```

:::details FocusVisibleInsetOverrides.tsx（コード、100行）
```tsx:FocusVisibleInsetOverrides.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import CreditCardIcon from '@mui/icons-material/CreditCard';

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-mui-color-scheme' },
  focusVisible: {
    outlineWidth: 2,
    outlineOffset: 1,
    boxShadow: '0 0 0 1px var(--mui-palette-background-paper)',
    insetOverrides: {
      boxShadow: 'inset 0 0 0 3px var(--mui-palette-background-paper)',
    },
  },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleInsetOverrides() {
  const [tab, setTab] = React.useState(0);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };
  const handleListItemClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Click <strong>Reset focus</strong> in the toolbar below the demo, then
          press <kbd>Tab</kbd> to move focus.
        </Typography>
        <Card sx={{ width: '100%', maxWidth: 360 }}>
          <Tabs
            value={tab}
            onChange={handleTabChange}
            aria-label="Settings sections"
          >
            <Tab label="Account" />
            <Tab label="Notifications" />
          </Tabs>
          <Divider />
          <List component="nav" aria-label="Account settings">
            <ListItemButton
              selected={selectedIndex === 0}
              onClick={(event) => handleListItemClick(event, 0)}
            >
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
            <ListItemButton
              selected={selectedIndex === 1}
              onClick={(event) => handleListItemClick(event, 1)}
            >
              <ListItemIcon>
                <LockIcon />
              </ListItemIcon>
              <ListItemText primary="Security" />
            </ListItemButton>
            <ListItemButton
              selected={selectedIndex === 2}
              onClick={(event) => handleListItemClick(event, 2)}
            >
              <ListItemIcon>
                <CreditCardIcon />
              </ListItemIcon>
              <ListItemText primary="Billing" />
            </ListItemButton>
          </List>
          <Divider />
          <CardActions sx={{ justifyContent: 'flex-end' }}>
            <Button variant="contained">Save</Button>
          </CardActions>
        </Card>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

`insetOverrides`が無い場合、内側にフォーカスの表示を描くコンポーネントは`outlineOffset: -outlineWidth`を使うので、outlineは縁のすぐ内側に描かれます。また、`boxShadow`を内側に向けて描きます。`outlineWidth`がキーワード（`thin`、`medium`、`thick`）の場合は、代わりに`outlineOffset`を負の値にしたものを使います。

これらのコンポーネントは、自分のフォーカスのセレクターで表示全体を設定するので、ほかのコンポーネントのスタイルの上書きでは変わりません。たとえば、`MuiButtonBase`の上書きは`MenuItem`に届かず、`MuiIconButton`の上書きは`TablePagination`の操作ボタンに届きません。これらの表示を変えるには、`insetOverrides`か、それぞれのコンポーネントのスタイルの上書きを使います。

:::message
`Tab`は、縁から少なくとも6px内側にoutlineを描くので、幅4pxまでのoutlineは選択中のタブのインジケーターと重なりません。動くのはoutlineだけです。`insetOverrides`で指定した内側のbox-shadowは縁にとどまるので、`Tab`ではoutlineの外側に来ます。`Tab`に別の表示を描くには、[コンポーネントの表示を選ぶ](#%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%82%92%E9%81%B8%E3%81%B6%EF%BC%88choosing-the-indicator-of-a-component%EF%BC%89)で説明するように、`MuiTab`のスタイルの上書きで`theme.applyFocusVisible()`を使います。
:::

### コンポーネントの表示を選ぶ（Choosing the indicator of a component）

各コンポーネントは、ふつう置かれる場所に合わせて、表示を縁の外側か内側にすでに描いています。コンポーネントをそれとは違う場所に置くときは、そのフォーカスのセレクターで`theme.applyFocusVisible('outset')`か`theme.applyFocusVisible('inset')`を使い、もう一方の表示を描きます。`'outset'`は`theme.focusVisible`を返し、`'inset'`はそれに`insetOverrides`をマージしたものを返します。`theme.applyFocusVisible()`のように、テーマのメソッドとして呼び出してください。分割代入で取り出したメソッドは動きません。

たとえば、パディングのあるメニューには、`MenuItem`の表示を外側に描く余地があります。

デモ「FocusVisibleOffset」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#choosing-the-indicator-of-a-component)）

```html-embed
<div class="mui-demo"><div class="x0" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><ul class="x1" role="menu" tabindex="-1"><li class="x2" tabindex="0" role="menuitem">Profile</li><li class="x2" tabindex="-1" role="menuitem">My account</li><li class="x2" tabindex="-1" role="menuitem">Logout</li></ul></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:220px}.x1{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;display:flex;flex-direction:column;gap:4px;padding:4px}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;border-radius:4px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x2{min-height:auto}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Paper sx={{ width: 220 }}>
    <MenuList
      sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, p: 0.5 }}
    >
      <MenuItem>Profile</MenuItem>
      <MenuItem>My account</MenuItem>
      <MenuItem>Logout</MenuItem>
    </MenuList>
  </Paper>
</ThemeProvider>
```

:::details FocusVisibleOffset.tsx（コードの全体、37行）
```tsx:FocusVisibleOffset.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          '&.Mui-focusVisible': theme.applyFocusVisible('outset'),
          borderRadius: theme.shape.borderRadius,
        }),
      },
    },
  },
});

export default function FocusVisibleOffset() {
  return (
    <ThemeProvider theme={theme}>
      <Paper sx={{ width: 220 }}>
        <MenuList
          sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, p: 0.5 }}
        >
          <MenuItem>Profile</MenuItem>
          <MenuItem>My account</MenuItem>
          <MenuItem>Logout</MenuItem>
        </MenuList>
      </Paper>
    </ThemeProvider>
  );
}
```
:::

同じメソッドで、切り取るコンテナーの中にある独自のコンポーネントに、内側の表示を描けます。

```js
const Item = styled('div')(({ theme }) => ({
  '&:focus-visible': theme.applyFocusVisible('inset'),
}));
```

`'outset'`が置き換えるのは、`theme.focusVisible`が設定するプロパティだけです。`insetOverrides`が`borderRadius`のような別のプロパティを設定している場合は、同じ上書きの中でその外側用の値を設定してください。

:::message alert
表示を外側に動かすのは、コンテナーにその余地がある場合だけにしてください。余地が無いと、コンテナーが表示を切り取るか、表示が隣の要素と重なります。
:::

## フォーカスの表示のすべてのデモ（Full focus visible demo）

`focusVisible`を有効にしたときにフォーカスの表示を描くコンポーネントのすべてです。キーボード（`Tab`と矢印キー）でフォーカスを動かすと、輪が現れます。

デモ「FullFocusVisibleDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#full-focus-visible-demo)）
