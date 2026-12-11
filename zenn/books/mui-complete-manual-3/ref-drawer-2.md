---
title: "部品：Drawer（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Drawer API](https://mui.com/material-ui/api/drawer/)
- [SwipeableDrawer API](https://mui.com/material-ui/api/swipeable-drawer/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

![デモ「PermanentDrawerRight」の画面](/images/mui-complete-manual/components/drawers/PermanentDrawerRight.png =700x)

:::details PermanentDrawerRight.tsx（コード、107行）
```tsx:PermanentDrawerRight.tsx
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';

const drawerWidth = 240;

export default function PermanentDrawerRight() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, mr: `${drawerWidth}px` }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Permanent drawer
          </Typography>
        </Toolbar>
      </AppBar>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
        <Toolbar />
        <Typography sx={{ marginBottom: 2 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non
          enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus
          imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus.
          Convallis convallis tellus id interdum velit laoreet id donec ultrices.
          Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl suscipit
          adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra
          nibh cras. Metus vulputate eu scelerisque felis imperdiet proin fermentum
          leo. Mauris commodo quis imperdiet massa tincidunt. Cras tincidunt lobortis
          feugiat vivamus at augue. At augue eget arcu dictum varius duis at
          consectetur lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa
          sapien faucibus et molestie ac.
        </Typography>
        <Typography sx={{ marginBottom: 2 }}>
          Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper
          eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim
          neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
          tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
          sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi
          tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit
          gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem
          et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis
          tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis
          eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla
          posuere sollicitudin aliquam ultrices sagittis orci a.
        </Typography>
      </Box>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="right"
      >
        <Toolbar />
        <Divider />
        <List>
          {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemIcon>
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {['All mail', 'Trash', 'Spam'].map((text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemIcon>
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}
```
:::

### アプリバーの下に切られる形（Clipped under the app bar）

画面全体の釣り合いが必要な、作業の効率が中心のアプリに向いています。

このデモでは、Drawerの内容の先頭に空の`Toolbar`をレンダーして、Drawerを固定したApp Barの下に置いています。この余白はApp Barと同じ高さなので、ナビゲーションの項目がApp Barに覆われません。

デモ「ClippedDrawer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-drawer/#clipped-under-the-app-bar)）

![デモ「ClippedDrawer」の画面](/images/mui-complete-manual/components/drawers/ClippedDrawer.png =700x)

:::details ClippedDrawer.tsx（コード、98行）
```tsx:ClippedDrawer.tsx
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';

const drawerWidth = 240;

export default function ClippedDrawer() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Clipped drawer
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
              <ListItem key={text} disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <List>
            {['All mail', 'Trash', 'Spam'].map((text, index) => (
              <ListItem key={text} disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Typography sx={{ marginBottom: 2 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non
          enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus
          imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus.
          Convallis convallis tellus id interdum velit laoreet id donec ultrices.
          Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl suscipit
          adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra
          nibh cras. Metus vulputate eu scelerisque felis imperdiet proin fermentum
          leo. Mauris commodo quis imperdiet massa tincidunt. Cras tincidunt lobortis
          feugiat vivamus at augue. At augue eget arcu dictum varius duis at
          consectetur lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa
          sapien faucibus et molestie ac.
        </Typography>
        <Typography sx={{ marginBottom: 2 }}>
          Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper
          eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim
          neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
          tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
          sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi
          tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit
          gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem
          et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis
          tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis
          eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla
          posuere sollicitudin aliquam ultrices sagittis orci a.
        </Typography>
      </Box>
    </Box>
  );
}
```
:::

# APIリファレンス

## Drawer API

ReactのDrawerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Drawer](https://mui.com/material-ui/react-drawer/)

### インポート（Import）
```jsx
import Drawer from '@mui/material/Drawer';
// or
import { Drawer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`variant="temporary"`が設定されているときは、[Modal](https://mui.com/material-ui/api/modal/)コンポーネントのpropsを使えます。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| anchor | 'bottom'\| 'left'\| 'right'\| 'top' | 'left' | ドロワーが現れる側です。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| elevation | integer | 16 | ドロワーのエレベーションです。 |
| hideBackdrop | bool | false | trueの場合、背景（backdrop）をレンダーしません。 |
| ModalProps | object | {} | [Modal](https://mui.com/material-ui/api/modal/)要素に適用されるpropsです。 |
| onClose | func | \- | コンポーネントが閉じることを要求したときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を制御できます。シグネチャ:function(event: object, reason: string) => void。event：コールバックのイベントの発生元です。reason："escapeKeyDown"、"backdropClick"のいずれかです。 |
| open | bool | false | trueの場合、コンポーネントが表示されます。 |
| slotProps | { backdrop?: func\| object, docked?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, docked?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |
| variant | 'permanent'\| 'persistent'\| 'temporary' | 'temporary' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiDrawer`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiDrawer-root | Modal | variantがtemporaryのときに、ルートに使うコンポーネントです。 |
| backdrop |  | Backdrop | Modalの背景（backdrop）に使うコンポーネントです。 |
| docked | .MuiDrawer-docked | div | variantがpermanentまたはpersistentのときに、ルート要素に使うコンポーネントです。 |
| paper | .MuiDrawer-paper | Paper | paperに使うコンポーネントです。 |
| transition |  | Slide | トランジションに使うコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDrawer-anchorBottom | anchorBottom | anchor="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorLeft | anchorLeft | anchor="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorRight | anchorRight | anchor="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorTop | anchorTop | anchor="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-modal | modal | Modalコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Drawer/Drawer.js)を見ることを検討してください。

