---
title: "部品：Bottom Navigation・Breadcrumbs・Link・Pagination（4/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Pagination](https://mui.com/material-ui/react-pagination/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 角の丸いページ送り（Rounded pagination）

デモ「PaginationRounded」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#rounded-pagination)）

```html-embed
<div class="mui-demo"><div class="x0"><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x5" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x5" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x5" aria-label="Go to page 2" role="button">2</span></li><li><span class="x5" aria-label="Go to page 3" role="button">3</span></li><li><span class="x5" aria-label="Go to page 4" role="button">4</span></li><li><span class="x5" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x5" aria-label="Go to page 10" role="button">10</span></li><li><span class="x5" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x2,.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius)}.x5{border:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x2.Mui-selected{background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-selected{background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}</style>
```

```tsx
<Pagination count={10} shape="rounded" />
<Pagination count={10} variant="outlined" shape="rounded" />
```

:::details PaginationRounded.tsx（コードの全体、11行）
```tsx:PaginationRounded.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationRounded() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} shape="rounded" />
      <Pagination count={10} variant="outlined" shape="rounded" />
    </Stack>
  );
}
```
:::

## ページ送りの大きさ（Pagination size）

デモ「PaginationSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#pagination-size)）

```html-embed
<div class="mui-demo"><div class="x0"><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x5" aria-label="Go to previous page" role="button"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x5" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x5" aria-label="Go to page 2" role="button">2</span></li><li><span class="x5" aria-label="Go to page 3" role="button">3</span></li><li><span class="x5" aria-label="Go to page 4" role="button">4</span></li><li><span class="x5" aria-label="Go to page 5" role="button">5</span></li><li><div class="x7">…</div></li><li><span class="x5" aria-label="Go to page 10" role="button">10</span></li><li><span class="x5" aria-label="Go to next page" role="button"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x8" aria-label="Go to previous page" role="button"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x8" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x8" aria-label="Go to page 2" role="button">2</span></li><li><span class="x8" aria-label="Go to page 3" role="button">3</span></li><li><span class="x8" aria-label="Go to page 4" role="button">4</span></li><li><span class="x8" aria-label="Go to page 5" role="button">5</span></li><li><div class="xa">…</div></li><li><span class="x8" aria-label="Go to page 10" role="button">10</span></li><li><span class="x8" aria-label="Go to next page" role="button"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x5,.x2,.x8{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary)}.x2{min-width:26px;height:26px;border-radius:13px;margin:0 1px;padding:0 4px}.x8{min-width:40px;height:40px;border-radius:20px;padding:0 10px;font-size:0.9375rem}.x6,.x3,.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x3{font-size:1.125rem}.x9{font-size:1.375rem}.x7,.x4,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.x4{min-width:26px;border-radius:13px;margin:0 1px;padding:0 4px}.xa{min-width:40px;border-radius:20px;padding:0 10px;font-size:0.9375rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x2.Mui-selected{background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-selected{background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x7.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x8.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x8.Mui-selected{background-color:var(--mui-palette-action-selected)}.x8.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x8.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.xa.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Pagination count={10} size="small" />
<Pagination count={10} />
<Pagination count={10} size="large" />
```

:::details PaginationSize.tsx（コードの全体、12行）
```tsx:PaginationSize.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationSize() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} size="small" />
      <Pagination count={10} />
      <Pagination count={10} size="large" />
    </Stack>
  );
}
```
:::

## ボタン（Buttons）

必要に応じて、最初のページと最後のページへのボタンを有効にしたり、前のページと次のページへのボタンを無効にしたりできます。

デモ「PaginationButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#buttons)）

```html-embed
<div class="mui-demo"><div class="x0"><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to first page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"></path></svg></span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li><li><span class="x2" aria-label="Go to last page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x2.Mui-selected{background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Pagination count={10} showFirstButton showLastButton />
<Pagination count={10} hidePrevButton hideNextButton />
```

:::details PaginationButtons.tsx（コードの全体、11行）
```tsx:PaginationButtons.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationButtons() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} showFirstButton showLastButton />
      <Pagination count={10} hidePrevButton hideNextButton />
    </Stack>
  );
}
```
:::

## アイコンのカスタマイズ（Custom icons）

操作のアイコンはカスタマイズできます。

デモ「CustomIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#custom-icons)）

```html-embed
<div class="mui-demo"><div class="x0"><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"></path></svg></span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x2.Mui-selected{background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Pagination
  count={10}
  renderItem={(item) => (
    <PaginationItem
      slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
      {...item}
    />
  )}
/>
```

:::details CustomIcons.tsx（コードの全体、21行）
```tsx:CustomIcons.tsx
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function CustomIcons() {
  return (
    <Stack spacing={2}>
      <Pagination
        count={10}
        renderItem={(item) => (
          <PaginationItem
            slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
            {...item}
          />
        )}
      />
    </Stack>
  );
}
```
:::

## ページの範囲（Pagination ranges）

現在のページの両側にいくつの数字を表示するかを`siblingCount` propで、最初と最後のページ番号の隣にいくつ表示するかを`boundaryCount` propで指定できます。

