# この本の位置づけと指標

本「MUI完全日本語マニュアル」と、道具mui-migrate、付随するStorybookが、だれに何を渡すのか、近いものと何が違うのか、何を見て進み具合を判断するのかをまとめます。2026年12月10日に調べた内容です。調べた出どころは最後に並べています。

## 最終の目標

著者の、技術者としての認知と信頼を上げることです。この本と道具は、そのための活動の1つです。

認知と信頼は、次の出来事で確かめます。

- 著者の名前やアカウントを指定した検索と言及
- 登壇、寄稿、相談の依頼
- MUI公式のリポジトリに出した報告や修正の採用

## だれに何を渡すか

| 読者 | 困っていること | この本が渡すもの |
|---|---|---|
| MUIを仕事で使う、日本語で読むエンジニア | 公式は英語だけで量が多く、どのページに何があるかを探すのに時間がかかる。日本語の記事は入門か、1つの話題だけのものが多い | 公式の全ページの訳と注釈。v9.6.0に合わせてあり、デモは見本とコードで読める |
| 業務システムや管理画面をMUIで作るチームのリード、デザインシステムの担当 | 既定の見た目（影、大きさ、動くラベル）が画面に合わない。直し方がチームでそろわない | MUIリセット（直す理由、得るものと失うもの、テーマの設定）、テーマの全キーの説明、sx・styled・テーマの使い分け |
| Tailwind CSSやshadcn/uiから来た人、MUIを使い続けるか迷っている人 | 書き方の対応が分からない。Material Design 3への対応がどうなるか分からない | Tailwindとの対応、直せることと直せないこと、Material Design 3の経過と見通し |
| AIにコードを書かせている人 | 出てきたコードを受け入れてよいかの基準が無い | 書き方の決まりと、検査して直す道具（mui-migrate） |

## 近いもの

### 公式

| もの | 何をしているか | この本との関係 |
|---|---|---|
| MUI公式ドキュメント（mui.com） | 英語の一次情報 | 訳のもと。v9.6.0のリポジトリのドキュメントは英語のページだけ |
| 公式の翻訳（過去） | Crowdinで日本語を含む翻訳が出ていた時期がある。MUIの公開のメモは、翻訳の量を17万語、1言語あたりの費用を年に2.5万ドル程度と見積もっている | 公式が続けにくかった仕事。この本は訳の構成を機械で検査して、追従の手間を下げている |
| 公式のMCP（`@mui/mcp`） | AIのコーディング支援に、公式のドキュメントを引かせる | 競合ではなく補完。この本と道具は「どう書くか」の決まりを渡す |
| Base UI、Joy UI | 見た目を持たない部品（Base UI）と、Material Designでない見た目（Joy UI）。2026年の公式の記事は、Base UIを注力の対象に挙げている | 「MUIの見た目を変えたい」への公式の答えの1つ。Material UIを使い続ける現場には、テーマで直す方法が要る |

### 既定の見た目を変えるもの

| もの | 何をしているか | この本との違い |
|---|---|---|
| 有料のテーマとキット（Minimalなど、MUI Storeにあるもの） | MUIの上に独自の見た目を重ねた管理画面のひな形 | できあがった見た目を買う形。この本は、既定のどこが何pxで、どの設定で変わるかを説明する |
| mui-treasury | MUIをもとにした部品の集まり。shadcn/uiにならったCLIで部品を足す | 部品を足す形。この本は、テーマだけで既定を直す |
| テーマを作る道具（MUI Theme Creatorなど） | 画面でテーマを作って確かめる | 値を決める道具。この本は、決める理由と失うものを書く |
| 会社の中の決まり（Dockerの拡張機能向けの「MUI best practices」、Unleashの「styledを既定にする」という決定の記録） | 自社の書き方の決まりを公開している | 同じ問題意識。この本は、決まりに加えて検査と自動修正の道具を持つ |

### 不満と解決が集まる場所

- Redditのr/reactjs：どの部品のライブラリーを使うかの話題で、MUIは「見た目が古い」「直しにくい」と言われることと、成熟とドキュメントを評価されることの両方がある。shadcn/uiへ移る話は多いが、Tailwindが前提になることへの不満もある
- Stack OverflowとGitHubのissue：`sx`が遅い理由、ラベルと入力の中身が重なる不具合（値を後から入れたとき）、Material Design 3への対応の要望
- DEV Communityなどの個人の記事：「MUIと戦った」体験と、ほかのライブラリーとの比較。比較の記事には、ほかの製品を売る側が書いたものが多い

### 入力欄のラベル

- Smashing Magazineの「Material Design Text Fields Are Badly Designed」（2021年）、Adam Silverの「The problem with float labels and what to do instead」：浮き上がるラベルの問題と、ラベルを入力欄の外に置く形を勧める記事
- Nielsen Norman Group：浮き上がるラベルは、ラベルをプレースホルダーにする形よりはよいが、場所があるならラベルと補足を入力欄の外に置くのがいちばんよい、という立場
- デジタル庁デザインシステム：ラベル、補足、入力欄、エラーを縦に積む形

### 日本語の記事

ZennとQiitaに、v5の入門、テーマの設定、`styleOverrides`と`ownerState`、DataGridの連載、基幹システム向けにTextFieldを直した例などがあります。1つの話題を扱う記事で、公式の全ページを日本語で通して読めるものと、既定の見た目を直す手順を理由と一緒にまとめたものは、調べた範囲では見つかりませんでした。

## この本の立ち位置

近いものと比べて、次の4つがそろっていることが違いです。

