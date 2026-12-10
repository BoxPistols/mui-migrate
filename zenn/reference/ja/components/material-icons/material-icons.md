---
title: "Material Icons（Materialのアイコン）"
original: "Material Icons"
---

# Materialのアイコン（Material Icons）

<p class="description">公式のサイトにある、すぐに使える2,100を超えるReactのMaterial Iconsです。</p>

:::annot
このページの要点
- `@mui/icons-material`は、公式のMaterial Iconsを`SvgIcon`コンポーネントに変換したものです
- `@mui/material`とEmotionのパッケージと一緒にインストールします
- 後継のMaterial Symbolsには、いまはまだ対応していません
- このページの検索欄では、同じ意味の語でもアイコンを探せます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}
<br/>

[@mui/icons-material](https://www.npmjs.com/package/@mui/icons-material)には、2,100を超える公式の[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)を[`SvgIcon`](/material-ui/api/svg-icon/)コンポーネントに変換したものが入っています。このパッケージは`@mui/material`に依存しており、`@mui/material`にはEmotionのパッケージが必要です。インストールするには、次のコマンドのどれかを使います。

<!-- #npm-tag-reference -->

<codeblock storageKey="package-manager">

```bash npm
npm install @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash pnpm
pnpm add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash yarn
yarn add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

</codeblock>

すべてが正しく設定されていることを確かめる方法についての追加のドキュメントは、[インストール](/material-ui/getting-started/installation/)のページを参照してください。

:::info
Googleは、Material Iconsの後継として[Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols)を提供しています。ただし、`@mui/icons-material`がいま対応しているのはIconsだけで、Symbolsにはまだ対応していません。
:::

<hr/>

## Material Iconsの検索（Search Material Icons）

下のアイコンを見て回り、必要なものを探してください。検索欄は同じ意味の語に対応しています。たとえば「hamburger」や「logout」で検索してみてください。

{{"demo": "SearchIcons.js", "hideToolbar": true, "bg": true}}
