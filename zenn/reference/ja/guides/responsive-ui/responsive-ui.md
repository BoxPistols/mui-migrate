---
title: "レスポンシブなUI（Responsive UI）"
original: "Responsive UI"
---

# レスポンシブなUI（Responsive UI）

<p class="description">Material Designのレイアウトは、統一された要素とスペーシングを使うことで、プラットフォーム、環境、画面の大きさをまたいだ一貫性を促します。</p>

:::annot
このページの要点
- レスポンシブなUIのための道具として、Grid、Container、ブレークポイント、useMediaQueryの4つがあります
- Gridは画面の大きさと向きに合わせて変わるレイアウトのグリッドです
- Containerは内容を横方向の中央に置く、最も基本のレイアウトの要素です
- ブレークポイントのAPIと`useMediaQuery`フックで、画面の幅に応じた切り替えができます
:::

Material Designの[レスポンシブなレイアウト](https://m2.material.io/design/layout/responsive-layout-grid.html)は、あらゆる画面の大きさに合わせて変わります。UIをレスポンシブにするために、次の道具を用意しています。

- [Grid](/material-ui/react-grid/)：Material Designのレスポンシブなレイアウトのグリッドは、画面の大きさと向きに合わせて変わり、レイアウトの一貫性を保ちます。
- [Container](/material-ui/react-container/)：Containerは、内容を横方向の中央に置きます。最も基本のレイアウトの要素です。
- [Breakpoints](/material-ui/customization/breakpoints/)：さまざまな場面でブレークポイントを使えるようにするAPIです。
- [useMediaQuery](/material-ui/react-use-media-query/)：React用の、CSSのメディアクエリのフックです。CSSのメディアクエリに一致するかを監視します。
