---
title: "Breadcrumbs（パンくずリスト）"
original: "Breadcrumbs"
---

# パンくずリスト（Breadcrumbs）

<p class="description">パンくずリストは、サイトの階層の中でのページの位置を見えるようにするリンクの並びで、どの上位の階層へも移動できるようにします。</p>

:::annot
このページの要点
- 区切りの文字は、文字列やSVGのアイコンに替えられます
- 項目が多いときは折りたたんで表示し、折りたたんだリンクをMenuで出す方法もあります
- `Breadcrumbs`には`aria-label`で説明を付けます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のパンくずリスト（Basic breadcrumbs）

{{"demo": "BasicBreadcrumbs.js"}}

## 最後の項目を操作できるようにする（Active last breadcrumb）

最後の項目も操作できるままにします。

{{"demo": "ActiveLastBreadcrumb.js"}}

## 独自の区切り（Custom separator）

次の例では、2つの文字列の区切りと、SVGのアイコンを使っています。

{{"demo": "CustomSeparator.js"}}

## アイコン付きのパンくずリスト（Breadcrumbs with icons）

{{"demo": "IconBreadcrumbs.js"}}

## 折りたたんだパンくずリスト（Collapsed breadcrumbs）

{{"demo": "CollapsedBreadcrumbs.js"}}

:::annot
補足：項目の数が`maxItems`（既定値は`8`）を超えると折りたたみ、最初の`itemsBeforeCollapse`個（既定値は`1`）と最後の`itemsAfterCollapse`個（既定値は`1`）だけを表示します（根拠：MUI v9.6.0のBreadcrumbsの型）。
:::

## メニューで詰めて表示する（Condensed with menu）

別の方法として、Menuコンポーネントを足し、詰めたリンクをドロップダウンのリストで表示することも検討してください。

{{"demo": "CondensedWithMenu.js"}}

## カスタマイズ（Customization）

次はコンポーネントをカスタマイズする例です。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedBreadcrumbs.js"}}

## react-routerとの連携（Integration with react-router）

{{"demo": "RouterBreadcrumbs.js", "bg": true}}

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/）

`Breadcrumbs`コンポーネントには、必ず`aria-label`で説明を付けてください。

このコンポーネントのアクセシビリティは、次の点に支えられています。

- リンクの並びを、順序付きのリスト（`<ol>`要素）で組み立てています。
- リンクの間にある見た目の区切りをスクリーンリーダーが読み上げないように、`aria-hidden`で隠しています。
- `aria-label`でラベルを付けたnav要素が、この構造をパンくずリストとして示し、見つけやすいようにナビゲーションのランドマークにしています。
