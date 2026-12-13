---
title: "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions（2/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Popper](https://mui.com/material-ui/react-popper/)
- [Portal](https://mui.com/material-ui/react-portal/)
- [Transitions](https://mui.com/material-ui/transitions/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

Portalは、[Reactの`createPortal()` API](https://react.dev/reference/react-dom/createPortal)を元に作った補助のコンポーネントです。`createPortal()`の機能を、扱いやすいコンポーネントの形で使えるようにします。[Modal](https://mui.com/material-ui/react-modal/)と[Popper](https://mui.com/material-ui/react-popper/)のコンポーネントが内部で使っています。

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

# トランジション（Transitions）

トランジションは、UIの表現を豊かにし、使いやすくするのに役立ちます。

Material UIは、アプリケーションに基本的な[動き](https://m2.material.io/design/motion/)を取り入れるためのトランジションを用意しています。

:::message
【この本の注釈】このページの要点
- トランジションのコンポーネントは`Collapse`・`Fade`・`Grow`・`Slide`・`Zoom`の5つで、`in`で表示と非表示を切り替えます
- 子は1つの要素にし、`style`とrefを中のDOM要素に渡す必要があります
- テーマの`motion.reducedMotion`を`'system'`にすると、動きを減らす設定に対応します
- 既定では`in={false}`でも内容はマウントされたままです。外したいときは`unmountOnExit`を使います
:::

## Collapse

子の要素の始まりの端から広がります。横方向に折りたたみたいときは、`orientation` propを使います。`collapsedSize` propで、広がっていないときの最小の幅や高さを決められます。

デモ「SimpleCollapse」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#collapse)）

![デモ「SimpleCollapse」の画面](/images/mui-complete-manual/components/transitions/SimpleCollapse.png =700x)

:::details SimpleCollapse.tsx（コード、68行）
```tsx:SimpleCollapse.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Collapse from '@mui/material/Collapse';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleCollapse() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 300 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box
        sx={{
          '& > :not(style)': {
            display: 'flex',
            justifyContent: 'space-around',
            height: 120,
            width: 250,
          },
        }}
      >
        <div>
          <Collapse in={checked}>{icon}</Collapse>
          <Collapse in={checked} collapsedSize={40}>
            {icon}
          </Collapse>
        </div>
        <div>
          <Box sx={{ width: '50%' }}>
            <Collapse orientation="horizontal" in={checked}>
              {icon}
            </Collapse>
          </Box>
          <Box sx={{ width: '50%' }}>
            <Collapse orientation="horizontal" in={checked} collapsedSize={40}>
              {icon}
            </Collapse>
          </Box>
        </div>
      </Box>
    </Box>
  );
}
```
:::

## Fade

透明から不透明へ、ゆっくり現れます。

デモ「SimpleFade」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#fade)）

![デモ「SimpleFade」の画面](/images/mui-complete-manual/components/transitions/SimpleFade.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Box sx={{ display: 'flex' }}>
  <Fade in={checked}>{icon}</Fade>
</Box>
```

:::details SimpleFade.tsx（コードの全体、42行）
```tsx:SimpleFade.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Fade from '@mui/material/Fade';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleFade() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box sx={{ display: 'flex' }}>
        <Fade in={checked}>{icon}</Fade>
      </Box>
    </Box>
  );
}
```
:::

## Grow

子の要素の中心から外へ広がりながら、透明から不透明へ現れます。

2つめの例では、`transform-origin`を変える方法を示し、`timeout` propを条件に応じて当てて、現れる速さを変えています。

デモ「SimpleGrow」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#grow)）

![デモ「SimpleGrow」の画面](/images/mui-complete-manual/components/transitions/SimpleGrow.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Box sx={{ display: 'flex' }}>
  <Grow in={checked}>{icon}</Grow>
  {/* Conditionally applies the timeout prop to change the entry speed. */}
  <Grow
    in={checked}
    style={{ transformOrigin: '0 0 0' }}
    {...(checked ? { timeout: 1000 } : {})}
  >
    {icon}
  </Grow>
</Box>
```

:::details SimpleGrow.tsx（コードの全体、50行）
```tsx:SimpleGrow.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Grow from '@mui/material/Grow';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleGrow() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box sx={{ display: 'flex' }}>
        <Grow in={checked}>{icon}</Grow>
        {/* Conditionally applies the timeout prop to change the entry speed. */}
        <Grow
          in={checked}
          style={{ transformOrigin: '0 0 0' }}
          {...(checked ? { timeout: 1000 } : {})}
        >
          {icon}
        </Grow>
      </Box>
    </Box>
  );
}
```
:::

## Slide

画面の端から滑り込みます。`direction` propで、トランジションが画面のどの端から始まるかを決めます。

`mountOnEnter` propを付けると、`in`が`true`になるまで子のコンポーネントはマウントされません。これにより、相対位置で置かれたコンポーネントが、画面の外の位置からスクロールして見えてしまうことを防げます。同じように、`unmountOnExit` propを付けると、コンポーネントが画面の外へトランジションしたあとに、DOMから取り除かれます。

デモ「SimpleSlide」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#slide)）

![デモ「SimpleSlide」の画面](/images/mui-complete-manual/components/transitions/SimpleSlide.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Slide direction="up" in={checked} mountOnEnter unmountOnExit>
  {icon}
</Slide>
```

:::details SimpleSlide.tsx（コードの全体、42行）
```tsx:SimpleSlide.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Slide from '@mui/material/Slide';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleSlide() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180, width: 130, position: 'relative', zIndex: 1 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Slide direction="up" in={checked} mountOnEnter unmountOnExit>
        {icon}
      </Slide>
    </Box>
  );
}
```
:::

### コンテナを基準にしたSlide（Slide relative to a container）

Slideコンポーネントは`container` propも受け取ります。これはDOMのノードへの参照です。このpropを設定すると、Slideコンポーネントはそのノードの端から滑り込みます。

デモ「SlideFromContainer」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#slide-relative-to-a-container)）

![デモ「SlideFromContainer」の画面](/images/mui-complete-manual/components/transitions/SlideFromContainer.png =700x)

```tsx
<Box sx={{ p: 2, height: 200, overflow: 'hidden' }} ref={containerRef}>
  <FormControlLabel
    control={<Switch checked={checked} onChange={handleChange} />}
    label="Show from target"
  />
  <Slide in={checked} container={containerRef.current}>
    {icon}
  </Slide>
</Box>
```

:::details SlideFromContainer.tsx（コードの全体、53行）
```tsx:SlideFromContainer.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Slide from '@mui/material/Slide';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SlideFromContainer() {
  const [checked, setChecked] = React.useState(false);
  const containerRef = React.useRef<HTMLElement>(null);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box
      sx={{
        width: 240,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.default',
      }}
    >
      <Box sx={{ p: 2, height: 200, overflow: 'hidden' }} ref={containerRef}>
        <FormControlLabel
          control={<Switch checked={checked} onChange={handleChange} />}
          label="Show from target"
        />
        <Slide in={checked} container={containerRef.current}>
          {icon}
        </Slide>
      </Box>
    </Box>
  );
}
```
:::

## Zoom

子の要素の中心から外へ広がります。

この例では、現れるトランジションを遅らせる方法も示しています。

デモ「SimpleZoom」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#zoom)）

![デモ「SimpleZoom」の画面](/images/mui-complete-manual/components/transitions/SimpleZoom.png =700x)

```tsx
<FormControlLabel
  control={<Switch checked={checked} onChange={handleChange} />}
  label="Show"
/>
<Box sx={{ display: 'flex' }}>
  <Zoom in={checked}>{icon}</Zoom>
  <Zoom in={checked} style={{ transitionDelay: checked ? '500ms' : '0ms' }}>
    {icon}
  </Zoom>
</Box>
```

:::details SimpleZoom.tsx（コードの全体、45行）
```tsx:SimpleZoom.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Zoom from '@mui/material/Zoom';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleZoom() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 180 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box sx={{ display: 'flex' }}>
        <Zoom in={checked}>{icon}</Zoom>
        <Zoom in={checked} style={{ transitionDelay: checked ? '500ms' : '0ms' }}>
          {icon}
        </Zoom>
      </Box>
    </Box>
  );
}
```
:::

## 動きを減らす（Reduced motion）

トランジションは、テーマを通して、動きを減らす設定への対応を選んで有効にできます。

```tsx
const theme = createTheme({
  motion: {
    reducedMotion: 'system',
  },
});
```

有効にしても、Material UIのトランジションのコンポーネントは、ライフサイクルのコールバックと、マウントとアンマウントの動きを保ちます。動きを減らす設定が働いているときは、現れる内容は最後の状態で表示され、消える内容は通常のアニメーションなしで消えます。コンポーネントは同じコールバックを呼ぶので、`onEntered`や`onExited`を待つコードはそのまま動きます。

特定のトランジションで、意図して通常の動きを残したいときだけ、`disablePrefersReducedMotion`を使います。

```tsx
<Fade in disablePrefersReducedMotion>
  <div />
