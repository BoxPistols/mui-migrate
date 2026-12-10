---
title: "Paper（紙の面）"
original: "Paper"
---

# 紙の面（Paper）

<p class="description">Paperコンポーネントは、内容を浮き上がった面の上に表示するための入れ物です。</p>

:::annot
このページの要点
- Paperは、テーマの影を`elevation` propで当てる面のコンポーネントです
- `elevation`は`0`から`24`までで既定値は`1`です。ダークモードでは、値を上げると背景の色も明るくなります
- 影の無い枠付きの面は`variant="outlined"`、角を四角にするには`square`を使います
- 汎用の入れ物だけが要るなら、BoxやContainerも選べます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

Material Designでは、面のコンポーネントと影のスタイルは、現実の物の見え方から強く影響を受けています。

Material UIは、この考え方をPaperコンポーネントで実装しています。Paperは入れ物のような面で、テーマからbox-shadowの値を取り出す[`elevation`](#elevation) propを持ちます。

:::success
Paperコンポーネントは、[Material Designのエレベーションの仕組み](https://m2.material.io/design/environment/elevation.html#elevation-in-material-design)に従うデザインに最も向いています。この仕組みは、現実の世界で光が影を落とす様子を再現するためのものです。

汎用の入れ物だけが必要なら、[Box](/material-ui/react-box/)や[Container](/material-ui/react-container/)のコンポーネントを使うほうがよいかもしれません。
:::

{{"demo": "SimplePaper.js", "bg": true}}

## コンポーネント（Component）

```jsx
import Paper from '@mui/material/Paper';
```

## カスタマイズ（Customization）

### エレベーション（Elevation）

影を使って階層を表すには、`elevation` propを使います。Paperコンポーネントのエレベーションの既定の段階は`1`です。このpropは`0`から`24`までの値を受け取ります。数が大きいほど、Paperは背景から遠く離れて見えます。

ダークモードでは、エレベーションを上げると背景の色も明るくなります。これは、CSSのプロパティ`background-image`で半透明のグラデーションを当てることで行っています。

:::warning
上で述べたダークモードの動作は、Paperコンポーネントを上書きするときに混乱を招くことがあります。`background-color`のプロパティを変えても、明るくする陰影には効かないためです。上書きするには、新しい背景の値を使うか、`background-color`と`background-image`の両方の値をカスタマイズする必要があります。
:::

{{"demo": "Elevation.js", "bg": "outlined"}}

### バリアント（Variants）

影の無い平らな枠付きのPaperにするには、`variant` propを`"outlined"`にします。

{{"demo": "Variants.js", "bg": true}}

### 角（Corners）

Paperコンポーネントは、既定で角が丸くなっています。角を四角にするには、`square` propを足します。

{{"demo": "SquareCorners.js", "bg": true}}

## 構造（Anatomy）

Paperコンポーネントは、内容を包む1つのルートの`<div>`でできています。

```html
<div class="MuiPaper-root">
  <!-- Paper contents -->
</div>
```
