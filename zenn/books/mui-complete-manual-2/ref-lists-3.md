---
title: "部品：List・Transfer List（3/5）字下げしたリストの項目（Inset List Item）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Lists](https://mui.com/material-ui/react-list/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 字下げしたリストの項目（Inset List Item）

`inset` propを使うと、先頭にアイコンやアバターが無いリストの項目を、それらがある項目と正しくそろえられます。

デモ「InsetList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#inset-list-item)）

```html-embed
<div class="mui-demo"><ul class="x0" aria-label="contacts"><li class="x1"><div class="x2" tabindex="0" role="button"><div class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></div><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Chelsea Otakan</span></div></div></li><li class="x1"><div class="x2" tabindex="0" role="button"><div class="x7"><span class="MuiTypography-root MuiListItemText-primary x6">Eric Hoffman</span></div></div></li></ul></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x3{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5,.x7{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x7{padding-left:56px}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x5 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-secondary){display:block}.MuiTypography-root:where(.x7 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x7 .MuiListItemText-secondary){display:block}</style>
```

```tsx:InsetList.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import StarIcon from '@mui/icons-material/Star';

export default function InsetList() {
  return (
    <List
      sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
      aria-label="contacts"
    >
      <ListItem disablePadding>
        <ListItemButton>
          <ListItemIcon>
            <StarIcon />
          </ListItemIcon>
          <ListItemText primary="Chelsea Otakan" />
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>
        <ListItemButton>
          <ListItemText inset primary="Eric Hoffman" />
        </ListItemButton>
      </ListItem>
    </List>
  );
}
```

## 左右の余白の無いリスト（Gutterless list）

独自の左右の余白を持つコンポーネントの中にリストをレンダーするときは、`disableGutters`で`ListItem`の左右の余白を無くせます。

デモ「GutterlessList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#gutterless-list)）

```html-embed
<div class="mui-demo"><ul class="x1"><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Line item 1</span></div><div class="x5"><span class="x0" aria-label="comment" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Line item 2</span></div><div class="x5"><span class="x0" aria-label="comment" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Line item 3</span></div><div class="x5"><span class="x0" aria-label="comment" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li></ul></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.x2{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-right:48px}.x3{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{position:absolute;right:16px;top:50%;transform:translateY(-50%);right:0}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x3 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x3 .MuiListItemText-secondary){display:block}</style>
```

```tsx
<List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
  {[1, 2, 3].map((value) => (
    <ListItem
      key={value}
      disableGutters
      secondaryAction={
        <IconButton aria-label="comment">
          <CommentIcon />
        </IconButton>
      }
    >
      <ListItemText primary={`Line item ${value}`} />
    </ListItem>
  ))}
</List>
```

:::details GutterlessList.tsx（コードの全体、25行）
```tsx:GutterlessList.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import CommentIcon from '@mui/icons-material/Comment';
import IconButton from '@mui/material/IconButton';

export default function GutterlessList() {
  return (
    <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      {[1, 2, 3].map((value) => (
        <ListItem
          key={value}
          disableGutters
          secondaryAction={
            <IconButton aria-label="comment">
              <CommentIcon />
            </IconButton>
          }
        >
          <ListItemText primary={`Line item ${value}`} />
        </ListItem>
      ))}
    </List>
  );
}
```
:::

## 仮想化したリスト（Virtualized List）

