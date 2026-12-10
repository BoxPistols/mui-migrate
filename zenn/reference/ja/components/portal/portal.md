---
title: "Portal（ポータル）"
original: "Portal"
---

# ポータル（Portal）

<p class="description">Portalコンポーネントを使うと、子をPortal自身のDOMの階層の外にあるDOMノードへレンダーできます。</p>

:::annot
このページの要点
- Portalは、Reactの`createPortal()`をコンポーネントの形で使えるようにした補助のコンポーネントで、ModalとPopperが内部で使っています
- 子をマウントする先のDOMノードは、`container` propで渡します
- サーバーではDOMのAPIが無いため、`container`にはコールバックを渡します
- Portalの子はサーバーではレンダーされず、クライアントでのハイドレーションが必要です
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## はじめに（Introduction）

Portalは、[Reactの`createPortal()` API](https://react.dev/reference/react-dom/createPortal)を元に作った補助のコンポーネントです。`createPortal()`の機能を、扱いやすいコンポーネントの形で使えるようにします。[Modal](/material-ui/react-modal/)と[Popper](/material-ui/react-popper/)のコンポーネントが内部で使っています。

:::info
[Reactのドキュメント](https://react.dev/reference/react-dom/createPortal)によると、ポータルは「子要素を入れ物から見た目の上で『はみ出させる』必要があるとき」に役立ちます。たとえば、モーダルやツールチップのように、ドキュメントの通常の流れの外に置く必要があるものです。
:::

通常、コンポーネントの子は、そのコンポーネントのDOMの木の中にレンダーされます。ただし、子をDOMの別の場所にマウントする必要があることもあります。Portalコンポーネントは`container` propを受け取り、子をマウントする先のDOMノードへの`ref`を渡します。

次のデモは、Portalの中に入れた`<span>`を、PortalのDOMの階層の外にあるノードへ足す様子を示します。「Mount children」を押して、動きを確かめてください。

{{"demo": "SimplePortal.js"}}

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

:::error
Portalコンポーネントでは、子要素をサーバーでレンダーできません。クライアント側でのハイドレーションが必要です。これは、Reactがサーバーでの[`createPortal()` API](https://react.dev/reference/react-dom/createPortal)に対応していないためです。詳しくは[このGitHubのissue](https://github.com/react/react/issues/13097)を見てください。
:::
