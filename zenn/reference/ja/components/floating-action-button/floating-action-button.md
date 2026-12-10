---
title: "Fab（フローティングアクションボタン）"
original: "Floating Action Button"
---

# フローティングアクションボタン（Floating Action Button）

<p class="description">フローティングアクションボタン（FAB）は、画面の主となる操作、または最もよく使う操作を実行します。</p>

フローティングアクションボタンは、画面のすべての内容の手前に表示され、通常は中央にアイコンを持つ円の形をしています。FABには、通常のものと横に伸ばしたもの（extended）の2つの種類があります。

FABは、画面の主となる操作を示すのに最も適した方法である場合にだけ使ってください。最もよく使う操作を示すために、1つの画面に置くのは1つだけにすることを勧めます。

:::annot
このページの要点
- FABは`Fab`コンポーネントで作り、`variant="extended"`で文字を添えた横長の形にできます
- 既定の大きさは`large`で、`size`で小さくできます
- 画面を切り替えたときに操作が変わるFABは、Zoomのトランジションでいったん消してから出し直します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のFAB（Basic FAB）

{{"demo": "FloatingActionButtons.js"}}

## 大きさ（Size）

既定の大きさは`large`です。小さいフローティングアクションボタンにするには、`size` propを使います。

{{"demo": "FloatingActionButtonSize.js"}}

{{"demo": "FloatingActionButtonExtendedSize.js"}}

## アニメーション（Animation）

既定では、フローティングアクションボタンは、広がっていく素材の一片のようなアニメーションで画面に現れます。

複数の横に並んだ画面（タブで切り替える画面など）にまたがって表示するフローティングアクションボタンは、操作が変わる場合に、いったん短い間消えてから、もう一度現れるようにします。

これにはZoomのトランジションを使えます。なお、出ていくアニメーションと入ってくるアニメーションが同時に始まるため、`enterDelay`を使って、出ていくフローティングアクションボタンのアニメーションが終わってから新しいものが入ってくるようにしています。

{{"demo": "FloatingActionButtonZoom.js", "bg": true}}

:::annot
補足：原文では`enterDelay`を使うとありますが、v9.6.0のZoomには`enterDelay`というpropはありません。デモでは、入ってくるFabの`style`の`transitionDelay`に、出ていくトランジションの時間を設定して遅らせています（根拠：公式のこのページのデモFloatingActionButtonZoomとMUI v9.6.0のZoomの型）。
:::
