---
title: "部品：Avatar・Badge・Chip・Divider（3/6）表示（Visibility）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので6章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Badge](https://mui.com/material-ui/react-badge/)
- [Chip](https://mui.com/material-ui/react-chip/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### 表示（Visibility）

バッジを表示するかどうかは、`invisible` propで制御します。

デモ「BadgeVisibility」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#visibility)）

```html-embed
<div class="mui-demo"><div class="x1"><span class="x0" aria-label="open inbox, 4 unread messages" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">4</span></span></span><label class="x5"><span class="x6"><span class="Mui-checked Mui-checked Mui-checked x7"><input role="switch" class="MuiSwitch-input x8" type="checkbox" checked="" style=""><span class="x9"></span></span><span class="MuiSwitch-track xa"></span></span><span class="xb">Show unread count</span></label></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.x0,.x7,.x5,.x6{display:inline-flex}.x0,.x7,.x5{align-items:center}.x0,.x7{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x0{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.x7{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x5{vertical-align:middle;margin-left:-11px;margin-right:16px}.x6{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4{display:flex;flex-direction:row}.x1{align-items:center}.x4{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:var(--mui-palette-secondary-main);color:var(--mui-palette-secondary-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x2{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x9{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xa{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.xb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-left:calc(3 * var(--mui-spacing))}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}.x7.Mui-checked{transform:translateX(20px)}.x7.Mui-checked+.MuiSwitch-track{opacity:0.5}.x7 .MuiSwitch-input{left:-100%;width:300%}.x7.Mui-checked{color:var(--mui-palette-primary-main)}.x7.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.xa{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:BadgeVisibility.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import MailIcon from '@mui/icons-material/Mail';

const unreadMessagesCount = 4;

export default function BadgeVisibility() {
  const [invisible, setInvisible] = React.useState(false);

  const handleBadgeVisibility = () => {
    setInvisible((previousInvisible) => !previousInvisible);
  };

  return (
    <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
      <IconButton
        aria-label={
          invisible
            ? 'open inbox'
            : `open inbox, ${unreadMessagesCount} unread messages`
        }
      >
        <Badge
          color="secondary"
          badgeContent={unreadMessagesCount}
          invisible={invisible}
        >
          <MailIcon />
        </Badge>
      </IconButton>
      <FormControlLabel
        control={<Switch checked={!invisible} onChange={handleBadgeVisibility} />}
        label="Show unread count"
      />
    </Stack>
  );
}
```

`badgeContent`が0のとき、バッジは自動で隠れます。インターフェースにとって0に意味があるときは、`showZero` propでこの動作を上書きします。

デモ「ShowZeroBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#visibility)）

```html-embed
<div class="mui-demo"><div class="x1"><span class="x0" aria-label="show no unread messages" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="MuiBadge-invisible x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;"></span></span></span><span class="x0" aria-label="show 0 unread messages" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="x5" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">0</span></span></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4,.x5{display:flex;flex-direction:row}.x4,.x5{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:var(--mui-palette-secondary-main);color:var(--mui-palette-secondary-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x2{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}.x4.MuiBadge-invisible{transform:scale(0) translate(var(--Badge-translate))}@media (forced-colors: active){.x5{border:1px solid ButtonBorder}}.x5.MuiBadge-invisible{transform:scale(0) translate(var(--Badge-translate))}</style>
```

```tsx
<IconButton aria-label="show no unread messages">
  <Badge color="secondary" badgeContent={0}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 0 unread messages">
  <Badge color="secondary" badgeContent={0} showZero>
    <MailIcon />
  </Badge>
</IconButton>
```

:::details ShowZeroBadge.tsx（コードの全体、21行）
```tsx:ShowZeroBadge.tsx
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function ShowZeroBadge() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show no unread messages">
        <Badge color="secondary" badgeContent={0}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 0 unread messages">
        <Badge color="secondary" badgeContent={0} showZero>
          <MailIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

### 最大値（Maximum value）

大きな数値に上限を設けるには、`max` propを使います。

デモ「BadgeMax」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#maximum-value)）

```html-embed
<div class="mui-demo"><div class="x1"><span class="x0" aria-label="show 99 unread messages" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">99</span></span></span><span class="x0" aria-label="show more than 99 unread messages" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">99+</span></span></span><span class="x0" aria-label="show more than 999 unread messages" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">999+</span></span></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4{display:flex;flex-direction:row}.x4{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:var(--mui-palette-secondary-main);color:var(--mui-palette-secondary-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x2{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}</style>
```

```tsx
<IconButton aria-label="show 99 unread messages">
  <Badge color="secondary" badgeContent={99}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show more than 99 unread messages">
  <Badge color="secondary" badgeContent={100}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show more than 999 unread messages">
  <Badge color="secondary" badgeContent={1000} max={999}>
    <MailIcon />
  </Badge>
</IconButton>
```

:::details BadgeMax.tsx（コードの全体、26行）
```tsx:BadgeMax.tsx
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function BadgeMax() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show 99 unread messages">
        <Badge color="secondary" badgeContent={99}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show more than 99 unread messages">
        <Badge color="secondary" badgeContent={100}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show more than 999 unread messages">
        <Badge color="secondary" badgeContent={1000} max={999}>
          <MailIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

:::message
【この本の注釈】補足：`max`の既定値は`99`で、これを超える数値は「99+」のように表示します（根拠：MUI v9.6.0のBadgeの型）。
:::

## カスタマイズ（Customization）

### 色（Color）

`color` propを使うと、テーマのパレットの色をバッジに当てられます。

デモ「ColorBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#color)）

```html-embed
<div class="mui-demo"><div class="x1"><span class="x0" aria-label="show 8 shared files" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2m0 12H4V8h16z"></path></svg><span aria-hidden="true" class="x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">8</span></span></span><span class="x0" aria-label="show 2 confirmed events" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 16H5V10h14zM9 14H7v-2h2zm4 0h-2v-2h2zm4 0h-2v-2h2zm-8 4H7v-2h2zm4 0h-2v-2h2zm4 0h-2v-2h2z"></path></svg><span aria-hidden="true" class="x5" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">2</span></span></span><span class="x0" aria-label="show 1 critical alert" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99 19.53 19H4.47zM12 2 1 21h22zm1 14h-2v2h2zm0-6h-2v4h2z"></path></svg><span aria-hidden="true" class="x6" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">1</span></span></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-error-contrastText:#fff;--mui-palette-success-main:#2e7d32;--mui-palette-success-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-error-main:#f44336;--mui-palette-error-contrastText:#fff;--mui-palette-success-main:#66bb6a;--mui-palette-success-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4,.x5,.x6{display:flex;flex-direction:row}.x4,.x5,.x6{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1}.x4{background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x5{background-color:var(--mui-palette-success-main);color:var(--mui-palette-success-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x6{background-color:var(--mui-palette-error-main);color:var(--mui-palette-error-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x2{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}@media (forced-colors: active){.x5{border:1px solid ButtonBorder}}@media (forced-colors: active){.x6{border:1px solid ButtonBorder}}</style>
```

```tsx
<IconButton aria-label="show 8 shared files">
  <Badge badgeContent={8} color="primary">
    <FolderOpenIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 2 confirmed events">
  <Badge badgeContent={2} color="success">
    <CalendarMonthIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 1 critical alert">
  <Badge badgeContent={1} color="error">
    <ReportProblemOutlinedIcon />
  </Badge>
</IconButton>
```

:::details ColorBadge.tsx（コードの全体、28行）
```tsx:ColorBadge.tsx
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';

export default function ColorBadge() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show 8 shared files">
        <Badge badgeContent={8} color="primary">
          <FolderOpenIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 2 confirmed events">
        <Badge badgeContent={2} color="success">
          <CalendarMonthIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 1 critical alert">
        <Badge badgeContent={1} color="error">
          <ReportProblemOutlinedIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

### バッジの配置（Badge alignment）

`anchorOrigin` propを使うと、包んだ要素のどの角にもバッジを動かせます。

デモ「BadgeAlignment」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-alignment)）

:::details BadgeAlignment.tsx（コード、152行）
```tsx:BadgeAlignment.tsx
import * as React from 'react';
import Badge from '@mui/material/Badge';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';
import { HighlightedCode } from '@mui/internal-core-docs/HighlightedCode';

type BadgeVerticalOrigin = 'top' | 'bottom';
type BadgeHorizontalOrigin = 'right' | 'left';

export default function BadgeAlignment() {
  const [horizontal, setHorizontal] = React.useState<BadgeHorizontalOrigin>('right');
  const [vertical, setVertical] = React.useState<BadgeVerticalOrigin>('top');

  const handleHorizontalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setHorizontal(event.target.value as BadgeHorizontalOrigin);
  };

  const handleVerticalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVertical(event.target.value as BadgeVerticalOrigin);
  };

  const jsx = `
<IconButton aria-label="show 12 unread messages">
  <Badge
    badgeContent={12}
    color="secondary"
    anchorOrigin={{
      vertical: '${vertical}',
      horizontal: '${horizontal}',
    }}
  >
    <MailIcon />
  </Badge>
</IconButton>
`;

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          '& fieldset': {
            margin: 3,
          },
        }}
      >
        <FormControl component="fieldset">
          <FormLabel component="legend">Vertical</FormLabel>
          <RadioGroup
            name="vertical"
            value={vertical}
            onChange={handleVerticalChange}
          >
            <FormControlLabel value="top" control={<Radio />} label="Top" />
            <FormControlLabel value="bottom" control={<Radio />} label="Bottom" />
          </RadioGroup>
        </FormControl>
        <FormControl component="fieldset">
          <FormLabel component="legend">Horizontal</FormLabel>
          <RadioGroup
            name="horizontal"
            value={horizontal}
            onChange={handleHorizontalChange}
          >
            <FormControlLabel value="right" control={<Radio />} label="Right" />
            <FormControlLabel value="left" control={<Radio />} label="Left" />
          </RadioGroup>
        </FormControl>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          color: 'action.active',
          '& > *': {
            margin: 2,
          },
        }}
      >
        <IconButton aria-label="show unread messages">
          <Badge
            color="secondary"
            variant="dot"
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show 1 unread message">
          <Badge
            color="secondary"
            badgeContent={1}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show 12 unread messages">
          <Badge
            color="secondary"
            badgeContent={12}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show more than 99 unread messages">
          <Badge
            color="secondary"
            badgeContent={123}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show more than 999 unread messages">
          <Badge
            color="secondary"
            max={999}
            badgeContent={1337}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
      </Box>
      <HighlightedCode code={jsx} language="jsx" />
    </Box>
  );
}
```
:::

### バッジの重なり（Badge overlap）

包んだ要素が円形のときは、`overlap` propを使います。

デモ「BadgeOverlap」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-overlap)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span aria-hidden="true" class="x3" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">1</span></span><span class="x1"><span class="x2"></span><span aria-hidden="true" class="x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;"></span></span><span class="x1"><span class="x5"></span><span aria-hidden="true" class="x3" style="--Badge-translate: 50%, -50%; --Badge-inset: 14% 14% auto auto; --Badge-origin: 100% 0%;">1</span></span><span class="x1"><span class="x5"></span><span aria-hidden="true" class="x4" style="--Badge-translate: 50%, -50%; --Badge-inset: 14% 14% auto auto; --Badge-origin: 100% 0%;"></span></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x4{display:flex;flex-direction:row}.x3,.x4{flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;background-color:var(--mui-palette-secondary-main);color:var(--mui-palette-secondary-contrastText)}.x3{inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x4{border-radius:4px;height:8px;min-width:8px;padding:0;inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x1{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.x2,.x5{background-color:var(--mui-palette-primary-main);width:32px;height:32px}.x5{border-radius:50%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(3 * var(--mui-spacing))}@media (forced-colors: active){.x3{border:1px solid ButtonBorder}}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}</style>
```