</Fade>
```

## 子の要素の条件（Child requirement）

- styleを渡す：サーバーでのレンダーにより良く対応するため、Material UIは、いくつかのトランジションのコンポーネント（Fade、Grow、Zoom、Slide）の子に`style` propを渡します。アニメーションが期待どおりに動くには、`style` propをDOMに当てる必要があります。
- refを渡す：トランジションのコンポーネントは、最初の子の要素がrefをDOMのノードに転送することを求めます。refについて詳しくは、[refの注意点](https://mui.com/material-ui/guides/composition/#caveat-with-refs)を見てください。
- 要素は1つ：トランジションのコンポーネントの子の要素は1つだけにします（`React.Fragment`は使えません）。

```jsx
// The `props` object contains a `style` prop.
// You need to provide it to the `div` element as shown here.
const MyComponent = React.forwardRef(function (props, ref) {
  return (
    <div ref={ref} {...props}>
      Fade
    </div>
  );
});

export default function Main() {
  return (
    <Fade>
      {/* MyComponent must be the only child */}
      <MyComponent />
    </Fade>
  );
}
```

## TransitionGroup

コンポーネントがマウントやアンマウントされるときにアニメーションさせるには、react-transition-groupの[`TransitionGroup`](https://reactcommunity.org/react-transition-group/transition-group/)コンポーネントを使えます。コンポーネントが足されたり取り除かれたりすると、`TransitionGroup`が`in` propを自動で切り替えます。

デモ「TransitionGroupExample」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#transitiongroup)）

![デモ「TransitionGroupExample」の画面](/images/mui-complete-manual/components/transitions/TransitionGroupExample.png =700x)

```tsx
{addFruitButton}
<List sx={{ mt: 1 }}>
  <TransitionGroup>
    {fruitsInBasket.map((item) => (
      <Collapse key={item}>{renderItem({ item, handleRemoveFruit })}</Collapse>
    ))}
  </TransitionGroup>
