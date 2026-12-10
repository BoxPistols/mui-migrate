---
title: "部品：Avatar・Badge・Chip・Divider（4/6）基本のチップ（Basic chip）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので6章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Chip](https://mui.com/material-ui/react-chip/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 基本のチップ（Basic chip）

`Chip`コンポーネントは、枠線と塗りつぶしのスタイルに対応しています。

デモ「BasicChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#basic-chip)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><span class="x2">Chip Filled</span></div><div class="x3"><span class="x4">Chip Outlined</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x3{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x3{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2,.x4{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x4{padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx
<Chip label="Chip Filled" />
<Chip label="Chip Outlined" variant="outlined" />
```

:::details BasicChips.tsx（コードの全体、11行）
```tsx:BasicChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function BasicChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Chip Filled" />
      <Chip label="Chip Outlined" variant="outlined" />
    </Stack>
  );
}
```
:::

## チップの操作（Chip actions）

次の操作を使えます。

- `onClick` propを定義したチップは、フォーカス、ホバー、クリックで見た目が変わります。
- `onDelete` propを定義したチップは、削除のアイコンを表示します。このアイコンはホバーで見た目が変わります。

### クリックできるチップ（Clickable）

デモ「ClickableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" tabindex="0" role="button"><span class="x2">Clickable</span></div><div class="x3" tabindex="0" role="button"><span class="x4">Clickable</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x3{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2,.x4{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x4{padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx
<Chip label="Clickable" onClick={handleClick} />
<Chip label="Clickable" variant="outlined" onClick={handleClick} />
```

:::details ClickableChips.tsx（コードの全体、15行）
```tsx:ClickableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Clickable" onClick={handleClick} />
      <Chip label="Clickable" variant="outlined" onClick={handleClick} />
    </Stack>
  );
}
```
:::

### 削除できるチップ（Deletable）

デモ「DeletableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#deletable)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" tabindex="0" role="button"><span class="x2">Deletable</span><svg class="MuiChip-deleteIcon x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><div class="x4" tabindex="0" role="button"><span class="x5">Deletable</span><svg class="MuiChip-deleteIcon x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x4{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2,.x5{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x5{padding-left:11px;padding-right:11px}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x1 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x4 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x4 .MuiChip-deleteIcon{margin-right:5px}</style>
```

```tsx
<Chip label="Deletable" onDelete={handleDelete} />
<Chip label="Deletable" variant="outlined" onDelete={handleDelete} />
```

:::details DeletableChips.tsx（コードの全体、15行）
```tsx:DeletableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function DeletableChips() {
  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Deletable" onDelete={handleDelete} />
      <Chip label="Deletable" variant="outlined" onDelete={handleDelete} />
    </Stack>
  );
}
```
:::

### クリックも削除もできるチップ（Clickable and deletable）

デモ「ClickableAndDeletableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable-and-deletable)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" tabindex="0" role="button"><span class="x2">Clickable Deletable</span><svg class="MuiChip-deleteIcon x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><div class="x4" tabindex="0" role="button"><span class="x5">Clickable Deletable</span><svg class="MuiChip-deleteIcon x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x4{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2,.x5{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x5{padding-left:11px;padding-right:11px}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x1 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x4 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x4 .MuiChip-deleteIcon{margin-right:5px}</style>
```

```tsx
<Chip
  label="Clickable Deletable"
  onClick={handleClick}
  onDelete={handleDelete}
/>
<Chip
  label="Clickable Deletable"
  variant="outlined"
  onClick={handleClick}
  onDelete={handleDelete}
/>
```

:::details ClickableAndDeletableChips.tsx（コードの全体、28行）
```tsx:ClickableAndDeletableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableAndDeletableChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip
        label="Clickable Deletable"
        onClick={handleClick}
        onDelete={handleDelete}
      />
      <Chip
        label="Clickable Deletable"
        variant="outlined"
        onClick={handleClick}
        onDelete={handleDelete}
      />
    </Stack>
  );
}
```
:::

### クリックできるリンク（Clickable link）

デモ「ClickableLinkChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable-link)）

```html-embed
<div class="mui-demo"><div class="x0"><a class="x1" tabindex="0"><span class="x2">Clickable Link</span></a><a class="x3" tabindex="0"><span class="x4">Clickable Link</span></a></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x3{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2,.x4{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x4{padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx
<Chip label="Clickable Link" component="a" href="#basic-chip" clickable />
<Chip
  label="Clickable Link"
  component="a"
  href="#basic-chip"
  variant="outlined"
  clickable
/>
```

