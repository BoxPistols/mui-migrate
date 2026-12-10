---
title: "サポート（Support）"
original: "Support"
---

# サポート（Support）

<p class="description">Material UIのコンポーネントについてサポートを受ける方法を説明します。機能の要望、バグの修正、チームによる技術サポートを扱います。</p>

:::annot
このページの要点
- バグと機能の要望はGitHubのissueで受け付け、バグの報告には最小限の再現が求められます
- 使い方の質問はStack Overflowで、`material-ui`のタグを付けて尋ねます
- Material UIのようなCoreのライブラリには有料のサポートがありません
- v9は安定したメジャーバージョンとして継続的にサポートされ、v7はセキュリティの問題と後退の修正だけを受ける長期サポートです
:::

## GitHub

MUIは、GitHubのissueをバグと機能の要望の管理に使っています。

バグを見つけたと思ったとき、または新しい機能の案があるときは、次のようにしてください。

1. まず、[すでに報告されたり直されたりしていないかを確かめてください](https://github.com/mui/material-ui/issues?q=is%3Aopen+is%3Aclosed)。既存のissueとプルリクエストを検索して、似たものを誰かが報告していないかを確かめられます。
2. 次に、重複するものが無ければ、Material UIのリポジトリで[issueを作ってください](https://github.com/mui/material-ui/issues/new/choose)。

### 新しいissueの決まり（New issue guidelines）

- GitHubに用意されたissueのテンプレートのどれかに従ってください。
- 題は（当てはまる場合は）「[component-name]」で始め、ほかの人が似たissueを見つけやすいよう、簡潔に説明してください。
  - 悪い例：❌ 「It doesn't work」
  - よい例：✅ 「[button] Add support for {{new feature}}」
- 1つのissueに複数の話題をまとめないでください。
- issueに「+1」とコメントしないでください。メンテナーへの迷惑な通知になるだけで、issueを前に進める助けになりません。代わりにGitHubのリアクション（👍）を使ってください。

### バグの再現（Bug reproductions）

バグの報告には、「最小限の再現」を添えることを求めています。再現があると、問題を直せる見込みが大きく上がります。再現を用意するには、いくつかの方法があります。

#### ライブエディターを使う（Use the live editors）

ドキュメントを見て、自分の使い方に近い例を見つけ、それをライブエディターで開けます。

<a href="/material-ui/react-button/#basic-button">
<span class="only-light-mode">
  <img src="/static/docs-infra/forking-an-example.png" alt="例をフォークする" loading="lazy" width="1628" height="700" style="display: block; max-width: 774px;">
</span>
<span class="only-dark-mode">
  <img src="/static/docs-infra/forking-an-example-dark.png" alt="例をフォークする" loading="lazy" width="1628" height="700" style="display: block; max-width: 774px;">
</span>
</a>

#### スターターのテンプレートを使う（Use starter templates）

Reactのスターターのテンプレートを使って、[JavaScript](https://stackblitz.com/github/stackblitz/starters/tree/main/react)か[TypeScript](https://stackblitz.com/github/stackblitz/starters/tree/main/react-ts)で再現のケースを作れます。

## Stack Overflow

使い方の質問にはStack Overflowを使っています。答えは、Material UIのコミュニティの熟練した開発者と、Material UIのメンテナーから寄せられます。

[material-uiのタグ](https://stackoverflow.com/questions/tagged/material-ui)を使って既存の質問と答えを検索し、似た質問を誰かがしていないかを確かめられます。

答えが見つからない場合は、関係するタグを付けて[新しく質問してください](https://stackoverflow.com/questions/ask?tags=reactjs%20material-ui)。

:::success
古いバージョンのMaterial UIを使っている場合、SO（Stack Overflow）で見つけた答えのリンク先が、最新のバージョンのドキュメントにはもう無いことがあります。使っているバージョンに合う保存されたドキュメントは、[Material UIのバージョン](https://mui.com/material-ui/getting-started/versions/)のページで探してください。
:::

## 技術サポート（Technical support）

Material UIのようなCoreのライブラリについては、有料のサポートを提供していません。

ただし、MUI Xのコンポーネントについては[提供している技術サポート](https://mui.com/x/introduction/support/#technical-support)を読むとよいかもしれません。

## 長期サポート（Long-term support (LTS)）

バグの修正、性能の改善、そのほかの改良は、新しいリリースで届けられます。ただし、MUIは、現在のメジャーバージョンの1つ前のバージョンについても、セキュリティの更新と後退（regression）への対応を続けます。

これには、ブラウザの更新や、上流の依存関係の変更など、外部の要因で起きた問題も含まれます。

### サポートするバージョン（Supported versions）

| Material UIのバージョン | リリース | サポート |
| ------------------: | :--------- | :----------------------------------------------------------------- |
| ^9.0.0 | 2026-04-08 | ✅ 安定したメジャーバージョン（継続的なサポート） |
| ^7.0.0 | 2025-03-26 | ⚠️ 長期サポート（セキュリティの問題と後退へのサポート） |
| ^6.0.0 | 2024-08-26 | ❌ |
| ^5.0.0 | 2021-09-16 | ❌ |
| ^4.0.0 | 2019-06-23 | ❌ |
| ^3.0.0 | 2018-08-27 | ❌ |
| ^2.0.0 | / | ❌ |
| ^1.0.0 | 2018-06-18 | ❌ |
| &lt;=1.0.0 | 2014-10-05 | ❌ |

:::annot
補足：表にv8がありませんが、Material UIはv7の次がv9です。v9への移行のガイドも、v7からv9へ上げる手順として書かれています（根拠：公式のUpgrade to v9のページ）。
:::

## コミュニティ（Community）

### ソーシャルメディア（Social media）

Material UIのコミュニティは、[X/Twitter](https://x.com/MaterialUI)と[LinkedIn](https://www.linkedin.com/company/mui/)の両方で活動しています。取り組んでいるものを紹介したり、ほかの開発者とつながったりするのに向いた場です。

## 受託の作業（Custom work）

チームが行き詰まって助けが要る場合、Material UIのエンジニアが契約で手伝える場合があります。

作業はMaterial UIの製品に直接関わるものに限ります。一般的なウェブ開発やReactの作業は引き受けません。

契約の料金は、1時間あたり200ドル、または1日あたり1,500ドルからです。

必要なことをまとめて[メールを送ってください](mailto:custom-work@mui.com)。手伝えるかどうか（手伝えない場合は、ほかの方法の提案）をお知らせします。

## Tideliftのサブスクリプション（Tidelift subscription）

MUIをはじめ、何千ものパッケージのメンテナーがTideliftと協力し、使っているオープンソースのすべてを対象にした、企業向けのサブスクリプションを1つにまとめて提供しています。

オープンソースの柔軟さと、商用のソフトウェアの安心感の両方が欲しいなら、検討する価値があります。Tidelift Subscriptionは、依存関係を代わりに管理します。

その結果、使っているオープンソースの全体について、商用のソフトウェアに期待する機能がすべてそろいます。オープンソースの細かな事情に手間を取られる時間が減り、自分のアプリケーションと事業を作る時間が増えます。

<a
  data-ga-event-category="support"
  data-ga-event-action="tidelift"
  href="https://tidelift.com/">
Tideliftについて詳しく見る</a>
か、
<a
  data-ga-event-category="support"
  data-ga-event-action="tidelift"
  href="https://www.sonarsource.com/tidelift-request-demo/">今日デモを申し込んでください</a>。
