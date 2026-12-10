---
title: "ClickAwayListener API"
original: "ClickAwayListener API"
---

# ClickAwayListener API

ReactのClickAwayListenerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Click-Away Listener](/material-ui/react-click-away-listener/)
- [Menu](/material-ui/react-menu/)

## インポート（Import）
```jsx
import ClickAwayListener from '@mui/material/ClickAwayListener';
// or
import { ClickAwayListener } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


ドキュメントのどこかで、その要素の外側で起きたクリックのイベントを待ち受けます。たとえば、ページのほかの場所がクリックされたらメニューを隠したいときに使います。

## Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 包まれる要素です。この要素は[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| onClickAway\* | func | \- | 「要素の外側のクリック」のイベントを検出したときに呼ばれるコールバックです。 |
| disableReactTree | bool | false | trueの場合、Reactのツリーを無視して、DOMのツリーだけを見ます。このpropは、ポータルで描画された要素の扱いを変えます。 |
| mouseEvent | 'onClick'\| 'onMouseDown'\| 'onMouseUp'\| 'onPointerDown'\| 'onPointerUp'\| false | 'onClick' | 待ち受けるマウスのイベントです。falseを渡すと待ち受けを無効にできます。 |
| touchEvent | 'onTouchEnd'\| 'onTouchStart'\| false | 'onTouchEnd' | 待ち受けるタッチのイベントです。falseを渡すと待ち受けを無効にできます。 |

このコンポーネントはrefを保持できません。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ClickAwayListener/ClickAwayListener.tsx)を見ることを検討してください。