:::details ClickableLinkChips.tsx（コードの全体、17行）
```tsx:ClickableLinkChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableLinkChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Clickable Link" component="a" href="#basic-chip" clickable />
      <Chip
        label="Clickable Link"
        component="a"
        href="#basic-chip"
        variant="outlined"
        clickable
      />
    </Stack>
  );
}
```
:::

### 独自の削除のアイコン（Custom delete icon）

デモ「CustomDeleteIconChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#custom-delete-icon)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" tabindex="0" role="button"><span class="x2">Custom delete icon</span><svg class="MuiChip-deleteIcon x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"></path></svg></div><div class="x4" tabindex="0" role="button"><span class="x5">Custom delete icon</span><svg class="MuiChip-deleteIcon x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x4{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2,.x5{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x5{padding-left:11px;padding-right:11px}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x1 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x4 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;margin:0 5px 0 -6px}.x4 .MuiChip-deleteIcon{margin-right:5px}</style>
```

```tsx
<Chip
  label="Custom delete icon"
  onClick={handleClick}
  onDelete={handleDelete}
  deleteIcon={<DoneIcon />}
/>
<Chip
  label="Custom delete icon"
  onClick={handleClick}
  onDelete={handleDelete}
  deleteIcon={<DeleteIcon />}
  variant="outlined"
/>
```

:::details CustomDeleteIconChips.tsx（コードの全体、32行）
```tsx:CustomDeleteIconChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import DoneIcon from '@mui/icons-material/Done';
import DeleteIcon from '@mui/icons-material/Delete';

export default function CustomDeleteIconChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip
        label="Custom delete icon"
        onClick={handleClick}
        onDelete={handleDelete}
        deleteIcon={<DoneIcon />}
      />
      <Chip
        label="Custom delete icon"
        onClick={handleClick}
        onDelete={handleDelete}
        deleteIcon={<DeleteIcon />}
        variant="outlined"
      />
    </Stack>
  );
}
```
:::

## チップの装飾（Chip adornments）

コンポーネントの先頭に装飾を足せます。

アバターを足すには`avatar` propを、アイコンを足すには`icon` propを使います。

### アバターのチップ（Avatar chip）

デモ「AvatarChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#avatar-chip)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="MuiChip-avatar x2">M</div><span class="x3">Avatar</span></div><div class="x4"><div class="MuiChip-avatar x5"><img alt="Natacha" class="x6" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><span class="x7">Avatar</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black,#000);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white,#fff);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x4{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x4{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x5,.x2{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x2{color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x3,.x7{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x7{padding-left:11px;padding-right:11px}.x6{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x1 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}@media (forced-colors: active){.x2{box-sizing:border-box;border:1px solid ButtonBorder}}.x4 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.x4 .MuiChip-avatar{margin-left:4px}</style>
```

```tsx
<Chip avatar={<Avatar>M</Avatar>} label="Avatar" />
<Chip
  avatar={<Avatar alt="Natacha" src="/static/images/avatar/1.jpg" />}
  label="Avatar"
  variant="outlined"
/>
```

:::details AvatarChips.tsx（コードの全体、16行）
```tsx:AvatarChips.tsx
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function AvatarChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip avatar={<Avatar>M</Avatar>} label="Avatar" />
      <Chip
        avatar={<Avatar alt="Natacha" src="/static/images/avatar/1.jpg" />}
        label="Avatar"
        variant="outlined"
      />
    </Stack>
  );
}
```
:::

### アイコンのチップ（Icon chip）

デモ「IconChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#icon-chip)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><svg class="MuiChip-icon x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 11.75c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25m6 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8 0-.29.02-.58.05-.86 2.36-1.05 4.23-2.98 5.21-5.37C11.07 8.33 14.05 10 17.42 10c.78 0 1.53-.09 2.25-.26.21.71.33 1.47.33 2.26 0 4.41-3.59 8-8 8"></path></svg><span class="x3">With Icon</span></div><div class="x4"><svg class="MuiChip-icon x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 11.75c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25m6 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8 0-.29.02-.58.05-.86 2.36-1.05 4.23-2.98 5.21-5.37C11.07 8.33 14.05 10 17.42 10c.78 0 1.53-.09 2.25-.26.21.71.33 1.47.33 2.26 0 4.41-3.59 8-8 8"></path></svg><span class="x5">With Icon</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700,#616161);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300,#e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x4{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x4{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x3,.x5{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x5{padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x1 .MuiChip-icon{margin-left:5px;margin-right:-6px}.x1 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.x4 .MuiChip-icon{margin-left:5px;margin-right:-6px}.x4 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.x4 .MuiChip-icon{margin-left:4px}</style>
```

```tsx
<Chip icon={<FaceIcon />} label="With Icon" />
<Chip icon={<FaceIcon />} label="With Icon" variant="outlined" />
```

:::details IconChips.tsx（コードの全体、12行）
```tsx:IconChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import FaceIcon from '@mui/icons-material/Face';

