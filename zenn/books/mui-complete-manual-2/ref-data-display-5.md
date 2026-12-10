---
title: "部品：Avatar・Badge・Chip・Divider（5/6）チップの配列（Chip array）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので6章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Chip](https://mui.com/material-ui/react-chip/)
- [Divider](https://mui.com/material-ui/react-divider/)
- [Avatar API](https://mui.com/material-ui/api/avatar/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## チップの配列（Chip array）

値の配列から複数のチップをレンダーする例です。チップを削除すると、配列からも取り除かれます。なお、`onClick` propを定義していないため、`Chip`はフォーカスできますが、クリックやタッチをしても浮き上がる表示にはなりません。

デモ「ChipsArray」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#chip-array)）

```html-embed
<div class="mui-demo"><ul class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><li class="x1"><div class="x2" tabindex="0" role="button"><span class="x3">Angular</span><svg class="MuiChip-deleteIcon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li><li class="x1"><div class="x2" tabindex="0" role="button"><span class="x3">jQuery</span><svg class="MuiChip-deleteIcon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li><li class="x1"><div class="x2" tabindex="0" role="button"><span class="x3">Polymer</span><svg class="MuiChip-deleteIcon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li><li class="x1"><div class="x5"><svg class="MuiChip-icon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5m-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11m3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5"></path></svg><span class="x3">React</span></div></li><li class="x1"><div class="x2" tabindex="0" role="button"><span class="x3">Vue.js</span><svg class="MuiChip-deleteIcon x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li></ul></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700,#616161);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300,#e0e0e0);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;justify-content:center;flex-wrap:wrap;list-style:none;padding:calc(0.5 * var(--mui-spacing));margin:0}.x1{margin:calc(0.5 * var(--mui-spacing))}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x3{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 .MuiChip-icon{margin-left:5px;margin-right:-6px}.x2 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x2 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.x5 .MuiChip-icon{margin-left:5px;margin-right:-6px}.x5 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x5 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}</style>
```

:::details ChipsArray.tsx（コード、60行）
```tsx:ChipsArray.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import TagFacesIcon from '@mui/icons-material/TagFaces';

interface ChipData {
  key: number;
  label: string;
}

const ListItem = styled('li')(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

export default function ChipsArray() {
  const [chipData, setChipData] = React.useState<readonly ChipData[]>([
    { key: 0, label: 'Angular' },
    { key: 1, label: 'jQuery' },
    { key: 2, label: 'Polymer' },
    { key: 3, label: 'React' },
    { key: 4, label: 'Vue.js' },
  ]);

  const handleDelete = (chipToDelete: ChipData) => () => {
    setChipData((chips) => chips.filter((chip) => chip.key !== chipToDelete.key));
  };

  return (
    <Paper
      sx={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        listStyle: 'none',
        p: 0.5,
        m: 0,
      }}
      component="ul"
    >
      {chipData.map((data) => {
        let icon;

        if (data.label === 'React') {
          icon = <TagFacesIcon />;
        }

        return (
          <ListItem key={data.key}>
            <Chip
              icon={icon}
              label={data.label}
              onDelete={data.label === 'React' ? undefined : handleDelete(data)}
            />
          </ListItem>
        );
      })}
    </Paper>
  );
}
```
:::

## チップを試す場所（Chip playground）

デモ「ChipsPlayground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#chip-playground)）

コードは291行あるので載せていません。[ChipsPlayground.jsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/chips/ChipsPlayground.jsx)

## アクセシビリティ（Accessibility）

Chipが削除できるかクリックできる場合、Chipはタブ順の中のボタンになります。Chipにフォーカスがあるとき（たとえばTabキーで移ったとき）、`Backspace`か`Delete`を離す（`keyup`イベント）と`onDelete`ハンドラーが呼ばれ、`Escape`を離すとChipからフォーカスが外れます。

# 区切り線（Divider）

Dividerコンポーネントは、要素をまとめて見た目の階層を補強するための、細く目立たない線を表示します。

:::message
【この本の注釈】このページの要点
- Dividerは、既定では濃い灰色の`<hr>`としてレンダーされます
- バリアントは`fullWidth`（既定）・`inset`・`middle`の3つです
- 縦の区切り線は`orientation="vertical"`で作り、flexのコンテナーの中では`flexItem`を付けます
- 飾りとして使うときは`aria-hidden="true"`を付け、スクリーンリーダーに読ませないようにします
:::

## はじめに（Introduction）

Material UIのDividerコンポーネントは、既定では濃い灰色の`<hr>`としてレンダーされます。スタイルを手早く調整するための便利なpropsをいくつか持っています。

デモ「IntroDivider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#introduction)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><div class="x3">Toothbrush</div><div class="x4">$4.50</div></div><p class="x5">Pinstriped cornflower blue cotton blouse takes you on a walk to the park or just down the hall.</p></div><hr class="x6"><div class="x1"><p class="x7">Select type</p><div class="x8"><div class="x9"><span class="xa">Soft</span></div><div class="xb"><span class="xa">Medium</span></div><div class="xb"><span class="xa">Hard</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);overflow:hidden;max-width:360px}.x1{padding:calc(2 * var(--mui-spacing))}.x8,.x2{display:flex;flex-direction:row}.x2{justify-content:space-between;align-items:center}.x3,.x5,.x7,.x4,.x6{margin:0}.x3,.x5,.x7,.x4{font-family:"Roboto","Helvetica","Arial",sans-serif}.x3,.x5,.x7{font-weight:400}.x3{font-size:1.5rem;line-height:1.334;letter-spacing:0em;margin-bottom:0.35em}.x5,.x7{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x5{color:var(--mui-palette-text-secondary)}.x7{margin-bottom:0.35em}.x4{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:0.35em}.x6{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.xb,.x9{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.x9{background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.xa{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx:IntroDivider.tsx
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

export default function IntroDivider() {
  return (
    <Card variant="outlined" sx={{ maxWidth: 360 }}>
      <Box sx={{ p: 2 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography gutterBottom variant="h5" component="div">
            Toothbrush
          </Typography>
          <Typography gutterBottom variant="h6" component="div">
            $4.50
          </Typography>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Pinstriped cornflower blue cotton blouse takes you on a walk to the park or
          just down the hall.
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography gutterBottom variant="body2">
          Select type
        </Typography>
        <Stack direction="row" spacing={1}>
          <Chip color="primary" label="Soft" size="small" />
          <Chip label="Medium" size="small" />
          <Chip label="Hard" size="small" />
        </Stack>
      </Box>
    </Card>
  );
}
```

## 基本（Basics）

```jsx
import Divider from '@mui/material/Divider';
```

### バリアント（Variants）

Dividerコンポーネントは、`fullWidth`（既定）、`inset`、`middle`の3つのバリアントに対応しています。

デモ「DividerVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#variants)）

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">Full width variant below</span></div></li><li class="x4" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">Inset variant below</span></div></li><li class="x5" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">Middle variant below</span></div></li><li class="x6" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">List item</span></div></li></ul></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding-top:0;padding-bottom:0;width:100%;max-width:360px;border-radius:calc(2 * var(--mui-shape-borderRadius));border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-background-paper)}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x2{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x3,.x4,.x5,.x6{margin:0}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x4,.x5,.x6{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x5{margin-left:72px}.x6{margin-left:calc(2 * var(--mui-spacing));margin-right:calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x2 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x2 .MuiListItemText-secondary){display:block}</style>
```

```tsx:DividerVariants.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

const style = {
  py: 0,
  width: '100%',
  maxWidth: 360,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  backgroundColor: 'background.paper',
};

export default function DividerVariants() {
  return (
    <List sx={style}>
      <ListItem>
        <ListItemText primary="Full width variant below" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Inset variant below" />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem>
        <ListItemText primary="Middle variant below" />
      </ListItem>
      <Divider variant="middle" component="li" />
      <ListItem>
        <ListItemText primary="List item" />
      </ListItem>
    </List>
  );
}
```

### 向き（Orientation）

Dividerを横から縦に変えるには、`orientation` propを使います。縦の向きを使うとき、DividerはWAI-ARIAの[仕様](https://www.w3.org/TR/wai-aria-1.2/#separator)に従うため、`<hr>`の代わりに、対応するアクセシビリティの属性を持つ`<div>`をレンダーします。

デモ「VerticalDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#orientation)）

```html-embed
<div class="mui-demo"><div class="x0"><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg><div class="MuiDivider-root x2" role="separator" aria-orientation="vertical"></div><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;align-items:center;border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-secondary)}.x1{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x2{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 svg{margin:var(--mui-spacing)}.x0 .MuiDivider-root{margin-left:calc(0.5 * var(--mui-spacing));margin-right:calc(0.5 * var(--mui-spacing))}</style>
```

```tsx
<FormatAlignLeftIcon />
<FormatAlignCenterIcon />
<FormatAlignRightIcon />
<Divider orientation="vertical" flexItem />
<FormatBoldIcon />
```

:::details VerticalDividers.tsx（コードの全体、34行）
```tsx:VerticalDividers.tsx
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import Box from '@mui/material/Box';
import Divider, { dividerClasses } from '@mui/material/Divider';

export default function VerticalDividers() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
        [`& .${dividerClasses.root}`]: {
          mx: 0.5,
        },
      }}
    >
      <FormatAlignLeftIcon />
      <FormatAlignCenterIcon />
      <FormatAlignRightIcon />
      <Divider orientation="vertical" flexItem />
      <FormatBoldIcon />
    </Box>
  );
}
```
:::

### flexの項目（Flex item）

flexのコンテナーの中でDividerを使うときは、`flexItem` propを使って表示します。

デモ「FlexDivider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#flex-item)）

```html-embed
<div class="mui-demo"><div class="x0"><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg><div class="x2" role="separator" aria-orientation="vertical"></div><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z"></path></svg></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:inline-flex;align-items:center;border:1px solid;border-color:var(--mui-palette-divider);border-radius:calc(2 * var(--mui-shape-borderRadius));background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-secondary)}.x1{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x2{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing);height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 svg{margin:var(--mui-spacing)}</style>
```

```tsx
<FormatBoldIcon />
<Divider orientation="vertical" variant="middle" flexItem />
<FormatItalicIcon />
```

:::details FlexDivider.tsx（コードの全体、27行）
```tsx:FlexDivider.tsx
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

export default function FlexDivider() {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
      }}
    >
      <FormatBoldIcon />
      <Divider orientation="vertical" variant="middle" flexItem />
      <FormatItalicIcon />
    </Box>
  );
}
```
:::

### 子要素を持つ場合（With children）

Dividerで包んだ要素の位置をそろえるには、`textAlign` propを使います。

デモ「DividerText」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#with-children)）

```html-embed
<div class="mui-demo"><div class="x0"><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="x1" role="separator" aria-orientation="horizontal"><span class="x2">CENTER</span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="x3" role="separator" aria-orientation="horizontal"><span class="x2">LEFT</span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="x4" role="separator" aria-orientation="horizontal"><span class="x2">RIGHT</span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="x1" role="separator" aria-orientation="horizontal"><span class="x2"><div class="x5"><span class="x6">Chip</span></div></span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.x1,.x3,.x4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;display:flex;text-align:center;border:0;border-top-style:solid;border-left-style:solid}.x2{display:inline-block;padding-left:calc(var(--mui-spacing) * 1.2);padding-right:calc(var(--mui-spacing) * 1.2);white-space:nowrap}.x5{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.x6{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1::before,.x1::after{content:"";align-self:center}.x1::before,.x1::after{width:100%;border-top:thin solid var(--mui-palette-divider);border-top-style:inherit}.x3::before,.x3::after{content:"";align-self:center}.x3::before,.x3::after{width:100%;border-top:thin solid var(--mui-palette-divider);border-top-style:inherit}.x3::before{width:10%}.x3::after{width:90%}.x4::before,.x4::after{content:"";align-self:center}.x4::before,.x4::after{width:100%;border-top:thin solid var(--mui-palette-divider);border-top-style:inherit}.x4::before{width:90%}.x4::after{width:10%}</style>
```

```tsx
<Root>
  {content}
  <Divider>CENTER</Divider>
  {content}
  <Divider textAlign="left">LEFT</Divider>
  {content}
  <Divider textAlign="right">RIGHT</Divider>
  {content}
  <Divider>
    <Chip label="Chip" size="small" />
  </Divider>
  {content}
</Root>
```

:::details DividerText.tsx（コードの全体、34行）
```tsx:DividerText.tsx
import { styled } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';

const Root = styled('div')(({ theme }) => ({
  width: '100%',
  ...theme.typography.body2,
  color: (theme.vars || theme).palette.text.secondary,
  '& > :not(style) ~ :not(style)': {
    marginTop: theme.spacing(2),
  },
}));

export default function DividerText() {
  const content = (
    <p>{`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`}</p>
  );

  return (
    <Root>
      {content}
      <Divider>CENTER</Divider>
      {content}
      <Divider textAlign="left">LEFT</Divider>
      {content}
      <Divider textAlign="right">RIGHT</Divider>
      {content}
      <Divider>
        <Chip label="Chip" size="small" />
      </Divider>
      {content}
    </Root>
  );
}
```
:::

## カスタマイズ（Customization）

### Listと一緒に使う（Use with a List）

Listの項目を区切るためにDividerを使うときは、`component` propを使って`<li>`としてレンダーしてください。そうしないと、正しいHTMLの要素になりません。

デモ「ListDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#use-with-a-list)）

```html-embed
<div class="mui-demo"><ul class="x0" aria-label="mailbox folders"><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">Inbox</span></div></li><li class="x4" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">Drafts</span></div></li><li class="x4" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">Trash</span></div></li><li class="x4" role="separator" aria-orientation="horizontal"></li><li class="x1"><div class="x2"><span class="MuiTypography-root MuiListItemText-primary x3">Spam</span></div></li></ul></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding:0;width:100%;max-width:360px;border-radius:calc(2 * var(--mui-shape-borderRadius));border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-background-paper)}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x2{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x2 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x2 .MuiListItemText-secondary){display:block}</style>
```

```tsx:ListDividers.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

const style = {
  p: 0,
  width: '100%',
  maxWidth: 360,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  backgroundColor: 'background.paper',
};

export default function ListDividers() {
  return (
    <List sx={style} aria-label="mailbox folders">
      <ListItem>
        <ListItemText primary="Inbox" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Drafts" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Trash" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Spam" />
      </ListItem>
    </List>
  );
}
```

### アイコンのまとまり（Icon grouping）

次のデモは、`variant="middle"`と`orientation="vertical"`のpropsを組み合わせる方法を示します。

デモ「VerticalDividerMiddle」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#icon-grouping)）

```html-embed
<div class="mui-demo"><div class="x0"><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg><div class="MuiDivider-root x2" role="separator" aria-orientation="vertical"></div><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);overflow:hidden;display:flex;color:var(--mui-palette-text-secondary)}.x1{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x2{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing);height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 svg{margin:var(--mui-spacing)}.x0 .MuiDivider-root{margin-left:calc(0.5 * var(--mui-spacing));margin-right:calc(0.5 * var(--mui-spacing))}</style>
```

```tsx:VerticalDividerMiddle.tsx
import Card from '@mui/material/Card';
import Divider, { dividerClasses } from '@mui/material/Divider';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatBoldIcon from '@mui/icons-material/FormatBold';

export default function VerticalDividerMiddle() {
  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
        [`& .${dividerClasses.root}`]: {
          mx: 0.5,
        },
      }}
    >
      <FormatAlignLeftIcon />
      <FormatAlignCenterIcon />
      <FormatAlignRightIcon />
      <Divider orientation="vertical" variant="middle" flexItem />
      <FormatBoldIcon />
    </Card>
  );
}
```

## アクセシビリティ（Accessibility）

Dividerは`<hr>`要素で、暗黙の`separator`のロールを持つため、スクリーンリーダーには「Horizontal Splitter」（`orientation` propを使っている場合はvertical）として読み上げられます。

純粋に見た目のための要素として使う場合は、`aria-hidden="true"`を設定することを勧めます。こうすると、スクリーンリーダーはこの要素を飛ばします。

```js
<Divider aria-hidden="true" />
```

文字やチップのようなほかの要素を包むためにDividerを使う場合は、`component` propを使ってレンダーする要素を素の`<div>`に変え、`role="presentation"`を設定することを勧めます。こうすると、中の要素の意味を保ったまま、Divider自体はスクリーンリーダーに読み上げられなくなります。

```js
<Divider component="div" role="presentation">
  <Typography>Text element</Typography>
</Divider>
```

## 構造（Anatomy）

Dividerコンポーネントは、ルートの`<hr>`でできています。

```html
<hr class="MuiDivider-root">
  <!-- Divider children goes here -->
</hr>
```

# APIリファレンス

## Avatar API

ReactのAvatarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](https://mui.com/material-ui/react-avatar/)

### インポート（Import）
```jsx
import Avatar from '@mui/material/Avatar';
// or
import { Avatar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| alt | string | \- | srcまたはsrcSetと組み合わせて、描画するimg要素にalt属性を与えるのに使います。 |
| children | node | \- | srcが設定されていない場合に、Avatarの中にアイコンや文字の要素を描画するのに使います。要素か、単なる文字列を渡せます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sizes | string | \- | img要素のsizes属性です。 |
| slotProps | { fallback?: func\| object, img?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { fallback?: elementType, img?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| src | string | \- | img要素のsrc属性です。 |
| srcSet | string | \- | img要素のsrcSet属性です。レスポンシブな画像の表示にはこの属性を使います。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | アバターの形です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiAvatar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAvatar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| img | .MuiAvatar-img | 'img' | imgスロットを描画するコンポーネントです。 |
| fallback | .MuiAvatar-fallback | Person icon | fallbackスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatar-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-colorDefault | colorDefault | srcもsrcSetも無い場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-rounded | rounded | variant="rounded"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-square | square | variant="square"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Avatar/Avatar.js)を見ることを検討してください。
