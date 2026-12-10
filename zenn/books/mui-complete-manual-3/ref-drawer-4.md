---
title: "部品：Drawer（4/4）アプリバーの下に切られる形（Clipped under the app bar）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Drawer API](https://mui.com/material-ui/api/drawer/)
- [SwipeableDrawer API](https://mui.com/material-ui/api/swipeable-drawer/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### アプリバーの下に切られる形（Clipped under the app bar）

画面全体の釣り合いが必要な、作業の効率が中心のアプリに向いています。

このデモでは、Drawerの内容の先頭に空の`Toolbar`をレンダーして、Drawerを固定したApp Barの下に置いています。この余白はApp Barと同じ高さなので、ナビゲーションの項目がApp Barに覆われません。

デモ「ClippedDrawer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-drawer/#clipped-under-the-app-bar)）

```html-embed
<div class="mui-demo"><div class="x1"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x2"><div class="MuiTypography-root x3">Clipped drawer</div></div></header><div class="x4"><div class="MuiDrawer-paper x5" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x2"></div><div class="x6"><ul class="x7"><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Inbox</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Starred</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Send email</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Drafts</span></div></div></li></ul><hr class="xe"><ul class="x7"><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">All mail</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Trash</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Spam</span></div></div></li></ul></div></div></div><main class="xf"><div class="x2"></div><p class="MuiTypography-root xg">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus. Convallis convallis tellus id interdum velit laoreet id donec ultrices. Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl suscipit adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra nibh cras. Metus vulputate eu scelerisque felis imperdiet proin fermentum leo. Mauris commodo quis imperdiet massa tincidunt. Cras tincidunt lobortis feugiat vivamus at augue. At augue eget arcu dictum varius duis at consectetur lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa sapien faucibus et molestie ac.</p><p class="MuiTypography-root xg">Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla posuere sollicitudin aliquam ultrices sagittis orci a.</p></main></div></div><style>:root{--mui-spacing:8px;--mui-shadows-0:none;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-zIndex-drawer:1200}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-0:none;--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:fixed;top:0px;left:auto;right:0px;background-color:var(--AppBar-background);color:var(--AppBar-color);z-index:1201}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x8{display:flex}.x8{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x2{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}.x3,.xd,.xg,.xe{margin:0}.x3,.xd,.xg{font-family:"Roboto","Helvetica","Arial",sans-serif}.x3{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.xd,.xg{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xg{margin-bottom:calc(2 * var(--mui-spacing))}.xe{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x4{flex:0 0 auto;width:240px;flex-shrink:0}.x5{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow-y:auto;display:flex;flex-direction:column;height:100%;flex:1 0 auto;z-index:var(--mui-zIndex-drawer);-webkit-overflow-scrolling:touch;position:fixed;top:0;left:0;border-right:1px solid var(--mui-palette-divider)}.x6{overflow:auto}.x7{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.xa{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xc{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.xf{flex-grow:1;padding:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x2{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x2{min-height:48px}}}@media (min-width:600px){.x2{min-height:64px}}.x4 .MuiDrawer-paper{width:240px;box-sizing:border-box}.MuiTypography-root:where(.xc .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xc .MuiListItemText-secondary){display:block}</style>
```

:::details ClippedDrawer.tsx（コード、98行）
```tsx:ClippedDrawer.tsx
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';

const drawerWidth = 240;

export default function ClippedDrawer() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Clipped drawer
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
              <ListItem key={text} disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <List>
            {['All mail', 'Trash', 'Spam'].map((text, index) => (
              <ListItem key={text} disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Typography sx={{ marginBottom: 2 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non
          enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus
          imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus.
          Convallis convallis tellus id interdum velit laoreet id donec ultrices.
          Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl suscipit
          adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra
          nibh cras. Metus vulputate eu scelerisque felis imperdiet proin fermentum
          leo. Mauris commodo quis imperdiet massa tincidunt. Cras tincidunt lobortis
          feugiat vivamus at augue. At augue eget arcu dictum varius duis at
          consectetur lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa
          sapien faucibus et molestie ac.
        </Typography>
        <Typography sx={{ marginBottom: 2 }}>
          Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper
          eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim
          neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
          tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
          sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi
          tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit
          gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem
          et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis
          tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis
          eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla
          posuere sollicitudin aliquam ultrices sagittis orci a.
        </Typography>
      </Box>
    </Box>
  );
}
```
:::

# APIリファレンス

## Drawer API

ReactのDrawerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Drawer](https://mui.com/material-ui/react-drawer/)

### インポート（Import）
```jsx
import Drawer from '@mui/material/Drawer';
// or
import { Drawer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`variant="temporary"`が設定されているときは、[Modal](https://mui.com/material-ui/api/modal/)コンポーネントのpropsを使えます。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| anchor | 'bottom'\| 'left'\| 'right'\| 'top' | 'left' | ドロワーが現れる側です。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| elevation | integer | 16 | ドロワーのエレベーションです。 |
| hideBackdrop | bool | false | trueの場合、背景（backdrop）をレンダーしません。 |
| ModalProps | object | {} | [Modal](https://mui.com/material-ui/api/modal/)要素に適用されるpropsです。 |
| onClose | func | \- | コンポーネントが閉じることを要求したときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を制御できます。シグネチャ:function(event: object, reason: string) => void。event：コールバックのイベントの発生元です。reason："escapeKeyDown"、"backdropClick"のいずれかです。 |
| open | bool | false | trueの場合、コンポーネントが表示されます。 |
| slotProps | { backdrop?: func\| object, docked?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, docked?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |
| variant | 'permanent'\| 'persistent'\| 'temporary' | 'temporary' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiDrawer`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiDrawer-root | Modal | variantがtemporaryのときに、ルートに使うコンポーネントです。 |
| backdrop |  | Backdrop | Modalの背景（backdrop）に使うコンポーネントです。 |
| docked | .MuiDrawer-docked | div | variantがpermanentまたはpersistentのときに、ルート要素に使うコンポーネントです。 |
| paper | .MuiDrawer-paper | Paper | paperに使うコンポーネントです。 |
| transition |  | Slide | トランジションに使うコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDrawer-anchorBottom | anchorBottom | anchor="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorLeft | anchorLeft | anchor="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorRight | anchorRight | anchor="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorTop | anchorTop | anchor="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-modal | modal | Modalコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Drawer/Drawer.js)を見ることを検討してください。

