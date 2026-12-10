---
title: "対応するプラットフォーム（Supported platforms）"
original: "Supported platforms"
---

# 対応するプラットフォーム（Supported platforms）

<p class="description">Material UIが対応するプラットフォームを、新しいものから古いものまで説明します。</p>

:::annot
このページの要点
- 主要なブラウザの最新の安定したリリースに対応し、JavaScriptのポリフィルを用意する必要はありません
- サーバーサイドレンダリングではNode.jsのバージョン14.0以降に対応します
- Reactは^17.0.0以降、TypeScriptは5以降に対応します
- アプリを組み立てるwebpackはv5以上が必要です
:::

## ブラウザ（Browser）

Material UIは、主要なすべてのブラウザとプラットフォームの最新の安定したリリースに対応しています。対応していないブラウザの機能はMaterial UIが内部で個別に扱うので、JavaScriptのポリフィルを用意する必要はありません。

<!-- #stable-snapshot -->

| Edge   | Firefox | Chrome | Safari（macOS） | Safari（iOS） |
| :----- | :------ | :----- | :------------- | :----------- |
| >= 121 | >= 121  | >= 117 | >= 17.0        | >= 17.0      |

<!-- #target-branch-reference -->

詳しい一覧は[.browserlistrc](https://github.com/mui/material-ui/blob/v9.x/.browserslistrc#L9-L188)にあります（`stable`の項目を見てください）。

Googlebotはページの内容を索引に登録するためにウェブレンダリングサービス（WRS）を使うので、Material UIがWRSに対応していることは重要です。[WRSは、使うレンダリングエンジンを定期的に更新しています](https://developers.google.com/search/blog/2019/05/the-new-evergreen-googlebot)。Material UIのコンポーネントは、大きな問題なくレンダーされると考えてよいです。

## サーバー（Server）

<!-- #stable-snapshot -->

Material UIは、サーバーサイドレンダリングについて、[Node.js](https://github.com/nodejs/node)のバージョン14.0以降に対応しています。目標は、[メンテナンスモードにある最も古いバージョン](https://github.com/nodejs/Release#release-schedule)までのNode.jsに対応することです。

## React

<!-- #react-peer-version -->

Material UIは、^17.0.0（Reactのルートでイベントを委譲するバージョン）以降の、最近のReactのバージョンに対応しています。後方互換性については、以前の[バージョン](https://mui.com/material-ui/getting-started/versions/)を見てください。

## TypeScript

Material UIは、TypeScript 5以降に対応しています。

## webpack

Material UIを使うアプリケーションをまとめるのに必要なwebpackの最低のバージョンはv5です。Material UIは[Null合体演算子（`??`）](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)や[オプショナルチェーン（`?.`）](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)といった機能を使っているので、webpackのv4以下では、トランスパイルしていないMaterial UIをまとめられません。
