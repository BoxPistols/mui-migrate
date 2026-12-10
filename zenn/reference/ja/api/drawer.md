---
title: "Drawer API"
original: "Drawer API"
---

# Drawer API

ReactのDrawerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Drawer](/material-ui/react-drawer/)

## インポート（Import）
```jsx
import Drawer from '@mui/material/Drawer';
// or
import { Drawer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


`variant="temporary"`が設定されているときは、[Modal](/material-ui/api/modal/)コンポーネントのpropsを使えます。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| anchor | 'bottom'\| 'left'\| 'right'\| 'top' | 'left' | ドロワーが現れる側です。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| elevation | integer | 16 | ドロワーのエレベーションです。 |
| hideBackdrop | bool | false | trueの場合、背景（backdrop）をレンダーしません。 |
| ModalProps | object | {} | [Modal](https://mui.com/material-ui/api/modal/)要素に適用されるpropsです。 |
| onClose | func | \- | コンポーネントが閉じることを要求したときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を制御できます。シグネチャ:function(event: object, reason: string) => void。event：コールバックのイベントの発生元です。reason："escapeKeyDown"、"backdropClick"のいずれかです。 |
| open | bool | false | trueの場合、コンポーネントが表示されます。 |
| slotProps | { backdrop?: func\| object, docked?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, docked?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |
| variant | 'permanent'\| 'persistent'\| 'temporary' | 'temporary' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiDrawer`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiDrawer-root | Modal | variantがtemporaryのときに、ルートに使うコンポーネントです。 |
| backdrop |  | Backdrop | Modalの背景（backdrop）に使うコンポーネントです。 |
| docked | .MuiDrawer-docked | div | variantがpermanentまたはpersistentのときに、ルート要素に使うコンポーネントです。 |
| paper | .MuiDrawer-paper | Paper | paperに使うコンポーネントです。 |
| transition |  | Slide | トランジションに使うコンポーネントです。[このガイドに沿って](/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDrawer-anchorBottom | anchorBottom | anchor="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorLeft | anchorLeft | anchor="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorRight | anchorRight | anchor="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-anchorTop | anchorTop | anchor="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDrawer-modal | modal | Modalコンポーネントに適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Drawer/Drawer.js)を見ることを検討してください。
