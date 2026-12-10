---
title: "部品：Typography・Tooltip（2/2）幅を変える（Variable width）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Tooltip API](https://mui.com/material-ui/api/tooltip/)
- [Typography API](https://mui.com/material-ui/api/typography/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 幅を変える（Variable width）

`Tooltip`は既定で、読みやすいように長い文字を折り返します。

デモ「VariableWidth」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#variable-width)）

```html-embed
<div class="mui-demo"><div><span class="x0" title="
Aliquam eget finibus ante, non facilisis lectus. Sed vitae dignissim est, vel aliquam tellus.
Praesent non nunc mollis, fermentum neque at, semper arcu.
Nullam eget est sed sem iaculis gravida eget vitae justo.
" role="button" style="text-align: center;">Default Width [300px]</span><span class="x0" title="
Aliquam eget finibus ante, non facilisis lectus. Sed vitae dignissim est, vel aliquam tellus.
Praesent non nunc mollis, fermentum neque at, semper arcu.
Nullam eget est sed sem iaculis gravida eget vitae justo.
" role="button" style="text-align: center;">Custom Width [500px]</span><span class="x0" title="
Aliquam eget finibus ante, non facilisis lectus. Sed vitae dignissim est, vel aliquam tellus.
Praesent non nunc mollis, fermentum neque at, semper arcu.
Nullam eget est sed sem iaculis gravida eget vitae justo.
" role="button" style="text-align: center;">No wrapping</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);margin:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip describeChild title={longText}>
  <Button sx={{ m: 1 }}>Default Width [300px]</Button>
</Tooltip>
<CustomWidthTooltip title={longText}>
  <Button sx={{ m: 1 }}>Custom Width [500px]</Button>
</CustomWidthTooltip>
<NoMaxWidthTooltip title={longText}>
  <Button sx={{ m: 1 }}>No wrapping</Button>
</NoMaxWidthTooltip>
```

:::details VariableWidth.tsx（コードの全体、42行）
```tsx:VariableWidth.tsx
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import type { TooltipProps } from '@mui/material/Tooltip';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';

const CustomWidthTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip describeChild {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: 500,
  },
});

const NoMaxWidthTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip describeChild {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: 'none',
  },
});

const longText = `
Aliquam eget finibus ante, non facilisis lectus. Sed vitae dignissim est, vel aliquam tellus.
Praesent non nunc mollis, fermentum neque at, semper arcu.
Nullam eget est sed sem iaculis gravida eget vitae justo.
`;

export default function VariableWidth() {
  return (
    <div>
      <Tooltip describeChild title={longText}>
        <Button sx={{ m: 1 }}>Default Width [300px]</Button>
      </Tooltip>
      <CustomWidthTooltip title={longText}>
        <Button sx={{ m: 1 }}>Custom Width [500px]</Button>
      </CustomWidthTooltip>
      <NoMaxWidthTooltip title={longText}>
        <Button sx={{ m: 1 }}>No wrapping</Button>
      </NoMaxWidthTooltip>
    </div>
  );
}
```
:::

## 操作できるツールチップ（Interactive）

ツールチップは既定で操作できます（[WCAG 2.2の達成基準1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)を満たすためです）。`leaveDelay`の時間が過ぎる前に利用者がツールチップにホバーすると、ツールチップは閉じません。`disableInteractive`を渡すと、この動きを無効にできます（その場合、レベルAAに必要なこの達成基準を満たさなくなります）。

デモ「NonInteractiveTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#interactive)）

```html-embed
<div class="mui-demo"><span class="x0" title="Add" role="button" style="text-align: center;">Not interactive</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip describeChild title="Add" disableInteractive>
  <Button>Not interactive</Button>
</Tooltip>
```

:::details NonInteractiveTooltips.tsx（コードの全体、10行）
```tsx:NonInteractiveTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function NonInteractiveTooltips() {
  return (
    <Tooltip describeChild title="Add" disableInteractive>
      <Button>Not interactive</Button>
    </Tooltip>
  );
}
```
:::

## 無効な要素（Disabled elements）

既定では、`<button>`のような無効な要素は利用者の操作に反応しないので、ホバーのような通常のイベントでは`Tooltip`が表示されません。無効な要素に対応するには、`span`のような簡単なラッパー要素を足します。

:::message alert
Safariで動かすには、ツールチップのラッパーの下に、displayがblockの要素かflexのアイテムが少なくとも1つ必要です。
:::

デモ「DisabledTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#disabled-elements)）

```html-embed
<div class="mui-demo"><span title="You don't have permission to do this"><span class="Mui-disabled x0" role="button" style="text-align: center;">A Disabled Button</span></span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

```tsx
<Tooltip describeChild title="You don't have permission to do this">
  <span>
    <Button disabled>A Disabled Button</Button>
  </span>
</Tooltip>
```

:::details DisabledTooltips.tsx（コードの全体、12行）
```tsx:DisabledTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function DisabledTooltips() {
  return (
    <Tooltip describeChild title="You don't have permission to do this">
      <span>
        <Button disabled>A Disabled Button</Button>
      </span>
    </Tooltip>
  );
}
```
:::

:::message alert
`ButtonBase`を継承したMaterial UIのコンポーネントではないもの（たとえばネイティブの`<button>`要素）を包む場合は、無効のときに、その要素にCSSのプロパティー「pointer-events: none;」も足してください。
:::

```jsx
<Tooltip describeChild title="You don't have permission to do this">
  <span>
    <button disabled={disabled} style={disabled ? { pointerEvents: 'none' } : {}}>
      A disabled button
    </button>
  </span>
</Tooltip>
```

## トランジション（Transitions）

別のトランジションを使うには、`slots.transition`と`slotProps.transition`を使います。

デモ「TransitionsTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#transitions)）

```html-embed
<div class="mui-demo"><div><span class="x0" title="Add" role="button" style="text-align: center;">Grow</span><span class="x0" title="Add" role="button" style="text-align: center;">Fade</span><span class="x0" title="Add" role="button" style="text-align: center;">Zoom</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:TransitionsTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Fade from '@mui/material/Fade';
import Zoom from '@mui/material/Zoom';

export default function TransitionsTooltips() {
  return (
    <div>
      <Tooltip describeChild title="Add">
        <Button>Grow</Button>
      </Tooltip>
      <Tooltip
        describeChild
        title="Add"
        slots={{
          transition: Fade,
        }}
        slotProps={{
          transition: { timeout: 600 },
        }}
      >
        <Button>Fade</Button>
      </Tooltip>
      <Tooltip
        describeChild
        title="Add"
        slots={{
          transition: Zoom,
        }}
      >
        <Button>Zoom</Button>
      </Tooltip>
    </div>
  );
}
```

## カーソルを追う（Follow cursor）

`followCursor={true}`を設定すると、ツールチップがカーソルを追うようにできます。

デモ「FollowCursorTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#follow-cursor)）

```html-embed
<div class="mui-demo"><div class="x0" title="You don't have permission to do this">Disabled Action</div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-text-disabled);color:var(--mui-palette-background-paper);padding:calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip describeChild title="You don't have permission to do this" followCursor>
  <Box sx={{ bgcolor: 'text.disabled', color: 'background.paper', p: 2 }}>
    Disabled Action
  </Box>
