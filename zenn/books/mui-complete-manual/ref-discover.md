---
title: "そのほか：ロードマップ・ビジョン・変更履歴・事例・関連プロジェクト・スポンサー"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Roadmap](https://mui.com/material-ui/discover-more/roadmap/)
- [Vision](https://mui.com/material-ui/discover-more/vision/)
- [Changelog](https://mui.com/material-ui/discover-more/changelog/)
- [Showcase](https://mui.com/material-ui/discover-more/showcase/)
- [Related projects](https://mui.com/material-ui/discover-more/related-projects/)
- [Sponsors and Backers](https://mui.com/material-ui/discover-more/backers/)
:::

# ロードマップ（Roadmap）

進行中のプロジェクトを追いかけ、Material UIのこれからに意見を出してください。

:::message
【この本の注釈】このページの要点
- Material UIは、コミュニティで支持の多いissueや提案から優先して取り組みます
- 関心のあるGitHubのissueに賛成の反応を付けると、優先度の判断に使われます
- 毎年の開発者アンケートも、ロードマップを決める主な材料です
- 進行中の優先事項はGitHubのプロジェクトボードで、大きな開発の区切りはマイルストーンで確かめられます
:::

## 優先順位の決め方（How we prioritize）

Material UIはコミュニティが主導するプロジェクトです。そのため、通常はコミュニティで最も支持を集めたissueや提案を選んで取り組みます。関心のある[GitHubのissue](https://github.com/mui/material-ui/issues?q=is:open+is:issue+label:%22package:+material-ui%22)には、賛成の反応（サムズアップ）を付けてください。

また、毎年[開発者アンケート](https://mui.com/blog/?tags=Developer+survey/)を行っており、これもMaterial UIのロードマップを決める主な材料になります。皆さんの参加はとても役に立ちます。次のアンケートを見逃さないようMUIのソーシャルメディアを確かめ、ライブラリのこれからを一緒に決めてください。

## ロードマップを追いかける（Keeping track of the roadmap）

### GitHubのプロジェクト（GitHub project）

Material UIのGitHubのプロジェクトでは、ライブラリの進行中の優先事項を確かめられます。通常は、社内で話し合ったあとに、複数の作業をまとめた親のissueをプロジェクトボードに加えます。

[Material UIのプロジェクトボードを開く](https://github.com/orgs/mui/projects/23/views/12)

![公開されているMaterial UIのGitHubのプロジェクトの画面](https://mui.com/static/material-ui/roadmap/github-project.png)

### マイルストーン（Milestones）

Material UIのリポジトリでは、より大きな開発の周期を追うためにマイルストーンも作っています。ライブラリの進行中の変更と更新を追いかけるために確かめてください。

[Material UIのマイルストーンのページを開く](https://github.com/mui/material-ui/milestones/)

![GitHubのMaterial UI v6のマイルストーンの画面](https://mui.com/static/material-ui/roadmap/milestone.png)

# ビジョン（Vision）

私たちの目標は、Material Designのガイドラインを整った形でReactに実装し、ブランドに完全に合わせてカスタマイズできるようにすることです。

:::message
【この本の注釈】このページの要点
- Material UIは、Material Designのガイドラインの実装にとどまらず、多くの人が必要とする汎用のUIライブラリを目指しています
- ガイドラインが扱わないコンポーネントや組み合わせも提供します
- 低水準の道具をそろえ、各社のブランドに合わせてスタイルを変えられるようにします
- 開発者に向けては、カプセル化と組み合わせ、テーマ、ブラウザの互換性とアクセシビリティ、学び合える環境を重視します
:::

Material Designのガイドラインは優れた出発点ですが、アプリケーションのあらゆる面や必要に指針を示すものではありません。ガイドラインに沿った実装に加えて、Material UIを、Material Designのガイドラインの考え方に沿いながら、アプリケーションの開発で広く役に立つものにしたいと考えています。

そのため、Material UIはMaterial Designのガイドラインの実装であるだけでなく、多くの人が必要とするコンポーネントをそろえた汎用のUIライブラリになります。汎用に使えるからといって、ほかのデザインの方法論を前提にするわけではありません。また、デザインのガイドラインが扱っていないコンポーネントや組み合わせも持つことになります。

Reactで豊かなユーザーインターフェースを作るために必要な、低水準の道具をすべて提供することに力を入れます。Material Designのガイドラインを実装し終えれば（これはかなり高い目標です）、必要なスタイルのカスタマイズを加えて、自社の事業に活かせるようになるはずです。マテリアルの考え方に近いかどうかにかかわらず、各社がMaterial UIを自社のブランドに合わせて使い、成功することを望んでいます。自社のUIが、Googleの製品の1つと同じに見えると感じてほしくはありません。

開発者の立場からは、Material UIが次のようであることを目指します。

- 完全にカプセル化され、組み合わせられるReactのコンポーネントを提供する。
- テーマを適用でき、カスタマイズできる。
- ブラウザをまたいで互換性があり、アクセシブルである。
- 開発者が楽しく使え、コミュニティの一員である感覚を持て、新しい開発者と経験のある開発者が互いに学び合える環境を育てる。

# 変更履歴（Changelog）

Material UIはSemantic Versioning 2.0.0に従います。

:::message
【この本の注釈】このページの要点
- Material UIのバージョン番号はSemantic Versioning 2.0.0に従って付けられます
- 現在のメジャーバージョンの主な変更はCHANGELOG.mdに書かれています
- それより古いバージョンの変更はCHANGELOG.old.mdに書かれています
:::

現在のメジャーバージョンの主な変更は、すべて[CHANGELOG.mdファイル](https://github.com/mui/material-ui/blob/HEAD/CHANGELOG.md)に書かれています。それより古いバージョンの変更は[CHANGELOG.old.mdファイル](https://github.com/mui/material-ui/blob/HEAD/CHANGELOG.old.md)に書かれています。

# 事例（Showcase）

Material UIを使った公開アプリを見て、次のプロジェクトの参考にしてください。

これは、Material UIでできることを示す優れたアプリを選んで集めた一覧です。あなたもMaterial UIを使っていますか。[作っているものを見せてください](https://github.com/mui/material-ui/issues/22426)。ぜひ見たいと思っています。

:::message
【この本の注釈】このページの要点
- Material UIで作られた公開アプリを選んで集めた一覧です
- 一覧は、MaterialShowcaseという公式サイトのコンポーネントで表示されます
- 自分のアプリは、リンク先のGitHubのissueで紹介できます
:::

---

# 関連プロジェクト（Related projects）

Material UIを拡張する、またはMaterial UIの上に作られたツールを選んで集めた一覧です。

MUIの組織とコミュニティの開発者は、Material UIを使う作業を助ける優れたツールを作ってきました。このページでは、その中から特に優れたものを紹介します。

:::message
【この本の注釈】このページの要点
- Material UIを土台にした、ほかの組織やコミュニティのツールの一覧です
- 管理画面のフレームワーク、テーマを作るツール、補助のコンポーネントの順に並んでいます
- 補助のコンポーネントには、画像、チップの入力、電話番号、ワンタイムパスワード、ファイル、色、リッチテキスト、フォーム、通知があります
- 掲載してほしいプロジェクトは、プルリクエストで提案できます
:::

ここに載せるべきだと思うプロジェクトはありますか。気軽にプルリクエストを送ってください。説明文はメンテナーが一緒に書きます。

## サードパーティの管理画面のフレームワーク（Third-party admin frameworks）

- [React-admin](https://github.com/marmelab/react-admin)：REST・GraphQLのAPIの上で、ブラウザで動くデータ駆動のアプリケーションを作るためのフロントエンドのフレームワークです。
- [Refine](https://github.com/refinedev/refine)：ウェブアプリケーションを素早く開発するための、オープンソースでヘッドレスなReactのメタフレームワークです。

## サードパーティのテーマのツール（Third-party theming tools）

- [Material palette generator](https://m2.material.io/inline-tools/color/)：Material Design 2の公式のパレット生成ツールです。

## 補助のコンポーネント（Supplementary components）

### レイアウト（Layout）

- [MUI Treasury Layout](https://mui-treasury.com/layout)：ページ全体のレイアウトを扱うコンポーネントです。

### 画像（Image）

- [mui-image](https://github.com/benmneb/mui-image)：画像の読み込みについてのMaterial Design 2のガイドラインを満たす、唯一のMaterial UIの画像コンポーネントです。

### チップの入力（Chips input）

- [mui-chips-input](https://github.com/viclafouch/mui-chips-input)：Material UIと組み合わせて使うために作られたチップの入力です。

### 電話番号の入力（Phone number input）

- [mui-tel-input](https://github.com/viclafouch/mui-tel-input)：Material UIと組み合わせて使うために作られた電話番号の入力です。[libphonenumber-js](https://www.npmjs.com/package/libphonenumber-js)で作られています。

### ワンタイムパスワードの入力（One-time password input）

- [mui-otp-input](https://github.com/viclafouch/mui-otp-input)：Material UIと組み合わせて使うために作られたワンタイムパスワードの入力です。

### ファイルの入力（File input）

- [mui-file-input](https://github.com/viclafouch/mui-file-input)：Material UIと組み合わせて使うために作られたファイルの入力です。

### 色の入力（Color input）

- [mui-color-input](https://github.com/viclafouch/mui-color-input)：Material UIと組み合わせて使うために作られた色の入力です。[TinyColor](https://tinycolor.vercel.app/)で作られています。

### リッチテキストエディター（Rich text editor）

- [mui-tiptap](https://github.com/sjdemartini/mui-tiptap)：カスタマイズできる、Material UIのスタイルのWYSIWYGのリッチテキストエディターです。[Tiptap](https://tiptap.dev/)で作られています。

### フォーム（Form）

- [react-hook-form-mui](https://github.com/dohomi/react-hook-form-mui)：Material UIと[react-hook-form](https://react-hook-form.com/)を組み合わせたものです。
- [formik-material-ui](https://github.com/stackworx/formik-mui)：Material UIを[formik](https://formik.org/)と一緒に使うためのバインディングです。
- [mui-rff](https://github.com/lookfirst/mui-rff)：Material UIを[React Final Form](https://final-form.org/react)と一緒に使うためのバインディングです。
- [@ui-schema/ds-material](https://www.npmjs.com/package/@ui-schema/ds-material)：Material UIを[UI Schema](https://github.com/ui-schema/ui-schema)と一緒に使うためのバインディングです。JSON Schemaに対応しています。

### 通知（Notification）

- [notistack](https://github.com/iamhosseindhv/notistack)：複数のスナックバーを積み重ねたり、順番に待たせたりして表示します。開いている状態と閉じている状態を扱いやすくするツールです。

# スポンサーと支援者（Sponsors and Backers）

クラウドファンディングを通じて、MUIの組織のオープンソースのプロジェクトの開発を支援できます。

Material UIは、クラウドファンディングで資金を得ているオープンソースのプロジェクトで、制限の緩いMITライセンスで提供されています。スポンサーの支援があると、不具合の修正、ドキュメントの改善、機能の開発がより速く進みます。

:::message
【この本の注釈】このページの要点
- Material UIはクラウドファンディングで資金を得ているオープンソースのプロジェクトで、MITライセンスで提供されています
- スポンサーには、月額の支援額に応じてダイヤモンド・ゴールド・シルバー・ブロンズの区分と、支援者（Backers）があります
- 支援の資金は、オープンソースのソフトウェアの開発・テスト・ドキュメント・リリースに使われます
- Material UIを使うのにスポンサーになる義務はありません
- GitHub・Netlify・BrowserStack・CodeCovが、サービスの提供でプロジェクトを支援しています
:::

## ダイヤモンドスポンサー（Diamond sponsors）

  [![doit](https://mui.com/static/sponsors/doit-square.svg)](https://www.doit.com/flexsave/?utm_source=mui.com&utm_medium=referral&utm_content=backers)

空いている枠：3枠のうち1枠

ダイヤモンドスポンサーは、MUIの組織に月1,500ドル以上の支援を約束した方々です。[区分ごとの特典](#%E3%83%80%E3%82%A4%E3%83%A4%E3%83%A2%E3%83%B3%E3%83%89%EF%BC%88diamond%EF%BC%89)。

## ゴールドスポンサー（Gold sponsors）

[Open Collective](https://opencollective.com/mui-org)または[営利の組織](https://www.patreon.com/oliviertassinari)を通じて

  [![tidelift.com](https://avatars.githubusercontent.com/u/30204434?s=96)](https://tidelift.com/)
  [![dialmycalls.com](https://images.opencollective.com/dialmycalls/f5ae9ab/avatar/96.png)](https://www.dialmycalls.com/?utm_source=mui.com&utm_medium=referral&utm_content=backers)

  [Goread.io](https://goread.io/?utm_source=mui.com&utm_medium=referral&utm_content=backers)
  [Poprey](https://poprey.com/?utm_source=mui.com&utm_medium=referral&utm_content=backers)
  [SocialWick](https://www.socialwick.com/instagram/followers)
  [Follower24](https://www.follower24.de/?utm_source=mui.com&utm_medium=referral&utm_content=backers)
  [Views4You](https://views4you.com/?utm_source=mui.com&utm_medium=referral&utm_content=backers)
  [InstantFamous](https://instant-famous.com/?utm_source=mui.com&utm_medium=referral&utm_content=backers)
  [TokBoostly](https://tokboostly.com/?utm_source=mui.com&utm_medium=referral&utm_content=backers)
  [SocialBoosting](https://www.socialboosting.com/?utm_source=mui.com&utm_medium=referral&utm_content=backers)

ゴールドスポンサーは、MUIの組織に月500ドル以上の支援を約束した方々です。[区分ごとの特典](#%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%EF%BC%88gold%EF%BC%89)。

## シルバースポンサー（Silver sponsors）

[Open Collective](https://opencollective.com/mui-org)を通じて

  ![Silver Sponsors](https://opencollective.com/mui-org/tiers/silver-sponsor.svg?avatarHeight=70&width=600)

シルバースポンサーは、MUIの組織に月250ドルから500ドルの支援を約束した方々です。[区分ごとの特典](#%E3%82%B7%E3%83%AB%E3%83%90%E3%83%BC%EF%BC%88silver%EF%BC%89)。

## ブロンズスポンサー（Bronze sponsors）

[Open Collective](https://opencollective.com/mui-org)を通じて

  ![Bronze Sponsors](https://opencollective.com/mui-org/tiers/bronze-sponsor.svg?avatarHeight=60&width=600)

ブロンズスポンサーは、MUIの組織に月100ドルから250ドルの支援を約束した方々です。[区分ごとの特典](#%E3%83%96%E3%83%AD%E3%83%B3%E3%82%BA%EF%BC%88bronze%EF%BC%89)。

## 支援者（Backers）

[Open Collective](https://opencollective.com/mui-org)を通じて

  ![Backers](https://opencollective.com/mui-org/tiers/backer.svg?avatarHeight=50&width=600)

## よくある質問（FAQ）

### Material UIはなぜ「クラウドファンディングで資金を得ているオープンソースのプロジェクト」なのですか？（Why is Material UI a "crowd-funded open-source project"?）

Material UIがオープンソースなのは、利用者がソフトウェアを使う方法に大きな自由を与え、コミュニティがプロジェクトの進め方に影響を与えて、幅広い用途に合うものにできるようにするためです。これらのオープンソースのライブラリが利用者にとって長く使えるものであり続けるには、適切な方向付けと、財政面での持続性が必要です。

MUIの組織がライブラリの開発を続けられるよう支援する最もよい方法は、スポンサーになることです。クラウドファンディングの資金があると、オープンソースのプロジェクトの改善に直接取り組む時間を最も多く取れ、その成果はあなたとコミュニティのほかの人々が受け取ります。

### スポンサーの資金は何に使われますか？（How is sponsorship money spent?）

スポンサーの資金は、プロジェクトのオープンソースのソフトウェアの開発、テスト、ドキュメント、リリースに使われます。

### Material UIを使うにはスポンサーになる必要がありますか？（Is sponsorship required to use Material UI?）

利用者にMaterial UIへ還元する義務はありませんが、還元することは利用者自身の利益になります。

オープンソースのライブラリは、事業の目標を達成するのに要る作業の量と運用の費用を大きく減らし、利用者の時間とお金を大幅に節約します。こうして節約できた分の一部を還元するよう、組織の皆さんにお勧めしています。還元があるとプロジェクトがより速く進み、皆さんの組織がさらに大きく節約できるようになります。

### Open Collectiveと営利の組織の違いは何ですか？（What's the difference between Open Collective and the for-profit?）

Open Collectiveを通じて寄付された資金は、透明性を保って管理され、MITライセンスのプロジェクトを維持するために使われます。MUIの非営利の組織は、寄付の10%と引き換えに、Open Collectiveの財政面のスポンサー制度（非営利としてホストされる）を受けています。

MUIの営利の組織に送られた資金は、会社の使命を支えるために使われます。

## サービス（Services）

次のサービスが、私たちのオープンソースのプロジェクトをスポンサーとして支えています。

  ![GitHub logo](https://mui.com/static/readme/github-lightmode.svg)

[GitHub](https://github.com/)は、Gitのリポジトリのホストと、貢献のとりまとめに使っています。

  ![Netlify logo](https://mui.com/static/readme/netlify-lightmode.svg)

[Netlify](https://www.netlify.com/)は、ドキュメントの配信に使っています。

  ![BrowserStack logo](https://mui.com/static/readme/browserstack-lightmode.svg)

[BrowserStack](https://www.browserstack.com/)は、実際のブラウザーでのテストに使っています。

![CodeCov logo](https://avatars.githubusercontent.com/u/8226205?s=210)

[CodeCov](https://about.codecov.io/)は、テストのカバレッジの監視に使っています。

## 区分ごとの特典（Tier benefits）

### ダイヤモンド（Diamond）

組織のロゴが、次の場所に目立つように掲載されます。

- すべてのコンテンツのページのサイドバー（月400万セッション以上、ユニークビジター90万人以上）
- [ホームページ](https://mui.com/#sponsors)（月50万ページビュー以上、ユニークビジター15万人以上）
- [README.md](https://github.com/mui/material-ui#sponsors)（月8万ユニークビジター以上）
- [ダイヤモンドスポンサーの一覧](#%E3%83%80%E3%82%A4%E3%83%A4%E3%83%A2%E3%83%B3%E3%83%89%E3%82%B9%E3%83%9D%E3%83%B3%E3%82%B5%E3%83%BC%EF%BC%88diamond-sponsors%EF%BC%89)

この区分に申し込む前に、sponsoring@mui.comに連絡して事前の承認を得てください。

### ゴールド（Gold）

組織のロゴが、次の場所に掲載されます。

- [ホームページ](https://mui.com/#sponsors)（月50万ページビュー以上、ユニークビジター15万人以上）
- [README.md](https://github.com/mui/material-ui#sponsors)（月8万ユニークビジター以上）
- [ゴールドスポンサーの一覧](#%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%E3%82%B9%E3%83%9D%E3%83%B3%E3%82%B5%E3%83%BC%EF%BC%88gold-sponsors%EF%BC%89)

\*バックリンクのスポンサーの場合、ロゴは表示されません。

### シルバー（Silver）

組織のロゴが[シルバースポンサーの一覧](#%E3%82%B7%E3%83%AB%E3%83%90%E3%83%BC%E3%82%B9%E3%83%9D%E3%83%B3%E3%82%B5%E3%83%BC%EF%BC%88silver-sponsors%EF%BC%89)に掲載されます。

### ブロンズ（Bronze）

組織のロゴが[ブロンズスポンサーの一覧](#%E3%83%96%E3%83%AD%E3%83%B3%E3%82%BA%E3%82%B9%E3%83%9D%E3%83%B3%E3%82%B5%E3%83%BC%EF%BC%88bronze-sponsors%EF%BC%89)に掲載されます。

### 支援者（Backers）

支援者になって、オープンソースの開発をさらに支えてください。お礼として、あなたのアバターを[支援者の一覧](#%E6%94%AF%E6%8F%B4%E8%80%85%EF%BC%88backers%EF%BC%89)に載せます。