次の例では、[react-window](https://github.com/bvaughn/react-window)を`List`コンポーネントと組み合わせて使う方法を示します。200行をレンダーしており、さらに多くの行も問題なく扱えます。仮想化は性能の問題の解決に役立ちます。

デモ「VirtualizedList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#virtualized-list)）

```html-embed
<div class="mui-demo"><div class="x0"><div role="list" style="position: relative; flex-grow: 1; max-height: 100%; overflow-y: auto; height: 400px;"><div aria-posinset="1" aria-setsize="200" role="listitem" class="x1" data-react-window-index="0" style="position: absolute; left: 0px; transform: translateY(0px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 1</span></div></div></div><div aria-posinset="2" aria-setsize="200" role="listitem" class="x1" data-react-window-index="1" style="position: absolute; left: 0px; transform: translateY(46px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 2</span></div></div></div><div aria-posinset="3" aria-setsize="200" role="listitem" class="x1" data-react-window-index="2" style="position: absolute; left: 0px; transform: translateY(92px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 3</span></div></div></div><div aria-posinset="4" aria-setsize="200" role="listitem" class="x1" data-react-window-index="3" style="position: absolute; left: 0px; transform: translateY(138px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 4</span></div></div></div><div aria-posinset="5" aria-setsize="200" role="listitem" class="x1" data-react-window-index="4" style="position: absolute; left: 0px; transform: translateY(184px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 5</span></div></div></div><div aria-posinset="6" aria-setsize="200" role="listitem" class="x1" data-react-window-index="5" style="position: absolute; left: 0px; transform: translateY(230px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 6</span></div></div></div><div aria-posinset="7" aria-setsize="200" role="listitem" class="x1" data-react-window-index="6" style="position: absolute; left: 0px; transform: translateY(276px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 7</span></div></div></div><div aria-posinset="8" aria-setsize="200" role="listitem" class="x1" data-react-window-index="7" style="position: absolute; left: 0px; transform: translateY(322px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 8</span></div></div></div><div aria-posinset="9" aria-setsize="200" role="listitem" class="x1" data-react-window-index="8" style="position: absolute; left: 0px; transform: translateY(368px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 9</span></div></div></div><div aria-posinset="10" aria-setsize="200" role="listitem" class="x1" data-react-window-index="9" style="position: absolute; left: 0px; transform: translateY(414px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 10</span></div></div></div><div aria-posinset="11" aria-setsize="200" role="listitem" class="x1" data-react-window-index="10" style="position: absolute; left: 0px; transform: translateY(460px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 11</span></div></div></div><div aria-posinset="12" aria-setsize="200" role="listitem" class="x1" data-react-window-index="11" style="position: absolute; left: 0px; transform: translateY(506px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 12</span></div></div></div><div aria-posinset="13" aria-setsize="200" role="listitem" class="x1" data-react-window-index="12" style="position: absolute; left: 0px; transform: translateY(552px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 13</span></div></div></div><div aria-posinset="14" aria-setsize="200" role="listitem" class="x1" data-react-window-index="13" style="position: absolute; left: 0px; transform: translateY(598px); height: 46px; width: 100%;"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 14</span></div></div></div><div aria-hidden="true" data-react-window-sizer="" style="height: 9200px; width: 100%; z-index: -1;"></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;height:400px;max-width:360px;background-color:var(--mui-palette-background-paper)}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x3{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x3 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x3 .MuiListItemText-secondary){display:block}</style>
```

```tsx
<List
  rowHeight={46}
  rowCount={200}
  style={{ height: 400 }}
  rowProps={{}}
  overscanCount={5}
  rowComponent={renderRow}
/>
```

:::details VirtualizedList.tsx（コードの全体、35行）
```tsx:VirtualizedList.tsx
import Box from '@mui/material/Box';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import type { RowComponentProps } from 'react-window';
import { List } from 'react-window';

function renderRow(props: RowComponentProps) {
  const { index, style, ariaAttributes } = props;

  return (
    <ListItem style={style} component="div" disablePadding {...ariaAttributes}>
      <ListItemButton>
        <ListItemText primary={`Item ${index + 1}`} />
      </ListItemButton>
    </ListItem>
  );
}

export default function VirtualizedList() {
  return (
    <Box
      sx={{ width: '100%', height: 400, maxWidth: 360, bgcolor: 'background.paper' }}
    >
      <List
        rowHeight={46}
        rowCount={200}
        style={{ height: 400 }}
        rowProps={{}}
        overscanCount={5}
        rowComponent={renderRow}
      />
    </Box>
  );
}
```
:::

できるだけ[react-window](https://github.com/bvaughn/react-window)を使うことをおすすめします。このライブラリで目的の使い方に対応できない場合は、[react-virtuoso](https://github.com/petyosi/react-virtuoso)などの代わりのライブラリを検討してください。

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#customization)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2" style="--Paper-shadow: none; --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0));"><nav class="x3"><a class="MuiListItemButton-root x4" tabindex="0"><div class="MuiListItemIcon-root x5">🔥</div><div class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Firebash</span></div></a><hr class="x8"><div class="x9"><div class="MuiListItemButton-root xa" tabindex="0" role="button"><div class="MuiListItemIcon-root xb"><svg class="MuiSvgIcon-root xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg></div><div class="xd"><p class="MuiTypography-root MuiListItemText-primary xe">Project Overview</p></div></div><span class="x0" aria-label="Project Settings" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"></path></svg><svg class="MuiSvgIcon-root xg" aria-hidden="true" viewBox="0 0 24 24"><path d="m10 17 5-5-5-5z"></path></svg></span></div><hr class="x8"><div class="xh"><div class="MuiListItemButton-root xi" tabindex="0" role="button"><div class="xj"><span class="MuiTypography-root MuiListItemText-primary xk">Build</span><p class="MuiTypography-root MuiListItemText-secondary xl">Authentication, Firestore Database, Realtime Database, Storage, Hosting, Functions, and Machine Learning</p></div><svg class="MuiSvgIcon-root xm" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></div><div class="MuiListItemButton-root xn" tabindex="0" role="button"><div class="MuiListItemIcon-root xo"><svg class="MuiSvgIcon-root xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"></path></svg></div><div class="xd"><span class="MuiTypography-root MuiListItemText-primary xp">Authentication</span></div></div><div class="MuiListItemButton-root xn" tabindex="0" role="button"><div class="MuiListItemIcon-root xo"><svg class="MuiSvgIcon-root xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 13H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1M7 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2M20 3H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1M7 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2"></path></svg></div><div class="xd"><span class="MuiTypography-root MuiListItemText-primary xp">Database</span></div></div><div class="MuiListItemButton-root xn" tabindex="0" role="button"><div class="MuiListItemIcon-root xo"><svg class="MuiSvgIcon-root xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 6H0v5h.01L0 20c0 1.1.9 2 2 2h18v-2H2zm20-2h-8l-2-2H6c-1.1 0-1.99.9-1.99 2L4 16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2M7 15l4.5-6 3.5 4.51 2.5-3.01L21 15z"></path></svg></div><div class="xd"><span class="MuiTypography-root MuiListItemText-primary xp">Storage</span></div></div><div class="MuiListItemButton-root xn" tabindex="0" role="button"><div class="MuiListItemIcon-root xo"><svg class="MuiSvgIcon-root xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39"></path></svg></div><div class="xd"><span class="MuiTypography-root MuiListItemText-primary xp">Hosting</span></div></div></div></nav></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x4,.xa,.xn,.xi{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x0{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:rgb(255,255,255);padding:12px;font-size:1.75rem}.x4,.xa,.xn,.xi{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px}.x4,.xa,.xn{padding-left:16px;padding-right:16px}.xa{height:56px}.xn{padding-top:0px;padding-bottom:0px;min-height:32px;color:rgba(255,255,255,.8)}.xi{align-items:flex-start;padding-left:16px;padding-right:16px;padding-left:24px;padding-right:24px;padding-top:20px;padding-bottom:0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x9{display:flex}.x9{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x2{background-color:rgb(5,30,52);color:#fff;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);max-width:256px}.x3{list-style:none;margin:0;padding:0;position:relative}.xb,.x5,.xo{min-width:36px;color:#fff;flex-shrink:0;display:inline-flex}.x5{font-size:20px}.xo{color:inherit}.xd,.x6,.xj{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x6{margin-top:0px;margin-bottom:0px}.xj{margin-top:6px;margin-bottom:6px;margin-top:0px;margin-bottom:0px}.x7,.xk,.xp,.xe,.xl,.x8{margin:0}.x7,.xk,.xp,.xe,.xl{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x7,.xk,.xp{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7{font-size:20px;font-weight:500;letter-spacing:0}.xk{font-size:15px;font-weight:500;line-height:20px;margin-bottom:2px}.xp{font-size:14px;font-weight:500}.xe,.xl{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xe{color:rgb(102,157,246);font-weight:500}.xl{color:rgba(255,255,255,0.7);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:16px;color:rgba(0,0,0,0)}.x8{flex-shrink:0;border-width:0;border-style:solid;border-color:rgba(255,255,255,0.12);border-bottom-width:thin}.xf,.xc,.xg,.xm{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xc{color:rgb(102,157,246)}.xg{position:absolute;right:4px;opacity:0}.xm{margin-right:-8px;opacity:0;transform:rotate(-180deg)}.xh{background-color:rgba(71,98,130,0.2);padding-bottom:16px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3 .MuiListItemButton-root{padding-left:24px;padding-right:24px}.x3 .MuiListItemIcon-root{min-width:0;margin-right:16px}.x3 .MuiSvgIcon-root{font-size:20px}.MuiTypography-root:where(.x6 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x6 .MuiListItemText-secondary){display:block}.MuiTypography-root:where(.xd .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xd .MuiListItemText-secondary){display:block}.x0 svg{color:rgba(255,255,255,0.8);transform:translateX(0) rotate(0)}.x0::after{content:"";position:absolute;height:80%;display:block;left:0;width:1px;background-color:rgba(255,255,255,0.12)}.MuiTypography-root:where(.xj .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xj .MuiListItemText-secondary){display:block}</style>
```

コードは243行あるので載せていません。[CustomizedList.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/lists/CustomizedList.tsx)

# トランスファーリスト（Transfer List）

トランスファーリスト（「シャトル」とも呼ばれます）を使うと、利用者は項目を一覧の間で移せます。Material UIにはTransfer Listコンポーネントはありません。ここのデモは、ほかのコンポーネントを組み合わせて作っています。

:::message
【この本の注釈】このページの要点
- `@mui/material`は`TransferList`コンポーネントを公開していません。デモをプロジェクトに写して使います
- デモはMenu List・Button・Checkboxを組み合わせて作られています
- 項目の数が少ないときはAutocompleteの複数選択を使うほうが向いています
- 各一覧に`aria-labelledby`か`aria-label`で名前を付け、項目を移したあともフォーカスの行き先が予測できるようにします
:::

:::message
トランスファーリストは[Material Design](https://m2.material.io/)のガイドラインに含まれておらず、`@mui/material`は`TransferList`コンポーネントを公開していません。次のデモは、[Menu List](https://mui.com/material-ui/react-menu/#composition-with-menu-list)、[Button](https://mui.com/material-ui/react-button/)、[Checkbox](https://mui.com/material-ui/react-checkbox/)で作っています。プロジェクトに写し、必要に応じて変えて使ってください。
:::

## 基本のトランスファーリスト（Basic transfer list）

この例では、一通りそろえるために「すべて移す」ボタンを入れています。ただし、すべてのトランスファーリストにこのボタンが要るわけではありません。
