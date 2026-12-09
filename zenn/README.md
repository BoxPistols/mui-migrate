# Zennのブック

`rules/`の解説と`zenn/chapters/`の章から、Zennのブック「MUI完全マニュアル」を作ります。価格は0円（無料）、公開の指定は`published: false`（下書き）にしてあります。

## フォルダ

- `zenn/chapters/`：このブックのために書いた章（「この本について」と、インストール・テーマ・レイアウト・部品・Next.jsなどの章）。ここは直接直す。内容はMUI公式のドキュメント（v9.6.0）で確かめ、章の最後に公式のページを並べる
- `zenn/books/mui-complete-manual/`：書き出したブック。直接直さず、`rules/`か`zenn/chapters/`を直してから作り直す
- `scripts/build-zenn.mjs`：章の並びと、解説のどの見出しをどの章に入れるかを決めている

## 作り直す

```bash
npm run zenn:build
```

`npm test`は、書き出したブックが解説と合っているかを確かめます。解説を直したあとに作り直していないと、テストが落ちます。

## Zennに出す

Zennは、連携したGitHubのリポジトリの一番上にある`books/`を読みます。下の階層のフォルダは指定できません。連携できるリポジトリは2つまでで、非公開のリポジトリでも連携できます。

出し方は2つあります。

1. Zennに連携済みのリポジトリへ書き出す。そのリポジトリを手元に置き、次を実行してからコミットする

   ```bash
   node scripts/build-zenn.mjs --out <Zennに連携したリポジトリの場所> --user <Zennのユーザー名>
   ```

2. このリポジトリをZennに連携する。その場合は、`--out .`で一番上の`books/`に書き出してコミットする

`--user`を付けると、章どうしのリンクがZennのURL（`https://zenn.dev/<ユーザー名>/books/mui-complete-manual/viewer/<章>`）になります。付けないと、リンクの代わりに章の名前を書きます。Zennのブックは、章どうしを相対パスで結べないためです。

公開するときは、Zennの画面で公開にするか、`scripts/build-zenn.mjs`が書き出す`config.yaml`の`published`を`true`にします。

手元での確認は、連携するリポジトリで次を実行します（http://localhost:8000 で開きます）。

```bash
npx zenn preview
```

## 公開の前に決めること

- 「mui-migrateで直す」の章には、リポジトリの場所が`<owner>/mui-migrate`と書かれている。リポジトリを公開し、READMEの`<owner>`を置き換えてから作り直す
- 表紙の画像（`cover.png`、幅500px・高さ700px）は入れていない
- 章の題は解説の題をそのまま使っている。ブックとして読んだときに長いものは、`scripts/build-zenn.mjs`の`CHAPTERS`に`title`を足すと変えられる

## 各章が根拠にしているMUI公式のページ

公式のページを順に読み解く連載を書くときの、出発点の一覧です（2026-12-09時点）。左の公式のページを1回ぶんの題材にし、右の章の内容を使えます。

| MUI公式のページ | このブックで扱っている章 |
|---|---|
| [How to customize](https://mui.com/material-ui/customization/how-to-customize/) | sx・styled・テーマの使い分け、1か所だけの調整、ループの中のsx、ループの変数で変わる見た目、テーマのvariants |
| [The sx prop](https://mui.com/system/getting-started/the-sx-prop/) | sx・styled・テーマの使い分け、ループの変数で変わる見た目、余白 |
| [styled()](https://mui.com/system/styled/) | sx・styled・テーマの使い分け、ループの中のsx |
| [Themed components](https://mui.com/material-ui/customization/theme-components/) | sx・styled・テーマの使い分け、ループの変数で変わる見た目、テーマのvariants |
| [MUI System](https://mui.com/system/getting-started/usage/) | ループの中のsx |
| [Typography](https://mui.com/material-ui/react-typography/) | 文字の大きさ |
| [CSS theme variables](https://mui.com/material-ui/customization/css-theme-variables/usage/) | ダークの見た目 |
| [Dark mode](https://mui.com/material-ui/customization/dark-mode/) | ダークの見た目、直書きの色 |
| [Palette](https://mui.com/material-ui/customization/palette/) | 直書きの色 |
| [Default theme viewer](https://mui.com/material-ui/customization/default-theme/) | 直書きの色 |
| [Spacing](https://mui.com/material-ui/customization/spacing/) | 余白 |

公式の文を引くときは、原文と和訳を並べ、出典のURLを付けます。公式のドキュメントの文章をまとめて訳して載せる前に、MUIのリポジトリのライセンスがドキュメントの文章にも及ぶかを確かめてください（このブックは、短い引用と自分たちの説明だけで作っています）。
