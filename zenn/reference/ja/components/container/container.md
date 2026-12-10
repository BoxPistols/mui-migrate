---
title: "Container（コンテナー）"
original: "Container"
---

# コンテナー（Container）

<p class="description">コンテナーは、内容を横方向の中央に置きます。最も基本的なレイアウトの要素です。</p>

コンテナーは入れ子にできますが、ほとんどのレイアウトでは入れ子のコンテナーは要りません。

:::annot
このページの要点
- Containerは、内容を横方向の中央に置くレイアウトの要素です
- 既定では幅が画面に合わせて変わり、最大幅を`maxWidth`で決めます
- `fixed`を設定すると、最大幅がいまのブレークポイントの最小幅に合わせて段階的に変わります
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## 流動的な幅（Fluid）

流動的な幅のコンテナーの幅は、`maxWidth` propの値で上限が決まります。

{{"demo": "SimpleContainer.js", "iframe": true, "defaultCodeOpen": false}}

```jsx
<Container maxWidth="sm">
```

:::annot
補足：`maxWidth`の既定値は`'lg'`です。`false`を渡すと最大幅を設定しません（根拠：MUI v9.6.0のContainerの型）。
:::

## 固定の幅（Fixed）

画面の幅に完全に合わせるのではなく、決まった大きさの組に合わせてデザインしたい場合は、`fixed` propを設定できます。最大幅は、いまのブレークポイントの最小幅と同じになります。

{{"demo": "FixedContainer.js", "iframe": true, "defaultCodeOpen": false}}

```jsx
<Container fixed>
```
