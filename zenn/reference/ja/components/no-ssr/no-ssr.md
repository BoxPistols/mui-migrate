---
title: "NoSsr（サーバーでレンダーしない）"
original: "No SSR"
---

# サーバーでレンダーしない（No SSR）

<p class="description">No-SSRコンポーネントは、子のコンポーネントのレンダーをサーバーからクライアントへ遅らせます。</p>

:::annot
このページの要点
- NoSsrは、子をサーバーではレンダーせず、クライアントでレンダーする補助のコンポーネントです
- サーバーサイドレンダリングに対応しない依存の回避や、サーバーの負荷の軽減などに使えます
- `defer` propを付けると、ほかの部分を先にレンダーし、NoSsrの中身を後回しにできます
- `defer`を使うと、Reactのコミットが1回ではなく2回になります
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## はじめに（Introduction）

No-SSRは、子をサーバーでレンダーさせず、代わりにクライアントでレンダーさせる補助のコンポーネントです。次のようなさまざまな場面で役立ちます。

- サーバーサイドレンダリング（SSR）に対応しない、壊れた依存を避ける逃げ道を作る
- 画面の最初に見える範囲（above the fold）だけをレンダーして、最初の描画までの時間を縮める
- サーバーでのレンダーの時間を減らす
- サーバーの負荷が重すぎるときに、サービスの機能を落とす
- 重要なものだけをレンダーして（`defer` propを使う）、操作できるようになるまでの時間（Time to Interactive、TTI）を縮める

次のデモは、このコンポーネントの動きを示します。

{{"demo": "SimpleNoSsr.js"}}

## 基本（Basics）

### インポート（Import）

```jsx
import NoSsr from '@mui/material/NoSsr';
```

## カスタマイズ（Customization）

### クライアント側のレンダーを遅らせる（Delay client-side rendering）

No-SSRは、クライアント側で特定のコンポーネントのレンダーを遅らせるのにも使えます。たとえば、特に複雑なコンポーネントやデータの多いコンポーネントより先に、アプリのほかの部分を読み込ませるときです。

次のデモは、`defer` propを使い、No-SSRの中に入れたもの以外のアプリの部分を優先してレンダーする方法を示します。

{{"demo": "FrameDeferring.js"}}

:::warning
No-SSRをこのように使うと、Reactは1回ではなく[2回のコミット](https://react.dev/learn/render-and-commit)を行います。
:::
