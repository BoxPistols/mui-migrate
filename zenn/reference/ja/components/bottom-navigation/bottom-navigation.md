---
title: "Bottom Navigation（ボトムナビゲーション）"
original: "Bottom Navigation"
---

# ボトムナビゲーション（Bottom Navigation）

<p class="description">Bottom Navigationのバーを使うと、アプリの主な行き先の間を移動できます。</p>

ボトムナビゲーションのバーは、画面の下に3〜5個の行き先を表示します。それぞれの行き先は、アイコンと任意の文字のラベルで表します。ボトムナビゲーションのアイコンを押すと、利用者はそのアイコンに結び付いた最上位のナビゲーションの行き先へ移動します。

:::annot
このページの要点
- 操作が3つだけなら、アイコンと文字のラベルを常に両方表示します
- 操作が4つか5つなら、選ばれていない項目はアイコンだけにします
- クライアント側だけで画面を移動するには、`BottomNavigationAction`の`component` propにルーティングのライブラリのリンクを渡します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## ボトムナビゲーション（Bottom navigation）

操作が3つだけのときは、アイコンと文字のラベルを常に両方表示します。

{{"demo": "SimpleBottomNavigation.js", "bg": true}}

## ラベルの無いボトムナビゲーション（Bottom navigation with no label）

操作が4つか5つのときは、選ばれていない項目はアイコンだけで表示します。

{{"demo": "LabelBottomNavigation.js", "bg": true}}

## 固定の配置（Fixed positioning）

このデモでは、画面上の内容の量に関係なく、ボトムナビゲーションを下に固定しています。

{{"demo": "FixedBottomNavigation.js", "bg": true, "iframe": true, "maxWidth": 600}}

## サードパーティのルーティングのライブラリ（Third-party routing library）

よくある使い方の1つは、サーバーとのHTTPの往復をせずに、クライアントだけで画面を移動することです。この使い方のために、`BottomNavigationAction`コンポーネントには`component` propがあります。[詳しいガイド](/material-ui/integrations/routing/)を参照してください。
