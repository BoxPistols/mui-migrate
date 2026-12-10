---
title: "入門：サポート・バージョン・対応環境・アクセシビリティ"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Support](https://mui.com/material-ui/getting-started/support/)
- [Material UI Versions](https://mui.com/material-ui/getting-started/versions/)
- [Supported platforms](https://mui.com/material-ui/getting-started/supported-platforms/)
- [Supported components](https://mui.com/material-ui/getting-started/supported-components/)
- [Accessibility conformance report](https://mui.com/material-ui/getting-started/accessibility/)
:::

# サポート（Support）

Material UIのコンポーネントについてサポートを受ける方法を説明します。機能の要望、バグの修正、チームによる技術サポートを扱います。

:::message
【この本の注釈】このページの要点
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

[![例をフォークする](https://mui.com/static/docs-infra/forking-an-example.png)](https://mui.com/material-ui/react-button/#basic-button)

#### スターターのテンプレートを使う（Use starter templates）

Reactのスターターのテンプレートを使って、[JavaScript](https://stackblitz.com/github/stackblitz/starters/tree/main/react)か[TypeScript](https://stackblitz.com/github/stackblitz/starters/tree/main/react-ts)で再現のケースを作れます。

## Stack Overflow

使い方の質問にはStack Overflowを使っています。答えは、Material UIのコミュニティの熟練した開発者と、Material UIのメンテナーから寄せられます。

[material-uiのタグ](https://stackoverflow.com/questions/tagged/material-ui)を使って既存の質問と答えを検索し、似た質問を誰かがしていないかを確かめられます。

答えが見つからない場合は、関係するタグを付けて[新しく質問してください](https://stackoverflow.com/questions/ask?tags=reactjs%20material-ui)。

:::message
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

:::message
【この本の注釈】補足：表にv8がありませんが、Material UIはv7の次がv9です。v9への移行のガイドも、v7からv9へ上げる手順として書かれています（根拠：公式のUpgrade to v9のページ）。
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

[Tideliftについて詳しく見る](https://tidelift.com/)
か、
[今日デモを申し込んでください](https://www.sonarsource.com/tidelift-request-demo/)。

# Material UIのバージョン（Material UI Versions）

いつでもこのページに戻って、読んでいるドキュメントのバージョンを切り替えられます。

:::message
【この本の注釈】このページの要点
- MUIのオープンソースのプロジェクトは、セマンティックバージョニング2.0.0に従い、バージョンを`major.minor.patch`の3つの部分で表します
- `unstable_`で始まるAPI、実験的なAPI、ドキュメントに無いAPI、開発時の警告、プレリリースのバージョン、小さなCSSの変更は、破壊的変更に数えません
- メジャーリリースはおよそ12か月ごと、パッチリリースは毎月が目安です
- 非推奨にした機能は変更履歴で知らせ、移行の方法を示し、非推奨の期間中も安定したAPIは動き続けます
:::

## リリースしたバージョン（Released versions）

本番の環境では、最新の安定したバージョン（✓）を使うことを勧めます。

デモ「ReleasedVersions」（[公式サイトで動きを見る](https://mui.com/material-ui/getting-started/versions/#released-versions)）

:::details ReleasedVersions.jsx（コード、56行）
```jsx:ReleasedVersions.jsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Link } from '@mui/internal-core-docs/Link';
import { VersionsContext } from '@mui/internal-core-docs/DocsApp';

const GITHUB_RELEASE_BASE_URL = 'https://github.com/mui/material-ui/releases/tag/';

function ReleasedVersions() {
  const versions = React.useContext(VersionsContext) ?? [];

  return (
    <Box sx={{ minHeight: 33 * 11, overflow: 'auto', width: '100%' }}>
      <Table>
        <TableBody>
          {versions.map((doc) => (
            <TableRow key={doc.version}>
              <TableCell>
                <Typography variant="body2">
                  {doc.version}
                  {doc.version.startsWith(
                    `v${process.env.LIB_VERSION.split('.')[0]}`,
                  )
                    ? ' ✓'
                    : ''}
                </Typography>
              </TableCell>
              <TableCell>
                <Link variant="body2" rel="nofollow" href={doc.url}>
                  Documentation
                </Link>
              </TableCell>
              <TableCell>
                {!doc.noReleaseNotes ? (
                  <Link
                    variant="body2"
                    rel="nofollow"
                    href={`${GITHUB_RELEASE_BASE_URL}${doc.version}.0.0`}
                  >
                    Release notes
                  </Link>
                ) : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}

export default ReleasedVersions;
```
:::

## 最新のバージョン（Latest versions）

ここには、まだリリースしていない最新のドキュメントとコードがあります。これを使うと、これから入る変更を確かめ、コントリビューターに役立つフィードバックを返せます。

デモ「LatestVersions」（[公式サイトで動きを見る](https://mui.com/material-ui/getting-started/versions/#latest-versions)）

:::details LatestVersions.jsx（コード、64行）
```jsx:LatestVersions.jsx
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Link } from '@mui/internal-core-docs/Link';

function LatestVersions() {
  return (
    <Box sx={{ width: '100%' }}>
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>
              <Typography variant="body2">master branch</Typography>
            </TableCell>
            <TableCell>
              <Link
                variant="body2"
                rel="nofollow"
                href="https://material-ui.netlify.app/"
              >
                Documentation
              </Link>
            </TableCell>
            <TableCell>
              <Link
                variant="body2"
                href="https://github.com/mui/material-ui/tree/master"
              >
                Source code
              </Link>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Typography variant="body2">next branch</Typography>
            </TableCell>
            <TableCell>
              <Link
                variant="body2"
                rel="nofollow"
                href="https://next--material-ui.netlify.app/"
              >
                Documentation
              </Link>
            </TableCell>
            <TableCell>
              <Link
                variant="body2"
                href="https://github.com/mui/material-ui/tree/next"
              >
                Source code
              </Link>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Box>
  );
}

export default LatestVersions;
```
:::

## バージョンの付け方（Versioning strategy）

安定していれば、再利用するコンポーネントやライブラリ、チュートリアル、ツール、身に付けたやり方が、思いがけず古くなることがありません。Material UIを取り巻くエコシステムが育つには、安定していることが欠かせません。

この文書には、安定性と釣り合いを取りながら先進的なUIライブラリを提供し、今後の変更をいつも予測できる形で入れるために従っているやり方を書いています。

MUIのオープンソースのプロジェクトは、[セマンティックバージョニング2.0.0](https://semver.org/)に従っています。つまり、バージョンの番号は`major.minor.patch`の3つの部分から成ります。バージョンの番号は、リリースに含まれる変更の程度に応じて上がります。

- メジャーリリースには、大きな新機能が入り、更新のときに開発者の手がいくらか要ります。これらのリリースには[破壊的変更](#%E7%A0%B4%E5%A3%8A%E7%9A%84%E5%A4%89%E6%9B%B4%E3%81%AB%E6%95%B0%E3%81%88%E3%81%AA%E3%81%84%E3%82%82%E3%81%AE%EF%BC%88what-doesn't-count-as-a-breaking-change%3F%EF%BC%89)が含まれます。新しいメジャーリリースに更新するときは、更新のスクリプトを実行する、コードをリファクタリングする、追加のテストを実行する、新しいAPIを覚える、といったことが要る場合があります。
- マイナーリリースには、重要な新機能が入ります。マイナーリリースは完全に後方互換で、更新のときに開発者の手は要りません。ただし、リリースで加わった新しいAPI、機能、能力を使い始めるために、アプリやライブラリを任意で直してもかまいません。
- パッチリリースは危険が小さく、バグの修正と小さな新機能が入ります。更新のときに開発者の手は要りません。

## 破壊的変更に数えないもの（What doesn't count as a breaking change?）

新しいバージョンに上げるときにコードベースの更新が必要になる変更を「破壊的変更」と呼びます。ただし、次のものは除きます。

- 「unstable\_」で始まるAPI。これらは、APIにまだ確信が持てない実験的な機能として提供しています。`unstable_`の接頭辞を付けてリリースすることで、早く繰り返して安定したAPIにより早くたどり着けます。または、そもそもそのAPIや機能が要らないとわかることもあります。
- 実験的とドキュメントに書いたAPI。上と同じです。
- ドキュメントに無いAPIと内部のデータ構造。内部のプロパティを使う場合、保証はありません。自己責任で使ってください。
- 開発時の警告。これらは本番での動作に影響しないので、メジャーバージョンの間でも、新しい警告を足したり既存の警告を変えたりすることがあります。実際、これによって、今後の破壊的変更を確実に警告できます。
- プレリリースのバージョン。新しい機能を早く試せるようにプレリリースのバージョンを提供していますが、プレリリースの期間にわかったことを基に変更できる余地が要ります。これらのバージョンを使う場合、安定したリリースまでにAPIが変わることがある点に注意してください。
- 小さなCSSの変更。UIに悪い影響を与える見込みがとても小さい見た目の変更は、破壊的変更とみなしません。

## リリースの頻度（Release frequency）

リリースの予定が決まっていると、MUIの継続的な変化に合わせて、更新の計画と調整を立てやすくなります。

おおむね、次のリリースの周期を見込めます。

- メジャーリリースは12か月ごとに1回。
- マイナーリリースは、メジャーリリースごとに数回。
- パッチリリースは毎月1回（急ぎのバグの修正ならいつでも）。

## リリースの予定（Release schedule）

| 日付           | バージョン | 状態   |
| :------------- | :------ | :------- |
| 2026年4月     | v9.0.0  | リリース済み |
| 2025年3月     | v7.0.0  | リリース済み |
| 2024年8月    | v6.0.0  | リリース済み |
| 2021年9月 | v5.0.0  | リリース済み |
| 2019年5月       | v4.0.0  | リリース済み |
| 2018年9月 | v3.0.0  | リリース済み |
| 2018年5月       | v1.0.0  | リリース済み |

より詳しい全体像は、[マイルストーン](https://github.com/mui/material-ui/milestones)で追えます。

:::message alert
免責事項：MUIは変化の多い環境で活動しており、物事は変わることがあります。ここに示す情報は、全体の方向性の概要を示すためのもので、情報の提供だけを目的としています。品質の基準を満たしながら提供できるかどうかに応じて、いつでも項目を足したり外したりすることがあります。機能の開発、リリース、時期は、すべてMUIの判断によります。このロードマップは、いつかの時点で提供することを約束、義務、保証するものではありません。
:::

## 非推奨にするときのやり方（Deprecation practices）

特定のAPIや機能のサポートを外すといった「破壊的変更」が必要になることもあります。こうした移り変わりをできるだけ楽にするために、次のようにしています。

- 破壊的変更の数をできるだけ減らし、可能な場合は移行のツール（たとえばcodemod）を提供します。
- 最新のAPIとよいやり方に合わせてアプリを更新する時間が取れるよう、下に書く非推奨の方針に従います。

### 非推奨の方針（Deprecation policy）

- 非推奨にした機能は、変更履歴で知らせ、可能な場合は実行時の警告でも知らせます。
- 非推奨を知らせるときは、勧める更新の方法を示します。
- 非推奨の期間中も、安定したAPIを使っている既存のコードはサポートするので、その期間はコードが動き続けます。

# 対応するプラットフォーム（Supported platforms）

Material UIが対応するプラットフォームを、新しいものから古いものまで説明します。

:::message
【この本の注釈】このページの要点
- 主要なブラウザの最新の安定したリリースに対応し、JavaScriptのポリフィルを用意する必要はありません
- サーバーサイドレンダリングではNode.jsのバージョン14.0以降に対応します
- Reactは^17.0.0以降、TypeScriptは5以降に対応します
- アプリを組み立てるwebpackはv5以上が必要です
:::

## ブラウザ（Browser）

Material UIは、主要なすべてのブラウザとプラットフォームの最新の安定したリリースに対応しています。対応していないブラウザの機能はMaterial UIが内部で個別に扱うので、JavaScriptのポリフィルを用意する必要はありません。

| Edge   | Firefox | Chrome | Safari（macOS） | Safari（iOS） |
| :----- | :------ | :----- | :------------- | :----------- |
| >= 121 | >= 121  | >= 117 | >= 17.0        | >= 17.0      |

詳しい一覧は[.browserlistrc](https://github.com/mui/material-ui/blob/v9.x/.browserslistrc#L9-L188)にあります（`stable`の項目を見てください）。

Googlebotはページの内容を索引に登録するためにウェブレンダリングサービス（WRS）を使うので、Material UIがWRSに対応していることは重要です。[WRSは、使うレンダリングエンジンを定期的に更新しています](https://developers.google.com/search/blog/2019/05/the-new-evergreen-googlebot)。Material UIのコンポーネントは、大きな問題なくレンダーされると考えてよいです。

## サーバー（Server）

Material UIは、サーバーサイドレンダリングについて、[Node.js](https://github.com/nodejs/node)のバージョン14.0以降に対応しています。目標は、[メンテナンスモードにある最も古いバージョン](https://github.com/nodejs/Release#release-schedule)までのNode.jsに対応することです。

## React

Material UIは、^17.0.0（Reactのルートでイベントを委譲するバージョン）以降の、最近のReactのバージョンに対応しています。後方互換性については、以前の[バージョン](https://mui.com/material-ui/getting-started/versions/)を見てください。

## TypeScript

Material UIは、TypeScript 5以降に対応しています。

## webpack

Material UIを使うアプリケーションをまとめるのに必要なwebpackの最低のバージョンはv5です。Material UIは[Null合体演算子（`??`）](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)や[オプショナルチェーン（`?.`）](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)といった機能を使っているので、webpackのv4以下では、トランスパイルしていないMaterial UIをまとめられません。

# 対応しているコンポーネント（Supported components）

以下は、Material Designのコンポーネントと機能の一覧です。

:::message
【この本の注釈】このページの要点
- Material UIは、実用的な範囲でMaterial Designのガイドラインに従っています
- すべてのコンポーネントと、そのすべての機能に対応することは目指していません
- 一覧に無いコンポーネントや機能への対応を求めるときは、GitHubのissueで先に相談します
:::

MUIは、実用的な範囲でMaterial Designのガイドラインに従うよう努めています（ガイドライン同士が矛盾する場合は常識で判断します。これは思ったよりもよく起こります）。ただし、すべてのコンポーネントや、各コンポーネントのすべての機能に対応するつもりはありません。目指しているのは、開発者が魅力的なユーザーインターフェースと体験を作れるような部品を提供することです。

ここに挙げていないコンポーネントや機能への対応を加えたい場合は、関係する[GitHubのissue](https://github.com/mui/material-ui/issues?q=is%3Aopen+is%3Aclosed)を探すか、新しく作り、プルリクエストを出す前に進め方を相談してください。

デモ「MaterialUIComponents」（[公式サイトで動きを見る](https://mui.com/material-ui/getting-started/supported-components/)）

:::details MaterialUIComponents.jsx（コード、96行）
```jsx:MaterialUIComponents.jsx
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Link } from '@mui/internal-core-docs/Link';

const components = [
  {
    name: 'Accordion',
    materialUI: '/material-ui/react-accordion/',
    materialDesign: 'https://m1.material.io/components/expansion-panels.html',
  },
  { name: 'Alert', materialUI: '/material-ui/react-alert' },
  {
    name: 'App Bar: top',
    materialUI: '/material-ui/react-app-bar/',
    materialDesign: 'https://m2.material.io/components/app-bars-top',
  },
  // …ほか49件は省略しています。全体は公式のソースにあります
];

export default function MaterialUIComponents() {
  return (
    <Paper sx={{ width: '100%' }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Components</TableCell>
            <TableCell>Material Design</TableCell>
            <TableCell>Material UI</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {components.map((component) => (
            <TableRow key={component.name}>
              <TableCell>
                <Typography variant="body2">{component.name}</Typography>
              </TableCell>
              <TableCell>
                {component.materialDesign ? (
                  <Link
                    variant="body2"
                    data-no-markdown-link="true"
                    href={component.materialDesign}
                  >
                    {component.materialDesign.substring(8, 10) === 'm1'
                      ? 'MD 1 (legacy)'
                      : 'MD 2'}
                  </Link>
                ) : (
                  'No guidelines'
                )}
              </TableCell>
              <TableCell>
                {component.materialUI &&
                component.materialUI.startsWith('/material-ui') &&
                !component.baseUI ? (
                  <Link
                    variant="body2"
                    data-no-markdown-link="true"
                    href={component.materialUI}
                  >
                    Native support
                  </Link>
                ) : null}
                {component.baseUI ? (
                  <Link
                    variant="body2"
                    data-no-markdown-link="true"
                    href={component.baseUI}
                  >
                    Composed with Base UI
                  </Link>
                ) : null}
                {component.materialUI && component.materialUI.startsWith('/x') ? (
                  <Link
                    variant="body2"
                    data-no-markdown-link="true"
                    href={component.materialUI}
                  >
                    Support in MUI X
                  </Link>
                ) : null}
                {component.materialUI === 'Composable' ? 'Composable' : null}
                {component.materialUI == null ? '❌ No support' : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
```
:::

# アクセシビリティ適合性レポート（Accessibility conformance report）

Material UIのコンポーネントがWCAG 2.2のレベルAとAAにどの程度適合しているかを、調達やアクセシビリティの審査で使うVPATの用語で報告します。

:::message
【この本の注釈】このページの要点
- 評価済みの13のコンポーネントについて、WCAG 2.2のレベルAとAAへの適合をVPATの用語で示した自己評価です
- レベルAとAAの基準で「サポートしない」と評価されたものはありません。「部分的にサポート」は5つの課題によるものです
- キーボードのフォーカスの表示は、テーマの`focusVisible`を有効にすると改善できます
- 外部の監査と支援技術での検査はまだ行われておらず、Select・Dialogなど多くのコンポーネントは評価の対象外です
:::

:::message alert
草案で、対象は一部です。このレポートが扱うのはこれまでに評価した13のコンポーネントで、ライブラリ全体ではありません。外部の監査人によるレビューは受けておらず、支援技術を使った検査もまだ行っていません。調達の判断の根拠にする前に、[範囲と制約](#%E7%AF%84%E5%9B%B2%E3%81%A8%E5%88%B6%E7%B4%84%EF%BC%88scope-and-limitations%EF%BC%89)を読んでください。
:::

## このレポートについて（About this report）

これはVoluntary Product Accessibility Template（VPAT®）の形式のレポートです。[Information Technology Industry Council](https://www.itic.org/policy/accessibility/vpat)が定めた適合性の用語を使い、Material UIが[Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)のレベルAとAAをどこまで満たしているかを示します。

各コンポーネントは、それぞれのレポートの中で達成基準ごとに評価されています。レポートはソースコードの隣の`packages/mui-material/src/<Component>/accessibility.md`に置いてあります。それぞれのレポートには、達成基準ごとに、評価の理由、責任の分担、再現できる手動の検査の手順が書かれています。下の表はそれらをまとめたものです。詳しくは各コンポーネントのリンクを開いてください。

:::message
【この本の注釈】補足：VPATは、製品がアクセシビリティの基準をどの程度満たすかを記入するための書式で、米国の情報技術産業協議会（ITI）が公開しています。WCAGはW3Cが定めるウェブコンテンツのアクセシビリティの指針で、達成基準ごとにレベルA・AA・AAAがあります（根拠：公式のAccessibility conformance reportのページ）。
:::

| 項目 | 値 |
| :---------------- | :------------------------------------------------------------ |
| 製品 | Material UI（`@mui/material`） |
| 製品の種類 | Reactのコンポーネントライブラリ（ソフトウェア） |
| 評価したバージョン | `@mui/material` v9.6.0 |
| 提供者 | MUI |
| 適用した基準 | WCAG 2.2のレベルAとAA |
| レポートの種類 | 自己評価。ソースコードと一緒に管理するドキュメントとして公開 |

## コンポーネントごとの適合性（Conformance by component）

各行は、そのコンポーネントに「適用される」達成基準だけを数えています。適用されない（Not Applicable）基準は除いています。レベルは[累積的](https://www.w3.org/WAI/WCAG2AA-Conformance)で、AAはAのすべてを含みます。

- Rated（評価数）：適用されるレベルAとAAの達成基準の数。
- Verified（検証済み）：検査か、記録されたレビューで確かめた達成基準。残りはソースコードから評価したもので、まだ確かめ直していません。コンポーネントのレポートでは🚩の印が付いています。この印は根拠の強さについてのもので、適合しているかどうかを示すものではありません。
- Automated（自動）：決定的な検査だけで証明できる達成基準。このため、気づかないうちに後退することがありません。

| コンポーネント | レベルA | レベルAA | 評価数 | ✅ サポート | ⚠️ 部分的にサポート | 検証済み | 自動 |
| :------------------------------------------------------------------------------------------------------------------------------- | ------: | -------: | ----: | ----------: | --------------------: | -------: | --------: |
| [Accordion](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Accordion/accessibility.md) | 11 | 8 | 19 | 19 | 0 | 16/19 | 9 |
| [AccordionSummary](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/AccordionSummary/accessibility.md) | 13 | 11 | 24 | 23 | 1 | 21/24 | 11 |
| [Avatar](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Avatar/accessibility.md) | 5 | 6 | 11 | 9 | 2 | 6/11 | 2 |
| [Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md) | 15 | 12 | 27 | 24 | 3 | 20/27 | 11 |
| [Checkbox](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Checkbox/accessibility.md) | 14 | 11 | 25 | 24 | 1 | 22/25 | 11 |
| [CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md) | 6 | 5 | 11 | 8 | 3 | 6/11 | 1 |
| [LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md) | 6 | 5 | 11 | 8 | 3 | 6/11 | 1 |
| [Radio](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Radio/accessibility.md) | 14 | 11 | 25 | 24 | 1 | 23/25 | 11 |
| [RadioGroup](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/RadioGroup/accessibility.md) | 6 | 1 | 7 | 7 | 0 | 4/7 | 2 |
| [Switch](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Switch/accessibility.md) | 14 | 11 | 25 | 24 | 1 | 23/25 | 11 |
| [TextField](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/accessibility.md) | 14 | 14 | 28 | 25 | 3 | 24/28 | 12 |
| [ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md) | 13 | 11 | 24 | 21 | 3 | 22/24 | 11 |
| [ToggleButtonGroup](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButtonGroup/accessibility.md) | 2 | 2 | 4 | 4 | 0 | 3/4 | 1 |

レベルAとAAのどの達成基準についても、❌「サポートしない」と評価されたコンポーネントはありません。

ライブラリ全体にまとめると（各達成基準には、評価したコンポーネントのうち最も低い評価を当てます）、32の達成基準が対象になり、その内訳は「サポート」が27、「部分的にサポート」が5、「サポートしない」が0です。

どの行にも現れないレベルAとAAの達成基準は、ページやアプリケーションの単位で適用されるもので、アプリケーションの側の責任です。たとえば[2.4.1（ブロックスキップ）](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks)、[3.1.1（ページの言語）](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page)、[1.2.x（時間依存メディア）](https://www.w3.org/TR/WCAG22/#time-based-media)の一連の基準がこれに当たります。

## 評価の読み方（How to read the ratings）

| 記号 | 用語 | 意味 |
| :----- | :----------------- | :---------------------------------------------- |
| ✅ | サポート（Supports） | 満たしており、既知の不具合はない。 |
| ⚠️ | 部分的にサポート（Partially Supports） | 一部の機能が達成基準を満たしていない。 |
| ❌ | サポートしない（Does Not Support） | ほとんどの機能が達成基準を満たしていない。 |
| ➖ | 該当なし（Not Applicable） | その達成基準はこのコンポーネントには適用されない。 |

コンポーネントのレポートの各達成基準には、それを満たす責任が誰にあるかも記録されています。●はコンポーネント、◐はドキュメントのとおりに使った場合に分担、○は実装と周りのコンテンツしだいで利用者の側です。この区別は、アプリケーションよりもコンポーネントライブラリにとって重要で、レポートは達成基準ごとにこれを示しています。

:::message
Material UIで作ったアプリケーションが、自動的にアクセシブルになるわけではありません。Material UIが提供するのはアクセシブルな部品です。完成した製品がWCAGを満たすようにする責任は、それを作るチームにあります。
:::

## 既知の課題（Known gaps）

⚠️の評価はすべて、次の5つの課題によるものです。そのうち2つは、いまでもテーマで直せます。

| 課題 | 達成基準 | 影響を受けるもの | 回避策 |
| :------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------- |
| 既定では、キーボードのフォーカスの表示がリップルか背景の色合いで、コントラストは検査されていない | [1.4.11（非テキストのコントラスト）](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | [AccordionSummary](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/AccordionSummary/accessibility.md)<br />[Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md)<br />[Checkbox](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Checkbox/accessibility.md)<br />[Radio](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Radio/accessibility.md)<br />[Switch](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Switch/accessibility.md)<br />[ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md) | テーマで`focusVisible`を有効にする（下を参照） |
| 既定のパレットの一部の色が、コントラストの最低値に届かない | [1.4.3（コントラスト・最低限）](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)<br />[1.4.11（非テキストのコントラスト）](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | [Avatar](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Avatar/accessibility.md)<br />[Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md)<br />[CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md)（`enableTrackSlot`を指定した`warning`）<br />[LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md)<br />[Switch](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Switch/accessibility.md)<br />[TextField](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/accessibility.md)<br />[ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md) | 該当するパレットの値を上書きする |
| 色の付いたToggle Buttonの選択状態が、ほぼ色相だけで伝えられる | [1.4.1（色の使用）](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | [ToggleButton](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/ToggleButton/accessibility.md)（`primary`、`error`、`info`、`success`） | 選択状態に、アイコンなど色以外の手がかりを足す |
| 動的な状態の変化が読み上げられない | [4.1.3（ステータスメッセージ）](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | [Button](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Button/accessibility.md)（`loading`）<br />[CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md)<br />[LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md)<br />[TextField](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/accessibility.md)（エラー） | 独自の`aria-live`の領域を並べてレンダーする |
| 終わりのないアニメーションを一時停止できない | [2.2.2（一時停止、停止、非表示）](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | [CircularProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/CircularProgress/accessibility.md)（`indeterminate`）<br />[LinearProgress](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/LinearProgress/accessibility.md)（`indeterminate`、`query`、`buffer`） | 処理が進んでいる間だけ表示する |

テーマの`focusVisible`の設定は、キーボードでフォーカスしたときに、リップルに頼らない輪郭線を描きます。このため、`disableRipple`を指定しても表示されたままです。設定できる値は[Focus visible](https://mui.com/material-ui/customization/focus-visible/)を参照してください。

```js
const theme = createTheme({ focusVisible: true });
```

## 範囲と制約（Scope and limitations）

:::message alert
このレポートを引用する前に、この節を読んでください。
:::

- 対象のコンポーネントは一部です。評価したのは13のコンポーネントです。Select、Autocomplete、Dialog、Menu、Table、Tabs、Slider、Tooltip、Snackbar、Drawerなど広く使われるコンポーネントはまだ評価しておらず、このレポートはそれらについて何も述べていません。
- 支援技術での検査はしていません。スクリーンリーダーでの確認は行っていません。特定の支援技術のふるまいに左右される達成基準は、観察したふるまいではなく、公開されているアクセシビリティツリーから評価しています。
- レベルAAAは、通常のVPATと同じく範囲外です。
- コンポーネントは単体で、既定のpropsと既定のテーマでレンダーした状態で評価しています。カスタマイズ、組み合わせ、周りのページによって結果は変わりえます。
- 根拠の強さはまちまちです。上の「検証済み」の列を見てください。足りない分は、ソースコードから評価したもので、まだ確かめ直していません。
- これは自己評価で、独立した第三者の監査は受けていません。
- Section 508とEN 301 549の章はまだ含めていません。上のWCAGの結果は、それらの章が参照によって取り込む内容を提供していますが、章ごとの対応はまだ書かれていません。

## フィードバック（Feedback）

アクセシビリティの不具合はバグとして扱います。コンポーネント、達成基準、再現の手順を添えて[GitHub](https://github.com/mui/material-ui/issues/new/choose)で報告してください。
