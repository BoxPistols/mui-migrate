---
title: "使い方（Usage）"
original: "Usage"
---

# 使い方（Usage）

<p class="description">Material UIのコンポーネントを使う基本を説明します。</p>

:::annot
このページの要点
- インストールしたあとは、どのコンポーネントも読み込んですぐに使えます
- コンポーネントは単独で動くので、グローバルなスタイルは必須ではありません
- 使いやすさのために、レスポンシブのviewportのメタタグと`CssBaseline`を入れることを勧めています
- 既定のフォントはRobotoです
:::

## すぐに始める（Quickstart）

[インストール](/material-ui/getting-started/installation/)したあとは、Material UIのどのコンポーネントでも読み込んで試せます。たとえば、[Button](/material-ui/react-button/)の`variant`を`outlined`に変えて、スタイルがどう変わるかを確かめてみてください。

{{"demo": "ButtonUsage.js", "defaultCodeOpen": true}}

## グローバルな設定（Globals）

Material UIのコンポーネントは単独で動くように作られているので、グローバルなスコープのスタイルは必要ありません。利用者と開発者の使いやすさのために、次のグローバルな設定をアプリに足すことを勧めます。

### レスポンシブのメタタグ（Responsive meta tag）

Material UIは「モバイルファースト」のコンポーネントのライブラリです。まずモバイル端末向けにコードを書き、必要に応じてCSSのメディアクエリでコンポーネントを大きな画面に合わせます。

すべての端末で正しくレンダーされ、タッチで拡大できるように、レスポンシブのviewportのメタタグを`<head>`要素に足してください。

```html
<meta name="viewport" content="initial-scale=1, width=device-width" />
```

### CssBaseline

Material UIには、任意で使える[CssBaseline](/material-ui/react-css-baseline/)コンポーネントがあります。これは、ブラウザや端末の間のいくつかの違いを直し、[normalize.css](https://github.com/necolas/normalize.css/)のようなほかのグローバルなスタイルシートよりもMaterial UIに合ったリセットを行います。

### 既定のフォント（Default font）

Material UIは、既定でRobotoのフォントを使います。詳しくは[インストールのRobotoのフォントの節](/material-ui/getting-started/installation/#roboto-font)を見てください。
