---
title: "部品：List・Transfer List（2/5）リストの項目のそろえ方（Align list items）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Lists](https://mui.com/material-ui/react-list/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## リストの項目のそろえ方（Align list items）

3行以上を表示すると、アバターは上にそろいません。Material Designのガイドラインに従ってアバターを上にそろえるには、`alignItems="flex-start"` propを設定してください。

デモ「AlignItemsList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#align-list-items)）

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="x2"><div class="x3"><img alt="Remy Sharp" class="x4" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Brunch this weekend?</span><p class="MuiTypography-root MuiListItemText-secondary x7"><span class="MuiTypography-root x8">Ali Connors</span> — I'll be in your neighborhood doing errands this…</p></div></li><li class="x9" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><div class="x3"><img alt="Travis Howard" class="x4" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Summer BBQ</span><p class="MuiTypography-root MuiListItemText-secondary x7"><span class="MuiTypography-root x8">to Scott, Alex, Jennifer</span> — Wish I could come, but I'm out of town this…</p></div></li><li class="x9" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><div class="x3"><img alt="Cindy Baker" class="x4" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Oui Oui</span><p class="MuiTypography-root MuiListItemText-secondary x7"><span class="MuiTypography-root x8">Sandra Adams</span> — Do you have Paris recommendations? Have you ever…</p></div></li></ul></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;align-items:flex-start}.x2{min-width:56px;flex-shrink:0;margin-top:8px}.x3{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x4{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.x5{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.x6,.x7,.x8,.x9{margin:0}.x6,.x7,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x6{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7,.x8{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x7{color:var(--mui-palette-text-secondary)}.x8{color:var(--mui-palette-text-primary);display:inline}.x9{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;margin-left:72px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x5 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-secondary){display:block}</style>
```

:::details AlignItemsList.tsx（コード、77行）
```tsx:AlignItemsList.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

export default function AlignItemsList() {
  return (
    <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        </ListItemAvatar>
        <ListItemText
          primary="Brunch this weekend?"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                Ali Connors
              </Typography>
              {" — I'll be in your neighborhood doing errands this…"}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        </ListItemAvatar>
        <ListItemText
          primary="Summer BBQ"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                to Scott, Alex, Jennifer
              </Typography>
              {" — Wish I could come, but I'm out of town this…"}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
        </ListItemAvatar>
        <ListItemText
          primary="Oui Oui"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                Sandra Adams
              </Typography>
              {' — Do you have Paris recommendations? Have you ever…'}
            </React.Fragment>
          }
        />
      </ListItem>
    </List>
  );
}
```
:::

## リストの操作の部品（List Controls）

### チェックボックス（Checkbox）

チェックボックスは、主な操作にも補助の操作にもできます。

主な操作にする場合は、`ListItemButton`が`role="checkbox"`と`aria-checked`を使ってチェックボックスとして働きます。`CheckBox`と`CheckBoxOutlineBlank`のアイコンが、チェックの状態を表示します。行をクリックするか、行にフォーカスがある状態で`Space`を押すと、状態が切り替わります。コメントのボタンは補助の操作で、別の操作の対象です。

デモ「CheckboxList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#checkbox)）

```html-embed
<div class="mui-demo"><ul class="x1"><li class="x2"><div class="MuiListItemButton-root x3" tabindex="0" role="checkbox" aria-checked="true" aria-labelledby="checkbox-list-label-0"><div class="x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2m-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8z"></path></svg></div><div id="checkbox-list-label-0" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 1</span></div></div><div class="x8"><span class="x0" aria-label="see comments for Line item 1" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="x2"><div class="MuiListItemButton-root x3" tabindex="0" role="checkbox" aria-checked="false" aria-labelledby="checkbox-list-label-1"><div class="x4"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="checkbox-list-label-1" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 2</span></div></div><div class="x8"><span class="x0" aria-label="see comments for Line item 2" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="x2"><div class="MuiListItemButton-root x3" tabindex="0" role="checkbox" aria-checked="false" aria-labelledby="checkbox-list-label-2"><div class="x4"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="checkbox-list-label-2" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 3</span></div></div><div class="x8"><span class="x0" aria-label="see comments for Line item 3" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="x2"><div class="MuiListItemButton-root x3" tabindex="0" role="checkbox" aria-checked="false" aria-labelledby="checkbox-list-label-3"><div class="x4"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="checkbox-list-label-3" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 4</span></div></div><div class="x8"><span class="x0" aria-label="see comments for Line item 4" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li></ul></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0,.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x0{border:0px;margin:0px -12px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.x3{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-top:4px;padding-bottom:4px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.x2{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x4{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.x9,.x5,.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{color:var(--mui-palette-primary-main);padding:9px;margin-left:-12px;box-sizing:content-box}.xa{color:var(--mui-palette-text-secondary);padding:9px;margin-left:-12px;box-sizing:content-box}.x6{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x8{position:absolute;right:16px;top:50%;transform:translateY(-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>.MuiListItemButton-root{padding-right:48px}.MuiTypography-root:where(.x6 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x6 .MuiListItemText-secondary){display:block}</style>
```

:::details CheckboxList.tsx（コード、70行）
```tsx:CheckboxList.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CommentIcon from '@mui/icons-material/Comment';

export default function CheckboxList() {
  const [checked, setChecked] = React.useState([0]);

  const handleToggle = (value: number) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      {[0, 1, 2, 3].map((value) => {
        const labelId = `checkbox-list-label-${value}`;
        const labelValue = `Line item ${value + 1}`;
        const isChecked = checked.includes(value);
        const SelectionIcon = isChecked ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

        return (
          <ListItem
            key={value}
            secondaryAction={
              <IconButton edge="end" aria-label={`see comments for ${labelValue}`}>
                <CommentIcon />
              </IconButton>
            }
            disablePadding
          >
            <ListItemButton
              role="checkbox"
              aria-checked={isChecked}
              aria-labelledby={labelId}
              onClick={handleToggle(value)}
              dense
            >
              <ListItemIcon>
                <SelectionIcon
                  sx={{
                    color: isChecked ? 'primary.main' : 'text.secondary',
                    padding: '9px',
                    marginLeft: '-12px',
                    boxSizing: 'content-box',
                  }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={labelValue} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}
```
:::

チェックボックスは、リストの項目の補助の操作で、別の操作の対象です。

デモ「CheckboxListSecondary」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#checkbox)）

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="MuiListItemButton-root x2" tabindex="0" role="button"><div class="x3"><div class="x4"><img alt="Avatar n°1" class="x5" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-0" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 1</span></div></div><div class="x8"><span class="x9"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-0" class="xa" type="checkbox" style=""><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div></li><li class="x1"><div class="MuiListItemButton-root x2" tabindex="0" role="button"><div class="x3"><div class="x4"><img alt="Avatar n°2" class="x5" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-1" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 2</span></div></div><div class="x8"><span class="Mui-checked x9"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-1" class="xa" type="checkbox" checked="" style=""><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></li><li class="x1"><div class="MuiListItemButton-root x2" tabindex="0" role="button"><div class="x3"><div class="x4"><img alt="Avatar n°3" class="x5" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-2" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 3</span></div></div><div class="x8"><span class="x9"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-2" class="xa" type="checkbox" style=""><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div></li><li class="x1"><div class="MuiListItemButton-root x2" tabindex="0" role="button"><div class="x3"><div class="x4"><img alt="Avatar n°4" class="x5" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-3" class="x6"><span class="MuiTypography-root MuiListItemText-primary x7">Line item 4</span></div></div><div class="x8"><span class="x9"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-3" class="xa" type="checkbox" style=""><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div></li></ul></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x2,.x9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x2{display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-top:4px;padding-bottom:4px}.x9{padding:9px;border-radius:50%;margin-right:-12px;color:var(--mui-palette-text-secondary)}.x3{min-width:56px;flex-shrink:0}.x4{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x5{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.x6{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x8,.xa{position:absolute}.x8{right:16px;top:50%;transform:translateY(-50%)}.xa{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>.MuiListItemButton-root{padding-right:48px}.MuiTypography-root:where(.x6 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x6 .MuiListItemText-secondary){display:block}.x9.Mui-checked{color:var(--mui-palette-primary-main)}</style>
```

:::details CheckboxListSecondary.tsx（コード、57行）
```tsx:CheckboxListSecondary.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Checkbox from '@mui/material/Checkbox';
import Avatar from '@mui/material/Avatar';

export default function CheckboxListSecondary() {
  const [checked, setChecked] = React.useState([1]);

  const handleToggle = (value: number) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <List dense sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      {[0, 1, 2, 3].map((value) => {
        const labelId = `checkbox-list-secondary-label-${value}`;
        return (
          <ListItem
            key={value}
            secondaryAction={
              <Checkbox
                edge="end"
                onChange={handleToggle(value)}
                checked={checked.includes(value)}
                slotProps={{ input: { 'aria-labelledby': labelId } }}
              />
            }
            disablePadding
          >
            <ListItemButton>
              <ListItemAvatar>
                <Avatar
                  alt={`Avatar n°${value + 1}`}
                  src={`/static/images/avatar/${value + 1}.jpg`}
                />
              </ListItemAvatar>
              <ListItemText id={labelId} primary={`Line item ${value + 1}`} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}
```
:::

### スイッチ（Switch）

スイッチは補助の操作で、別の操作の対象です。

デモ「SwitchListSecondary」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#switch)）

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1">Settings</li><li class="x2"><div class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="m1 9 2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9m8 8 3 3 3-3c-1.65-1.66-4.34-1.66-6 0m-4-4 2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13"></path></svg></div><div id="switch-list-label-wifi" class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Wi-Fi</span></div><span class="x7"><span class="Mui-checked Mui-checked Mui-checked x8"><input role="switch" aria-labelledby="switch-list-label-wifi" class="MuiSwitch-input x9" type="checkbox" checked="" style=""><span class="xa"></span></span><span class="MuiSwitch-track xb"></span></span></li><li class="x2"><div class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M17.71 7.71 12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71-4.3-4.29zM13 5.83l1.88 1.88L13 9.59zm1.88 10.46L13 18.17v-3.76z"></path></svg></div><div id="switch-list-label-bluetooth" class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Bluetooth</span></div><span class="x7"><span class="x8"><input role="switch" aria-labelledby="switch-list-label-bluetooth" class="MuiSwitch-input x9" type="checkbox" style=""><span class="xa"></span></span><span class="MuiSwitch-track xb"></span></span></li></ul></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding-top:0;isolation:isolate;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.x1{box-sizing:border-box;line-height:48px;list-style:none;color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;padding-left:16px;padding-right:16px;position:sticky;top:0;z-index:1;background-color:var(--mui-palette-background-paper)}.x2{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x3{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7,.x8{display:inline-flex}.x7{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;margin-right:-8px}.x8{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x9{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xa{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xb{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x5 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-secondary){display:block}.x8.Mui-checked{transform:translateX(20px)}.x8.Mui-checked+.MuiSwitch-track{opacity:0.5}.x8 .MuiSwitch-input{left:-100%;width:300%}.x8.Mui-checked{color:var(--mui-palette-primary-main)}.x8.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.xb{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

:::details SwitchListSecondary.tsx（コード、62行）
```tsx:SwitchListSecondary.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Switch from '@mui/material/Switch';
import WifiIcon from '@mui/icons-material/Wifi';
import BluetoothIcon from '@mui/icons-material/Bluetooth';

export default function SwitchListSecondary() {
  const [checked, setChecked] = React.useState(['wifi']);

  const handleToggle = (value: string) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <List
      sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
      subheader={<ListSubheader>Settings</ListSubheader>}
    >
      <ListItem>
        <ListItemIcon>
          <WifiIcon />
        </ListItemIcon>
        <ListItemText id="switch-list-label-wifi" primary="Wi-Fi" />
        <Switch
          edge="end"
          onChange={handleToggle('wifi')}
          checked={checked.includes('wifi')}
          slotProps={{
            input: { 'aria-labelledby': 'switch-list-label-wifi' },
          }}
        />
      </ListItem>
      <ListItem>
        <ListItemIcon>
          <BluetoothIcon />
        </ListItemIcon>
        <ListItemText id="switch-list-label-bluetooth" primary="Bluetooth" />
        <Switch
          edge="end"
          onChange={handleToggle('bluetooth')}
          checked={checked.includes('bluetooth')}
          slotProps={{
            input: { 'aria-labelledby': 'switch-list-label-bluetooth' },
          }}
        />
      </ListItem>
    </List>
  );
}
```
:::

## 固定されるサブヘッダー（Sticky subheader）

スクロールすると、サブヘッダーは次のサブヘッダーに押し出されるまで、画面の上に固定されたままになります。この機能は、CSSのstickyの配置に頼っています。

デモ「PinnedSubheaderList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#sticky-subheader)）

```html-embed
<div class="mui-demo"><ul class="x0"><li></li><li><ul><li class="x1">I'm sticky 0</li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 0</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 1</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 2</span></div></li></ul></li><li><ul><li class="x1">I'm sticky 1</li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 0</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 1</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 2</span></div></li></ul></li><li><ul><li class="x1">I'm sticky 2</li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 0</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 1</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 2</span></div></li></ul></li><li><ul><li class="x1">I'm sticky 3</li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 0</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 1</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 2</span></div></li></ul></li><li><ul><li class="x1">I'm sticky 4</li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 0</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 1</span></div></li><li class="x2"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Item 2</span></div></li></ul></li></ul></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding-top:0;isolation:isolate;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper);position:relative;overflow:auto;max-height:300px}.x1{box-sizing:border-box;line-height:48px;list-style:none;color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;padding-left:16px;padding-right:16px;position:sticky;top:0;z-index:1;background-color:var(--mui-palette-background-paper)}.x2{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x3{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 ul{padding:0}.MuiTypography-root:where(.x3 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x3 .MuiListItemText-secondary){display:block}</style>
```

```tsx:PinnedSubheaderList.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';

export default function PinnedSubheaderList() {
  return (
    <List
      sx={{
        width: '100%',
        maxWidth: 360,
        bgcolor: 'background.paper',
        position: 'relative',
        overflow: 'auto',
        maxHeight: 300,
        '& ul': { padding: 0 },
      }}
      subheader={<li />}
    >
      {[0, 1, 2, 3, 4].map((sectionId) => (
        <li key={`section-${sectionId}`}>
          <ul>
            <ListSubheader>{`I'm sticky ${sectionId}`}</ListSubheader>
            {[0, 1, 2].map((item) => (
              <ListItem key={`item-${sectionId}-${item}`}>
                <ListItemText primary={`Item ${item}`} />
              </ListItem>
            ))}
          </ul>
        </li>
      ))}
    </List>
  );
}
```
