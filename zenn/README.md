# Zennの本

MUI公式のドキュメント（Material UI v9.6.0、MITライセンス）の全ページの訳と注釈、テーマの全キーの説明、`rules/`の解説から、Zennの本「MUI完全日本語マニュアル」を作ります。価格は0円（無料）、公開の指定は`published: false`（下書き）にしてあります。

## 4冊に分けている理由

Zennの本には次の上限があり、1つでも超えるとその回の取り込みの全体が止まります。訳の本文だけで約260万字あるので、1冊には収まりません。

- 1冊は100章まで
- 章の本文は50,000字まで
- 章のファイルは200KBまで

本は次の4冊です。並びと中身は`scripts/build-zenn.mjs`の`BOOKS`が決めています。

| 本のslug | 中身 |
|---|---|
| `mui-complete-manual` | 早わかり、入門、カスタマイズ、ガイド、連携、実験的なAPI、移行 |
| `mui-complete-manual-2` | 部品：入力とデータの表示 |
| `mui-complete-manual-3` | 部品：フィードバック、ナビゲーション、レイアウト、ユーティリティ |
| `mui-complete-manual-4` | MUIリセット、実践（独自の色・部品・バリアント）、Material Design 3との関係、テーマの全キーと索引、見た目を書く場所（sx・styled・テーマ） |

長い章は`scripts/zenn-split.mjs`が見出しと段落の切れ目で分け、題に「（2/5）」と最初の見出しを付けます。「この本について」と「ライセンス」の章は4冊すべての先頭に入ります。

## フォルダ

- `zenn/chapters/`：この本のために書いた章（「この本について」「ライセンス」、早わかりの章）。ここは直接直す
- `zenn/reference/ja/`：公式ドキュメントの訳と注釈。決まりは`zenn/reference/README.md`
- `zenn/reference/images/`：デモの画面の画像。`zenn/embed/scripts/shoot.mjs`が撮る。Zenn用に書き出すときに、書き出し先の`images/mui-complete-manual/`へ写す。見本を`html-embed`で章に埋め込むと、1章50,000字の上限で同じ部品の章がいくつにも分かれるので、画像で載せる（同じ章は3つまで。`npm test`が検査する）
- `zenn/embed/scripts/convert-check.mjs`：公式のデモの`sx`をすべて`styled`に変換し、変換の前後で型・画面・計算後のスタイルが変わらないかを確かめる（`cd zenn/embed && npm run convert-check`）。engineの変換を変えたら実行する。Chromiumを使い、すべてのデモで15分ほどかかる。CIでは動かしていない
- `zenn/reference/embeds/`：以前の見本（Zennの`html-embed`に入れるHTMLとCSS）。いまの本には使っていない
- `zenn/theme/chapters/`：テーマのキーの章（`key-*`）と、テーマで見た目を直す手順の章（`reset-*`、`practice-*`、`md3-*`）、手を動かすチュートリアルの章（`reset-tutorial`、`sx-tutorial`）。決まりは`zenn/theme/README.md`
- `zenn/cover/cover.html`：表紙。`?v=1`〜`?v=4`で冊ごとに描き分け、幅1000px・高さ1400pxで撮った画像を`cover-1.png`〜`cover-4.png`に置く
- `zenn/books/<本のslug>/`：書き出した本。直接直さず、もとを直してから作り直す
- `scripts/build-zenn.mjs`：本の並び、章の分割、章どうしのリンク、書き出し

## 作り直す

```bash
npm run zenn:build
```

`npm test`は、書き出した本がもとと合っているか、どの章もZennの上限に収まっているか、既定のテーマのキーにすべて見出しがあるかを確かめます。もとを直したあとに作り直していないと、テストが落ちます。

## Zennに出す

Zennは、連携したGitHubのリポジトリの一番上にある`books/`を読みます。下の階層のフォルダは指定できません。Zennに連携済みのリポジトリを手元に置き、次を実行してからコミットします。

```bash
node scripts/build-zenn.mjs --out <Zennに連携したリポジトリの場所> --user <Zennのユーザー名>
```

`--user`を付けると、章どうしのリンクがZennのURL（`https://zenn.dev/<ユーザー名>/books/<本のslug>/viewer/<章>`）になり、本をまたぐリンクもつながります。付けないと、リンクの代わりに章の名前を書きます。Zennの本は、章どうしを相対パスで結べないためです。

公開するときは、Zennの画面で公開にするか、`scripts/build-zenn.mjs`が書き出す`config.yaml`の`published`を`true`にします。

書き出すときに`--publish 4`のように冊の番号（か本のslug）を付けると、その冊だけを公開の状態で書き出します。カンマで区切ると複数、番号を付けなければ全部です。書き出し先で公開済みの冊は、`--publish`を付けなくても公開のまま残ります。下書きへ戻すときは、連携するリポジトリの`config.yaml`を直します。

連携するリポジトリが文章の検査（`npm run check:writing`など）を持っているときは、章を足したり直したりしたPRを出す前に、書き出した章を同じ検査にかけます。このリポジトリの`npm test`は文章の言い回しを検査しないので、連携するリポジトリのCIで初めて指摘が出ることがあります。

手元での確認は、連携するリポジトリで次を実行します（http://localhost:8000 で開きます）。

```bash
npx zenn preview
```

## 公開の前に決めること

- 「mui-migrateで直す」の章には、リポジトリの場所が`<owner>/mui-migrate`と書かれている。リポジトリを公開し、READMEの`<owner>`を置き換えてから作り直す
- 取り込みの結果（https://zenn.dev/dashboard/deploys ）と、見本が本の画面でどう出るかは、Zennの画面で確かめる。手元の検査では、Zennの上限の数え方と同じかどうかまでは確かめられない
