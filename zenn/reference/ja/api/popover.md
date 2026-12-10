---
title: "Popover API"
original: "Popover API"
---

# Popover API

ReactのPopoverコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Menu](/material-ui/react-menu/)
- [Popover](/material-ui/react-popover/)

## インポート（Import）
```jsx
import Popover from '@mui/material/Popover';
// or
import { Popover } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Modal](/material-ui/api/modal/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| action | ref | \- | 命令的な操作のためのrefです。今はupdatePosition()の操作にだけ対応しています。 |
| anchorEl | HTML element\| func | \- | HTML要素、[PopoverVirtualElement](https://mui.com/material-ui/react-popover/#virtual-element)、またはそのどちらかを返す関数です。ポップオーバーの位置を決めるのに使います。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right'\| number, vertical: 'bottom'\| 'center'\| 'top'\| number } | { vertical: 'top', horizontal: 'left', } | アンカー上の、ポップオーバーのanchorElが付く点です。anchorReferenceが'anchorPosition'のときは使われません。選べる値: vertical: \[top, center, bottom\]; horizontal: \[left, center, right\]。 |
| anchorPosition | { left: number, top: number } | \- | ポップオーバーの位置を設定するのに使える位置です。座標はアプリケーションのクライアント領域を基準にします。 |
| anchorReference | 'anchorEl'\| 'anchorPosition'\| 'none' | 'anchorEl' | ポップオーバーの位置を決めるときに、どのアンカーのpropを参照するかを決めます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| container | HTML element\| func | \- | HTML要素、コンポーネントのインスタンス、またはそのどちらかを返す関数です。containerはModalコンポーネントに渡されます。既定ではanchorElの最上位のdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyになります。 |
| disableAutoFocus | bool | false | trueの場合、モーダルは開いたときに自動で自身にフォーカスを移さず、閉じたときに最後にフォーカスされていた要素へフォーカスを戻しません。disableAutoFocus propを持つモーダルの子とも正しく動きます。スクリーンリーダーなどの支援技術にとってモーダルが使いにくくなるため、通常はtrueにするべきではありません。 |
| disableScrollLock | bool | false | スクロールのロックの動作を無効にします。 |
| elevation | integer | 8 | ポップオーバーのエレベーションです。 |
| marginThreshold | number | 16 | ポップオーバーがウィンドウの端にどこまで近づいて表示されてよいかを指定します。nullの場合、ポップオーバーの位置はウィンドウで制限されません。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を変えることもできます。 |
| slotProps | { backdrop?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| transformOrigin | { horizontal: 'center'\| 'left'\| 'right'\| number, vertical: 'bottom'\| 'center'\| 'top'\| number } | { vertical: 'top', horizontal: 'left', } | ポップオーバー上の、アンカーの基準点に付く点です。選べる値: vertical: \[top, center, bottom, x(px)\]; horizontal: \[left, center, right, x(px)\]。 |
| transitionDuration | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | 'auto'にすると、高さに応じてトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Popoverでも[Modal](/material-ui/api/modal/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiPopover-root | Modal | rootスロットに使うコンポーネントです。 |
| paper | .MuiPopover-paper | Paper | paperスロットに使うコンポーネントです。 |
| transition |  | Grow | transitionスロットに使うコンポーネントです。 |
| backdrop |  | Backdrop | backdropスロットに使うコンポーネントです。 |

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Popover/Popover.js)を見ることを検討してください。
