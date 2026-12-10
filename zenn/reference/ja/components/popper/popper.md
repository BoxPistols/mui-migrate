---
title: "Popper（ポッパー）"
original: "Popper"
---

# ポッパー（Popper）

<p class="description">Popperは、ある内容の上に別の内容を表示するのに使えます。react-popperの代わりになるものです。</p>

Popperコンポーネントの重要な機能。

- 正確な位置合わせのために、外部のライブラリ（[Popper.js](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/index.md)）を使います。
- react-popperの代わりになるAPIです。簡潔さを目指しています。
- レンダーの問題を避けるため、子要素はドキュメントのbodyへの[Portal](/material-ui/react-portal/)になります。この動作は`disablePortal`で無効にできます。
- [Popover](/material-ui/react-popover/)コンポーネントのようにスクロールを止めることはありません。ポッパーの配置は、ビューポートの中で使える範囲に合わせて更新されます。
- 外側をクリックしても、Popperコンポーネントは隠れません。この動作が必要なら、[Click-Away Listener](/material-ui/react-click-away-listener/)を使えます。[メニューのドキュメントの節](/material-ui/react-menu/#composition-with-menu-list)にある例を見てください。
- `anchorEl`は、新しい`Popper.js`のインスタンスを作るときの基準のオブジェクトとして渡されます。

:::annot
このページの要点
- Popperは、Popper.js（外部のライブラリ）で位置を決めて内容を重ねて表示するコンポーネントです
- Popoverと違い、スクロールを止めず、外側のクリックでも閉じません。閉じるにはClick-Away Listenerを組み合わせます
- 子は既定でbodyへのPortalになり、`disablePortal`で無効にできます
- トランジションは、子をレンダーする関数とトランジションのコンポーネントで付けます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## 基本のポッパー（Basic Popper）

{{"demo": "SimplePopper.js"}}

## トランジション（Transitions）

ポッパーの開いた状態と閉じた状態の切り替えは、子をレンダーする関数（render prop）とトランジションのコンポーネントでアニメーションにできます。このコンポーネントは、次の条件を満たす必要があります。

- ポッパーの直接の子であること。
- 入るトランジションが始まったときに、コールバックのprop `onEnter`を呼ぶこと。
- 出るトランジションが終わったときに、コールバックのprop `onExited`を呼ぶこと。この2つのコールバックによって、ポッパーは閉じてトランジションが終わったときに、子の内容をアンマウントできます。

Popperは[react-transition-group](https://github.com/reactjs/react-transition-group)に組み込みで対応しています。

{{"demo": "TransitionsPopper.js"}}

代わりに、[react-spring](https://github.com/pmndrs/react-spring)も使えます。

{{"demo": "SpringPopper.js"}}

## 位置を決めたポッパー（Positioned popper）

{{"demo": "PositionedPopper.js"}}

## スクロールを試す（Scroll playground）

{{"demo": "ScrollPlayground.js", "hideToolbar": true, "bg": true}}

## 仮の要素（Virtual element）

`anchorEl` propの値には、仮のDOM要素への参照を渡せます。[`VirtualElement`](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)の形をしたオブジェクトを作る必要があります。

テキストの一部を選ぶと、ポッパーが表示されます。

{{"demo": "VirtualElementPopper.js"}}

## 補助のプロジェクト（Supplementary projects）

より高度な使い方では、次のものを利用できるかもしれません。

### material-ui-popup-state

![stars](https://img.shields.io/github/stars/jcoreio/material-ui-popup-state?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-popup-state.svg)

[`material-ui-popup-state`](https://github.com/jcoreio/material-ui-popup-state)のパッケージは、ほとんどの場合にポッパーの状態の管理を引き受けてくれます。

{{"demo": "PopperPopupState.js"}}
