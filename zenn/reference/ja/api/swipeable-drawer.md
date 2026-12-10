---
title: "SwipeableDrawer API"
original: "SwipeableDrawer API"
---

# SwipeableDrawer API

ReactのSwipeableDrawerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Drawer](/material-ui/react-drawer/)

## インポート（Import）
```jsx
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
// or
import { SwipeableDrawer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Drawer](/material-ui/api/drawer/)コンポーネントのpropsも使えます。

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

### 継承（Inheritance）
上には明記していませんが、SwipeableDrawerでも[Drawer](/material-ui/api/drawer/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| swipeArea |  | div | swipeAreaスロットに使うコンポーネントです。 |

## CSSクラス（CSS classes）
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

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SwipeableDrawer/SwipeableDrawer.js)を見ることを検討してください。
