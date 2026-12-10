---
title: "部品：Drawer（3/4）幅の狭いバリアントのドロワー（Mini variant drawer）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Drawer](https://mui.com/material-ui/react-drawer/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 幅の狭いバリアントのドロワー（Mini variant drawer）

この変形では、持続的なナビゲーションのドロワーの幅が変わります。普段の状態は、内容と同じエレベーションにある幅の狭いドロワーで、アプリバーの下に隠れる形で切られます。広げると、通常の持続的なナビゲーションのドロワーとして表示されます。

幅の狭いバリアントは、内容と並べて項目を素早く選べる必要がある、アプリの区画に勧めます。

デモ「MiniDrawer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-drawer/#mini-variant-drawer)）

```html-embed
<div class="mui-demo"><div class="x3"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x4"><span class="x1" aria-label="open drawer" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></span><div class="MuiTypography-root x6">Mini variant drawer</div></div></header><div class="x7"><div class="MuiDrawer-paper x8" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x9"><span class="x2" aria-label="close drawer" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></div><hr class="xa"><ul class="xb"><li class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xf"><span class="MuiTypography-root MuiListItemText-primary xg">Inbox</span></div></div></li><li class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xf"><span class="MuiTypography-root MuiListItemText-primary xg">Starred</span></div></div></li><li class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xf"><span class="MuiTypography-root MuiListItemText-primary xg">Send email</span></div></div></li><li class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xf"><span class="MuiTypography-root MuiListItemText-primary xg">Drafts</span></div></div></li></ul><hr class="xa"><ul class="xb"><li class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xf"><span class="MuiTypography-root MuiListItemText-primary xg">All mail</span></div></div></li><li class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xf"><span class="MuiTypography-root MuiListItemText-primary xg">Trash</span></div></div></li><li class="xc"><div class="xd" tabindex="0" role="button"><div class="xe"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xf"><span class="MuiTypography-root MuiListItemText-primary xg">Spam</span></div></div></li></ul></div></div><main class="xh"><div class="x9"></div><p class="MuiTypography-root xi">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus. Convallis convallis tellus id interdum velit laoreet id donec ultrices. Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl suscipit adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra nibh cras. Metus vulputate eu scelerisque felis imperdiet proin fermentum leo. Mauris commodo quis imperdiet massa tincidunt. Cras tincidunt lobortis feugiat vivamus at augue. At augue eget arcu dictum varius duis at consectetur lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa sapien faucibus et molestie ac.</p><p class="MuiTypography-root xi">Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla posuere sollicitudin aliquam ultrices sagittis orci a.</p></main></div></div><style>:root{--mui-spacing:8px;--mui-shadows-0:none;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-zIndex-drawer:1200}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-0:none;--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:fixed;top:0px;left:auto;right:0px;background-color:var(--AppBar-background);color:var(--AppBar-color);z-index:1201}.x1,.x2,.xd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x1,.x2{border:0px}.x1{margin-top:0px;margin-bottom:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;margin-left:-12px;color:inherit;margin-right:calc(5 * var(--mui-spacing))}.x2{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.xd{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;min-height:48px;padding-left:calc(2.5 * var(--mui-spacing));padding-right:calc(2.5 * var(--mui-spacing));justify-content:center}.mui-demo{justify-content:center;padding:24px;display:flex}.x3,.x9,.xc{display:flex}.x9{align-items:center;justify-content:flex-end;padding:0px var(--mui-spacing);min-height:56px}.xc{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;display:block}.x4{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x6,.xg,.xi,.xa{margin:0}.x6,.xg,.xi{font-family:"Roboto","Helvetica","Arial",sans-serif}.x6{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.xg,.xi{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xi{margin-bottom:calc(2 * var(--mui-spacing))}.xa{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x7{flex:0 0 auto;width:240px;flex-shrink:0;white-space:nowrap;box-sizing:border-box;overflow-x:hidden;width:calc(calc(7 * var(--mui-spacing)) + 1px)}.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow-y:auto;display:flex;flex-direction:column;height:100%;flex:1 0 auto;z-index:var(--mui-zIndex-drawer);-webkit-overflow-scrolling:touch;position:fixed;top:0;left:0;border-right:1px solid var(--mui-palette-divider)}.xb{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.xe{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex;min-width:0;justify-content:center;margin-right:auto}.xf{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;opacity:0}.xh{flex-grow:1;padding:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x4{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x4{min-height:48px}}}@media (min-width:600px){.x4{min-height:64px}}@media (min-width:600px){.x7{width:calc(calc(8 * var(--mui-spacing)) + 1px)}}.x7 .MuiDrawer-paper{overflow-x:hidden;width:calc(calc(7 * var(--mui-spacing)) + 1px)}@media (min-width:600px){.x7 .MuiDrawer-paper{width:calc(calc(8 * var(--mui-spacing)) + 1px)}}@media (min-width:0px){@media (orientation: landscape){.x9{min-height:48px}}}@media (min-width:600px){.x9{min-height:64px}}.MuiTypography-root:where(.xf .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xf .MuiListItemText-secondary){display:block}</style>
```

