---
title: "部品：Avatar・Badge・Chip・Divider（1/6）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので6章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Avatar](https://mui.com/material-ui/react-avatar/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# アバター（Avatar）

アバターは、Material Designのあらゆる所に登場し、表からダイアログのメニューまで、さまざまな場面で使われます。

:::message
【この本の注釈】このページの要点
- 画像は`src`か`srcSet`で、文字やアイコンは`children`で渡します
- 大きさはCSSの`height`と`width`で、形は`variant`で変えます
- 画像を読み込めないときは、`children`、`alt`の最初の文字、汎用のアイコンの順に代わりを表示します
- 複数のアバターは`AvatarGroup`で重ねて並べ、`max`・`total`・`renderSurplus`・`spacing`で表示を調整します
:::

## 画像のアバター（Image avatars）

画像のアバターは、標準の`img`のprops、`src`か`srcSet`をコンポーネントに渡して作ります。

デモ「ImageAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#image-avatars)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><img alt="Remy Sharp" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="x1"><img alt="Travis Howard" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="x1"><img alt="Cindy Baker" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x2{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
<Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
<Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
```

:::details ImageAvatars.tsx（コードの全体、12行）
```tsx:ImageAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function ImageAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
    </Stack>
  );
}
```
:::

## 文字のアバター（Letter avatars）

簡単な文字を入れたアバターは、`children`に文字列を渡して作ります。

デモ「LetterAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#letter-avatars)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1">H</div><div class="x2">N</div><div class="x3">OP</div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x2,.x3{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x2{background-color:#ff5722}.x3{background-color:#673ab7}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@media (forced-colors: active){.x1{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x2{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x3{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<Avatar>H</Avatar>
<Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
<Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar>
```

:::details LetterAvatars.tsx（コードの全体、13行）
```tsx:LetterAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, deepPurple } from '@mui/material/colors';

export default function LetterAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar>H</Avatar>
      <Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
      <Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar>
    </Stack>
  );
}
```
:::

アバターの背景色は変えられます。次のデモでは、人の名前から色を作っています。

デモ「BackgroundLetterAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#letter-avatars)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1">KD</div><div class="x2">JW</div><div class="x3">TN</div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x2,.x3{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x1{background-color:#085c25}.x2{background-color:#1f6cfa}.x3{background-color:#fd7e97}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@media (forced-colors: active){.x1{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x2{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x3{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<Avatar {...stringAvatar('Kent Dodds')} />
<Avatar {...stringAvatar('Jed Watson')} />
<Avatar {...stringAvatar('Tim Neutkens')} />
```

:::details BackgroundLetterAvatars.tsx（コードの全体、41行）
```tsx:BackgroundLetterAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

function stringToColor(string: string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = '#';

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name: string) {
  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
  };
}

export default function BackgroundLetterAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar {...stringAvatar('Kent Dodds')} />
      <Avatar {...stringAvatar('Jed Watson')} />
      <Avatar {...stringAvatar('Tim Neutkens')} />
    </Stack>
  );
}
```
:::

## サイズ（Sizes）

アバターの大きさは、CSSの`height`と`width`のプロパティで変えられます。

デモ「SizeAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#sizes)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><img alt="Remy Sharp" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="x3"><img alt="Remy Sharp" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="x4"><img alt="Remy Sharp" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x3,.x1,.x4{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x1{width:24px;height:24px}.x4{width:56px;height:56px}.x2{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Avatar
  alt="Remy Sharp"
  src="/static/images/avatar/1.jpg"
  sx={{ width: 24, height: 24 }}
/>
<Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
<Avatar
  alt="Remy Sharp"
  src="/static/images/avatar/1.jpg"
  sx={{ width: 56, height: 56 }}
/>
```

:::details SizeAvatars.tsx（コードの全体、20行）
```tsx:SizeAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function SizeAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar
        alt="Remy Sharp"
        src="/static/images/avatar/1.jpg"
        sx={{ width: 24, height: 24 }}
      />
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar
        alt="Remy Sharp"
        src="/static/images/avatar/1.jpg"
        sx={{ width: 56, height: 56 }}
      />
    </Stack>
  );
}
```
:::

