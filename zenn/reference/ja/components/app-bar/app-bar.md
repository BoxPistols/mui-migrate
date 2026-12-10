---
title: "App Bar（アプリバー）"
original: "App Bar"
---

# アプリバー（App Bar）

<p class="description">App Barは、いまの画面に関わる情報と操作を表示します。</p>

上部のApp barは、いまの画面に関わる内容と操作を示します。ブランドの表示、画面のタイトル、ナビゲーション、操作に使います。

文脈に応じた操作のバーに切り替えたり、ナビゲーションのバーとして使ったりできます。

:::annot
このページの要点
- AppBarの中には、Toolbarを置いて内容を並べます
- `position="fixed"`のときは、内容がバーの下に隠れないように、`sticky`を使うか、2つめの`<Toolbar />`か`theme.mixins.toolbar`で場所を空けます
- `useScrollTrigger()`フックで、スクロールに応じてバーを隠したり、エレベーションを付けたりできます
- ダークモードでも`color`を効かせるには、`enableColorOnDark`を`true`にします
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のApp bar（Basic App bar）

{{"demo": "ButtonAppBar.js", "bg": true}}

## メニューのあるApp bar（App bar with menu）

{{"demo": "MenuAppBar.js", "bg": true}}

## レスポンシブなメニューのあるApp bar（App bar with responsive menu）

{{"demo": "ResponsiveAppBar.js", "bg": true}}

## 検索欄のあるApp bar（App bar with search field）

横に置いた検索のバーです。

{{"demo": "SearchAppBar.js", "bg": true}}

## Drawerを使うレスポンシブなApp bar（Responsive App bar with Drawer）

{{"demo": "DrawerAppBar.js", "bg": true,"iframe": true}}

## 主な検索欄のあるApp bar（App bar with a primary search field）

検索を主にしたバーです。

{{"demo": "PrimarySearchAppBar.js", "bg": true}}

## 詰めた表示（デスクトップのみ）（Dense (desktop only)）

{{"demo": "DenseAppBar.js", "bg": true}}

## 大きい表示（Prominent）

大きく目立つApp barです。

{{"demo": "ProminentAppBar.js", "bg": true}}

## 下部のApp bar（Bottom App bar）

{{"demo": "BottomAppBar.js", "iframe": true, "maxWidth": 400}}

## 固定の配置（Fixed placement）

App barを`position`のfixedでレンダーすると、要素の大きさがページのほかの部分に影響しなくなります。そのため、内容の一部がApp barの裏に隠れて見えなくなることがあります。考えられる解決策は次の3つです。

1. fixedの代わりに`position="sticky"`を使えます。
2. 2つめの`<Toolbar />`コンポーネントをレンダーできます。

```jsx
function App() {
  return (
    <React.Fragment>
      <AppBar position="fixed">
        <Toolbar>{/* content */}</Toolbar>
      </AppBar>
      <Toolbar />
    </React.Fragment>
  );
}
```

3. `theme.mixins.toolbar`のCSSを使えます。

```jsx
const Offset = styled('div')(({ theme }) => theme.mixins.toolbar);

function App() {
  return (
    <React.Fragment>
      <AppBar position="fixed">
        <Toolbar>{/* content */}</Toolbar>
      </AppBar>
      <Offset />
    </React.Fragment>
  );
}
```

## スクロール（Scrolling）

`useScrollTrigger()`フックを使うと、利用者のスクロールの操作に応じて動作を変えられます。

### App barを隠す（Hide App bar）

下へスクロールするとApp barが隠れ、読むための場所を広げます。

{{"demo": "HideAppBar.js", "iframe": true, "disableLiveEdit": true}}

### App barを浮かせる（Elevate App bar）

スクロールするとApp barにエレベーションが付き、利用者がページの一番上にいないことを伝えます。

{{"demo": "ElevateAppBar.js", "iframe": true, "disableLiveEdit": true}}

### 一番上へ戻る（Back to top）

スクロールするとフローティングアクションボタンが現れ、ページの一番上へ簡単に戻れるようにします。

{{"demo": "BackToTop.js", "iframe": true, "disableLiveEdit": true}}

### `useScrollTrigger([options]) => trigger`

#### 引数（Arguments）

1. `options`（object、任意）
   - `options.disableHysteresis`（bool、任意）：既定値は`false`です。ヒステリシスを無効にします。`trigger`の値を決めるときにスクロールの向きを無視します。
   - `options.target`（Node、任意）：既定値は`window`です。
   - `options.threshold`（number、任意）：既定値は`100`です。縦のスクロールがこのしきい値をはっきり越えたとき（しきい値ちょうどは含まない）に、`trigger`の値を変えます。

#### 戻り値（Returns）

`trigger`：スクロールの位置が条件に合っているかどうかです。

:::annot
補足：ヒステリシスが有効なとき（既定）は、しきい値を越えていても上へスクロールすると`trigger`が`false`に戻ります。`disableHysteresis`を`true`にすると、向きに関係なく、スクロールの位置がしきい値を越えているかどうかだけで決まります（根拠：MUI v9.6.0のuseScrollTriggerの実装）。
:::

#### 例（Examples）

```jsx
import useScrollTrigger from '@mui/material/useScrollTrigger';

function HideOnScroll(props) {
  const trigger = useScrollTrigger();
  return (
    <Slide in={!trigger}>
      <div>Hello</div>
    </Slide>
  );
}
```

## ダークモードで色を有効にする（Enable color on dark）

[Material Designのガイドライン](https://m2.material.io/design/color/dark-theme.html)に従い、ダークモードでは`color` propはApp barの見た目に影響しません。`enableColorOnDark` propを`true`にすると、この動作を上書きできます。

{{"demo": "EnableColorOnDarkAppBar.js", "bg": true}}