```tsx
<Badge color="secondary" badgeContent={1}>
  <Rectangle />
</Badge>
<Badge color="secondary" variant="dot">
  <Rectangle />
</Badge>
<Badge color="secondary" overlap="circular" badgeContent={1}>
  <Circle />
</Badge>
<Badge color="secondary" overlap="circular" variant="dot">
  <Circle />
</Badge>
```

:::details BadgeOverlap.tsx（コードの全体、47行）
```tsx:BadgeOverlap.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';

const shapeSize = 32;

export default function BadgeOverlap() {
  return (
    <Stack spacing={3} direction="row">
      <Badge color="secondary" badgeContent={1}>
        <Rectangle />
      </Badge>
      <Badge color="secondary" variant="dot">
        <Rectangle />
      </Badge>
      <Badge color="secondary" overlap="circular" badgeContent={1}>
        <Circle />
      </Badge>
      <Badge color="secondary" overlap="circular" variant="dot">
        <Circle />
      </Badge>
    </Stack>
  );
}

function Rectangle() {
  return (
    <Box
      component="span"
      sx={{ bgcolor: 'primary.main', width: shapeSize, height: shapeSize }}
    />
  );
}

function Circle() {
  return (
    <Box
      component="span"
      sx={{
        bgcolor: 'primary.main',
        width: shapeSize,
        height: shapeSize,
        borderRadius: '50%',
      }}
    />
  );
}
```
:::