## アイコンのアバター（Icon avatars）

アイコンのアバターは、`children`にアイコンを渡して作ります。

デモ「IconAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#icon-avatars)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8z"></path></svg></div><div class="x3"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M11.5 9C10.12 9 9 10.12 9 11.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5S12.88 9 11.5 9M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m-3.21 14.21-2.91-2.91c-.69.44-1.51.7-2.39.7C9.01 16 7 13.99 7 11.5S9.01 7 11.5 7 16 9.01 16 11.5c0 .88-.26 1.69-.7 2.39l2.91 2.9z"></path></svg></div><div class="x4"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1m2 14H7v-2h7zm3-4H7v-2h10zm0-4H7V7h10z"></path></svg></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x3,.x4{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x3{background-color:#e91e63}.x4{background-color:#4caf50}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@media (forced-colors: active){.x1{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x3{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x4{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<Avatar>
  <FolderIcon />
</Avatar>
<Avatar sx={{ bgcolor: pink[500] }}>
  <PageviewIcon />
</Avatar>
<Avatar sx={{ bgcolor: green[500] }}>
  <AssignmentIcon />
</Avatar>
```

:::details IconAvatars.tsx（コードの全体、22行）
```tsx:IconAvatars.tsx
import { green, pink } from '@mui/material/colors';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import FolderIcon from '@mui/icons-material/Folder';
import PageviewIcon from '@mui/icons-material/Pageview';
import AssignmentIcon from '@mui/icons-material/Assignment';

export default function IconAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar>
        <FolderIcon />
      </Avatar>
      <Avatar sx={{ bgcolor: pink[500] }}>
        <PageviewIcon />
      </Avatar>
      <Avatar sx={{ bgcolor: green[500] }}>
        <AssignmentIcon />
      </Avatar>
    </Stack>
  );
}
```
:::

## バリアント（Variants）

四角や角の丸いアバターが必要なときは、`variant` propを使います。

デモ「VariantAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#variants)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1">N</div><div class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1m2 14H7v-2h7zm3-4H7v-2h10zm0-4H7V7h10z"></path></svg></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x2{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x1{border-radius:0;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg);background-color:#ff5722}.x2{border-radius:var(--mui-shape-borderRadius);color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg);background-color:#4caf50}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@media (forced-colors: active){.x1{box-sizing:border-box;border:1px solid ButtonBorder}}@media (forced-colors: active){.x2{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<Avatar sx={{ bgcolor: deepOrange[500] }} variant="square">
  N
</Avatar>
<Avatar sx={{ bgcolor: green[500] }} variant="rounded">
  <AssignmentIcon />
</Avatar>
```

:::details VariantAvatars.tsx（コードの全体、17行）
```tsx:VariantAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, green } from '@mui/material/colors';
import AssignmentIcon from '@mui/icons-material/Assignment';

export default function VariantAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar sx={{ bgcolor: deepOrange[500] }} variant="square">
        N
      </Avatar>
      <Avatar sx={{ bgcolor: green[500] }} variant="rounded">
        <AssignmentIcon />
      </Avatar>
    </Stack>
  );
}
```
:::

## 代わりの表示（Fallbacks）

アバターの画像を読み込むときにエラーが起きると、コンポーネントは次の順で代わりのものを表示します。

- 渡されたchildren
- `alt`の文の最初の文字
- 汎用のアバターのアイコン

デモ「FallbackAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#fallbacks)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><img alt="Remy Sharp" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="x1"><img alt="Remy Sharp" class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="x3"><img class="x2" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x3,.x1{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x1{background-color:#ff5722}.x2{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Avatar
  sx={{ bgcolor: deepOrange[500] }}
  alt="Remy Sharp"
  src="/broken-image.jpg"
>
  B
</Avatar>
<Avatar
  sx={{ bgcolor: deepOrange[500] }}
  alt="Remy Sharp"
  src="/broken-image.jpg"
/>
<Avatar src="/broken-image.jpg" />
```

:::details FallbackAvatars.tsx（コードの全体、23行）
```tsx:FallbackAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange } from '@mui/material/colors';

