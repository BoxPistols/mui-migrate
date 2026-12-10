---
title: "部品：Image List・Masonry・Timeline（4/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Masonry](https://mui.com/material-ui/react-masonry/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 高さの異なる項目（Items with variable height）

この例は、高さの異なる項目に`Masonry`を使う方法を示しています。項目は常に最も短い列に足されるという決まりに従い、場所を無駄なく使うために、ほかの列へ移ることがあります。

デモ「MasonryWithVariableHeightItems」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#items-with-variable-height)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="xj"><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 1</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;"><div class="xd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 2</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;"><div class="xe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 3</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;"><div class="xf" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 4</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;"><div class="xe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 5</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;"><div class="xg" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 6</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 7</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;"><div class="xd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 8</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;"><div class="xh" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 9</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;"><div class="xi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="x3"><span class="x4" aria-expanded="false" role="button" style="letter-spacing: normal; text-align: center;"><span class="x5"><span class="x6">Accordion 10</span></span><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="x9" style="min-height: 0px;"><div class="xa"><div class="xb"><div role="region"><div class="xc">Contents</div></div></div></div></div></div></div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:500px;min-height:377px}.x1,.x2,.xd,.xe,.xf,.xg,.xh,.xi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.x2,.xd,.xe,.xf,.xg,.xh,.xi{position:relative;overflow-anchor:none;border-radius:0;background-color:#fff;color:var(--mui-palette-text-secondary)}.x2{min-height:150px}.xd{min-height:30px}.xe{min-height:90px}.xf{min-height:70px}.xg{min-height:100px}.xh{min-height:50px}.xi{min-height:80px}.x3{all:unset}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit}.x5,.x7,.xa{display:flex}.x5{text-align:start;flex-grow:1;margin:12px 0}.x7{color:var(--mui-palette-action-active);transform:rotate(0deg)}.xa{width:100%}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x9{height:0;overflow:hidden;visibility:hidden}.xb,.xj{width:100%}.xj{display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(372px + calc(2 * var(--mui-spacing)))}.xc{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.x2:first-of-type::before{display:none}.x2:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.x2:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.x2:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}*:where([data-theme="dark"]) .x2{background-color:#1A2027}.xd::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.xd:first-of-type::before{display:none}.xd:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xd:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.xd:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}*:where([data-theme="dark"]) .xd{background-color:#1A2027}.xe::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.xe:first-of-type::before{display:none}.xe:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xe:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.xe:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}*:where([data-theme="dark"]) .xe{background-color:#1A2027}.xf::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.xf:first-of-type::before{display:none}.xf:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xf:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.xf:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}*:where([data-theme="dark"]) .xf{background-color:#1A2027}.xg::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.xg:first-of-type::before{display:none}.xg:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xg:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.xg:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}*:where([data-theme="dark"]) .xg{background-color:#1A2027}.xh::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.xh:first-of-type::before{display:none}.xh:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xh:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.xh:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}*:where([data-theme="dark"]) .xh{background-color:#1A2027}.xi::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider)}.xi:first-of-type::before{display:none}.xi:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xi:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.xi:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}*:where([data-theme="dark"]) .xi{background-color:#1A2027}.xj>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(2 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry columns={3} spacing={2}>
  {heights.map((height, index) => (
    <Paper key={index}>
      <StyledAccordion sx={{ minHeight: height }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography component="span">Accordion {index + 1}</Typography>
        </AccordionSummary>
        <AccordionDetails>Contents</AccordionDetails>
      </StyledAccordion>
    </Paper>
  ))}
</Masonry>
```

:::details MasonryWithVariableHeightItems.tsx（コードの全体、38行）
```tsx:MasonryWithVariableHeightItems.tsx
import { styled } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Masonry from '@mui/lab/Masonry';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  backgroundColor: '#fff',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function MasonryWithVariableHeightItems() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={2}>
        {heights.map((height, index) => (
          <Paper key={index}>
            <StyledAccordion sx={{ minHeight: height }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography component="span">Accordion {index + 1}</Typography>
              </AccordionSummary>
              <AccordionDetails>Contents</AccordionDetails>
            </StyledAccordion>
          </Paper>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## 列の数（Columns）

この例は、`columns`を使って`Masonry`の列の数を設定する方法を示しています。

デモ「FixedColumns」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#columns)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x8"><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="x4" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">4</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">5</div><div class="x5" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">6</div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">7</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">8</div><div class="x6" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">9</div><div class="x7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 3;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:500px;min-height:253px}.x1,.x2,.x3,.x4,.x5,.x6,.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary)}.x1{height:150px}.x2{height:30px}.x3{height:90px}.x4{height:70px}.x5{height:100px}.x6{height:50px}.x7{height:80px}.x8{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(294px + calc(2 * var(--mui-spacing)))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x1{background-color:#1A2027}*:where([data-theme="dark"]) .x2{background-color:#1A2027}*:where([data-theme="dark"]) .x3{background-color:#1A2027}*:where([data-theme="dark"]) .x4{background-color:#1A2027}*:where([data-theme="dark"]) .x5{background-color:#1A2027}*:where([data-theme="dark"]) .x6{background-color:#1A2027}*:where([data-theme="dark"]) .x7{background-color:#1A2027}.x8>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(25.00% - calc(2 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry columns={4} spacing={2}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details FixedColumns.tsx（コードの全体、31行）
```tsx:FixedColumns.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FixedColumns() {
  return (
    <Box sx={{ width: 500, minHeight: 253 }}>
      <Masonry columns={4} spacing={2}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

`columns`はレスポンシブな値を受け付けます。

デモ「ResponsiveColumns」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#columns)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x8"><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="x4" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">4</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">5</div><div class="x5" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">6</div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">7</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">8</div><div class="x6" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">9</div><div class="x7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 3;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:500px;min-height:253px}.x1,.x2,.x3,.x4,.x5,.x6,.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary)}.x1{height:150px}.x2{height:30px}.x3{height:90px}.x4{height:70px}.x5{height:100px}.x6{height:50px}.x7{height:80px}.x8{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(294px + calc(2 * var(--mui-spacing)))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x1{background-color:#1A2027}*:where([data-theme="dark"]) .x2{background-color:#1A2027}*:where([data-theme="dark"]) .x3{background-color:#1A2027}*:where([data-theme="dark"]) .x4{background-color:#1A2027}*:where([data-theme="dark"]) .x5{background-color:#1A2027}*:where([data-theme="dark"]) .x6{background-color:#1A2027}*:where([data-theme="dark"]) .x7{background-color:#1A2027}.x8>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2)}@media (min-width:0px){.x8>*{width:calc(33.33% - calc(2 * var(--mui-spacing)))}}@media (min-width:600px){.x8>*{width:calc(25.00% - calc(2 * var(--mui-spacing)))}}</style>
```

```tsx
<Masonry columns={{ xs: 3, sm: 4 }} spacing={2}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details ResponsiveColumns.tsx（コードの全体、31行）
```tsx:ResponsiveColumns.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveColumns() {
  return (
    <Box sx={{ width: 500, minHeight: 253 }}>
      <Masonry columns={{ xs: 3, sm: 4 }} spacing={2}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## スペーシング（Spacing）

この例は、`spacing`を使って項目どうしの間隔を設定する方法を示しています。`spacing` propに渡した値は、テーマのspacingの値と掛け合わされる点に注意してください。

デモ「FixedSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#spacing)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x8"><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="x4" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">4</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">5</div><div class="x5" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">6</div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">7</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">8</div><div class="x6" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">9</div><div class="x7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:500px;min-height:377px}.x1,.x2,.x3,.x4,.x5,.x6,.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary)}.x1{height:150px}.x2{height:30px}.x3{height:90px}.x4{height:70px}.x5{height:100px}.x6{height:50px}.x7{height:80px}.x8{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(3 * var(--mui-spacing)) / 2));height:calc(386px + calc(3 * var(--mui-spacing)))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x1{background-color:#1A2027}*:where([data-theme="dark"]) .x2{background-color:#1A2027}*:where([data-theme="dark"]) .x3{background-color:#1A2027}*:where([data-theme="dark"]) .x4{background-color:#1A2027}*:where([data-theme="dark"]) .x5{background-color:#1A2027}*:where([data-theme="dark"]) .x6{background-color:#1A2027}*:where([data-theme="dark"]) .x7{background-color:#1A2027}.x8>*{box-sizing:border-box;margin:calc(calc(3 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(3 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry columns={3} spacing={3}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details FixedSpacing.tsx（コードの全体、31行）
```tsx:FixedSpacing.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FixedSpacing() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={3}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

`spacing`はレスポンシブな値を受け付けます。

デモ「ResponsiveSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#spacing)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x8"><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="x4" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">4</div><div class="x3" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">5</div><div class="x5" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">6</div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">7</div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">8</div><div class="x6" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">9</div><div class="x7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:500px;min-height:377px}.x1,.x2,.x3,.x4,.x5,.x6,.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary)}.x1{height:150px}.x2{height:30px}.x3{height:90px}.x4{height:70px}.x5{height:100px}.x6{height:50px}.x7{height:80px}.x8{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x1{background-color:#1A2027}*:where([data-theme="dark"]) .x2{background-color:#1A2027}*:where([data-theme="dark"]) .x3{background-color:#1A2027}*:where([data-theme="dark"]) .x4{background-color:#1A2027}*:where([data-theme="dark"]) .x5{background-color:#1A2027}*:where([data-theme="dark"]) .x6{background-color:#1A2027}*:where([data-theme="dark"]) .x7{background-color:#1A2027}.x8>*{box-sizing:border-box;width:calc(33.33% - 0px)}@media (min-width:0px){.x8{margin:calc(0px - (var(--mui-spacing) / 2));height:calc(354px + var(--mui-spacing))}.x8>*{margin:calc(var(--mui-spacing) / 2);width:calc(33.33% - var(--mui-spacing))}}@media (min-width:600px){.x8{margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(354px + calc(2 * var(--mui-spacing)))}.x8>*{margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(2 * var(--mui-spacing)))}}@media (min-width:900px){.x8{margin:calc(0px - (calc(3 * var(--mui-spacing)) / 2));height:calc(354px + calc(3 * var(--mui-spacing)))}.x8>*{margin:calc(calc(3 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(3 * var(--mui-spacing)))}}</style>
```

```tsx
<Masonry columns={3} spacing={{ xs: 1, sm: 2, md: 3 }}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details ResponsiveSpacing.tsx（コードの全体、31行）
```tsx:ResponsiveSpacing.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveSpacing() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={{ xs: 1, sm: 2, md: 3 }}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::