コードは287行あるので載せていません。[MiniDrawer.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/drawers/MiniDrawer.tsx)

## 常設のドロワー（Permanent drawer）

常設のナビゲーションのドロワーは常に表示され、左の端に固定されます。エレベーションは内容か背景と同じです。閉じることはできません。

常設のナビゲーションのドロワーは、デスクトップで既定として勧める形です。

### 高さいっぱいのナビゲーション（Full-height navigation）

左から右への階層を使う、情報を読むことが中心のアプリに向いています。

デモ「PermanentDrawerLeft」（[公式サイトで動きを見る](https://mui.com/material-ui/react-drawer/#full-height-navigation)）

```html-embed
<div class="mui-demo"><div class="x1"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x2"><div class="MuiTypography-root x3">Permanent drawer</div></div></header><div class="x4"><div class="MuiDrawer-paper x5" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x2"></div><hr class="x6"><ul class="x7"><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Inbox</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Starred</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Send email</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Drafts</span></div></div></li></ul><hr class="x6"><ul class="x7"><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">All mail</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Trash</span></div></div></li><li class="x8"><div class="x9" tabindex="0" role="button"><div class="xa"><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Spam</span></div></div></li></ul></div></div><main class="xe"><div class="x2"></div><p class="MuiTypography-root xf">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus. Convallis convallis tellus id interdum velit laoreet id donec ultrices. Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl suscipit adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra nibh cras. Metus vulputate eu scelerisque felis imperdiet proin fermentum leo. Mauris commodo quis imperdiet massa tincidunt. Cras tincidunt lobortis feugiat vivamus at augue. At augue eget arcu dictum varius duis at consectetur lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa sapien faucibus et molestie ac.</p><p class="MuiTypography-root xf">Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla posuere sollicitudin aliquam ultrices sagittis orci a.</p></main></div></div><style>:root{--mui-spacing:8px;--mui-shadows-0:none;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-zIndex-appBar:1100;--mui-zIndex-drawer:1200}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-0:none;--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;box-sizing:border-box;flex-shrink:0;position:fixed;z-index:var(--mui-zIndex-appBar);top:0px;left:auto;right:0px;background-color:var(--AppBar-background);color:var(--AppBar-color);width:calc(100% - 240px);margin-left:240px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x8{display:flex}.x8{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x2{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}.x3,.xd,.xf,.x6{margin:0}.x3,.xd,.xf{font-family:"Roboto","Helvetica","Arial",sans-serif}.x3{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.xd,.xf{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xf{margin-bottom:calc(2 * var(--mui-spacing))}.x6{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x4{flex:0 0 auto;width:240px;flex-shrink:0}.x5{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow-y:auto;display:flex;flex-direction:column;height:100%;flex:1 0 auto;z-index:var(--mui-zIndex-drawer);-webkit-overflow-scrolling:touch;position:fixed;top:0;left:0;border-right:1px solid var(--mui-palette-divider)}.x7{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.xa{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xc{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.xe{flex-grow:1;background-color:var(--mui-palette-background-default);padding:calc(3 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x2{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x2{min-height:48px}}}@media (min-width:600px){.x2{min-height:64px}}.x4 .MuiDrawer-paper{width:240px;box-sizing:border-box}.MuiTypography-root:where(.xc .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xc .MuiListItemText-secondary){display:block}</style>
```

:::details PermanentDrawerLeft.tsx（コード、107行）
```tsx:PermanentDrawerLeft.tsx
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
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

export default function PermanentDrawerLeft() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Permanent drawer
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar />
        <Divider />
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
      </Drawer>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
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

デモ「PermanentDrawerRight」（[公式サイトで動きを見る](https://mui.com/material-ui/react-drawer/#full-height-navigation)）

```html-embed
<div class="mui-demo"><div class="x1"><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x2"><div class="MuiTypography-root x3">Permanent drawer</div></div></header><main class="x4"><div class="x2"></div><p class="MuiTypography-root x5">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus. Convallis convallis tellus id interdum velit laoreet id donec ultrices. Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl suscipit adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra nibh cras. Metus vulputate eu scelerisque felis imperdiet proin fermentum leo. Mauris commodo quis imperdiet massa tincidunt. Cras tincidunt lobortis feugiat vivamus at augue. At augue eget arcu dictum varius duis at consectetur lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa sapien faucibus et molestie ac.</p><p class="MuiTypography-root x5">Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla posuere sollicitudin aliquam ultrices sagittis orci a.</p></main><div class="x6"><div class="MuiDrawer-paper x7" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x2"></div><hr class="x8"><ul class="x9"><li class="xa"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Inbox</span></div></div></li><li class="xa"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Starred</span></div></div></li><li class="xa"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Send email</span></div></div></li><li class="xa"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Drafts</span></div></div></li></ul><hr class="x8"><ul class="x9"><li class="xa"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">All mail</span></div></div></li><li class="xa"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Trash</span></div></div></li><li class="xa"><div class="xb" tabindex="0" role="button"><div class="xc"><svg class="xd" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.9-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19zm-3-5h-2V7h-4v3H8l4 4z"></path></svg></div><div class="xe"><span class="MuiTypography-root MuiListItemText-primary xf">Spam</span></div></div></li></ul></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-0:none;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-zIndex-appBar:1100;--mui-zIndex-drawer:1200}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-0:none;--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;box-sizing:border-box;flex-shrink:0;position:fixed;z-index:var(--mui-zIndex-appBar);top:0px;left:auto;right:0px;background-color:var(--AppBar-background);color:var(--AppBar-color);width:calc(100% - 240px);margin-right:240px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.xa{display:flex}.xa{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x2{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}.x3,.xf,.x5,.x8{margin:0}.x3,.xf,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif}.x3{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.xf,.x5{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{margin-bottom:calc(2 * var(--mui-spacing))}.x8{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x4{flex-grow:1;background-color:var(--mui-palette-background-default);padding:calc(3 * var(--mui-spacing))}.x6{flex:0 0 auto;width:240px;flex-shrink:0}.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow-y:auto;display:flex;flex-direction:column;height:100%;flex:1 0 auto;z-index:var(--mui-zIndex-drawer);-webkit-overflow-scrolling:touch;position:fixed;top:0;right:0;border-left:1px solid var(--mui-palette-divider)}.x9{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.xb{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.xc{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.xd{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xe{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x2{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x2{min-height:48px}}}@media (min-width:600px){.x2{min-height:64px}}.x6 .MuiDrawer-paper{width:240px;box-sizing:border-box}.MuiTypography-root:where(.xe .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xe .MuiListItemText-secondary){display:block}</style>
```

:::details PermanentDrawerRight.tsx（コード、107行）
```tsx:PermanentDrawerRight.tsx
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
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

export default function PermanentDrawerRight() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, mr: `${drawerWidth}px` }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Permanent drawer
          </Typography>
        </Toolbar>
      </AppBar>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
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
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="right"
      >
        <Toolbar />
        <Divider />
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
      </Drawer>
    </Box>
  );
}
```
:::