デモ「PaginationRanges」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#pagination-ranges)）

```html-embed
<div class="mui-demo"><div class="x0"><nav aria-label="pagination navigation"><ul class="x1"><li><span class="x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="x2" aria-label="Go to page 1" role="button">1</span></li><li><div class="x4">…</div></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 6" role="button">6</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 11" role="button">11</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="x2" aria-label="Go to page 1" role="button">1</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 6" role="button">6</span></li><li><span class="x2" aria-label="Go to page 7" role="button">7</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 11" role="button">11</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav> <nav aria-label="pagination navigation"><ul class="x1"><li><span class="x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="x2" aria-label="Go to page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><div class="x4">…</div></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 6" role="button">6</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to page 11" role="button">11</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="x2" aria-label="Go to page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 6" role="button">6</span></li><li><span class="x2" aria-label="Go to page 7" role="button">7</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to page 11" role="button">11</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2.Mui-selected{background-color:var(--mui-palette-action-selected)}</style>
```

```tsx
<Pagination count={11} defaultPage={6} siblingCount={0} />
<Pagination count={11} defaultPage={6} /> {/* Default ranges */}
<Pagination count={11} defaultPage={6} siblingCount={0} boundaryCount={2} />
<Pagination count={11} defaultPage={6} boundaryCount={2} />
```

:::details PaginationRanges.tsx（コードの全体、13行）
```tsx:PaginationRanges.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationRanges() {
  return (
    <Stack spacing={2}>
      <Pagination count={11} defaultPage={6} siblingCount={0} />
      <Pagination count={11} defaultPage={6} /> {/* Default ranges */}
      <Pagination count={11} defaultPage={6} siblingCount={0} boundaryCount={2} />
      <Pagination count={11} defaultPage={6} boundaryCount={2} />
    </Stack>
  );
}
```
:::

## 制御されたページ送り（Controlled pagination）

デモ「PaginationControlled」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#controlled-pagination)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1">Page: 1</p><nav aria-label="pagination navigation"><ul class="x2"><li><span class="Mui-disabled Mui-disabled x3" aria-label="Go to previous page" role="button"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x3" aria-label="Go to page 2" role="button">2</span></li><li><span class="x3" aria-label="Go to page 3" role="button">3</span></li><li><span class="x3" aria-label="Go to page 4" role="button">4</span></li><li><span class="x3" aria-label="Go to page 5" role="button">5</span></li><li><div class="x5">…</div></li><li><span class="x3" aria-label="Go to page 10" role="button">10</span></li><li><span class="x3" aria-label="Go to next page" role="button"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2{display:flex}.x0{flex-direction:column}.x2{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary)}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x3.Mui-selected{background-color:var(--mui-palette-action-selected)}.x3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x5.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Typography>Page: {page}</Typography>
<Pagination count={10} page={page} onChange={handleChange} />
```

:::details PaginationControlled.tsx（コードの全体、18行）
```tsx:PaginationControlled.tsx
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationControlled() {
  const [page, setPage] = React.useState(1);
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <Stack spacing={2}>
      <Typography>Page: {page}</Typography>
      <Pagination count={10} page={page} onChange={handleChange} />
    </Stack>
  );
}
```
:::

## ルーターとの連携（Router integration）

デモ「PaginationLink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#router-integration)）

```html-embed
<div class="mui-demo"><nav aria-label="pagination navigation"><ul class="x0"><li><a class="Mui-disabled Mui-disabled x1" tabindex="-1" aria-disabled="true" aria-label="Go to previous page" data-discover="true"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></a></li><li><a class="Mui-selected x1" tabindex="0" aria-current="page" aria-label="page 1" data-discover="true">1</a></li><li><a class="x1" tabindex="0" aria-label="Go to page 2" data-discover="true">2</a></li><li><a class="x1" tabindex="0" aria-label="Go to page 3" data-discover="true">3</a></li><li><a class="x1" tabindex="0" aria-label="Go to page 4" data-discover="true">4</a></li><li><a class="x1" tabindex="0" aria-label="Go to page 5" data-discover="true">5</a></li><li><div class="x3">…</div></li><li><a class="x1" tabindex="0" aria-label="Go to page 10" data-discover="true">10</a></li><li><a class="x1" tabindex="0" aria-label="Go to next page" data-discover="true"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></a></li></ul></nav></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x1.Mui-selected{background-color:var(--mui-palette-action-selected)}.x1.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x1.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
  <Routes>
    <Route path="*" element={<Content />} />
  </Routes>
</MemoryRouter>
```

:::details PaginationLink.tsx（コードの全体、32行）
```tsx:PaginationLink.tsx
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router';
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';

function Content() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const page = parseInt(query.get('page') || '1', 10);
  return (
    <Pagination
      page={page}
      count={10}
      renderItem={(item) => (
        <PaginationItem
          component={Link}
          to={`/inbox${item.page === 1 ? '' : `?page=${item.page}`}`}
          {...item}
        />
      )}
    />
  );
}

export default function PaginationLink() {
  return (
    <MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
      <Routes>
        <Route path="*" element={<Content />} />
      </Routes>
    </MemoryRouter>
  );
}
```
:::