- 公式の全ページを日本語で引ける（訳が原文を省いていないことを機械で検査している）
- 既定の見た目を直す立場を持つ（浮き上がるラベルをやめる、影と大きさを直す）。理由と、得るもの・失うものを書く
- 書き方の決まりを持つ（sxを多用せず、styledとテーマに書く）。この本の見本のコードも同じ決まりで書き、道具で検査する
- 読んだ人がそのまま使える形で渡す（テーマの設定、検査と自動修正の道具、動くStorybook）

## 北極星指標

問題を抱えて来た読者が、章を最後まで読んだ回数（週ごと）を見ます。

- 数え方：検索とほかのサイトから章のページに来た訪問のうち、ページの終わりまで読んだもの
- 理由：リファレンスの価値は、困ったときに見つかり、そこで解決することにあります。いいねや閲覧の総数は、公開の直後に増えて続かないので、主な指標にしません
- 測り方：Zennの統計と、ZennにつなぐGoogle Analytics。つなげる範囲は、Zennの設定の画面で確かめてから決めます

## KPI

目標の値は、公開から4週間の実測を見てから決めます。

| 段階 | 指標 | 測り方 |
|---|---|---|
| 見つかる | 検索からの章ごとの訪問。ねらう語（MUIのラベル、MUIの見た目の直し方、sxとstyledの使い分けなど）で章が出るか | Google Analytics、実際の検索 |
| 読まれる | 章を最後まで読んだ割合、1人が読む章の数、再訪 | Google Analytics |
| 役に立つ | いいね、はてなブックマーク、ほかの記事やSNSからの引用とリンク、誤りの報告と質問の数、道具のリポジトリのスターとクローン（公開後） | Zenn、はてなブックマーク、GitHub |
| 信頼される | MUI公式に出した報告と修正の採用の数、公式の新しいバージョンに訳が追いつくまでの日数、誤りの報告から直すまでの日数 | GitHub、変更の履歴 |
| 目標に近い | Zenn・GitHub・Xのフォロワー、名前を指定した検索と言及、依頼の数 | 各サービス、記録 |

あわせて、下がってはいけないものも見ます。訳の誤りの報告の数と、公式より古いままの章の数です。

## 進め方

本は「引かれる資料」で、本だけでは見つけてもらいにくい形です。入口を別に作ります。

1. 本の中の独自の知見を、1つの話題につき1本の短い記事にしてZennの記事として出し、本の章へつなぐ。候補は、浮き上がるラベルをやめる理由と設定、v9でTypographyの`color="text.secondary"`が効かない件、MUIリセットの全体、Tailwindから来た人向けの対応、Material Design 3の見通し、この本の見本を自分の道具で検査して直した話
2. 調べる中で見つけた公式の誤りを、MUI公式のリポジトリに報告し、直せるものは修正を出す。採用されると、公式の履歴に名前が残る
3. 道具のリポジトリを公開する。READMEは英語と日本語の両方がある
4. 英語でも1〜2本書く（既定の見た目を直すテーマ、ラベルの設定）。MUIの不満と解決の話題は、英語の場所のほうが多い
5. MUIの新しいバージョンに追従したことを、変更の履歴として出す。続いていること自体が信頼になる

## リスク

- 公式の方針が変わる。Material Design 3への対応は、公式の記事で予定が先送りされてきた。対応が入ると、MUIリセットの値は見直しが要る
- MUIを使う現場が減る。新しく作る画面ではshadcn/uiなどを選ぶ話が増えている。この本の読者は、MUIを使い続ける現場と、移行を考えている現場になる
- 訳の追従が重い。公式が翻訳を続けにくかったのと同じ負担がある。機械の検査で減らしているが、無くならない
- 訳と注釈の質。誤りが多いと、目標と逆に働く。公開の前後で、著者が自分で読んで確かめる

## 調べた出どころ

- MUIの翻訳の経過：https://www.github.com/mui-org/material-ui/issues/9511 、https://mui-org.notion.site/Docs-localization-what-s-next-3f370280b58f446fbb5559dfc08fe03e
- 公式のMCP：https://mui.com/material-ui/getting-started/mcp/
- 公式の今後の方針：https://mui.com/blog/2026-and-beyond/ 、https://mui.com/blog/material-ui-2024-updates/ 、https://www.github.com/mui/material-ui/issues/29345
- 既定の見た目を変えるもの：https://docs.minimals.cc/introduction/ 、https://github.com/siriwatknp/mui-treasury 、https://docs.docker.com/extensions/extensions-sdk/design/mui-best-practices/ 、https://docs.getunleash.io/contributing/ADRs/front-end/preferred-styling-method
- sxの速さ：https://www.github.com/ryancogswell/mui-style-benchmarks 、https://www.github.com/mui/material-ui/issues/42164
- ラベル：https://smashingmagazine.com/2021/02/material-design-text-fields 、https://adamsilver.io/articles/float-labels-are-problematic/ 、https://www.nngroup.com/articles/form-design-placeholders/ 、https://www.digital.go.jp/policies/servicedesign/designsystem
- ラベルの重なりの不具合：https://github.com/mui/material-ui/issues/46049
- 不満と比較の話題：https://dev.to/torrin/the-problem-with-react-and-mui-gl2 、https://blog.openreplay.com/developers-switching-shadcn-ui-react/
- 日本語の記事：https://zenn.dev/yumemi_inc/articles/2021-09-26-material-ui-v5 、https://zenn.dev/lincwell_inc/articles/material-ui-react-tips 、https://zenn.dev/longbridge/articles/bba17785710c1a 、https://zenn.dev/sjbworks/articles/ca7dc9ce2af7f6 、https://zenn.dev/nineball/articles/62676fde7b209f 、https://qiita.com/KyotoJin/items/a4c08663a8bc4d34ac7a

検索の要約で読んだものが多く、元のページを全部は読んでいません。本の中で根拠として引くときは、元のページを読んで確かめてから引きます。
