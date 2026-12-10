---
title: "CSSのテーマ変数（CSS theme variables）"
original: "CSS theme variables"
---

# CSSのテーマ変数（CSS theme variables）

<p class="description">Material UIでCSSのテーマ変数を採用することについての概要です。</p>

[CSS変数](https://www.w3.org/TR/css-variables-1/)は、主要なブラウザで使える新しい機能で、CSSで変数を宣言し、ほかのプロパティで使い回せます。CSS変数を取り入れると、Material UIでテーマを当てたりカスタマイズしたりする作業がしやすくなります。

:::annot
このページの要点
- CSSのテーマ変数を使うと、開発者ツールで値の代わりにどのテーマのトークンが使われているかが見えます
- ダークモードでのサーバーサイドレンダリングのちらつきを防げ、`light`と`dark`以外の配色もいくつでも作れます
- サーバーサイドのアプリケーションでは、HTMLが大きくなり、FCPが少し遅くなる一方、ダークモードではTTIが短くなります
- 始め方は「基本の使い方」のページ、設定は「設定」のページにあります
:::

:::info
CSS変数に初めて触れる場合は、先に進む前に、[CSSのカスタムプロパティについてのMDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)を読んでください。
:::

:::success
[Material UIのテーマのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-theming)を使うと、AIのコーディングアシスタントに、CSSのテーマ変数、`theme.vars`、SSRのちらつきの防ぎ方についての情報を一通り渡せます。
:::

## はじめに（Introduction）

CSSのテーマ変数は、Material UIのコンポーネントの中の生の値を置き換えます。ブラウザの開発者ツールで、どのテーマのトークンが値として使われているかが見えるので、開発がしやすくなります。

さらに、これらの変数を使うと、ビルドのときにアプリのスタイルシートにテーマを入れておけるので、アプリ全体がレンダーされる前に、利用者が選んだ設定を当てられます。

## 利点（Advantages）

- [ダークモードでのSSRのちらつき](https://github.com/mui/material-ui/issues/27651)を防げます。
- `light`と`dark`のほかにも、配色をいくつでも作れます。
- 開発者だけでなく、チームのデザイナーにとってもデバッグがしやすくなります。
- Webサイトの配色が、ブラウザのタブの間で自動的にそろいます。
- CSSのテーマ変数はグローバルに使えるので、外部のツールとの統合が簡単になります。
- アプリケーションの特定の部分にダークのスタイルを当てたいときに、テーマを入れ子にする必要が減ります。

## トレードオフ（Trade-offs）

サーバーサイドのアプリケーションでは、考えておくべきトレードオフがいくつかあります。

|                                                              | 既定の方法と比べて | 理由 |
| :----------------------------------------------------------- | :---------------------------- | :------------------------------------------------------------------------------------------------------------- |
| HTMLの大きさ | 大きい | ビルドのときに、ライトとダークの両方のモードのCSS変数を生成するためです。 |
| [First Contentful Paint (FCP)](https://web.dev/articles/fcp) | 長い | HTMLが大きくなるので、内容を表示する前にHTMLをダウンロードする時間が少し長くなります。 |
| [Time to Interactive (TTI)](https://web.dev/articles/tti) | 短い（ダークモードの場合） | ライトとダークのモードの間でスタイルシートを生成し直さないので、JavaScriptのコードを実行する時間がずっと短くなります。 |

:::warning
性能の指標に影響する要因はとても多いため、上の表の比較は、大きく複雑なアプリケーションには当てはまらないことがあります。
:::

## 次に読むもの（What's next）

- CSSのテーマ変数で新しいプロジェクトを始めるには、[基本の使い方のガイド](/material-ui/customization/css-theme-variables/usage/)を見てください。
- テーマを当てたりカスタマイズしたりするには、[手順のガイド](/material-ui/customization/css-theme-variables/configuration/)を見てください。
