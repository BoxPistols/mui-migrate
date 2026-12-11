---
title: "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Click-Away Listener](https://mui.com/material-ui/react-click-away-listener/)
- [No SSR](https://mui.com/material-ui/react-no-ssr/)
- [Popover](https://mui.com/material-ui/react-popover/)
- [Popper](https://mui.com/material-ui/react-popper/)
- [Portal](https://mui.com/material-ui/react-portal/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

Click-Away Listenerは、子要素の外側のクリックのイベントを待ち受ける補助のコンポーネントです（子要素は1つだけしか受け取らないことに注意してください）。利用者がドキュメントのほかの場所をクリックしたときに閉じる必要がある、[Popper](#%E3%83%9D%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88popper%EF%BC%89)のようなコンポーネントに役立ちます。Click-Away Listenerは、[Portal](#%E3%83%9D%E3%83%BC%E3%82%BF%E3%83%AB%EF%BC%88portal%EF%BC%89)コンポーネントにも対応しています。

次のデモは、利用者がページのほかの場所をクリックしたときに、ドロップダウンのメニューを隠す方法を示します。

デモ「ClickAway」（[公式サイトで動きを見る](https://mui.com/material-ui/react-click-away-listener/#introduction)）

![デモ「ClickAway」の画面](/images/mui-complete-manual/components/click-away-listener/ClickAway.png =700x)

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

次のデモは、[Portal](#%E3%83%9D%E3%83%BC%E3%82%BF%E3%83%AB%EF%BC%88portal%EF%BC%89)コンポーネントを使い、ドロップダウンをいまのDOMの階層の外にある新しい部分木にレンダーします。

デモ「PortalClickAway」（[公式サイトで動きを見る](https://mui.com/material-ui/react-click-away-listener/#use-with-portal)）

![デモ「PortalClickAway」の画面](/images/mui-complete-manual/components/click-away-listener/PortalClickAway.png =700x)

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

![デモ「LeadingClickAway」の画面](/images/mui-complete-manual/components/click-away-listener/LeadingClickAway.png =700x)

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

![デモ「SimpleNoSsr」の画面](/images/mui-complete-manual/components/no-ssr/SimpleNoSsr.png =700x)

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

![デモ「FrameDeferring」の画面](/images/mui-complete-manual/components/no-ssr/FrameDeferring.png =700x)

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

![デモ「BasicPopover」の画面](/images/mui-complete-manual/components/popover/BasicPopover.png =700x)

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

コードは356行あるので載せていません。[AnchorPlayground.jsの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/popover/AnchorPlayground.js)

## マウスのホバーでの操作（Mouse hover interaction）

このデモは、`Popover`コンポーネントを`mouseenter`と`mouseleave`のイベントと一緒に使い、ポップオーバーの動きを実現する方法を示します。

デモ「MouseHoverPopover」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popover/#mouse-hover-interaction)）

![デモ「MouseHoverPopover」の画面](/images/mui-complete-manual/components/popover/MouseHoverPopover.png =700x)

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

![デモ「VirtualElementPopover」の画面](/images/mui-complete-manual/components/popover/VirtualElementPopover.png =700x)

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
Popoverコンポーネントで仮の要素を使うには、`nodeType`のプロパティが必要です。これは、[`Popper`](#%E4%BB%AE%E3%81%AE%E8%A6%81%E7%B4%A0%EF%BC%88virtual-element%EF%BC%89-1)や[`Tooltip`](https://mui.com/material-ui/react-tooltip/#virtual-element)のコンポーネントで使う仮の要素とは違います。この2つでは、このプロパティは要りません。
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

![デモ「PopoverPopupState」の画面](/images/mui-complete-manual/components/popover/PopoverPopupState.png =700x)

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
- レンダーの問題を避けるため、子要素はドキュメントのbodyへの[Portal](#%E3%83%9D%E3%83%BC%E3%82%BF%E3%83%AB%EF%BC%88portal%EF%BC%89)になります。この動作は`disablePortal`で無効にできます。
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

![デモ「SimplePopper」の画面](/images/mui-complete-manual/components/popper/SimplePopper.png =700x)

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

![デモ「TransitionsPopper」の画面](/images/mui-complete-manual/components/popper/TransitionsPopper.png =700x)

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

![デモ「SpringPopper」の画面](/images/mui-complete-manual/components/popper/SpringPopper.png =700x)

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

## 位置を決めたポッパー（Positioned popper）

デモ「PositionedPopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#positioned-popper)）

![デモ「PositionedPopper」の画面](/images/mui-complete-manual/components/popper/PositionedPopper.png =700x)

:::details PositionedPopper.tsx（コード、66行）
```tsx:PositionedPopper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import type { PopperPlacementType } from '@mui/material/Popper';
import Popper from '@mui/material/Popper';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';

export default function PositionedPopper() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = React.useState(false);
  const [placement, setPlacement] = React.useState<PopperPlacementType>();

  const handleClick =
    (newPlacement: PopperPlacementType) =>
    (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
      setOpen((prev) => placement !== newPlacement || !prev);
      setPlacement(newPlacement);
    };

  return (
    <Box sx={{ width: 500 }}>
      <Popper
        // Note: The following zIndex style is specifically for documentation purposes and may not be necessary in your application.
        sx={{ zIndex: 1200 }}
        open={open}
        anchorEl={anchorEl}
        placement={placement}
        transition
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Paper>
              <Typography sx={{ p: 2 }}>The content of the Popper.</Typography>
            </Paper>
          </Fade>
        )}
      </Popper>
      <Stack direction="row" sx={{ justifyContent: 'center' }}>
        <Button onClick={handleClick('top-start')}>top-start</Button>
        <Button onClick={handleClick('top')}>top</Button>
        <Button onClick={handleClick('top-end')}>top-end</Button>
      </Stack>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Stack direction="column" sx={{ alignItems: 'flex-start' }}>
          <Button onClick={handleClick('left-start')}>left-start</Button>
          <Button onClick={handleClick('left')}>left</Button>
          <Button onClick={handleClick('left-end')}>left-end</Button>
        </Stack>
        <Stack direction="column" sx={{ alignItems: 'flex-end' }}>
          <Button onClick={handleClick('right-start')}>right-start</Button>
          <Button onClick={handleClick('right')}>right</Button>
          <Button onClick={handleClick('right-end')}>right-end</Button>
        </Stack>
      </Box>
      <Stack direction="row" sx={{ justifyContent: 'center' }}>
        <Button onClick={handleClick('bottom-start')}>bottom-start</Button>
        <Button onClick={handleClick('bottom')}>bottom</Button>
        <Button onClick={handleClick('bottom-end')}>bottom-end</Button>
      </Stack>
    </Box>
  );
}
```
:::

## スクロールを試す（Scroll playground）

デモ「ScrollPlayground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#scroll-playground)）

コードは586行あるので載せていません。[ScrollPlayground.jsの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/popper/ScrollPlayground.js)

## 仮の要素（Virtual element）

`anchorEl` propの値には、仮のDOM要素への参照を渡せます。[`VirtualElement`](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)の形をしたオブジェクトを作る必要があります。

テキストの一部を選ぶと、ポッパーが表示されます。

デモ「VirtualElementPopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#virtual-element)）

![デモ「VirtualElementPopper」の画面](/images/mui-complete-manual/components/popper/VirtualElementPopper.png =700x)

:::details VirtualElementPopper.tsx（コード、81行）
```tsx:VirtualElementPopper.tsx
import * as React from 'react';
import type { PopperProps } from '@mui/material/Popper';
import Popper from '@mui/material/Popper';
import Typography from '@mui/material/Typography';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';

export default function VirtualElementPopper() {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<PopperProps['anchorEl']>(null);

  const previousAnchorElPosition = React.useRef<DOMRect>(undefined);

  React.useEffect(() => {
    if (anchorEl) {
      if (typeof anchorEl === 'object') {
        previousAnchorElPosition.current = anchorEl.getBoundingClientRect();
      } else {
        previousAnchorElPosition.current = anchorEl().getBoundingClientRect();
      }
    }
  }, [anchorEl]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleMouseUp = () => {
    const selection = window.getSelection();

    // Resets when the selection has a length of 0
    if (!selection || selection.anchorOffset === selection.focusOffset) {
      handleClose();
      return;
    }

    const getBoundingClientRect = () => {
      if (selection.rangeCount === 0 && previousAnchorElPosition.current) {
        setOpen(false);
        return previousAnchorElPosition.current;
      }
      return selection.getRangeAt(0).getBoundingClientRect();
    };

    setOpen(true);

    setAnchorEl({ getBoundingClientRect });
  };

  const id = open ? 'virtual-element-popper' : undefined;

  return (
    <div onMouseLeave={handleClose}>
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
      <Popper
        id={id}
        open={open}
        anchorEl={anchorEl}
        transition
        placement="bottom-start"
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Paper>
              <Typography sx={{ p: 2 }}>The content of the Popper.</Typography>
            </Paper>
          </Fade>
        )}
      </Popper>
    </div>
  );
}
```
:::

## 補助のプロジェクト（Supplementary projects）

より高度な使い方では、次のものを利用できるかもしれません。

### material-ui-popup-state

![stars](https://img.shields.io/github/stars/jcoreio/material-ui-popup-state?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-popup-state.svg)

[`material-ui-popup-state`](https://github.com/jcoreio/material-ui-popup-state)のパッケージは、ほとんどの場合にポッパーの状態の管理を引き受けてくれます。

デモ「PopperPopupState」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#material-ui-popup-state)）

![デモ「PopperPopupState」の画面](/images/mui-complete-manual/components/popper/PopperPopupState.png =700x)

```tsx:PopperPopupState.tsx
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Popper from '@mui/material/Popper';
import PopupState, { bindToggle, bindPopper } from 'material-ui-popup-state';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';

export default function PopperPopupState() {
  return (
    <PopupState variant="popper" popupId="demo-popup-popper">
      {(popupState) => (
        <div>
          <Button variant="contained" {...bindToggle(popupState)}>
            Toggle Popper
          </Button>
          <Popper {...bindPopper(popupState)} transition>
            {({ TransitionProps }) => (
              <Fade {...TransitionProps} timeout={350}>
                <Paper>
                  <Typography sx={{ p: 2 }}>The content of the Popper.</Typography>
                </Paper>
              </Fade>
            )}
          </Popper>
        </div>
      )}
    </PopupState>
  );
}
```

# ポータル（Portal）

Portalコンポーネントを使うと、子をPortal自身のDOMの階層の外にあるDOMノードへレンダーできます。

:::message
【この本の注釈】このページの要点
- Portalは、Reactの`createPortal()`をコンポーネントの形で使えるようにした補助のコンポーネントで、ModalとPopperが内部で使っています
- 子をマウントする先のDOMノードは、`container` propで渡します
- サーバーではDOMのAPIが無いため、`container`にはコールバックを渡します
- Portalの子はサーバーではレンダーされず、クライアントでのハイドレーションが必要です
:::

## はじめに（Introduction）

Portalは、[Reactの`createPortal()` API](https://react.dev/reference/react-dom/createPortal)を元に作った補助のコンポーネントです。`createPortal()`の機能を、扱いやすいコンポーネントの形で使えるようにします。[Modal](https://mui.com/material-ui/react-modal/)と[Popper](#%E3%83%9D%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88popper%EF%BC%89)のコンポーネントが内部で使っています。

:::message
[Reactのドキュメント](https://react.dev/reference/react-dom/createPortal)によると、ポータルは「子要素を入れ物から見た目の上で『はみ出させる』必要があるとき」に役立ちます。たとえば、モーダルやツールチップのように、ドキュメントの通常の流れの外に置く必要があるものです。
:::

通常、コンポーネントの子は、そのコンポーネントのDOMの木の中にレンダーされます。ただし、子をDOMの別の場所にマウントする必要があることもあります。Portalコンポーネントは`container` propを受け取り、子をマウントする先のDOMノードへの`ref`を渡します。

次のデモは、Portalの中に入れた`<span>`を、PortalのDOMの階層の外にあるノードへ足す様子を示します。「Mount children」を押して、動きを確かめてください。

デモ「SimplePortal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-portal/#introduction)）

![デモ「SimplePortal」の画面](/images/mui-complete-manual/components/portal/SimplePortal.png =700x)

```tsx
<button type="button" onClick={handleClick}>
  {show ? 'Unmount children' : 'Mount children'}
</button>
<Box sx={{ p: 1, my: 1, border: '1px solid' }}>
  It looks like I will render here.
  {show ? (
    <Portal container={() => container.current!}>
      <span>But I actually render here!</span>
    </Portal>
  ) : null}
</Box>
<Box sx={{ p: 1, my: 1, border: '1px solid' }} ref={container} />
```

:::details SimplePortal.tsx（コードの全体、29行）
```tsx:SimplePortal.tsx
import * as React from 'react';
import Portal from '@mui/material/Portal';
import { Box } from '@mui/system';

export default function SimplePortal() {
  const [show, setShow] = React.useState(false);
  const container = React.useRef(null);

  const handleClick = () => {
    setShow(!show);
  };

  return (
    <div>
      <button type="button" onClick={handleClick}>
        {show ? 'Unmount children' : 'Mount children'}
      </button>
      <Box sx={{ p: 1, my: 1, border: '1px solid' }}>
        It looks like I will render here.
        {show ? (
          <Portal container={() => container.current!}>
            <span>But I actually render here!</span>
          </Portal>
        ) : null}
      </Box>
      <Box sx={{ p: 1, my: 1, border: '1px solid' }} ref={container} />
    </div>
  );
}
```
:::

## 基本（Basics）

### インポート（Import）

```jsx
import Portal from '@mui/material/Portal';
```

## カスタマイズ（Customization）

### サーバー側のポータル（Server-side Portals）

サーバーではDOMのAPIを使えないため、`container` propにコールバックを使う必要があります。このコールバックは、Reactのレイアウトのエフェクトの中で呼ばれます。

```jsx
<Portal container={() => document.getElementById('filter-panel')!}>
  <Child />
</Portal>
```

:::message alert
Portalコンポーネントでは、子要素をサーバーでレンダーできません。クライアント側でのハイドレーションが必要です。これは、Reactがサーバーでの[`createPortal()` API](https://react.dev/reference/react-dom/createPortal)に対応していないためです。詳しくは[このGitHubのissue](https://github.com/react/react/issues/13097)を見てください。
:::
