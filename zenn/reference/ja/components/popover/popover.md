---
title: "Popover（ポップオーバー）"
original: "Popover"
---

# ポップオーバー（Popover）

<p class="description">Popoverは、ある内容の上に別の内容を表示するのに使えます。</p>

`Popover`コンポーネントを使うときに知っておくこと。

- このコンポーネントは、[`Modal`](/material-ui/react-modal/)コンポーネントの上に作られています。
- [`Popper`](/material-ui/react-popper/)とは違い、`Popover`は既定でスクロールを止め、外側をクリックすると閉じます。

:::annot
このページの要点
- PopoverはModalの上に作られ、既定でスクロールを止め、外側のクリックで閉じます
- 表示する位置は`anchorEl`か`anchorPosition`を基準にし、`anchorOrigin`と`transformOrigin`で合わせます
- `anchorEl`には、`nodeType: 1`と`getBoundingClientRect`を持つ仮のDOM要素も渡せます
- トランジションは既定でGrowで、`slots.transition`と`slotProps.transition`で替えられます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## 基本のポップオーバー（Basic Popover）

{{"demo": "BasicPopover.js"}}

## 基準の位置を試す（Anchor playground）

ラジオボタンで、`anchorOrigin`と`transformOrigin`の位置を調整してください。`anchorReference`を`anchorPosition`か`anchorEl`にすることもできます。`anchorPosition`のとき、コンポーネントは`anchorEl`の代わりに`anchorPosition` propを参照します。このpropを調整して、ポップオーバーの位置を決められます。

{{"demo": "AnchorPlayground.js", "hideToolbar": true}}

## マウスのホバーでの操作（Mouse hover interaction）

このデモは、`Popover`コンポーネントを`mouseenter`と`mouseleave`のイベントと一緒に使い、ポップオーバーの動きを実現する方法を示します。

{{"demo": "MouseHoverPopover.js"}}

## 仮の要素（Virtual element）

`anchorEl` propの値には、仮のDOM要素への参照を渡せます。次のインターフェースを持つオブジェクトを渡す必要があります。

```ts
interface PopoverVirtualElement {
  nodeType: 1;
  getBoundingClientRect: () => DOMRect;
}
```

テキストの一部を選ぶと、ポップオーバーが表示されます。

{{"demo": "VirtualElementPopover.js"}}

仮の要素のプロパティについて詳しくは、次の資料を見てください。

- [getBoundingClientRect](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect)
- [DOMRect](https://developer.mozilla.org/en-US/docs/Web/API/DOMRect)
- [ノードの種類（Node types）](https://developer.mozilla.org/en-US/docs/Web/API/Node/nodeType)

:::warning
Popoverコンポーネントで仮の要素を使うには、`nodeType`のプロパティが必要です。これは、[`Popper`](/material-ui/react-popper/#virtual-element)や[`Tooltip`](/material-ui/react-tooltip/#virtual-element)のコンポーネントで使う仮の要素とは違います。この2つでは、このプロパティは要りません。
:::

## トランジション（Transitions）

Popoverは、既定で[Grow](/material-ui/transitions/#grow)を使います。別のトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

## 補助のプロジェクト（Supplementary projects）

より高度な使い方では、次のものを利用できるかもしれません。

### material-ui-popup-state

![stars](https://img.shields.io/github/stars/jcoreio/material-ui-popup-state?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-popup-state.svg)

[`material-ui-popup-state`](https://github.com/jcoreio/material-ui-popup-state)のパッケージは、ほとんどの場合にポップオーバーの状態の管理を引き受けてくれます。

{{"demo": "PopoverPopupState.js"}}
