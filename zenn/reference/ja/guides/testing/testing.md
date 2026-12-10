---
title: "テスト（Testing）"
original: "Testing"
---

# テスト（Testing）

<p class="description">テストを書いて、リグレッションを防ぎ、よりよいコードを書きます。</p>

:::annot
このページの要点
- アプリのテストは、Material UIの内部の構造に強く結び付けずに書くことが勧められています
- `@testing-library/react`を使い、`TextField`そのものではなく`input`や`[role="textbox"]`を探します
- スナップショットのテストは勧められていません
- Material UI自身は、Argosによる見た目のリグレッションのテストなど、幅広いテストを持っています
:::

## 利用者のコードでのテスト（Userspace）

一般に、アプリのテストは、Material UIに強く結び付けずに書くことを勧めます。Material UIのコンポーネントも、内部ではこの方法でテストしています。この方法のための第一級のAPIを持つライブラリが、[`@testing-library/react`](https://testing-library.com/docs/react-testing-library/intro/)です。

たとえば、`TextField`をレンダーするとき、テストでは`TextField`のMaterial UIのインスタンスそのものを探す必要はなく、`input`や`[role="textbox"]`を探せば足ります。

Reactのコンポーネントのツリーに頼らないことで、Material UIの内部の変更に対してテストが壊れにくくなります。スナップショットのテストが必要な場合は、コンテキストのプロバイダーのようなラッパーのコンポーネントを足すことに対しても壊れにくくなります。ただし、私たちはスナップショットのテストを勧めません。Kent C. Doddsの[「Effective snapshot testing」](https://kentcdodds.com/blog/effective-snapshot-testing)で、Reactのコンポーネントのテストではスナップショットのテストがなぜ誤解を招きうるかが詳しく説明されています。

## 内部（Internal）

Material UIには幅広いテストがあるので、コンポーネントに安心して手を入れ続けられます。たとえば、[Argos](https://argos-ci.com)による見た目のリグレッションのテストは、とても役に立っています。内部のテストについて詳しくは、[README](https://github.com/mui/material-ui/blob/HEAD/test/README.md)を見てください。
