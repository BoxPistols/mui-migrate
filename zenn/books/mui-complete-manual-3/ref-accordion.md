---
title: "部品：Accordion・App Bar（1/6）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので6章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Accordion](https://mui.com/material-ui/react-accordion/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# Accordion

Accordionコンポーネントを使うと、利用者はページの中の関連する内容の区切りを表示したり隠したりできます。

:::message
【この本の注釈】このページの要点
- Accordionは、Accordion・Accordion Summary・Accordion Details・Accordion Actionsの4つを組み合わせて使います
- 開閉のアイコンは`expandIcon`、最初から開くには`defaultExpanded`、無効にするには`disabled`を使います
- 制御された使い方と非制御の使い方のどちらもでき、`expanded`と`useState`で1つだけ開くようにもできます
- 見出しの要素は既定で`h3`で、`slotProps.heading.component`で変えられます
- 閉じていても内容はマウントされ、`slotProps.transition`の`unmountOnExit`で変えられます
:::

## はじめに（Introduction）

Material UIのAccordionコンポーネントには、さまざまな使い方に対応するための、補い合ういくつかのユーティリティのコンポーネントがあります。

- Accordion：関連するコンポーネントをまとめるラッパー。
- Accordion Summary：Accordionの見出しのラッパー。押すと内容を開いたり閉じたりします。
- Accordion Details：Accordionの内容のラッパー。
- Accordion Actions：ボタンの組をまとめる、任意のラッパー。

デモ「AccordionUsage」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#introduction)）

```html-embed
<div class="mui-demo"><div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x2"><span class="x3" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x4"><span class="x5">Accordion 1</span></span><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x8" style="min-height: 0px;"><div class="x9"><div class="xa"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region"><div class="xb">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x2"><span class="x3" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x4"><span class="x5">Accordion 2</span></span><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x8" style="min-height: 0px;"><div class="x9"><div class="xa"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region"><div class="xb">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div><div class="Mui-expanded x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x2"><span class="Mui-expanded x3" aria-expanded="true" aria-controls="_r_1_-panel3-content" id="_r_1_-panel3-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded x4"><span class="x5">Accordion Actions</span></span><span class="Mui-expanded x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xc" style="min-height: 0px;"><div class="x9"><div class="xa"><div aria-labelledby="_r_1_-panel3-header" id="_r_1_-panel3-content" role="region"><div class="xb">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div><div class="xd"><span class="x0" role="button" style="text-align: center;">Cancel</span><span class="x0" role="button" style="text-align: center;">Agree</span></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x2{all:unset}.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit}.x4,.x6,.x9,.xd{display:flex}.x4{text-align:start;flex-grow:1;margin:12px 0}.x6{color:var(--mui-palette-action-active);transform:rotate(0deg)}.x9{width:100%}.xd{align-items:center;padding:8px;justify-content:flex-end}.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8,.xc{height:0;overflow:hidden}.x8{visibility:hidden}.xc{height:auto;overflow:visible}.xa{width:100%}.xb{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x1:first-of-type::before{display:none}.x1.Mui-expanded::before{opacity:0}.x1.Mui-expanded:first-of-type{margin-top:0}.x1.Mui-expanded:last-of-type{margin-bottom:0}.x1.Mui-expanded+.x1.Mui-expanded::before{display:none}.x1:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x1:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x1:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.x1.Mui-expanded{margin:16px 0}.x3.Mui-expanded{min-height:64px}.x4.Mui-expanded{margin:20px 0}.x6.Mui-expanded{transform:rotate(180deg)}.xd>:not(style)~:not(style){margin-left:8px}</style>
```

:::details AccordionUsage.tsx（コード、59行）
```tsx:AccordionUsage.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';

export default function AccordionUsage() {
  const id = React.useId();
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel3-content`}
          id={`${id}-panel3-header`}
        >
          <Typography component="span">Accordion Actions</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
        <AccordionActions>
          <Button>Cancel</Button>
          <Button>Agree</Button>
        </AccordionActions>
      </Accordion>
    </div>
  );
}
```
:::

:::message
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には載っていませんが、Material UIは今後もサポートします。
:::

## 基本（Basics）

```jsx
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
```

### 開閉のアイコン（Expand icon）

開閉を示すアイコンを変えるには、Accordion Summaryコンポーネントの`expandIcon` propを使います。アイコンを上下に反転させるトランジションは、コンポーネントが自動で行います。

デモ「AccordionExpandIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#expand-icon)）

```html-embed
<div class="mui-demo"><div><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="x2" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Accordion 1</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="m20 12-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8z"></path></svg></span></span></h3><div class="x7" style="min-height: 0px;"><div class="x8"><div class="x9"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region"><div class="xa"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="x2" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Accordion 2</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5z"></path></svg></span></span></h3><div class="x7" style="min-height: 0px;"><div class="x8"><div class="x9"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region"><div class="xa"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x1{all:unset}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit}.x3,.x5,.x8{display:flex}.x3{text-align:start;flex-grow:1;margin:12px 0}.x5{color:var(--mui-palette-action-active);transform:rotate(0deg)}.x8{width:100%}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7{height:0;overflow:hidden;visibility:hidden}.x9{width:100%}.xa{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x0:first-of-type::before{display:none}.x0:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x0:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x0:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}</style>
```

```tsx:AccordionExpandIcon.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

