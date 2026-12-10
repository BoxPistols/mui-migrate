---
title: "Box（ボックス）"
original: "Box"
---

<!-- This page's content is duplicated (with some product-specific details) across the Material UI and MUI System docs. Any changes should be applied to both pages at the same time. -->

# ボックス（Box）

<p class="description">Boxコンポーネントは、テーマを参照でき、MUI SystemのCSSユーティリティを使える汎用のコンテナーです。</p>

:::annot
このページの要点
- Boxは、テーマと`sx` propを使える`<div>`として使う汎用のコンテナーです
- 既定では`<div>`をレンダーし、`component` propでほかのタグやコンポーネントに替えられます
- 用途が決まっているレイアウトには、Container・Stack・Paperを使います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## はじめに（Introduction）

Boxコンポーネントは、ほかのコンポーネントをまとめるための汎用のコンテナーです。Material UIで作るときの基本の部品で、アプリのテーマや[`sx` prop](/system/getting-started/the-sx-prop/)を使えるといった機能を組み込んだ`<div>`と考えられます。

### 使い方（Usage）

Boxコンポーネントは、`<div>`と同じように多目的で用途を限らずに使うためのもので、この点がMaterial UIのほかのコンテナーと違います。これに対して、[Container](/material-ui/react-container/)、[Stack](/material-ui/react-stack/)、[Paper](/material-ui/react-paper/)のようなコンポーネントには、用途に合わせたpropsがあり、特定の使い方に向いています。Containerは主なレイアウトの向きを決めるのに、Stackは1次元のレイアウトに、Paperは浮き上がった面に向いています。

## 基本（Basics）

```jsx
import Box from '@mui/material/Box';
```

Boxコンポーネントは既定では`<div>`としてレンダーされますが、`component` propを使うと、ほかの正しいHTMLのタグやReactコンポーネントに替えられます。次のデモでは、`<div>`を`<section>`要素に替えています。

{{"demo": "BoxBasic.js", "defaultCodeOpen": true }}

## カスタマイズ（Customization）

[`sx` prop](/system/getting-started/the-sx-prop/)を使うと、どのBoxもすばやくカスタマイズできます。`sx`はCSSを拡張したもので、MUI Systemのパッケージが公開しているすべてのスタイルの関数と、テーマを参照するプロパティを使えます。次のデモでは、このpropを使ってテーマの色を当てる方法を示します。

{{"demo": "BoxSx.js", "defaultCodeOpen": true }}

## 構造（Anatomy）

Boxコンポーネントは、ルートの`<div>`要素1つでできています。

```html
<div className="MuiBox-root">
  <!-- contents of the Box -->
</div>
```
