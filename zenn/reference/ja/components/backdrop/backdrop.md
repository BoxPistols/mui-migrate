---
title: "Backdrop（バックドロップ）"
original: "Backdrop"
---

# バックドロップ（Backdrop）

<p class="description">Backdropコンポーネントは、利用者の注意を画面の特定の要素に絞ります。</p>

Backdropは、アプリの中で状態が変わったことを知らせ、読み込み中の表示やダイアログなどを作るのに使えます。最も簡単な形では、Backdropコンポーネントはアプリの上に暗くした層を重ねます。

:::annot
このページの要点
- Backdropは、アプリの上に暗くした層を重ね、読み込み中の表示などに使います
- 表示するかどうかは`open` propで決めます
- 既定のトランジションはFadeで、`slots.transition`と`slotProps.transition`で替えたり設定したりできます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 例（Example）

次のデモは、読み込み中の状態を示すために、手前にCircular Progressコンポーネントを置いた基本のBackdropです。「Show Backdrop」を押したあとは、ページのどこを押しても閉じられます。

{{"demo": "SimpleBackdrop.js"}}

## トランジション（Transitions）

Backdropは既定で[Fade](/material-ui/transitions/#fade)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。
