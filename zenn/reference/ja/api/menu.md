---
title: "Menu API"
original: "Menu API"
---

# Menu API

ReactのMenuコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [App Bar](/material-ui/react-app-bar/)
- [Menu](/material-ui/react-menu/)

## インポート（Import）
```jsx
import Menu from '@mui/material/Menu';
// or
import { Menu } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[Popover](/material-ui/api/popover/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| anchorEl | HTML element\| func | \- | HTML要素、またはそれを返す関数です。メニューの位置を決めるのに使います。 |
| autoFocus | bool | true | true（既定）の場合、フォーカスできる子要素が無ければ\[role="menu"\]にフォーカスします。無効になっている子要素はフォーカスできません。このpropをfalseにすると、フォーカスは親のモーダルのコンテナに置かれます。アクセシビリティに大きく影響するので、ほかの方法でフォーカスを管理している場合にだけ検討してください。 |
| children | node | \- | メニューの内容です。ふつうはMenuItemを入れます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| disableAutoFocusItem | bool | false | メニューを開いたとき、アクティブなアイテムではなく\[role="menu"\]にフォーカスします。ただし、autoFocusもfalseにした場合はフォーカスしません。既定の動作を使わないことは、WAI-ARIAのオーサリングプラクティスに従わないことを意味します。アクセシビリティへの影響に配慮してください。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"escapeKeyDown"、"backdropClick"、"tabKeyDown"のいずれかです。 |
| PopoverClasses | object | \- | [Popover](https://mui.com/material-ui/api/popover/)要素に適用するclasses propです。 |
| slotProps | { backdrop?: func\| object, list?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, list?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | トランジションの長さ（ms）、または'auto' |
| variant | 'menu'\| 'selectedMenu' | 'selectedMenu' | 使うバリアントです。選択されたアイテムが最初のフォーカスに影響しないようにするには、menuを使います。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Menuでも[Popover](/material-ui/api/popover/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiMenu-root | Modal | popperに使うコンポーネントです。 |
| paper | .MuiMenu-paper | PopoverPaper | paperに使うコンポーネントです。 |
| list | .MuiMenu-list | MenuList | リストに使うコンポーネントです。 |
| transition |  | Grow | transitionスロットに使うコンポーネントです。 |
| backdrop |  | Backdrop | backdropスロットに使うコンポーネントです。 |

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Menu/Menu.js)を見ることを検討してください。