</Tooltip>
```

:::details FollowCursorTooltips.tsx（コードの全体、12行）
```tsx:FollowCursorTooltips.tsx
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

export default function FollowCursorTooltips() {
  return (
    <Tooltip describeChild title="You don't have permission to do this" followCursor>
      <Box sx={{ bgcolor: 'text.disabled', color: 'background.paper', p: 2 }}>
        Disabled Action
      </Box>
    </Tooltip>
  );
}
```
:::

## 仮想の要素（Virtual element）

独自の配置を実装する必要があるときは、`anchorEl` propを使えます。`anchorEl` propの値には、偽のDOM要素への参照を渡せます。[`VirtualElement`](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)の形をしたオブジェクトを作る必要があります。

デモ「AnchorElTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#virtual-element)）

```html-embed
<div class="mui-demo"><div class="x0" title="Add">Hover</div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);padding:calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details AnchorElTooltips.tsx（コード、53行）
```tsx:AnchorElTooltips.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import type { Instance } from '@popperjs/core';

export default function AnchorElTooltips() {
  const positionRef = React.useRef<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const popperRef = React.useRef<Instance>(null);
  const areaRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent) => {
    positionRef.current = { x: event.clientX, y: event.clientY };

    if (popperRef.current != null) {
      popperRef.current.update();
    }
  };

  return (
    <Tooltip
      describeChild
      title="Add"
      placement="top"
      arrow
      slotProps={{
        popper: {
          popperRef,
          anchorEl: {
            getBoundingClientRect: () => {
              return new DOMRect(
                positionRef.current.x,
                areaRef.current!.getBoundingClientRect().y,
                0,
                0,
              );
            },
          },
        },
      }}
    >
      <Box
        ref={areaRef}
        onMouseMove={handleMouseMove}
        sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', p: 2 }}
      >
        Hover
      </Box>
    </Tooltip>
  );
}
```
:::