export default function AccordionExpandIcon() {
  const id = React.useId();
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDownwardIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
```

### 最初から開く（Expanded by default）

Accordionコンポーネントを最初から開いておくには、`defaultExpanded` propを使います。

デモ「AccordionExpandDefault」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#expanded-by-default)）

```html-embed
<div class="mui-demo"><div><div class="Mui-expanded x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="Mui-expanded x2" aria-expanded="true" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded x3"><span class="x4">Expanded by default</span></span><span class="Mui-expanded x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x7" style="min-height: 0px;"><div class="x8"><div class="x9"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region"><div class="xa"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="x2" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Header</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xb" style="min-height: 0px;"><div class="x8"><div class="x9"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region"><div class="xa"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x1{all:unset}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit}.x3,.x5,.x8{display:flex}.x3{text-align:start;flex-grow:1;margin:12px 0}.x5{color:var(--mui-palette-action-active);transform:rotate(0deg)}.x8{width:100%}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7,.xb{height:0;overflow:hidden}.x7{height:auto;overflow:visible}.xb{visibility:hidden}.x9{width:100%}.xa{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x0:first-of-type::before{display:none}.x0.Mui-expanded::before{opacity:0}.x0.Mui-expanded:first-of-type{margin-top:0}.x0.Mui-expanded:last-of-type{margin-bottom:0}.x0.Mui-expanded+.x0.Mui-expanded::before{display:none}.x0:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x0:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x0:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.x0.Mui-expanded{margin:16px 0}.x2.Mui-expanded{min-height:64px}.x3.Mui-expanded{margin:20px 0}.x5.Mui-expanded{transform:rotate(180deg)}</style>
```

```tsx:AccordionExpandDefault.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function AccordionExpandDefault() {
  const id = React.useId();
  return (
    <div>
      <Accordion defaultExpanded>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Expanded by default</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Header</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
```

### トランジション（Transition）

Accordionの既定のトランジションを変えるには、`slots.transition`と`slotProps.transition`のpropsを使います。

デモ「AccordionTransition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#transition)）

```html-embed
<div class="mui-demo"><div><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="x2" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Custom transition using Fade</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region" class="MuiAccordion-region" style="opacity: 0; visibility: hidden;"><div class="MuiAccordionDetails-root x7"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div><div class="x8" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="x2" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Default transition using Collapse</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region" class="MuiAccordion-region"><div class="MuiAccordionDetails-root x7"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x1{all:unset}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit}.x3,.x5,.xa{display:flex}.x3{text-align:start;flex-grow:1;margin:12px 0}.x5{color:var(--mui-palette-action-active);transform:rotate(0deg)}.xa{width:100%}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}.x9{height:0;overflow:hidden;visibility:hidden}.xb{width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x0:first-of-type::before{display:none}.x0:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x0:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x0:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.x0 .MuiAccordion-region{height:0}.x0 .MuiAccordionDetails-root{display:none}.x8::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x8:first-of-type::before{display:none}.x8:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x8:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x8:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}</style>
```

:::details AccordionTransition.tsx（コード、78行）
```tsx:AccordionTransition.tsx
import * as React from 'react';
import type { AccordionSlots } from '@mui/material/Accordion';
import Accordion, { accordionClasses } from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails, {
  accordionDetailsClasses,
} from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Fade from '@mui/material/Fade';

export default function AccordionTransition() {
  const id = React.useId();
  const [expanded, setExpanded] = React.useState(false);

  const handleExpansion = () => {
    setExpanded((prevExpanded) => !prevExpanded);
  };

  return (
    <div>
      <Accordion
        expanded={expanded}
        onChange={handleExpansion}
        slots={{ transition: Fade as AccordionSlots['transition'] }}
        slotProps={{ transition: { timeout: 400 } }}
        sx={[
          expanded
            ? {
                [`& .${accordionClasses.region}`]: {
                  height: 'auto',
                },
                [`& .${accordionDetailsClasses.root}`]: {
                  display: 'block',
                },
              }
            : {
                [`& .${accordionClasses.region}`]: {
                  height: 0,
                },
                [`& .${accordionDetailsClasses.root}`]: {
                  display: 'none',
                },
              },
        ]}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Custom transition using Fade</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Default transition using Collapse</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
```
:::

### 無効にした項目（Disabled item）

操作とフォーカスを無効にするには、Accordionコンポーネントの`disabled` propを使います。

デモ「DisabledAccordion」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#disabled-item)）

```html-embed
<div class="mui-demo"><div><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="x2" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Accordion 1</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x7" style="min-height: 0px;"><div class="x8"><div class="x9"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region"><div class="xa"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="x2" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Accordion 2</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x7" style="min-height: 0px;"><div class="x8"><div class="x9"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region"><div class="xa"><p class="x4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="Mui-disabled x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x1"><span class="Mui-disabled Mui-disabled x2" aria-expanded="false" aria-controls="_r_1_-panel3-content" id="_r_1_-panel3-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="x3"><span class="x4">Disabled Accordion</span></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x7" style="min-height: 0px;"><div class="x8"><div class="x9"><div aria-labelledby="_r_1_-panel3-header" id="_r_1_-panel3-content" role="region"></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x1{all:unset}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit}.x3,.x5,.x8{display:flex}.x3{text-align:start;flex-grow:1;margin:12px 0}.x5{color:var(--mui-palette-action-active);transform:rotate(0deg)}.x8{width:100%}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7{height:0;overflow:hidden;visibility:hidden}.x9{width:100%}.xa{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x0:first-of-type::before{display:none}.x0.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.x0:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x0:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x0:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

:::details DisabledAccordion.tsx（コード、53行）
```tsx:DisabledAccordion.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function DisabledAccordion() {
  const id = React.useId();
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion disabled>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel3-content`}
          id={`${id}-panel3-header`}
        >
          <Typography component="span">Disabled Accordion</Typography>
        </AccordionSummary>
      </Accordion>
    </div>
  );
}
```
:::
