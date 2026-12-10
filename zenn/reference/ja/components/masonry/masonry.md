---
title: "Masonry（メイソンリー）"
original: "Masonry"
---

# メイソンリー（Masonry）

<p class="description">Masonryは、大きさの異なる内容を、幅が同じで高さの異なるブロックとして、設定できる間隔で並べます。</p>

Masonryは、幅がそろっていて高さが異なる内容のブロックの並びを保ちます。内容は行の順に並びます。ある行が指定した列の数ですでに埋まっていると、次の項目は新しい行から始まり、場所を無駄なく使うために、最も短い列に足されます。

:::annot
このページの要点
- `Masonry`は1つ以上の項目を包む入れ物で、`<div />`や`<img />`などどんな要素も受け取れます
- 項目は行の順に並び、最も短い列に足されます。`sequential`を有効にすると左から右へ順に足されます
- 列の数は`columns`、間隔は`spacing`で決め、どちらもレスポンシブな値を受け付けます
- サーバーサイドレンダリングでは`defaultHeight`・`defaultColumns`・`defaultSpacing`を使います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## 基本のメイソンリー（Basic masonry）

`Masonry`の簡単な例です。`Masonry`は、1つ以上の項目を入れる入れ物です。`<div />`や`<img />`を含め、どんな要素も受け取れます。

{{"demo": "BasicMasonry.js", "bg": true}}

:::annot
補足：このページのデモは、`Masonry`を`@mui/lab/Masonry`からインポートしています。`@mui/material`には含まれていません（根拠：公式のMasonryのページのデモのコード）。
:::

## 画像のメイソンリー（Image masonry）

この例は、画像に`Masonry`を使う方法を示しています。`Masonry`は子を行の順に並べます。画像を列の順に並べたい場合は、[ImageList](/material-ui/react-image-list/#masonry-image-list)を参照してください。

{{"demo": "ImageMasonry.js", "bg": true}}

## 高さの異なる項目（Items with variable height）

この例は、高さの異なる項目に`Masonry`を使う方法を示しています。項目は常に最も短い列に足されるという決まりに従い、場所を無駄なく使うために、ほかの列へ移ることがあります。

{{"demo": "MasonryWithVariableHeightItems.js", "bg": true}}

## 列の数（Columns）

この例は、`columns`を使って`Masonry`の列の数を設定する方法を示しています。

{{"demo": "FixedColumns.js", "bg": true}}

`columns`はレスポンシブな値を受け付けます。

{{"demo": "ResponsiveColumns.js", "bg": true}}

## スペーシング（Spacing）

この例は、`spacing`を使って項目どうしの間隔を設定する方法を示しています。`spacing` propに渡した値は、テーマのspacingの値と掛け合わされる点に注意してください。

{{"demo": "FixedSpacing.js", "bg": true}}

`spacing`はレスポンシブな値を受け付けます。

{{"demo": "ResponsiveSpacing.js", "bg": true}}

## 順番どおりの配置（Sequential）

この例は、`sequential`を使って、順番どおりに並べる設定をする方法を示しています。`sequential`を有効にすると、項目は最も短い列に足されるのではなく、左から右へ順に足されます。

{{"demo": "Sequential.js", "bg": true}}

## サーバーサイドレンダリング（Server-side rendering）

この例は、`defaultHeight`、`defaultColumns`、`defaultSpacing`の使い方を示しています。これらは、サーバーサイドレンダリングに対応するために使います。

:::info
`defaultHeight`は、すべての行をレンダーできるだけの大きさにしてください。また、サーバーサイドレンダリングの場合は、項目が最も短い列に足されない点にも注意してください。
:::

{{"demo": "SSRMasonry.js", "bg": true}}
