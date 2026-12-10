---
title: "Drawer（ドロワー）"
original: "Drawer"
---

# ドロワー（Drawer）

<p class="description">ナビゲーションのドロワー（「サイドバー」とも呼ぶ）は、サイトの中の行き先や、アカウントの切り替えのようなアプリの機能へ、使いやすく移れるようにします。</p>

ナビゲーションのドロワーは、画面に常に表示しておくことも、ナビゲーションのメニューのアイコンで開け閉めすることもできます。

[サイドシート](https://m2.material.io/components/sheets-side)は、主にタブレットとデスクトップで使う補助の面です。

:::annot
このページの要点
- `variant`で、一時的（`temporary`、既定）・持続的（`persistent`）・常設（`permanent`）のドロワーを選びます
- 出てくる画面の端は`anchor`で指定し、既定は`left`です
- スワイプで開け閉めするには`SwipeableDrawer`を使います
- 狭い画面では`temporary`、広い画面では`permanent`に切り替えると、画面の幅に応じたドロワーになります
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 一時的なドロワー（Temporary drawer）

一時的なナビゲーションのドロワーは、開け閉めを切り替えられます。既定では閉じていて、開くと、項目が選ばれるまでの間、ほかのすべての内容の上に一時的に表示されます。

Drawerは、オーバーレイをクリックするかEscキーを押すと取り消せます。項目を選んだときに閉じる動作は、`open` propを制御して実現します。

{{"demo": "TemporaryDrawer.js"}}

### 出てくる位置（Anchor）

Drawerが画面のどちら側から出てくるかを指定するには、`anchor` propを使います。

既定値は`left`です。

{{"demo": "AnchorTemporaryDrawer.js"}}

### スワイプできるドロワー（Swipeable）

`SwipeableDrawer`コンポーネントを使うと、ドロワーをスワイプで操作できるようにできます。

このコンポーネントは、gzipで圧縮して2kBの容量が増えます。性能の低いモバイル機器の一部では、60FPSで指の動きに追いつけません。その対策に、`disableBackdropTransition` propを使えます。

{{"demo": "SwipeableTemporaryDrawer.js"}}

このドキュメントのWebサイトでは、コンポーネントを最も使いやすくするために、次の設定を使っています。

- iOSは高性能の機器で動いています。そのため、フレームを落とさずに背景のトランジションを有効にでき、性能も十分です。
- iOSには「スワイプで戻る」機能があり、ドロワーの存在を知らせる機能（discovery）とぶつかります。そのため、discoveryを無効にする必要があります。

```jsx
const iOS =
  typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

<SwipeableDrawer disableBackdropTransition={!iOS} disableDiscovery={iOS} />;
```

### スワイプできる端（Swipeable edge）

`SwipeableDrawer`は、閉じているときに端が見えるように設定できます。

デスクトップでは、「OPEN」ボタンでドロワーを切り替えられます。モバイルでは、デモをCodeSandboxで開き（「edit」のアイコン）、スワイプしてください。

{{"demo": "SwipeableEdgeDrawer.js", "iframe": true, "disableLiveEdit": true, "height": 400, "maxWidth": 300}}

見えている端を操作できるままにするには、`allowSwipeInChildren`を設定します。これが無いと、スワイプの範囲が端を覆うため、端に置いたボタンなどのコントロールをクリックできません。これを設定すると、それらの要素はクリックに反応し、そこからスワイプを始めることもできます。`true`の代わりにコールバックを渡すと、スワイプを始められる要素を選べます。たとえば、スライダーのドラッグをスライダーに任せたい場合です。iOSでは`disableDiscovery`も設定してください。タッチの始まりでドロワーがDOMを変えると、Safariは子要素でクリックのイベントを発生させないためです。

:::annot
補足：`allowSwipeInChildren`に渡すコールバックは、`(event, swipeArea, paper)`を受け取り、真偽値を返す関数です。既定値は`false`です（根拠：MUI v9.6.0のSwipeableDrawerの型）。
:::

### マウントしたままにする（Keep mounted）

Swipeable Drawerが内部で使うModalには、既定で`keepMounted` propが設定されています。つまり、ドロワーの内容は常にDOMにあります。

この既定の動作は`ModalProps` propで変えられますが、React 18では`keepMounted: false`で問題が起きることがあります。

```jsx
<Drawer
  variant="temporary"
  ModalProps={{
    keepMounted: false,
  }}
/>
```

### トランジション（Transition）

一時的なドロワーは、既定で[Slide](/material-ui/transitions/#slide)を使います。別のトランジションに差し替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

## 画面の幅に応じたドロワー（Responsive drawer）

小さい画面では`temporary`バリアントでドロワーを表示し、広い画面では`permanent`のドロワーを使えます。

{{"demo": "ResponsiveDrawer.js", "iframe": true, "disableLiveEdit": true}}

## 持続的なドロワー（Persistent drawer）

持続的なナビゲーションのドロワーは、開け閉めを切り替えられます。ドロワーは、内容と同じ面のエレベーションに置かれます。既定では閉じていて、メニューのアイコンを選ぶと開き、利用者が閉じるまで開いたままです。ドロワーの状態は、操作をまたいでも、セッションをまたいでも記憶されます。

ドロワーがページのグリッドの外にあって開くとき、ドロワーはほかの内容の大きさを変えさせ、狭くなった表示の範囲に合わせさせます。

持続的なナビゲーションのドロワーは、モバイルより大きいすべての大きさで使えます。上向きの矢印で移動する必要がある、複数の階層を持つアプリには勧めません。

{{"demo": "PersistentDrawerLeft.js", "iframe": true}}

{{"demo": "PersistentDrawerRight.js", "iframe": true}}

## 幅の狭いバリアントのドロワー（Mini variant drawer）

この変形では、持続的なナビゲーションのドロワーの幅が変わります。普段の状態は、内容と同じエレベーションにある幅の狭いドロワーで、アプリバーの下に隠れる形で切られます。広げると、通常の持続的なナビゲーションのドロワーとして表示されます。

幅の狭いバリアントは、内容と並べて項目を素早く選べる必要がある、アプリの区画に勧めます。

{{"demo": "MiniDrawer.js", "iframe": true}}

## 常設のドロワー（Permanent drawer）

常設のナビゲーションのドロワーは常に表示され、左の端に固定されます。エレベーションは内容か背景と同じです。閉じることはできません。

常設のナビゲーションのドロワーは、デスクトップで既定として勧める形です。

### 高さいっぱいのナビゲーション（Full-height navigation）

左から右への階層を使う、情報を読むことが中心のアプリに向いています。

{{"demo": "PermanentDrawerLeft.js", "iframe": true}}

{{"demo": "PermanentDrawerRight.js", "iframe": true}}

### アプリバーの下に切られる形（Clipped under the app bar）

画面全体の釣り合いが必要な、作業の効率が中心のアプリに向いています。

このデモでは、Drawerの内容の先頭に空の`Toolbar`をレンダーして、Drawerを固定したApp Barの下に置いています。この余白はApp Barと同じ高さなので、ナビゲーションの項目がApp Barに覆われません。

{{"demo": "ClippedDrawer.js", "iframe": true}}
