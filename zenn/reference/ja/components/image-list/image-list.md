---
title: "Image List（画像のリスト）"
original: "Image List"
---

# 画像のリスト（Image List）

<p class="description">Image Listは、画像の集まりを整ったグリッドに並べて表示します。</p>

画像のリストは、項目の集まりを繰り返しのパターンで表します。中に入っている内容を、目で見て理解しやすくします。

:::annot
このページの要点
- `ImageList`の中に`ImageListItem`を並べて使います
- 並べ方には、標準・キルト（quilted）・ウーブン（woven）・メイソンリー（masonry）があり、`variant`で切り替えます
- `ImageListItemBar`で、各項目の上に題・副題・操作のボタンを重ねられます
- 項目どうしの間隔は`gap` propで調整します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 標準の画像のリスト（Standard image list）

標準の画像のリストは、重要さが同じ項目に最も向いています。入れ物の大きさ、縦横の比率、間隔がそろっています。

{{"demo": "StandardImageList.js"}}

## キルトの画像のリスト（Quilted image list）

キルトの画像のリストは、集まりの中の特定の項目をほかより目立たせます。入れ物の大きさと比率を変えることで、階層を作ります。

{{"demo": "QuiltedImageList.js"}}

## ウーブンの画像のリスト（Woven image list）

ウーブンの画像のリストは、入れ物の比率を交互に変えて、リズムのあるレイアウトを作ります。ウーブンの画像のリストは、同じ種類の内容を見て回るのに最も向いています。

{{"demo": "WovenImageList.js"}}

## メイソンリーの画像のリスト（Masonry image list）

メイソンリーの画像のリストは、各画像の縦横比に合わせて高さが変わる入れ物を使います。この画像のリストは、切り抜いていない同じ種類の内容を見て回るのに最も向いています。

{{"demo": "MasonryImageList.js"}}

## 題のバーのある画像のリスト（Image list with title bars）

この例は、`ImageListItemBar`を使って各項目に重ねて表示する層（オーバーレイ）を足す方法を示しています。オーバーレイには、`title`、`subtitle`、補助の操作（この例では`IconButton`）を入れられます。

{{"demo": "TitlebarImageList.js"}}

### 画像の下の題のバー（標準）（Title bar below image (standard)）

題のバーは画像の下に置けます。

{{"demo": "TitlebarBelowImageList.js"}}

### 画像の下の題のバー（メイソンリー）（Title bar below image (masonry)）

{{"demo": "TitlebarBelowMasonryImageList.js"}}

## カスタマイズした画像のリスト（Custom image list）

この例では、項目の題のバーをカスタマイズしています。題のバーを上に置き、`titleBackground`に独自のグラデーションを指定しています。補助の操作の`IconButton`は左に置いています。項目どうしの間隔は、`gap` propで調整しています。

{{"demo": "CustomImageList.js", "defaultCodeOpen": false}}