## 表示と非表示（Showing and hiding）

ツールチップは通常、利用者のマウスが要素にホバーするとすぐに表示され、マウスが離れるとすぐに隠れます。`enterDelay`と`leaveDelay`のpropsで、表示や非表示に遅れを付けられます。

モバイルでは、利用者が要素を長押しするとツールチップが表示され、1500ms後に隠れます。この機能は`disableTouchListener` propで無効にできます。

デモ「DelayTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#showing-and-hiding)）

```html-embed
<div class="mui-demo"><span class="x0" title="Add" role="button" style="text-align: center;">[500ms, 200ms]</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip describeChild title="Add" enterDelay={500} leaveDelay={200}>
  <Button>[500ms, 200ms]</Button>
</Tooltip>
```

:::details DelayTooltips.tsx（コードの全体、10行）
```tsx:DelayTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function DelayTooltips() {
  return (
    <Tooltip describeChild title="Add" enterDelay={500} leaveDelay={200}>
      <Button>[500ms, 200ms]</Button>
    </Tooltip>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/）

ツールチップは、すべての利用者が表示させられるように、フォーカスでき、ホバーできる、表示のきっかけの要素（ボタンなど）を包むようにします。ツールチップは表示されると、自動できっかけの要素に結び付きます。きっかけの要素には、ツールチップの内容がラベルか説明として付きます。ただし、ツールチップの内容を、途中で切れた内容の全文の代わりとして使わないでください。

# APIリファレンス

## Tooltip API

ReactのTooltipコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tooltip](https://mui.com/material-ui/react-tooltip/)

### インポート（Import）
```jsx
import Tooltip from '@mui/material/Tooltip';
// or
import { Tooltip } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | ツールチップの基準になる要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| arrow | bool | false | trueの場合、ツールチップに矢印を加えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| describeChild | bool | false | titleがアクセシブルな説明として働く場合はtrueにします。既定では、titleは子要素のアクセシブルなラベルとして働きます。 |
| disableFocusListener | bool | false | focus-visibleのイベントに反応しません。 |
| disableHoverListener | bool | false | ホバーのイベントに反応しません。 |
| disableInteractive | bool | false | ツールチップを操作できないものにします。つまり、leaveDelayが切れる前に利用者がツールチップの上にホバーしても、ツールチップは閉じます。 |
| disableTouchListener | bool | false | 長押しのタッチイベントに反応しません。 |
| enterDelay | number | 100 | ツールチップを表示するまでに待つミリ秒数です。このpropはタッチしたときの遅延（enterTouchDelay）には影響しません。 |
| enterNextDelay | number | 0 | 直前にツールチップが開かれていたときに、ツールチップを表示するまでに待つミリ秒数です。 |
| enterTouchDelay | number | 700 | ツールチップを表示するまでに、利用者が要素に触れ続ける必要があるミリ秒数です。 |
| followCursor | bool | false | trueの場合、包まれた要素の上でツールチップがカーソルに付いて動きます。 |
| id | string | \- | このpropはアクセシビリティのロジックの実装に使います。このpropを指定しない場合は、ランダムに生成したidを使います。 |
| leaveDelay | number | 0 | ツールチップを隠すまでに待つミリ秒数です。このpropはタッチを離したときの遅延（leaveTouchDelay）には影響しません。 |
| leaveTouchDelay | number | 1500 | 利用者が要素に触れるのをやめてから、ツールチップを隠すまでのミリ秒数です。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| placement | 'auto-end'\| 'auto-start'\| 'auto'\| 'bottom-end'\| 'bottom-start'\| 'bottom'\| 'left-end'\| 'left-start'\| 'left'\| 'right-end'\| 'right-start'\| 'right'\| 'top-end'\| 'top-start'\| 'top' | 'bottom' | ツールチップの配置です。 |
| slotProps | { arrow?: func\| object, popper?: func\| object, tooltip?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { arrow?: elementType, popper?: elementType, tooltip?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | ツールチップのタイトルです。長さ0の文字列、undefined、null、falseのタイトルは表示されません。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTooltip`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| popper | .MuiTooltip-popper | Popper | popperに使うコンポーネントです。 |
| transition |  | Grow | トランジションに使うコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |
| tooltip | .MuiTooltip-tooltip |  | ツールチップに使うコンポーネントです。 |
| arrow | .MuiTooltip-arrow |  | 矢印に使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTooltip-popperArrow | popperArrow | arrow={true}の場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-popperClose | popperClose | ツールチップが開いていない場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-popperInteractive | popperInteractive | disableInteractive={true}でない場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-tooltipArrow | tooltipArrow | arrow={true}の場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementBottom | tooltipPlacementBottom | placementが"bottom"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementLeft | tooltipPlacementLeft | placementが"left"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementRight | tooltipPlacementRight | placementが"right"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementTop | tooltipPlacementTop | placementが"top"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-touch | touch | タッチでツールチップが開かれた場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tooltip/Tooltip.js)を見ることを検討してください。

## Typography API

ReactのTypographyコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
- [Typography](https://mui.com/material-ui/react-typography/)

### インポート（Import）
```jsx
import Typography from '@mui/material/Typography';
// or
import { Typography } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| align | 'center'\| 'inherit'\| 'justify'\| 'left'\| 'right' | 'inherit' | コンポーネントのtext-alignを設定します。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'success'\| 'error'\| 'info'\| 'warning'\| 'textPrimary'\| 'textSecondary'\| 'textDisabled'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| gutterBottom | bool | false | trueの場合、テキストの下にmarginを付けます。 |
| noWrap | bool | false | trueの場合、テキストを折り返さず、はみ出した部分を省略記号で切り詰めます。テキストのはみ出しは、blockやinline-blockの要素でだけ起きる点に注意してください（はみ出すには要素に幅が必要です）。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'body1'\| 'body2'\| 'button'\| 'caption'\| 'h1'\| 'h2'\| 'h3'\| 'h4'\| 'h5'\| 'h6'\| 'inherit'\| 'overline'\| 'subtitle1'\| 'subtitle2'\| string | 'body1' | テーマのタイポグラフィのスタイルを適用します。 |
| variantMapping | object | { h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6', subtitle1: 'h6', subtitle2: 'h6', body1: 'p', body2: 'p', inherit: 'p', } | このコンポーネントは、variant propの値をそれぞれのHTML要素の種類に対応させます。たとえばsubtitle1は<h6>です。この対応を変えたい場合は、独自の対応を渡せます。または、component propを使えます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTypography`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTypography-alignCenter | alignCenter | align="center"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignJustify | alignJustify | align="justify"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignLeft | alignLeft | align="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignRight | alignRight | align="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-body1 | body1 | variant="body1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-body2 | body2 | variant="body2"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-button | button | variant="button"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-caption | caption | variant="caption"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-gutterBottom | gutterBottom | gutterBottom={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h1 | h1 | variant="h1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h2 | h2 | variant="h2"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h3 | h3 | variant="h3"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h4 | h4 | variant="h4"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h5 | h5 | variant="h5"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h6 | h6 | variant="h6"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-inherit | inherit | variant="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-noWrap | noWrap | nowrap={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-overline | overline | variant="overline"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTypography-subtitle1 | subtitle1 | variant="subtitle1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-subtitle2 | subtitle2 | variant="subtitle2"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Typography/Typography.js)を見ることを検討してください。