### 独自のスタイル（Custom styles）

バッジをカスタマイズするには、テーマのスタイルの上書き、`sx` prop、`styled()`を使います。詳しくは[カスタマイズのガイド](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedBadges」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#custom-styles)）

```html-embed
<div class="mui-demo"><div class="x0"><nav class="x1" aria-label="contacts"><div class="x2" tabindex="0" role="button" aria-label="Remy Sharp, online"><div class="x3"><span class="x4"><div class="x5">R</div><span aria-hidden="true" class="MuiBadge-badge x6" style="--Badge-translate: 50%, 50%; --Badge-inset: auto 14% 14% auto; --Badge-origin: 100% 100%;"></span></span></div><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Remy Sharp</span><p class="MuiTypography-root MuiListItemText-secondary x9">Online</p></div></div><div class="x2" tabindex="0" role="button" aria-label="Travis Howard, offline"><div class="x3"><span class="xa"><div class="x5">T</div><span aria-hidden="true" class="MuiBadge-badge xb" style="--Badge-translate: 50%, 50%; --Badge-inset: auto 14% 14% auto; --Badge-origin: 100% 100%;"></span></span></div><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Travis Howard</span><p class="MuiTypography-root MuiListItemText-secondary x9">Offline</p></div></div><div class="x2" tabindex="0" role="button" aria-label="Cindy Baker, online"><div class="x3"><span class="x4"><div class="x5">C</div><span aria-hidden="true" class="MuiBadge-badge x6" style="--Badge-translate: 50%, 50%; --Badge-inset: auto 14% 14% auto; --Badge-origin: 100% 100%;"></span></span></div><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x8">Cindy Baker</span><p class="MuiTypography-root MuiListItemText-secondary x9">Online</p></div></div></nav></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-success-main:#2e7d32;--mui-palette-success-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-success-main:#66bb6a;--mui-palette-success-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);width:320px;max-width:100%}.x1{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding-top:0;padding-bottom:0}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x3{min-width:56px;flex-shrink:0}.x4,.xa,.x5{position:relative}.x4,.xa{display:inline-flex;vertical-align:middle;flex-shrink:0}.x5{display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x6,.xb{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1}.x6{background-color:var(--mui-palette-success-main);color:var(--mui-palette-success-contrastText);border-radius:4px;height:8px;min-width:8px;padding:0;inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.xb{border-radius:4px;height:8px;min-width:8px;padding:0;inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}.x7{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.x8,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x8{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x9{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4 .MuiBadge-badge{height:10px;min-width:10px;border:1px solid var(--mui-palette-grey-300);box-shadow:0 0 0 2px var(--mui-palette-background-paper)}@media (forced-colors: active){.x5{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x6{border:1px solid ButtonBorder}}.MuiTypography-root:where(.x7 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x7 .MuiListItemText-secondary){display:block}.xa .MuiBadge-badge{height:10px;min-width:10px;border:1px solid var(--mui-palette-grey-300);box-shadow:0 0 0 2px var(--mui-palette-background-paper);background-color:var(--mui-palette-Avatar-defaultBg)}@media (forced-colors: active){.xb{border:1px solid ButtonBorder}}</style>
```

:::details CustomizedBadges.tsx（コード、79行）
```tsx:CustomizedBadges.tsx
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

type ContactStatus = 'online' | 'offline';

const statusLabels: Record<ContactStatus, string> = {
  online: 'Online',
  offline: 'Offline',
};

const contacts = [
  { name: 'Remy Sharp', initials: 'R', status: 'online' },
  { name: 'Travis Howard', initials: 'T', status: 'offline' },
  { name: 'Cindy Baker', initials: 'C', status: 'online' },
] as const;

const ContactStatusBadge = styled(Badge, {
  shouldForwardProp: (prop) => prop !== 'status',
})<{ status: ContactStatus }>(({ theme, status }) => {
  const themePalette = (theme.vars ?? theme).palette;
  const offlineBadgeColor = theme.vars
    ? theme.vars.palette.Avatar.defaultBg
    : theme.palette.grey[400];

  return {
    '& .MuiBadge-badge': {
      height: 10,
      minWidth: 10,
      border: `1px solid ${themePalette.grey[300]}`,
      boxShadow: `0 0 0 2px ${themePalette.background.paper}`,
      ...(status === 'offline' && {
        backgroundColor: offlineBadgeColor,
        ...(theme.vars
          ? {}
          : theme.applyStyles('dark', {
              backgroundColor: theme.palette.grey[600],
            })),
      }),
    },
  };
});

export default function CustomizedBadges() {
  return (
    <Paper variant="outlined" sx={{ width: 320, maxWidth: '100%' }}>
      <List component="nav" aria-label="contacts" sx={{ py: 0 }}>
        {contacts.map((contact) => {
          const statusLabel = statusLabels[contact.status];

          return (
            <ListItemButton
              key={contact.name}
              aria-label={`${contact.name}, ${contact.status}`}
            >
              <ListItemAvatar>
                <ContactStatusBadge
                  status={contact.status}
                  color={contact.status === 'online' ? 'success' : 'default'}
                  variant="dot"
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                >
                  <Avatar>{contact.initials}</Avatar>
                </ContactStatusBadge>
              </ListItemAvatar>
              <ListItemText primary={contact.name} secondary={statusLabel} />
            </ListItemButton>
          );
        })}
      </List>
    </Paper>
  );
}
```
:::

# チップ（Chip）

チップは、入力、属性、操作を表す小さな要素です。

チップを使うと、利用者は情報を入力したり、選択をしたり、内容を絞り込んだり、操作を実行したりできます。

ここでは単独のコンポーネントとして載せていますが、最もよくある使い方は何らかの入力の中で使うものです。そのため、ここで示す動作の一部は、実際に使う場面の中では示していません。

:::message
【この本の注釈】このページの要点
- Chipのバリアントは、塗りつぶし（既定）と枠線の2つです
- `onClick`を渡すとクリックでき、`onDelete`を渡すと削除のアイコンが出ます
- 先頭には`avatar`でアバターを、`icon`でアイコンを置けます
- 複数行で表示するには、`sx`で高さとラベルの`whiteSpace`を変えます
:::