## SwipeableDrawer API

ReactのSwipeableDrawerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Drawer](https://mui.com/material-ui/react-drawer/)

### インポート（Import）
```jsx
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
// or
import { SwipeableDrawer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Drawer](#drawer-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| onClose\* | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent<{}> \| Event) => voidevent: コールバックの元になったイベントです。 |
| onOpen\* | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent<{}> \| Event) => voidevent: コールバックの元になったイベントです。 |
| allowSwipeInChildren | func\| bool | false | trueにすると、ドロワーの子要素の上でスワイプを始めても、スワイプのイベントでドロワーが開きます。ドロワーが一部だけ見えている場面で役立ちます。どの子要素の上からドラッグしてドロワーを開けるかを決めるコールバックを渡して、さらに細かく決めることもできます（たとえば、スライダーのようにタッチの移動のイベントを扱うほかの要素を除くため）。 |
| children | node | \- | コンポーネントの中身です。 |
| disableBackdropTransition | bool | false | 背景（backdrop）のトランジションを無効にします。性能の低い端末でFPSが上がることがあります。 |
| disableDiscovery | bool | false | trueの場合、ドロワーの端の近くで画面に触れても、ドロワーが少しだけ出てくる動きをしません。この動きは、スワイプの操作に偶然気づいてもらうためのものです。 |
| disableSwipeToOpen | bool\| typeof navigator !== 'undefined' && /iPad\|iPhone | iPod/.test(navigator.userAgent) | trueの場合、スワイプで開く操作を無効にします。スワイプでページの移動が起きるブラウザで役立ちます。iOSのブラウザでは、既定でスワイプで開く操作が無効です。 |
| hysteresis | number | 0.52 | ドロワーの状態を切り替えるのに、どこまで開く、または閉じる必要があるかを決めます。ドロワーの幅に対する割合（0〜1）で指定します。 |
| minFlingVelocity | number | 450 | ヒステリシスに達していなくても、どの（平均の）速度からスワイプを完了とみなすかを定めます。目安は250〜1000px/sです。 |
| open | bool | false | trueの場合、コンポーネントが表示されます。 |
| slotProps | { backdrop?: func\| object, docked?: func\| object, paper?: func\| object, root?: func\| object, swipeArea?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, docked?: elementType, paper?: elementType, root?: elementType, swipeArea?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| swipeAreaWidth | number | 20 | ドロワーをスワイプで開ける、左端（または右端）の領域の幅（px）です。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SwipeableDrawerでも[Drawer](#drawer-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| swipeArea |  | div | swipeAreaスロットに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDrawer-anchorBottom | anchorBottom | anchor="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorLeft | anchorLeft | anchor="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorRight | anchorRight | anchor="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorTop | anchorTop | anchor="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-docked | docked | variant="permanent or persistent"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-modal | modal | Modalコンポーネントに適用されるスタイルです。 |
| .MuiDrawer-paper | paper | Paperコンポーネントに適用されるスタイルです。 |
| .MuiDrawer-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SwipeableDrawer/SwipeableDrawer.js)を見ることを検討してください。
