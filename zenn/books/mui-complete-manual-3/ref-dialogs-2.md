---
title: "部品：Dialog・Backdrop・Modal（2/2）モーダル（Modal）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Modal](https://mui.com/material-ui/react-modal/)
- [Backdrop API](https://mui.com/material-ui/api/backdrop/)
- [Dialog API](https://mui.com/material-ui/api/dialog/)
- [DialogActions API](https://mui.com/material-ui/api/dialog-actions/)
- [DialogContent API](https://mui.com/material-ui/api/dialog-content/)
- [DialogContentText API](https://mui.com/material-ui/api/dialog-content-text/)
- [DialogTitle API](https://mui.com/material-ui/api/dialog-title/)
- [Modal API](https://mui.com/material-ui/api/modal/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# モーダル（Modal）

Modalコンポーネントは、ダイアログ、ポップオーバー、ライトボックスなど、どんなものを作るにも使える確かな土台になります。

このコンポーネントは、`children`のノードを背景（backdrop）のコンポーネントの手前にレンダーします。`Modal`には、次の重要な機能があります。

- 1度に1つでは足りないときに、モーダルの重なりを管理します。
- モーダルの下の要素を操作できなくするための背景を作ります。
- 開いている間、ページの内容のスクロールを止めます。
- フォーカスを正しく管理します。フォーカスをモーダルの内容へ移し、モーダルが閉じるまでそこにとどめます。
- 適切なARIAのロールを自動で足します。

:::message
【この本の注釈】このページの要点
- Modalは、Dialog・Drawer・Menu・Popoverが土台にしている低い層のコンポーネントで、モーダルのダイアログを作るならDialogを使うのが勧められています
- 入れ子にするときは、内側のModalに`hideBackdrop`を付けて背景を重ねないようにします
- 開け閉めのアニメーションには、`in`を受け取り`onEnter`と`onExited`を呼ぶトランジションのコンポーネントを直下の子に置きます
- 閉じると内容はアンマウントされます。残したいときは`keepMounted`を使います
- フォーカスはモーダルの中にとどめられ、`disableEnforceFocus`で外せます。`aria-labelledby`と`aria-describedby`を付けます
:::

:::message
「モーダル」という語は「ダイアログ」の意味で使われることがありますが、これは誤った呼び方です。モーダルウィンドウは、UIの部分を表すものです。ある要素が[アプリのほかの部分の操作を妨げる](https://en.wikipedia.org/wiki/Modal_window)とき、その要素はモーダルだとみなされます。
:::

モーダルのダイアログを作るなら、Modalを直接使うより、[Dialog](https://mui.com/material-ui/react-dialog/)コンポーネントを使うほうがよいでしょう。Modalは低い層の構成要素で、次のコンポーネントの土台になっています。

- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)

## 基本のモーダル（Basic modal）

デモ「BasicModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#basic-modal)）

![デモ「BasicModal」の画面](/images/mui-complete-manual/components/modal/BasicModal.png =700x)

```tsx
<Button onClick={handleOpen}>Open modal</Button>
<Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <Typography id="modal-modal-title" variant="h6" component="h2">
      Text in a modal
    </Typography>
    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
      Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
    </Typography>
  </Box>
</Modal>
```

:::details BasicModal.tsx（コードの全体、44行）
```tsx:BasicModal.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function BasicModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}
```
:::

CSSのプロパティ`outline: 0`で、輪郭線（多くは青か金色）を消せることに注意してください。

## 入れ子のモーダル（Nested modal）

モーダルは入れ子にできます（たとえば、ダイアログの中のセレクト）。ただし、3つ以上のモーダルを重ねることや、背景を持つモーダルを2つ重ねることは勧められません。

モーダルを入れ子にする必要があるときは、入れ子にしたModalに`hideBackdrop` propを使い、背景が何枚も重ならないようにしてください。背景が重なると、操作中のモーダルが見えにくくなったり、操作に影響したりすることがあります。

デモ「NestedModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#nested-modal)）

![デモ「NestedModal」の画面](/images/mui-complete-manual/components/modal/NestedModal.png =700x)

```tsx
<Button onClick={handleOpen}>Open modal</Button>
<Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="parent-modal-title"
  aria-describedby="parent-modal-description"
>
  <Box sx={{ ...style, width: 400 }}>
    <h2 id="parent-modal-title">Text in a modal</h2>
    <p id="parent-modal-description">
      Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
    </p>
    <ChildModal />
  </Box>
</Modal>
```

:::details NestedModal.tsx（コードの全体、78行）
```tsx:NestedModal.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  pt: 2,
  px: 4,
  pb: 3,
};

function ChildModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <Button onClick={handleOpen}>Open Child Modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ ...style, width: 200 }}>
          <h2 id="child-modal-title">Text in a child modal</h2>
          <p id="child-modal-description">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          </p>
          <Button onClick={handleClose}>Close Child Modal</Button>
        </Box>
      </Modal>
    </React.Fragment>
  );
}

export default function NestedModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
      >
        <Box sx={{ ...style, width: 400 }}>
          <h2 id="parent-modal-title">Text in a modal</h2>
          <p id="parent-modal-description">
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </p>
          <ChildModal />
        </Box>
      </Modal>
    </div>
  );
}
```
:::

## トランジション（Transitions）

モーダルの開いた状態と閉じた状態の切り替えは、トランジションのコンポーネントでアニメーションにできます。このコンポーネントは、次の条件を満たす必要があります。

- モーダルの直接の子であること。
- `in` propを持つこと。これは開いた状態と閉じた状態に対応します。
- 入るトランジションが始まったときに、コールバックのprop `onEnter`を呼ぶこと。
- 出るトランジションが終わったときに、コールバックのprop `onExited`を呼ぶこと。この2つのコールバックによって、モーダルは閉じてトランジションが終わったときに、子の内容をアンマウントできます。

Modalは[react-transition-group](https://github.com/reactjs/react-transition-group)に組み込みで対応しています。

デモ「TransitionsModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#transitions)）

![デモ「TransitionsModal」の画面](/images/mui-complete-manual/components/modal/TransitionsModal.png =700x)

:::details TransitionsModal.tsx（コード、55行）
```tsx:TransitionsModal.tsx
import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function TransitionsModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h2">
              Text in a modal
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
            </Typography>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
```
:::

代わりに、[react-spring](https://github.com/pmndrs/react-spring)も使えます。

デモ「SpringModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#transitions)）

![デモ「SpringModal」の画面](/images/mui-complete-manual/components/modal/SpringModal.png =700x)

:::details SpringModal.tsx（コード、94行）
```tsx:SpringModal.tsx
import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useSpring, animated } from '@react-spring/web';

interface FadeProps {
  children: React.ReactElement<any>;
  in?: boolean;
  onClick?: any;
  onEnter?: (node: HTMLElement, isAppearing: boolean) => void;
  onExited?: (node: HTMLElement, isAppearing: boolean) => void;
  ownerState?: any;
}

const Fade = React.forwardRef<HTMLDivElement, FadeProps>(function Fade(props, ref) {
  const {
    children,
    in: open,
    onClick,
    onEnter,
    onExited,
    ownerState,
    ...other
  } = props;
  const style = useSpring({
    from: { opacity: 0 },
    to: { opacity: open ? 1 : 0 },
    onStart: () => {
      if (open && onEnter) {
        onEnter(null as any, true);
      }
    },
    onRest: () => {
      if (!open && onExited) {
        onExited(null as any, true);
      }
    },
  });

  return (
    <animated.div ref={ref} style={style} {...other}>
      {React.cloneElement(children, { onClick })}
    </animated.div>
  );
});

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function SpringModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        aria-labelledby="spring-modal-title"
        aria-describedby="spring-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: { slots: { transition: Fade } },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography id="spring-modal-title" variant="h6" component="h2">
              Text in a modal
            </Typography>
            <Typography id="spring-modal-description" sx={{ mt: 2 }}>
              Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
            </Typography>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
```
:::

## 性能（Performance）

モーダルの内容は、閉じるとアンマウントされます。内容を検索エンジンに見せる必要があるときや、操作への応答の速さを保ちながら重いコンポーネントの木をモーダルの中にレンダーしたいときは、`keepMounted` propを有効にして、この既定の動作を変えるとよいでしょう。

```jsx
<Modal keepMounted />
```

デモ「KeepMountedModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#performance)）

![デモ「KeepMountedModal」の画面](/images/mui-complete-manual/components/modal/KeepMountedModal.png =700x)

```tsx:KeepMountedModal.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function KeepMountedModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        keepMounted
        open={open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description"
      >
        <Box sx={style}>
          <Typography id="keep-mounted-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="keep-mounted-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}
```

ほかの性能の最適化と同じく、これで何でも解決するわけではありません。まずボトルネックを特定してから、これらの最適化の方法を試してください。

## サーバー側のモーダル（Server-side modal）

Reactはサーバーでの[`createPortal()`](https://react.dev/reference/react-dom/createPortal) APIに[対応していません](https://github.com/react/react/issues/13097)。モーダルを表示するには、`disablePortal` propでポータルの機能を無効にする必要があります。

デモ「ServerModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#server-side-modal)）

![デモ「ServerModal」の画面](/images/mui-complete-manual/components/modal/ServerModal.png =700x)

:::details ServerModal.tsx（コード、54行）
```tsx:ServerModal.tsx
import * as React from 'react';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function ServerModal() {
  const rootRef = React.useRef<HTMLDivElement>(null);

  return (
    <Box
      sx={{
        height: 300,
        flexGrow: 1,
        minWidth: 300,
        transform: 'translateZ(0)',
      }}
      ref={rootRef}
    >
      <Modal
        disablePortal
        disableEnforceFocus
        disableAutoFocus
        open
        aria-labelledby="server-modal-title"
        aria-describedby="server-modal-description"
        sx={{
          display: 'flex',
          p: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        container={() => rootRef.current!}
      >
        <Box
          sx={(theme) => ({
            position: 'relative',
            width: 400,
            bgcolor: 'background.paper',
            border: '2px solid #000',
            boxShadow: theme.shadows[5],
            p: 4,
          })}
        >
          <Typography id="server-modal-title" variant="h6" component="h2">
            Server-side modal
          </Typography>
          <Typography id="server-modal-description" sx={{ pt: 2 }}>
            If you disable JavaScript, you will still see me.
          </Typography>
        </Box>
      </Modal>
    </Box>
  );
}
```
:::

## 制約（Limitations）

### フォーカスの閉じ込め（Focus trap）

フォーカスがモーダルの外へ出ようとすると、モーダルはフォーカスをコンポーネントの本体に戻します。

これはアクセシビリティのための動作です。ただし、問題を起こすことがあります。利用者がページのほかの部分（たとえばチャットボットのウィンドウ）を操作する必要がある場合は、この動作を無効にできます。

```jsx
<Modal disableEnforceFocus />
```

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/）

- `Modal`に、モーダルの題を参照する`aria-labelledby="id..."`を必ず足してください。さらに、`Modal`の`aria-describedby="id..."` propで、モーダルの説明を与えることもできます。

  ```jsx
  <Modal aria-labelledby="modal-title" aria-describedby="modal-description">
    <h2 id="modal-title">My Title</h2>
    <p id="modal-description">My Description</p>
  </Modal>
  ```

- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/)は、モーダルの内容に応じて、最初のフォーカスを最も適切な要素に置くのに役立ちます。
- 「モーダルウィンドウ」は、主のウィンドウか別のモーダルウィンドウの上に重なることを覚えておいてください。モーダルの下にあるウィンドウは「不活性（inert）」です。つまり、利用者は操作中のモーダルウィンドウの外にある内容を操作できません。これは[動作のぶつかり合い](#%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E9%96%89%E3%81%98%E8%BE%BC%E3%82%81%EF%BC%88focus-trap%EF%BC%89)を起こすことがあります。

# APIリファレンス

## Backdrop API

ReactのBackdropコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Backdrop](https://mui.com/material-ui/react-backdrop/)

### インポート（Import）
```jsx
import Backdrop from '@mui/material/Backdrop';
// or
import { Backdrop } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Fade](https://mui.com/material-ui/api/fade/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| invisible | bool | false | trueの場合、背景（backdrop）を見えなくします。ポップオーバーや独自のセレクトのコンポーネントをレンダーするときに使えます。 |
| slotProps | { root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | \- | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Backdropでも[Fade](https://mui.com/material-ui/api/fade/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiBackdrop`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiBackdrop-root | 'div' | ルートをレンダーするコンポーネントです。 |
| transition |  | Fade | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBackdrop-invisible | invisible | invisible={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Backdrop/Backdrop.js)を見ることを検討してください。

## Dialog API

ReactのDialogコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://mui.com/material-ui/react-dialog/)

### インポート（Import）
```jsx
import Dialog from '@mui/material/Dialog';
// or
import { Dialog } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Dialogは、背景（backdrop）の上に重ねて表示する、Paperを元にしたモーダルのコンポーネントです。

### Props
[Modal](#modal-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| aria-describedby | string | \- | ダイアログを説明する要素のidです（複数可）。 |
| aria-labelledby | string | \- | ダイアログのラベルになる要素のidです（複数可）。 |
| aria-modal | 'false'\| 'true'\| bool | true | 要素がモーダルであることを支援技術に伝えます。role="dialog"を持つ要素に付けます。 |
| children | node | \- | Dialogの子要素です。ふつうは付属のサブコンポーネントを入れます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| fullScreen | bool | false | trueの場合、ダイアログを全画面で表示します。 |
| fullWidth | bool | false | trueの場合、ダイアログをmaxWidthまで広げます。ダイアログの幅の広がりは、既定のmarginで制限される点に注意してください。 |
| maxWidth | 'xs'\| 'sm'\| 'md'\| 'lg'\| 'xl'\| false\| string | 'sm' | ダイアログのmax-widthを決めます。ダイアログの幅は画面の大きさに合わせて広がります。falseにするとmaxWidthが無効になります。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"escapeKeyDown"、"backdropClick"のいずれかです。 |
| PaperComponent | elementType | Paper | ダイアログの本体を描画するのに使うコンポーネントです。 |
| role | 'alertdialog'\| 'dialog' | 'dialog' | ダイアログ要素のARIAのroleです。ダイアログの主なroleはdialogですが、ダイアログの内容がすぐに注意を向ける必要があるものならalertdialogを使えます。詳しくは<https://www.w3.org/TR/wai-aria-1.2/#dialog>と<https://www.w3.org/TR/wai-aria-1.2/#alertdialog>を参照してください。 |
| scroll | 'body'\| 'paper' | 'paper' | ダイアログをスクロールさせるコンテナを決めます。 |
| slotProps | { backdrop?: func\| object, container?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, container?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Dialogでも[Modal](#modal-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiDialog`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| transition |  | Collapse | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |
| paper | .MuiDialog-paper | Paper | paperを描画するコンポーネントです。 |
| container | .MuiDialog-container |  | コンテナーを描画するコンポーネントです。 |
| backdrop | .MuiDialog-backdrop |  | 背景（backdrop）をレンダーするコンポーネントです。 |
| root | .MuiDialog-root |  | ルートをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDialog-paperFullScreen | paperFullScreen | fullScreen={true}の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperFullWidth | paperFullWidth | fullWidth={true}の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthFalse | paperWidthFalse | maxWidth=falseの場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthLg | paperWidthLg | maxWidth="lg"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthMd | paperWidthMd | maxWidth="md"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthSm | paperWidthSm | maxWidth="sm"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthXl | paperWidthXl | maxWidth="xl"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthXs | paperWidthXs | maxWidth="xs"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-scrollBody | scrollBody | scroll="body"の場合に、コンテナの要素に適用されるスタイルです。 |
| .MuiDialog-scrollPaper | scrollPaper | scroll="paper"の場合に、コンテナの要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Dialog/Dialog.js)を見ることを検討してください。

## DialogActions API

ReactのDialogActionsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://mui.com/material-ui/react-dialog/)

### インポート（Import）
```jsx
import DialogActions from '@mui/material/DialogActions';
// or
import { DialogActions } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| disableSpacing | bool | false | trueの場合、アクションに追加のマージンが付きません。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiDialogActions`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDialogActions-root | root | ルート要素に適用されるスタイルです。 |
| .MuiDialogActions-spacing | spacing | disableSpacing={true}でない場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogActions/DialogActions.js)を見ることを検討してください。

## DialogContent API

ReactのDialogContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://mui.com/material-ui/react-dialog/)

### インポート（Import）
```jsx
import DialogContent from '@mui/material/DialogContent';
// or
import { DialogContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| dividers | bool | false | 上と下の区切り線を表示します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiDialogContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDialogContent-dividers | dividers | dividers={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDialogContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogContent/DialogContent.js)を見ることを検討してください。

## DialogContentText API

ReactのDialogContentTextコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://mui.com/material-ui/react-dialog/)

### インポート（Import）
```jsx
import DialogContentText from '@mui/material/DialogContentText';
// or
import { DialogContentText } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、DialogContentTextでも[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiDialogContentText`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDialogContentText-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogContentText/DialogContentText.js)を見ることを検討してください。

## DialogTitle API

ReactのDialogTitleコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://mui.com/material-ui/react-dialog/)

### インポート（Import）
```jsx
import DialogTitle from '@mui/material/DialogTitle';
// or
import { DialogTitle } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、DialogTitleでも[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiDialogTitle`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDialogTitle-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogTitle/DialogTitle.js)を見ることを検討してください。

## Modal API

ReactのModalコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Modal](#%E3%83%A2%E3%83%BC%E3%83%80%E3%83%AB%EF%BC%88modal%EF%BC%89)

### インポート（Import）
```jsx
import Modal from '@mui/material/Modal';
// or
import { Modal } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Modalは、次のコンポーネントが使っている低いレベルの仕組みです。

- [Dialog](#dialog-api)
- [Drawer](https://mui.com/material-ui/api/drawer/)
- [Menu](https://mui.com/material-ui/api/menu/)
- [Popover](https://mui.com/material-ui/api/popover/)

モーダルのダイアログを作るなら、Modalを直接使うより[Dialog](#dialog-api)コンポーネントを使うほうがよいでしょう。

このコンポーネントは、多くの考え方を[react-overlays](https://react-bootstrap.github.io/react-overlays/#modals)と共有しています。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| closeAfterTransition | bool | false | trueにすると、Modalは入れ子のTransitionが終わるのを待ってから閉じます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| container | HTML element\| func | \- | HTML要素、またはHTML要素を返す関数です。ポータルの子は、このコンテナに追加されます。コールバックを渡すこともでき、その場合はReactのレイアウトエフェクトの中で呼ばれます。これにより、refからコンテナを設定でき、サーバーサイドレンダリングも可能になります。既定ではトップレベルのdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyです。 |
| disableAutoFocus | bool | false | trueの場合、モーダルは開いたときに自動で自身にフォーカスを移さず、閉じたときに最後にフォーカスされていた要素へフォーカスを戻しません。disableAutoFocus propを持つモーダルの子とも正しく動きます。スクリーンリーダーなどの支援技術にとってモーダルが使いにくくなるため、通常はtrueにするべきではありません。 |
| disableEnforceFocus | bool | false | trueの場合、モーダルが開いている間も、フォーカスがモーダルの外へ出るのを防ぎません。スクリーンリーダーのような支援技術からモーダルを使いにくくするので、ふつうはtrueにしないでください。 |
| disablePortal | bool | false | 子は、親のコンポーネントのDOMの階層の下に置かれます。 |
| disableRestoreFocus | bool | false | trueの場合、モーダルが隠れたりアンマウントされたりしたときに、前にフォーカスしていた要素へフォーカスを戻しません。 |
| disableScrollLock | bool | false | スクロールのロックの動作を無効にします。 |
| hideBackdrop | bool | false | trueの場合、背景（backdrop）をレンダーしません。 |
| keepMounted | bool | false | 子要素を常にDOMに残します。このpropは、SEOが求められる場面や、Modalの応答性を最大にしたいときに役立ちます。 |
| onClose | func | \- | コンポーネントが閉じることを要求したときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を制御できます。シグネチャ:function(event: object, reason: string) => void。event：コールバックのイベントの発生元です。reason："escapeKeyDown"、"backdropClick"のいずれかです。 |
| onTransitionEnter | func | \- | トランジションのenterのときに呼ばれる関数です。 |
| onTransitionExited | func | \- | トランジションのexitが終わったときに呼ばれる関数です。 |
| slotProps | { backdrop?: func\| object, root?: func\| object } | {} | Modalの中の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, root?: elementType } | {} | Modalの中の各スロットに使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiModal-root | 'div' | ルートをレンダーするコンポーネントです。 |
| backdrop | .MuiModal-backdrop |  | 背景（backdrop）をレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiModal-hidden | hidden | Modalが閉じ終わったときに、ルート要素に適用されるクラス名です。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Modal/Modal.js)を見ることを検討してください。
