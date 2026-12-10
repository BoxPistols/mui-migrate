---
title: "Link（リンク）"
original: "Links"
---

# リンク（Links）

<p class="description">Linkコンポーネントを使うと、テーマの色とタイポグラフィのスタイルで、アンカー要素を簡単にカスタマイズできます。</p>

:::annot
このページの要点
- LinkはTypographyの上に作られているので、Typographyのpropsを使えます
- Typographyと違い、既定値は`color="primary"`と`variant="inherit"`です
- 下線の出し方は`underline` propで決め、既定は`always`です
- ルーティングのライブラリと組み合わせるには`component` propを使います
- 意味のあるhrefが無いリンクは、`<button>`要素でレンダーします
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のリンク（Basic links）

Linkコンポーネントは[Typography](/material-ui/api/typography/)コンポーネントの上に作られています。つまり、Typographyのpropsを使えます。

{{"demo": "Links.js"}}

ただし、Linkコンポーネントには、Typographyコンポーネントとは異なる既定のpropsがあります。

- `color="primary"`。リンクは目立つ必要があるからです。
- `variant="inherit"`。リンクはほとんどの場合、Typographyコンポーネントの子として使われるからです。

## 下線（Underline）

`underline` propで、下線の出し方を設定できます。既定は`always`です。

{{"demo": "UnderlineLink.js"}}

:::annot
補足：`underline`に渡せるのは`'none'`・`'hover'`・`'always'`の3つです（根拠：MUI v9.6.0のLinkの型）。
:::

## 外部のルーティングのライブラリ（Third-party routing library）

よくある使い方の1つに、サーバーとのHTTPのやり取りをせず、クライアントだけで画面を移動するものがあります。`Link`コンポーネントには、この使い方のための`component` propがあります。[より詳しい手引き](/material-ui/integrations/routing/#link)を参照してください。

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/link/）

- リンクの内容には、「ここをクリック」や「移動」のような一般的な説明を避けてください。代わりに、[具体的な説明](https://developers.google.com/web/tools/lighthouse/audits/descriptive-link-text)を使います。
- 利用者にとって最もよい体験にするには、リンクをページの文章から目立たせてください。たとえば、既定の`underline="always"`の動作をそのまま使えます。
- リンクに意味のあるhrefが無いなら、[`<button>`要素を使ってレンダーしてください](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/anchor-is-valid.md)。次のデモは、`<button>`で正しくリンクする方法を示しています。

{{"demo": "ButtonLink.js"}}

### キーボードのアクセシビリティ（Keyboard accessibility）

- 利用者が<kbd class="key">Tab</kbd>キーを押したとき、操作できる要素には筋の通った順番でフォーカスが移るようにしてください。
- 利用者が<kbd class="key">Enter</kbd>を押してリンクを開けるようにしてください。

### スクリーンリーダーのアクセシビリティ（Screen reader accessibility）

- リンクにフォーカスが移ったとき、スクリーンリーダーはリンクの内容がわかる名前を読み上げるべきです。リンクが新しいウィンドウやブラウザーのタブで開くなら、スクリーンリーダーの利用者に知らせるために[`aria-label`](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA8)を付けてください。たとえば「詳しくは、新しいウィンドウで開く概要（About）のページを見てください。」のようにします。