export default function IconChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip icon={<FaceIcon />} label="With Icon" />
      <Chip icon={<FaceIcon />} label="With Icon" variant="outlined" />
    </Stack>
  );
}
```
:::

## チップの色（Color chip）

`color` propを使うと、テーマのパレットから色を指定できます。

デモ「ColorChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#color-chip)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><span class="x3">primary</span></div><div class="x4"><span class="x3">success</span></div></div><div class="x1"><div class="x5"><span class="x6">primary</span></div><div class="x7"><span class="x6">success</span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-success-main:#2e7d32;--mui-palette-success-contrastText:#fff;--mui-palette-success-mainChannel:46 125 50;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-success-main:#66bb6a;--mui-palette-success-contrastText:rgba(0,0,0,0.87);--mui-palette-success-mainChannel:102 187 106;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column;align-items:center}.x1{flex-direction:row}.x2,.x5,.x4,.x7{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x2,.x5{background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.x5{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder);color:var(--mui-palette-primary-main);border:1px solid rgba(var(--mui-palette-primary-mainChannel) / 0.7)}.x4,.x7{background-color:var(--mui-palette-success-main);color:var(--mui-palette-success-contrastText)}.x7{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder);color:var(--mui-palette-success-main);border:1px solid rgba(var(--mui-palette-success-mainChannel) / 0.7)}.x3,.x6{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x6{padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx
<Stack direction="row" spacing={1}>
  <Chip label="primary" color="primary" />
  <Chip label="success" color="success" />
</Stack>
<Stack direction="row" spacing={1}>
  <Chip label="primary" color="primary" variant="outlined" />
  <Chip label="success" color="success" variant="outlined" />
</Stack>
```

:::details ColorChips.tsx（コードの全体、17行）
```tsx:ColorChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ColorChips() {
  return (
    <Stack spacing={1} sx={{ alignItems: 'center' }}>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" />
        <Chip label="success" color="success" />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" variant="outlined" />
        <Chip label="success" color="success" variant="outlined" />
      </Stack>
    </Stack>
  );
}
```
:::

## チップの大きさ（Sizes chip）

`size` propを使うと、小さいChipを指定できます。

デモ「SizesChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#sizes-chip)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><span class="x2">Small</span></div><div class="x3"><span class="x4">Small</span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700,#616161);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x3{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.x3{background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.x2,.x4{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x2{padding-left:8px;padding-right:8px}.x4{padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx
<Chip label="Small" size="small" />
<Chip label="Small" size="small" variant="outlined" />
```

:::details SizesChips.tsx（コードの全体、11行）
```tsx:SizesChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function SizesChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Small" size="small" />
      <Chip label="Small" size="small" variant="outlined" />
    </Stack>
  );
}
```
:::

## 複数行のチップ（Multiline chip）

既定では、Chipはラベルを1行だけで表示します。複数行の内容に対応させるには、`sx` propを使って、Chipコンポーネントに`height:auto`を、`label`のスタイルに`whiteSpace: normal`を足します。

デモ「MultilineChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#multiline-chip)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><span class="MuiChip-label x2">This is a chip that has multiple lines.</span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100px}.x1{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:auto}.x2{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 .MuiChip-label{display:block;white-space:normal}</style>
```

```tsx
<Chip
  sx={{
    height: 'auto',
    '& .MuiChip-label': {
      display: 'block',
      whiteSpace: 'normal',
    },
  }}
  label="This is a chip that has multiple lines."
/>
```

:::details MultilineChips.tsx（コードの全体、19行）
```tsx:MultilineChips.tsx
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';

export default function MultilineChips() {
  return (
    <Box sx={{ width: 100 }}>
      <Chip
        sx={{
          height: 'auto',
          '& .MuiChip-label': {
            display: 'block',
            whiteSpace: 'normal',
          },
        }}
        label="This is a chip that has multiple lines."
      />
    </Box>
  );
}
```
:::