## SwipeableDrawer API

ReactのSwipeableDrawerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Drawer](https://mui.com/material-ui/react-drawer/)

### インポート（Import）
```jsx
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
// or
import { SwipeableDrawer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Drawer](#drawer-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| onClose\* | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent<{}> \| Event) => voidevent: コールバックの元になったイベントです。 |
| onOpen\* | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent<{}> \| Event) => voidevent: コールバックの元になったイベントです。 |
| allowSwipeInChildren | func\| bool | false | trueにすると、ドロワーの子要素の上でスワイプを始めても、スワイプのイベントでドロワーが開きます。ドロワーが一部だけ見えている場面で役立ちます。どの子要素の上からドラッグしてドロワーを開けるかを決めるコールバックを渡して、さらに細かく決めることもできます（たとえば、スライダーのようにタッチの移動のイベントを扱うほかの要素を除くため）。 |
| children | node | \- | コンポーネントの中身です。 |
| disableBackdropTransition | bool | false | 背景（backdrop）のトランジションを無効にします。性能の低い端末でFPSが上がることがあります。 |
| disableDiscovery | bool | false | trueの場合、ドロワーの端の近くで画面に触れても、ドロワーが少しだけ出てくる動きをしません。この動きは、スワイプの操作に偶然気づいてもらうためのものです。 |
| disableSwipeToOpen | bool\| typeof navigator !== 'undefined' && /iPad\|iPhone | iPod/.test(navigator.userAgent) | trueの場合、スワイプで開く操作を無効にします。スワイプでページの移動が起きるブラウザで役立ちます。iOSのブラウザでは、既定でスワイプで開く操作が無効です。 |
| hysteresis | number | 0.52 | ドロワーの状態を切り替えるのに、どこまで開く、または閉じる必要があるかを決めます。ドロワーの幅に対する割合（0〜1）で指定します。 |
| minFlingVelocity | number | 450 | ヒステリシスに達していなくても、どの（平均の）速度からスワイプを完了とみなすかを定めます。目安は250〜1000px/sです。 |
| open | bool | false | trueの場合、コンポーネントが表示されます。 |
| slotProps | { backdrop?: func\| object, docked?: func\| object, paper?: func\| object, root?: func\| object, swipeArea?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, docked?: elementType, paper?: elementType, root?: elementType, swipeArea?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| swipeAreaWidth | number | 20 | ドロワーをスワイプで開ける、左端（または右端）の領域の幅（px）です。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SwipeableDrawerでも[Drawer](#drawer-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| swipeArea |  | div | swipeAreaスロットに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDrawer-anchorBottom | anchorBottom | anchor="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorLeft | anchorLeft | anchor="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorRight | anchorRight | anchor="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorTop | anchorTop | anchor="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-docked | docked | variant="permanent or persistent"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-modal | modal | Modalコンポーネントに適用されるスタイルです。 |
| .MuiDrawer-paper | paper | Paperコンポーネントに適用されるスタイルです。 |
| .MuiDrawer-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SwipeableDrawer/SwipeableDrawer.js)を見ることを検討してください。
