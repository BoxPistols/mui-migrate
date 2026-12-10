---
title: "Skeleton（スケルトン）"
original: "Skeleton"
---

# スケルトン（Skeleton）

<p class="description">データが読み込まれる前に内容の仮のプレビューを表示して、読み込みの待ち時間のいらだちを減らします。</p>

コンポーネントのデータは、すぐには手に入らないことがあります。スケルトンを使うと、ページの応答の速さの感じ方を良くできます。すぐに何かが起きているように感じられ、そのあと情報が少しずつ画面に表示されます（参考：[Avoid The Spinner](https://www.lukew.com/ff/entry.asp?1797)）。

:::annot
このページの要点
- Skeletonは、読み込み中に内容の代わりに置く仮の表示で、コンポーネントの中で条件に応じて出し分けます
- 形のバリアントは`text`（既定）・`circular`・`rectangular`・`rounded`の4つです
- アニメーションは既定で明滅し、波に変えることも止めることもできます
- `width`と`height`を渡さなくても、タイポグラフィや`children`から大きさを推し量れます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 使い方（Usage）

このコンポーネントは、「コンポーネントの中で直接」使うように設計されています。たとえば次のようにします。

```jsx
{
  item ? (
    <img
      style={{
        width: 210,
        height: 118,
      }}
      alt={item.title}
      src={item.src}
    />
  ) : (
    <Skeleton variant="rectangular" width={210} height={118} />
  );
}
```

## バリアント（Variants）

このコンポーネントは、形のバリアントを4つ持ちます。

- `text`（既定）：1行のテキストを表します（高さはフォントの大きさで調整できます）。
- `circular`、`rectangular`、`rounded`：角の丸みがそれぞれ異なり、大きさは自分で決められます。

{{"demo": "Variants.js"}}

## アニメーション（Animations）

既定ではスケルトンは明滅します。アニメーションを波に変えたり、まったく無くしたりもできます。

{{"demo": "Animations.js"}}

### 明滅の例（Pulsate example）

{{"demo": "YouTube.js", "defaultCodeOpen": false}}

### 波の例（Wave example）

{{"demo": "Facebook.js", "defaultCodeOpen": false, "bg": true}}

## 大きさを推し量る（Inferring dimensions）

このコンポーネントは、`width`と`height`のpropsを受け取るほかに、大きさを推し量ることもできます。

タイポグラフィでは、高さが`em`の単位で設定されるため、うまく働きます。

```jsx
<Typography variant="h1">{loading ? <Skeleton /> : 'h1'}</Typography>
```

{{"demo": "SkeletonTypography.js", "defaultCodeOpen": false}}

タイポグラフィから大きさを推し量るときは`variant="text"`を使います。タイポグラフィに基づく大きさを保ったまま別の形にしたいときは、`sx` propで角の丸みをカスタマイズします。

一方、ほかのコンポーネントでは、幅と高さを繰り返し書きたくないかもしれません。その場合は`children`を渡すと、そこから幅と高さを推し量ります。

```jsx
loading ? (
  <Skeleton variant="circular">
    <Avatar />
  </Skeleton>
) : (
  <Avatar src={data.avatar} />
);
```

{{"demo": "SkeletonChildren.js", "defaultCodeOpen": false}}

## 色（Color）

このコンポーネントの色は、CSSのプロパティ`background-color`を変えてカスタマイズできます。これは特に黒い背景の上で役立ちます（そうしないとスケルトンが見えなくなるためです）。

{{"demo": "SkeletonColor.js", "bg": "inline"}}

## アクセシビリティ（Accessibility）

スケルトンの画面は、従来のスピナーの方法の代わりになります。抽象的な部品を見せるのではなく、スケルトンの画面はこれから表示されるものを予期させ、認知の負荷を減らします。

スケルトンの背景の色は、良い条件（十分な周りの明るさ、良い画面、視覚の障害が無い）で見える最小の輝度を使っています。

### ARIA

ありません。

### キーボード（Keyboard）

スケルトンには、フォーカスが移りません。