export default function FallbackAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar
        sx={{ bgcolor: deepOrange[500] }}
        alt="Remy Sharp"
        src="/broken-image.jpg"
      >
        B
      </Avatar>
      <Avatar
        sx={{ bgcolor: deepOrange[500] }}
        alt="Remy Sharp"
        src="/broken-image.jpg"
      />
      <Avatar src="/broken-image.jpg" />
    </Stack>
  );
}
```
:::

## グループ（Grouped）

`AvatarGroup`は、childrenを重ねて並べてレンダーします。アバターの数を制限するには、`max` propを使います。

デモ「GroupAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#grouped)）

```html-embed
<div class="mui-demo"><div class="x0" style="--AvatarGroup-spacing: -8px;"><div class="MuiAvatar-root x1">+2</div><div class="MuiAvatar-root x2"><img alt="Cindy Baker" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Travis Howard" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Remy Sharp" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div><style>:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row-reverse}.x2,.x1{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x1{color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x3{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiAvatar-root{border:2px solid var(--mui-palette-background-default);box-sizing:content-box;margin-left:var(--AvatarGroup-spacing,-8px)}.x0 .MuiAvatar-root:last-child{margin-left:0}@media (forced-colors: active){.x1{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<AvatarGroup max={4}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details GroupAvatars.tsx（コードの全体、14行）
```tsx:GroupAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function GroupAvatars() {
  return (
    <AvatarGroup max={4}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

:::message
【この本の注釈】補足：`max`の既定値は`5`です。数えるときは、あふれた数を示す「+n」のアバターも1つに含みます（根拠：MUI v9.6.0のAvatarGroupの型と実装）。
:::

### アバターの総数（Total avatars）

表示していないアバターの総数を制御する必要があるときは、`total` propを使えます。

デモ「TotalAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#total-avatars)）

```html-embed
<div class="mui-demo"><div class="x0" style="--AvatarGroup-spacing: -8px;"><div class="MuiAvatar-root x1">+20</div><div class="MuiAvatar-root x2"><img alt="Trevor Henderson" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Agnes Walker" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Travis Howard" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Remy Sharp" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div><style>:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row-reverse}.x2,.x1{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x1{color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x3{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiAvatar-root{border:2px solid var(--mui-palette-background-default);box-sizing:content-box;margin-left:var(--AvatarGroup-spacing,-8px)}.x0 .MuiAvatar-root:last-child{margin-left:0}@media (forced-colors: active){.x1{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<AvatarGroup total={24}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details TotalAvatars.tsx（コードの全体、13行）
```tsx:TotalAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function TotalAvatars() {
  return (
    <AvatarGroup total={24}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

### あふれた分の独自の表示（Custom surplus）

あふれた分を示すアバターをカスタマイズするには、`renderSurplus` propにコールバックを設定します。このコールバックは、childrenと`max` propから決まる、あふれた数を引数に受け取り、`React.ReactNode`を返す必要があります。

`renderSurplus` propは、サーバーから送られたデータをもとにあふれた分をレンダーしたいときに役に立ちます。

デモ「CustomSurplusAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#custom-surplus)）

```html-embed
<div class="mui-demo"><div class="x0" style="--AvatarGroup-spacing: -8px;"><div class="MuiAvatar-root x1"><span>+4k</span></div><div class="MuiAvatar-root x2"><img alt="Trevor Henderson" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Agnes Walker" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Travis Howard" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiAvatar-root x2"><img alt="Remy Sharp" class="x3" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div><style>:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row-reverse}.x2,.x1{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x1{color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x3{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiAvatar-root{border:2px solid var(--mui-palette-background-default);box-sizing:content-box;margin-left:var(--AvatarGroup-spacing,-8px)}.x0 .MuiAvatar-root:last-child{margin-left:0}@media (forced-colors: active){.x1{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<AvatarGroup
  renderSurplus={(surplus) => <span>+{surplus.toString()[0]}k</span>}
  total={4251}
>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details CustomSurplusAvatars.tsx（コードの全体、16行）
```tsx:CustomSurplusAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function CustomSurplusAvatars() {
  return (
    <AvatarGroup
      renderSurplus={(surplus) => <span>+{surplus.toString()[0]}k</span>}
      total={4251}
    >
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::
