---
title: "Card（カード）"
original: "Card"
---

# カード（Card）

<p class="description">カードは、1つの主題についての内容と操作をまとめて持ちます。</p>

:::annot
このページの要点
- カードは`Card`を土台に、`CardContent`・`CardHeader`・`CardMedia`・`CardActions`・`CardActionArea`を組み合わせて作ります
- 枠線のカードは`variant="outlined"`で作ります
- カードの面全体で主となる操作を受けるには、内容を`CardActionArea`で包みます
- 動画やレスポンシブな画像を出すときは、`CardMedia`の`component` propを使います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

カードは、1つの話題についての内容と操作を表示する面です。Material UIのCardコンポーネントには、さまざまな使い方に対応するための補助のコンポーネントがいくつかあります。

- Card：関連するコンポーネントをまとめる、面の階層のコンテナー。
- Card Content：Cardの内容のラッパー。
- Card Header：Cardの見出しのための、任意で使うラッパー。
- Card Media：画像や動画などを表示するための、任意で使うコンテナー。
- Card Actions：ボタンの組をまとめる、任意で使うラッパー。
- Card Action Area：Cardの指定した範囲を利用者が操作できるようにする、任意で使うラッパー。

{{"demo": "BasicCard.js", "bg": true}}

## 基本（Basics）

```jsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
```

:::success
カードは複数の操作、UIのコントロール、あふれた項目のメニューを持てますが、控えめに使ってください。カードは、より複雑で詳しい情報への入り口として使うものです。
:::

### 枠線のカード（Outlined Card）

枠線のカードをレンダーするには、`variant="outlined"`を設定します。

{{"demo": "OutlinedCard.js", "bg": true}}

## 複雑な操作（Complex Interaction）

デスクトップでは、カードの内容を広げられます（下向きの山形の印をクリックすると、レシピが表示されます）。

{{"demo": "RecipeReviewCard.js", "bg": true}}

## メディア（Media）

画像を使って内容を補強するカードの例です。

{{"demo": "MediaCard.js", "bg": true}}

既定では、メディアを表示するのに`<div>`要素と「背景画像」の組み合わせを使います。この方法は、場合によっては不都合があります。たとえば、動画やレスポンシブな画像を表示したい場合です。このような場合は、`component` propを使います。

{{"demo": "ImgMediaCard.js", "bg": true}}

:::annot
補足：`CardMedia`は、`component`に`img`・`picture`・`video`・`audio`・`iframe`のいずれかを渡すと、`image`の値を背景画像ではなく`src`属性に渡します（根拠：MUI v9.6.0のCardMediaの実装）。
:::

## 主となる操作（Primary action）

カードでは、面全体を操作して主となる操作を起こせるようにすることがよくあります。主となる操作には、内容を広げる、別の画面へのリンク、そのほかの動作があります。カードの操作の範囲は、内容を`CardActionArea`コンポーネントで包んで指定します。

{{"demo": "ActionAreaCard.js", "bg": true}}

カードは、補助の操作を持つこともできます。補助の操作は、イベントが重ならないよう、主となる操作の範囲から離して置きます。

{{"demo": "MultiActionAreaCard.js", "bg": true}}

## UIのコントロール（UI Controls）

カードの中の補助の操作は、アイコン、文字、UIのコントロールではっきりと示し、通常はカードの下のほうに置きます。

メディアを操作するカードの例です。

{{"demo": "MediaControlCard.js", "bg": true}}

## 選択中の状態のスタイル（Active state styles）

選択中の状態のCardのスタイルをカスタマイズするには、次の例のように、Card Action Areaコンポーネントに`data-active`属性を付け、`&[data-active]`セレクターでスタイルを当てます。

{{"demo": "SelectActionCard.js", "bg": true}}

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/card)を見てください。
