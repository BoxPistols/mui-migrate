---
title: "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions（1/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Click-Away Listener](https://mui.com/material-ui/react-click-away-listener/)
- [No SSR](https://mui.com/material-ui/react-no-ssr/)
- [Popover](https://mui.com/material-ui/react-popover/)
- [Popper](https://mui.com/material-ui/react-popper/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 外側のクリックの検知（Click-Away Listener）

Click-Away Listenerコンポーネントは、子要素の外側でクリックのイベントが起きたことを検知します。

:::message
【この本の注釈】このページの要点
- ClickAwayListenerは、子要素の外側のクリックを検知する補助のコンポーネントで、子要素は1つだけ受け取ります
- Portalで別のDOMの階層にレンダーした要素にも対応します
- 既定ではクリックやタッチの終わりに反応し、`mouseEvent`と`touchEvent`で始まりに反応させられます
- 子要素に`role="presentation"`を付けると、スクリーンリーダーが子要素をクリックできると読み上げるのを防げます
:::

## はじめに（Introduction）

Click-Away Listenerは、子要素の外側のクリックのイベントを待ち受ける補助のコンポーネントです（子要素は1つだけしか受け取らないことに注意してください）。利用者がドキュメントのほかの場所をクリックしたときに閉じる必要がある、[Popper](#%E3%83%9D%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88popper%EF%BC%89)のようなコンポーネントに役立ちます。Click-Away Listenerは、[Portal](https://mui.com/material-ui/react-portal/)コンポーネントにも対応しています。

次のデモは、利用者がページのほかの場所をクリックしたときに、ドロップダウンのメニューを隠す方法を示します。

デモ「ClickAway」（[公式サイトで動きを見る](https://mui.com/material-ui/react-click-away-listener/#introduction)）

```tsx
<ClickAwayListener onClickAway={handleClickAway}>
  <Box sx={{ position: 'relative' }}>
    <button type="button" onClick={handleClick}>
      Open menu dropdown
    </button>
    {open ? (
      <Box sx={styles}>
        Click me, I will stay visible until you click outside.
      </Box>
    ) : null}
  </Box>
</ClickAwayListener>
```

:::details ClickAway.tsx（コードの全体、42行）
```tsx:ClickAway.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import type { SxProps } from '@mui/system';

export default function ClickAway() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  const handleClickAway = () => {
    setOpen(false);
  };

  const styles: SxProps = {
    position: 'absolute',
    top: 28,
    right: 0,
    left: 0,
    zIndex: 1,
    border: '1px solid',
    p: 1,
    bgcolor: 'background.paper',
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box sx={{ position: 'relative' }}>
        <button type="button" onClick={handleClick}>
          Open menu dropdown
        </button>
        {open ? (
          <Box sx={styles}>
            Click me, I will stay visible until you click outside.
          </Box>
        ) : null}
      </Box>
    </ClickAwayListener>
  );
}
```
:::

## 基本（Basics）

### インポート（Import）

```jsx
import ClickAwayListener from '@mui/material/ClickAwayListener';
```

## カスタマイズ（Customization）

### Portalと一緒に使う（Use with Portal）

次のデモは、[Portal](https://mui.com/material-ui/react-portal/)コンポーネントを使い、ドロップダウンをいまのDOMの階層の外にある新しい部分木にレンダーします。

デモ「PortalClickAway」（[公式サイトで動きを見る](https://mui.com/material-ui/react-click-away-listener/#use-with-portal)）

```tsx
<ClickAwayListener onClickAway={handleClickAway}>
  <div>
    <button type="button" onClick={handleClick}>
      Open menu dropdown
    </button>
    {open ? (
      <Portal>
        <Box sx={styles}>
          Click me, I will stay visible until you click outside.
        </Box>
      </Portal>
    ) : null}
  </div>
</ClickAwayListener>
```

:::details PortalClickAway.tsx（コードの全体、45行）
```tsx:PortalClickAway.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Portal from '@mui/material/Portal';
import type { SxProps } from '@mui/system';

export default function PortalClickAway() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  const handleClickAway = () => {
    setOpen(false);
  };

  const styles: SxProps = {
    position: 'fixed',
    width: 200,
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    border: '1px solid',
    p: 1,
    bgcolor: 'background.paper',
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <div>
        <button type="button" onClick={handleClick}>
          Open menu dropdown
        </button>
        {open ? (
          <Portal>
            <Box sx={styles}>
              Click me, I will stay visible until you click outside.
            </Box>
          </Portal>
        ) : null}
      </div>
    </ClickAwayListener>
  );
}
```
:::

### 始まりのイベントを待ち受ける（Listening for leading events）

既定では、Click-Away Listenerコンポーネントは「終わりのイベント」、つまりクリックやタッチの終わりに反応します。

次のデモのように、`mouseEvent`と`touchEvent`のpropsを使うと、「始まりのイベント」（クリックやタッチの始まり）を待ち受けるように設定できます。

:::message alert
始まりのイベントを待ち受けるように設定すると、スクロールバーの操作は無視されます。
:::

デモ「LeadingClickAway」（[公式サイトで動きを見る](https://mui.com/material-ui/react-click-away-listener/#listening-for-leading-events)）

```tsx
<ClickAwayListener
  mouseEvent="onMouseDown"
  touchEvent="onTouchStart"
  onClickAway={handleClickAway}
>
  <Box sx={{ position: 'relative' }}>
    <button type="button" onClick={handleClick}>
      Open menu dropdown
    </button>
    {open ? (
      <Box sx={styles}>
        Click me, I will stay visible until you click outside.
      </Box>
    ) : null}
  </Box>
</ClickAwayListener>
```

:::details LeadingClickAway.tsx（コードの全体、46行）
```tsx:LeadingClickAway.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import type { SxProps } from '@mui/system';

export default function LeadingClickAway() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  const handleClickAway = () => {
    setOpen(false);
  };

  const styles: SxProps = {
    position: 'absolute',
    top: 28,
    right: 0,
    left: 0,
    zIndex: 1,
    border: '1px solid',
    p: 1,
    bgcolor: 'background.paper',
  };

  return (
    <ClickAwayListener
      mouseEvent="onMouseDown"
      touchEvent="onTouchStart"
      onClickAway={handleClickAway}
    >
      <Box sx={{ position: 'relative' }}>
        <button type="button" onClick={handleClick}>
          Open menu dropdown
        </button>
        {open ? (
          <Box sx={styles}>
            Click me, I will stay visible until you click outside.
          </Box>
        ) : null}
      </Box>
    </ClickAwayListener>
  );
}
```
:::

:::message
【この本の注釈】補足：`mouseEvent`には`'onClick'`・`'onMouseDown'`・`'onMouseUp'`・`'onPointerDown'`・`'onPointerUp'`・`false`を、`touchEvent`には`'onTouchStart'`・`'onTouchEnd'`・`false`を渡せます。既定値はそれぞれ`'onClick'`と`'onTouchEnd'`です（根拠：MUI v9.6.0のClickAwayListenerの型）。
:::

## アクセシビリティ（Accessibility）

既定では、Click-Away Listenerは子要素に`onClick`ハンドラーを足します。このため、この`onClick`ハンドラーが子要素そのものには何の効果も持たないのに、スクリーンリーダーが子要素をクリックできると読み上げることがあります。

この動作を防ぐには、子要素に`role="presentation"`を足します。

```tsx
<ClickAwayListener>
  <div role="presentation">
    <h1>non-interactive heading</h1>
  </div>
</ClickAwayListener>
```

これは、FirefoxでNVDAを使うときに警告のメッセージが読み上げられないという既知の問題を直すのにも必要です。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/29080)を見てください。

# サーバーでレンダーしない（No SSR）

No-SSRコンポーネントは、子のコンポーネントのレンダーをサーバーからクライアントへ遅らせます。

:::message
【この本の注釈】このページの要点
- NoSsrは、子をサーバーではレンダーせず、クライアントでレンダーする補助のコンポーネントです
- サーバーサイドレンダリングに対応しない依存の回避や、サーバーの負荷の軽減などに使えます
- `defer` propを付けると、ほかの部分を先にレンダーし、NoSsrの中身を後回しにできます
- `defer`を使うと、Reactのコミットが1回ではなく2回になります
:::

## はじめに（Introduction）

No-SSRは、子をサーバーでレンダーさせず、代わりにクライアントでレンダーさせる補助のコンポーネントです。次のようなさまざまな場面で役立ちます。

- サーバーサイドレンダリング（SSR）に対応しない、壊れた依存を避ける逃げ道を作る
- 画面の最初に見える範囲（above the fold）だけをレンダーして、最初の描画までの時間を縮める
- サーバーでのレンダーの時間を減らす
- サーバーの負荷が重すぎるときに、サービスの機能を落とす
- 重要なものだけをレンダーして（`defer` propを使う）、操作できるようになるまでの時間（Time to Interactive、TTI）を縮める

次のデモは、このコンポーネントの動きを示します。

デモ「SimpleNoSsr」（[公式サイトで動きを見る](https://mui.com/material-ui/react-no-ssr/#introduction)）

```html-embed
<div class="mui-demo"><div><div class="x0">Server and Client</div><div class="x1">Client only</div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{padding:calc(2 * var(--mui-spacing))}.x0{background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.x1{background-color:var(--mui-palette-secondary-main);color:var(--mui-palette-secondary-contrastText)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Box sx={{ p: 2, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
  Server and Client
</Box>
<NoSsr>
  <Box
    sx={{ p: 2, bgcolor: 'secondary.main', color: 'secondary.contrastText' }}
  >
    Client only
  </Box>
</NoSsr>
```

:::details SimpleNoSsr.tsx（コードの全体、19行）
```tsx:SimpleNoSsr.tsx
import NoSsr from '@mui/material/NoSsr';
import Box from '@mui/material/Box';

export default function SimpleNoSsr() {
  return (
    <div>
      <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        Server and Client
      </Box>
      <NoSsr>
        <Box
          sx={{ p: 2, bgcolor: 'secondary.main', color: 'secondary.contrastText' }}
        >
          Client only
        </Box>
      </NoSsr>
    </div>
  );
}
```
:::

## 基本（Basics）

### インポート（Import）

```jsx
import NoSsr from '@mui/material/NoSsr';
```

## カスタマイズ（Customization）

### クライアント側のレンダーを遅らせる（Delay client-side rendering）

No-SSRは、クライアント側で特定のコンポーネントのレンダーを遅らせるのにも使えます。たとえば、特に複雑なコンポーネントやデータの多いコンポーネントより先に、アプリのほかの部分を読み込ませるときです。

次のデモは、`defer` propを使い、No-SSRの中に入れたもの以外のアプリの部分を優先してレンダーする方法を示します。

デモ「FrameDeferring」（[公式サイトで動きを見る](https://mui.com/material-ui/react-no-ssr/#delay-client-side-rendering)）

:::details FrameDeferring.tsx（コード、55行）
```tsx:FrameDeferring.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NoSsr from '@mui/material/NoSsr';

function LargeTree(): any {
  return Array.from(new Array(5000)).map((_, index) => <span key={index}>.</span>);
}

export default function FrameDeferring() {
  const [state, setState] = React.useState({
    open: false,
    defer: false,
  });

  return (
    <div>
      <button
        type="button"
        onClick={() =>
          setState({
            open: !state.open,
            defer: false,
          })
        }
      >
        {'Render NoSsr defer="false"'}
      </button>
      <br />
      <button
        type="button"
        onClick={() =>
          setState({
            open: !state.open,
            defer: true,
          })
        }
      >
        {'Render NoSsr defer="true"'}
      </button>
      <br />
      <br />
      <Box sx={{ width: 300, display: 'flex', flexWrap: 'wrap' }}>
        {state.open ? (
          <React.Fragment>
            <div>Outside NoSsr</div>
            <NoSsr defer={state.defer}>
              .....Inside NoSsr
              <LargeTree />
            </NoSsr>
          </React.Fragment>
        ) : null}
      </Box>
    </div>
  );
}
```
:::

:::message alert
No-SSRをこのように使うと、Reactは1回ではなく[2回のコミット](https://react.dev/learn/render-and-commit)を行います。
:::

# ポップオーバー（Popover）

Popoverは、ある内容の上に別の内容を表示するのに使えます。

`Popover`コンポーネントを使うときに知っておくこと。

- このコンポーネントは、[`Modal`](https://mui.com/material-ui/react-modal/)コンポーネントの上に作られています。
- [`Popper`](#%E3%83%9D%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88popper%EF%BC%89)とは違い、`Popover`は既定でスクロールを止め、外側をクリックすると閉じます。

:::message
【この本の注釈】このページの要点
- PopoverはModalの上に作られ、既定でスクロールを止め、外側のクリックで閉じます
- 表示する位置は`anchorEl`か`anchorPosition`を基準にし、`anchorOrigin`と`transformOrigin`で合わせます
- `anchorEl`には、`nodeType: 1`と`getBoundingClientRect`を持つ仮のDOM要素も渡せます
- トランジションは既定でGrowで、`slots.transition`と`slotProps.transition`で替えられます
:::

## 基本のポップオーバー（Basic Popover）

デモ「BasicPopover」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popover/#basic-popover)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Open Popover</span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button aria-describedby={id} variant="contained" onClick={handleClick}>
  Open Popover
</Button>
<Popover
  id={id}
  open={open}
  anchorEl={anchorEl}
  onClose={handleClose}
  anchorOrigin={{
    vertical: 'bottom',
    horizontal: 'left',
  }}
>
  <Typography sx={{ p: 2 }}>The content of the Popover.</Typography>
</Popover>
```

:::details BasicPopover.tsx（コードの全体、39行）
```tsx:BasicPopover.tsx
import * as React from 'react';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

export default function BasicPopover() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  return (
    <div>
      <Button aria-describedby={id} variant="contained" onClick={handleClick}>
        Open Popover
      </Button>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <Typography sx={{ p: 2 }}>The content of the Popover.</Typography>
      </Popover>
    </div>
  );
}
```
:::

## 基準の位置を試す（Anchor playground）

ラジオボタンで、`anchorOrigin`と`transformOrigin`の位置を調整してください。`anchorReference`を`anchorPosition`か`anchorEl`にすることもできます。`anchorPosition`のとき、コンポーネントは`anchorEl`の代わりに`anchorPosition` propを参照します。このpropを調整して、ポップオーバーの位置を決められます。

デモ「AnchorPlayground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popover/#anchor-playground)）

コードは356行あるので載せていません。[AnchorPlayground.jsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/popover/AnchorPlayground.jsx)

## マウスのホバーでの操作（Mouse hover interaction）

このデモは、`Popover`コンポーネントを`mouseenter`と`mouseleave`のイベントと一緒に使い、ポップオーバーの動きを実現する方法を示します。

デモ「MouseHoverPopover」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popover/#mouse-hover-interaction)）

```html-embed
<div class="mui-demo"><div><p class="x0" aria-haspopup="true">Hover with a Popover.</p></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:MouseHoverPopover.tsx
import * as React from 'react';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

export default function MouseHoverPopover() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  const handlePopoverOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <div>
      <Typography
        aria-owns={open ? 'mouse-over-popover' : undefined}
        aria-haspopup="true"
        onMouseEnter={handlePopoverOpen}
        onMouseLeave={handlePopoverClose}
      >
        Hover with a Popover.
      </Typography>
      <Popover
        id="mouse-over-popover"
        sx={{ pointerEvents: 'none' }}
        open={open}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        onClose={handlePopoverClose}
        disableRestoreFocus
      >
        <Typography sx={{ p: 1 }}>I use Popover.</Typography>
      </Popover>
    </div>
  );
}
```

## 仮の要素（Virtual element）

`anchorEl` propの値には、仮のDOM要素への参照を渡せます。次のインターフェースを持つオブジェクトを渡す必要があります。

```ts
interface PopoverVirtualElement {
  nodeType: 1;
  getBoundingClientRect: () => DOMRect;
}
```

テキストの一部を選ぶと、ポップオーバーが表示されます。

デモ「VirtualElementPopover」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popover/#virtual-element)）

```html-embed
<div class="mui-demo"><div><p class="x0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ipsum purus, bibendum sit amet vulputate eget, porta semper ligula. Donec bibendum vulputate erat, ac fringilla mi finibus nec. Donec ac dolor sed dolor porttitor blandit vel vel purus. Fusce vel malesuada ligula. Nam quis vehicula ante, eu finibus est. Proin ullamcorper fermentum orci, quis finibus massa. Nunc lobortis, massa ut rutrum ultrices, metus metus finibus ex, sit amet facilisis neque enim sed neque. Quisque accumsan metus vel maximus consequat. Suspendisse lacinia tellus a libero volutpat maximus.</p></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details VirtualElementPopover.tsx（コード、60行）
```tsx:VirtualElementPopover.tsx
import * as React from 'react';
import type { PopoverProps } from '@mui/material/Popover';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';

export default function VirtualElementPopover() {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<PopoverProps['anchorEl']>(null);

  const handleClose = () => {
    setOpen(false);
  };

  const handleMouseUp = () => {
    const selection = window.getSelection();

    // Skip if selection has a length of 0
    if (!selection || selection.anchorOffset === selection.focusOffset) {
      return;
    }

    const getBoundingClientRect = () => {
      return selection.getRangeAt(0).getBoundingClientRect();
    };

    setOpen(true);

    setAnchorEl({ getBoundingClientRect, nodeType: 1 });
  };

  const id = open ? 'virtual-element-popover' : undefined;

  return (
    <div>
      <Typography aria-describedby={id} onMouseUp={handleMouseUp}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ipsum purus,
        bibendum sit amet vulputate eget, porta semper ligula. Donec bibendum
        vulputate erat, ac fringilla mi finibus nec. Donec ac dolor sed dolor
        porttitor blandit vel vel purus. Fusce vel malesuada ligula. Nam quis
        vehicula ante, eu finibus est. Proin ullamcorper fermentum orci, quis finibus
        massa. Nunc lobortis, massa ut rutrum ultrices, metus metus finibus ex, sit
        amet facilisis neque enim sed neque. Quisque accumsan metus vel maximus
        consequat. Suspendisse lacinia tellus a libero volutpat maximus.
      </Typography>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        onClose={handleClose}
        disableAutoFocus
      >
        <Paper>
          <Typography sx={{ p: 2 }}>The content of the Popover.</Typography>
        </Paper>
      </Popover>
    </div>
  );
}
```
:::

仮の要素のプロパティについて詳しくは、次の資料を見てください。

- [getBoundingClientRect](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect)
- [DOMRect](https://developer.mozilla.org/en-US/docs/Web/API/DOMRect)
- [ノードの種類（Node types）](https://developer.mozilla.org/en-US/docs/Web/API/Node/nodeType)

:::message alert
Popoverコンポーネントで仮の要素を使うには、`nodeType`のプロパティが必要です。これは、[`Popper`](https://mui.com/material-ui/react-popper/#virtual-element)や[`Tooltip`](https://mui.com/material-ui/react-tooltip/#virtual-element)のコンポーネントで使う仮の要素とは違います。この2つでは、このプロパティは要りません。
:::

## トランジション（Transitions）

Popoverは、既定で[Grow](https://mui.com/material-ui/transitions/#grow)を使います。別のトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

## 補助のプロジェクト（Supplementary projects）

より高度な使い方では、次のものを利用できるかもしれません。

### material-ui-popup-state

![stars](https://img.shields.io/github/stars/jcoreio/material-ui-popup-state?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-popup-state.svg)

[`material-ui-popup-state`](https://github.com/jcoreio/material-ui-popup-state)のパッケージは、ほとんどの場合にポップオーバーの状態の管理を引き受けてくれます。

デモ「PopoverPopupState」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popover/#material-ui-popup-state)）

```html-embed
<div class="mui-demo"><div><span class="x0" aria-haspopup="true" role="button" style="text-align: center;">Open Popover</span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:PopoverPopupState.tsx
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state';

export default function PopoverPopupState() {
  return (
    <PopupState variant="popover" popupId="demo-popup-popover">
      {(popupState) => (
        <div>
          <Button variant="contained" {...bindTrigger(popupState)}>
            Open Popover
          </Button>
          <Popover
            {...bindPopover(popupState)}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'center',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'center',
            }}
          >
            <Typography sx={{ p: 2 }}>The content of the Popover.</Typography>
          </Popover>
        </div>
      )}
    </PopupState>
  );
}
```

# ポッパー（Popper）

Popperは、ある内容の上に別の内容を表示するのに使えます。react-popperの代わりになるものです。

Popperコンポーネントの重要な機能。

- 正確な位置合わせのために、外部のライブラリ（[Popper.js](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/index.md)）を使います。
- react-popperの代わりになるAPIです。簡潔さを目指しています。
- レンダーの問題を避けるため、子要素はドキュメントのbodyへの[Portal](https://mui.com/material-ui/react-portal/)になります。この動作は`disablePortal`で無効にできます。
- [Popover](#%E3%83%9D%E3%83%83%E3%83%97%E3%82%AA%E3%83%BC%E3%83%90%E3%83%BC%EF%BC%88popover%EF%BC%89)コンポーネントのようにスクロールを止めることはありません。ポッパーの配置は、ビューポートの中で使える範囲に合わせて更新されます。
- 外側をクリックしても、Popperコンポーネントは隠れません。この動作が必要なら、[Click-Away Listener](#%E5%A4%96%E5%81%B4%E3%81%AE%E3%82%AF%E3%83%AA%E3%83%83%E3%82%AF%E3%81%AE%E6%A4%9C%E7%9F%A5%EF%BC%88click-away-listener%EF%BC%89)を使えます。[メニューのドキュメントの節](https://mui.com/material-ui/react-menu/#composition-with-menu-list)にある例を見てください。
- `anchorEl`は、新しい`Popper.js`のインスタンスを作るときの基準のオブジェクトとして渡されます。

:::message
【この本の注釈】このページの要点
- Popperは、Popper.js（外部のライブラリ）で位置を決めて内容を重ねて表示するコンポーネントです
- Popoverと違い、スクロールを止めず、外側のクリックでも閉じません。閉じるにはClick-Away Listenerを組み合わせます
- 子は既定でbodyへのPortalになり、`disablePortal`で無効にできます
- トランジションは、子をレンダーする関数とトランジションのコンポーネントで付けます
:::

## 基本のポッパー（Basic Popper）

デモ「SimplePopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#basic-popper)）

```html-embed
<div class="mui-demo"><div><span role="button" style="display: inline-block; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center; color: rgb(0, 0, 0); background-color: rgb(239, 239, 239); cursor: default; padding: 1px 6px; border-width: 2px; border-style: outset; border-color: rgb(0, 0, 0);">Toggle Popper</span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<button aria-describedby={id} type="button" onClick={handleClick}>
  Toggle Popper
</button>
<Popper id={id} open={open} anchorEl={anchorEl}>
  <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
    The content of the Popper.
  </Box>
</Popper>
```

:::details SimplePopper.tsx（コードの全体、27行）
```tsx:SimplePopper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Popper from '@mui/material/Popper';

export default function SimplePopper() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  return (
    <div>
      <button aria-describedby={id} type="button" onClick={handleClick}>
        Toggle Popper
      </button>
      <Popper id={id} open={open} anchorEl={anchorEl}>
        <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
          The content of the Popper.
        </Box>
      </Popper>
    </div>
  );
}
```
:::

## トランジション（Transitions）

ポッパーの開いた状態と閉じた状態の切り替えは、子をレンダーする関数（render prop）とトランジションのコンポーネントでアニメーションにできます。このコンポーネントは、次の条件を満たす必要があります。

- ポッパーの直接の子であること。
- 入るトランジションが始まったときに、コールバックのprop `onEnter`を呼ぶこと。
- 出るトランジションが終わったときに、コールバックのprop `onExited`を呼ぶこと。この2つのコールバックによって、ポッパーは閉じてトランジションが終わったときに、子の内容をアンマウントできます。

Popperは[react-transition-group](https://github.com/reactjs/react-transition-group)に組み込みで対応しています。

デモ「TransitionsPopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#transitions)）

```html-embed
<div class="mui-demo"><div><span role="button" style="display: inline-block; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center; color: rgb(0, 0, 0); background-color: rgb(239, 239, 239); cursor: default; padding: 1px 6px; border-width: 2px; border-style: outset; border-color: rgb(0, 0, 0);">Toggle Popper</span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<button aria-describedby={id} type="button" onClick={handleClick}>
  Toggle Popper
</button>
<Popper id={id} open={open} anchorEl={anchorEl} transition>
  {({ TransitionProps }) => (
    <Fade {...TransitionProps} timeout={350}>
      <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
        The content of the Popper.
      </Box>
    </Fade>
  )}
</Popper>
```

:::details TransitionsPopper.tsx（コードの全体、34行）
```tsx:TransitionsPopper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Popper from '@mui/material/Popper';
import Fade from '@mui/material/Fade';

export default function TransitionsPopper() {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? 'transition-popper' : undefined;

  return (
    <div>
      <button aria-describedby={id} type="button" onClick={handleClick}>
        Toggle Popper
      </button>
      <Popper id={id} open={open} anchorEl={anchorEl} transition>
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
              The content of the Popper.
            </Box>
          </Fade>
        )}
      </Popper>
    </div>
  );
}
```
:::

代わりに、[react-spring](https://github.com/pmndrs/react-spring)も使えます。

デモ「SpringPopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#transitions)）

```html-embed
<div class="mui-demo"><div><span role="button" style="display: inline-block; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center; color: rgb(0, 0, 0); background-color: rgb(239, 239, 239); cursor: default; padding: 1px 6px; border-width: 2px; border-style: outset; border-color: rgb(0, 0, 0);">Toggle Popper</span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<button aria-describedby={id} type="button" onClick={handleClick}>
  Toggle Popper
</button>
<Popper id={id} open={open} anchorEl={anchorEl} transition>
  {({ TransitionProps }) => (
    <Fade {...TransitionProps}>
      <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
        The content of the Popper.
      </Box>
    </Fade>
  )}
</Popper>
```

:::details SpringPopper.tsx（コードの全体、65行）
```tsx:SpringPopper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Popper from '@mui/material/Popper';
import { useSpring, animated } from '@react-spring/web';

interface FadeProps {
  children?: React.ReactElement<unknown>;
  in?: boolean;
  onEnter?: () => void;
  onExited?: () => void;
}

const Fade = React.forwardRef<HTMLDivElement, FadeProps>(function Fade(props, ref) {
  const { in: open, children, onEnter, onExited, ...other } = props;
  const style = useSpring({
    from: { opacity: 0 },
    to: { opacity: open ? 1 : 0 },
    onStart: () => {
      if (open && onEnter) {
        onEnter();
      }
    },
    onRest: () => {
      if (!open && onExited) {
        onExited();
      }
    },
  });

  return (
    <animated.div ref={ref} style={style} {...other}>
      {children}
    </animated.div>
  );
});

export default function SpringPopper() {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? 'spring-popper' : undefined;

  return (
    <div>
      <button aria-describedby={id} type="button" onClick={handleClick}>
        Toggle Popper
      </button>
      <Popper id={id} open={open} anchorEl={anchorEl} transition>
        {({ TransitionProps }) => (
          <Fade {...TransitionProps}>
            <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
              The content of the Popper.
            </Box>
          </Fade>
        )}
      </Popper>
    </div>
  );
}
```
:::
