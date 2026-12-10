---
title: "デザインリソース（Design resources）"
original: "Design resources"
---

# デザインリソース（Design resources）

<p class="description">同じライブラリを使って、デザインと開発をもっと効率よく進めましょう。</p>

:::annot
このページの要点
- Material UIのコンポーネントのデザインは、FigmaとSketchのデザインキットとして提供されています
- FigmaのプラグインのSyncは、Figmaで行ったカスタマイズからテーマのファイルを作ります
- サードパーティのリソースとして、UXPinのMaterial UIのキットがあります
:::

## デザインキット（Design Kits）

Material UIのコンポーネントのデザインは、FigmaとSketch向けに提供されています。各コンポーネントのすべての状態、バリアント、組み合わせを、共通の用語を使って正確に表しています。

デザインキットは1,500を超える固有の要素でできています。開発の手順を速め、このライブラリを使うデザイナーと開発者のチームの間のやり取りを楽にするために作られています。

{{"component": "modules/components/MaterialUIDesignResources.js"}}

## Material UI SyncのFigmaプラグイン（Material UI Sync Figma plugin）

Syncは、Material UIを使うデザイナーと開発者の間の隔たりを埋めるためのFigmaのプラグインです。

Figmaのデザイントークンとコンポーネントのカスタマイズをすべて含んだテーマのファイルを作り、それをコードベースに加えられます。プラグインの画面に埋め込まれたStorybookのパネルで、変更をすべてすぐにプレビューできます。

Syncは現在ベータの段階で、Figma Communityで[無料で入手できます](https://www.figma.com/community/plugin/1336346114713490235/material-ui-sync)。詳しくは[Syncのドキュメントのページ](/material-ui/design-resources/material-ui-sync/)も見てください。

<img src="/static/material-ui/design-resources/sync.png" style="width: 814px;" alt="Syncのプラグインを動かしながら、FigmaでMaterial UIのSwitchコンポーネントをカスタマイズしている様子。" width="1628" height="400" />

## サードパーティのリソース（Third-party resources）

### UXPin

[Material UI for UXPin](https://www.uxpin.com/merge/mui-library)：Material UIのコンポーネントを集めた大きなUIキットです。このデザインツールは、コンポーネントをウェブのランタイムでレンダーします。本番の環境と同じReactの実装を使います。