</List>
```

:::details TransitionGroupExample.tsx（コードの全体、79行）
```tsx:TransitionGroupExample.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import DeleteIcon from '@mui/icons-material/Delete';
import { TransitionGroup } from 'react-transition-group';

const FRUITS = [
  '🍏 Apple',
  '🍌 Banana',
  '🍍 Pineapple',
  '🥥 Coconut',
  '🍉 Watermelon',
];

interface RenderItemOptions {
  item: string;
  handleRemoveFruit: (item: string) => void;
}

function renderItem({ item, handleRemoveFruit }: RenderItemOptions) {
  return (
    <ListItem
      secondaryAction={
        <IconButton
          edge="end"
          aria-label="delete"
          title="Delete"
          onClick={() => handleRemoveFruit(item)}
        >
          <DeleteIcon />
        </IconButton>
      }
    >
      <ListItemText primary={item} />
    </ListItem>
  );
}

export default function TransitionGroupExample() {
  const [fruitsInBasket, setFruitsInBasket] = React.useState(FRUITS.slice(0, 3));

  const handleAddFruit = () => {
    const nextHiddenItem = FRUITS.find((i) => !fruitsInBasket.includes(i));
    if (nextHiddenItem) {
      setFruitsInBasket((prev) => [nextHiddenItem, ...prev]);
    }
  };

  const handleRemoveFruit = (item: string) => {
    setFruitsInBasket((prev) => [...prev.filter((i) => i !== item)]);
  };

  const addFruitButton = (
    <Button
      variant="contained"
      disabled={fruitsInBasket.length >= FRUITS.length}
      onClick={handleAddFruit}
    >
      Add fruit to basket
    </Button>
  );

  return (
    <div>
      {addFruitButton}
      <List sx={{ mt: 1 }}>
        <TransitionGroup>
          {fruitsInBasket.map((item) => (
            <Collapse key={item}>{renderItem({ item, handleRemoveFruit })}</Collapse>
          ))}
        </TransitionGroup>
      </List>
    </div>
  );
}
```
:::
