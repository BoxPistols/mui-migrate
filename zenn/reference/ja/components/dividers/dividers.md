---
title: "Divider（区切り線）"
original: "Divider"
---

# 区切り線（Divider）

<p class="description">Dividerコンポーネントは、要素をまとめて見た目の階層を補強するための、細く目立たない線を表示します。</p>

:::annot
このページの要点
- Dividerは、既定では濃い灰色の`<hr>`としてレンダーされます
- バリアントは`fullWidth`（既定）・`inset`・`middle`の3つです
- 縦の区切り線は`orientation="vertical"`で作り、flexのコンテナーの中では`flexItem`を付けます
- 飾りとして使うときは`aria-hidden="true"`を付け、スクリーンリーダーに読ませないようにします
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

Material UIのDividerコンポーネントは、既定では濃い灰色の`<hr>`としてレンダーされます。スタイルを手早く調整するための便利なpropsをいくつか持っています。

{{"demo": "IntroDivider.js", "bg": true}}

## 基本（Basics）

```jsx
import Divider from '@mui/material/Divider';
```

### バリアント（Variants）

Dividerコンポーネントは、`fullWidth`（既定）、`inset`、`middle`の3つのバリアントに対応しています。

{{"demo": "DividerVariants.js", "bg": true}}

### 向き（Orientation）

Dividerを横から縦に変えるには、`orientation` propを使います。縦の向きを使うとき、DividerはWAI-ARIAの[仕様](https://www.w3.org/TR/wai-aria-1.2/#separator)に従うため、`<hr>`の代わりに、対応するアクセシビリティの属性を持つ`<div>`をレンダーします。

{{"demo": "VerticalDividers.js", "bg": true}}

### flexの項目（Flex item）

flexのコンテナーの中でDividerを使うときは、`flexItem` propを使って表示します。

{{"demo": "FlexDivider.js", "bg": true}}

### 子要素を持つ場合（With children）

Dividerで包んだ要素の位置をそろえるには、`textAlign` propを使います。

{{"demo": "DividerText.js", "bg": true}}

## カスタマイズ（Customization）

### Listと一緒に使う（Use with a List）

Listの項目を区切るためにDividerを使うときは、`component` propを使って`<li>`としてレンダーしてください。そうしないと、正しいHTMLの要素になりません。

{{"demo": "ListDividers.js", "bg": true}}

### アイコンのまとまり（Icon grouping）

次のデモは、`variant="middle"`と`orientation="vertical"`のpropsを組み合わせる方法を示します。

{{"demo": "VerticalDividerMiddle.js", "bg": true}}

## アクセシビリティ（Accessibility）

Dividerは`<hr>`要素で、暗黙の`separator`のロールを持つため、スクリーンリーダーには「Horizontal Splitter」（`orientation` propを使っている場合はvertical）として読み上げられます。

純粋に見た目のための要素として使う場合は、`aria-hidden="true"`を設定することを勧めます。こうすると、スクリーンリーダーはこの要素を飛ばします。

```js
<Divider aria-hidden="true" />
```

文字やチップのようなほかの要素を包むためにDividerを使う場合は、`component` propを使ってレンダーする要素を素の`<div>`に変え、`role="presentation"`を設定することを勧めます。こうすると、中の要素の意味を保ったまま、Divider自体はスクリーンリーダーに読み上げられなくなります。

```js
<Divider component="div" role="presentation">
  <Typography>Text element</Typography>
</Divider>
```

## 構造（Anatomy）

Dividerコンポーネントは、ルートの`<hr>`でできています。

```html
<hr class="MuiDivider-root">
  <!-- Divider children goes here -->
</hr>
```
