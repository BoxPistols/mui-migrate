---
title: "Modal（モーダル）"
original: "Modal"
---

# モーダル（Modal）

<p class="description">Modalコンポーネントは、ダイアログ、ポップオーバー、ライトボックスなど、どんなものを作るにも使える確かな土台になります。</p>

このコンポーネントは、`children`のノードを背景（backdrop）のコンポーネントの手前にレンダーします。`Modal`には、次の重要な機能があります。

- 1度に1つでは足りないときに、モーダルの重なりを管理します。
- モーダルの下の要素を操作できなくするための背景を作ります。
- 開いている間、ページの内容のスクロールを止めます。
- フォーカスを正しく管理します。フォーカスをモーダルの内容へ移し、モーダルが閉じるまでそこにとどめます。
- 適切なARIAのロールを自動で足します。

:::annot
このページの要点
- Modalは、Dialog・Drawer・Menu・Popoverが土台にしている低い層のコンポーネントで、モーダルのダイアログを作るならDialogを使うのが勧められています
- 入れ子にするときは、内側のModalに`hideBackdrop`を付けて背景を重ねないようにします
- 開け閉めのアニメーションには、`in`を受け取り`onEnter`と`onExited`を呼ぶトランジションのコンポーネントを直下の子に置きます
- 閉じると内容はアンマウントされます。残したいときは`keepMounted`を使います
- フォーカスはモーダルの中にとどめられ、`disableEnforceFocus`で外せます。`aria-labelledby`と`aria-describedby`を付けます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

:::info
「モーダル」という語は「ダイアログ」の意味で使われることがありますが、これは誤った呼び方です。モーダルウィンドウは、UIの部分を表すものです。ある要素が[アプリのほかの部分の操作を妨げる](https://en.wikipedia.org/wiki/Modal_window)とき、その要素はモーダルだとみなされます。
:::

モーダルのダイアログを作るなら、Modalを直接使うより、[Dialog](/material-ui/react-dialog/)コンポーネントを使うほうがよいでしょう。Modalは低い層の構成要素で、次のコンポーネントの土台になっています。

- [Dialog](/material-ui/react-dialog/)
- [Drawer](/material-ui/react-drawer/)
- [Menu](/material-ui/react-menu/)
- [Popover](/material-ui/react-popover/)

## 基本のモーダル（Basic modal）

{{"demo": "BasicModal.js"}}

CSSのプロパティ`outline: 0`で、輪郭線（多くは青か金色）を消せることに注意してください。

## 入れ子のモーダル（Nested modal）

モーダルは入れ子にできます（たとえば、ダイアログの中のセレクト）。ただし、3つ以上のモーダルを重ねることや、背景を持つモーダルを2つ重ねることは勧められません。

モーダルを入れ子にする必要があるときは、入れ子にしたModalに`hideBackdrop` propを使い、背景が何枚も重ならないようにしてください。背景が重なると、操作中のモーダルが見えにくくなったり、操作に影響したりすることがあります。

{{"demo": "NestedModal.js"}}

## トランジション（Transitions）

モーダルの開いた状態と閉じた状態の切り替えは、トランジションのコンポーネントでアニメーションにできます。このコンポーネントは、次の条件を満たす必要があります。

- モーダルの直接の子であること。
- `in` propを持つこと。これは開いた状態と閉じた状態に対応します。
- 入るトランジションが始まったときに、コールバックのprop `onEnter`を呼ぶこと。
- 出るトランジションが終わったときに、コールバックのprop `onExited`を呼ぶこと。この2つのコールバックによって、モーダルは閉じてトランジションが終わったときに、子の内容をアンマウントできます。

Modalは[react-transition-group](https://github.com/reactjs/react-transition-group)に組み込みで対応しています。

{{"demo": "TransitionsModal.js"}}

代わりに、[react-spring](https://github.com/pmndrs/react-spring)も使えます。

{{"demo": "SpringModal.js"}}

## 性能（Performance）

モーダルの内容は、閉じるとアンマウントされます。内容を検索エンジンに見せる必要があるときや、操作への応答の速さを保ちながら重いコンポーネントの木をモーダルの中にレンダーしたいときは、`keepMounted` propを有効にして、この既定の動作を変えるとよいでしょう。

```jsx
<Modal keepMounted />
```

{{"demo": "KeepMountedModal.js", "defaultCodeOpen": false}}

ほかの性能の最適化と同じく、これで何でも解決するわけではありません。まずボトルネックを特定してから、これらの最適化の方法を試してください。

## サーバー側のモーダル（Server-side modal）

Reactはサーバーでの[`createPortal()`](https://react.dev/reference/react-dom/createPortal) APIに[対応していません](https://github.com/react/react/issues/13097)。モーダルを表示するには、`disablePortal` propでポータルの機能を無効にする必要があります。

{{"demo": "ServerModal.js"}}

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
- 「モーダルウィンドウ」は、主のウィンドウか別のモーダルウィンドウの上に重なることを覚えておいてください。モーダルの下にあるウィンドウは「不活性（inert）」です。つまり、利用者は操作中のモーダルウィンドウの外にある内容を操作できません。これは[動作のぶつかり合い](#focus-trap)を起こすことがあります。
