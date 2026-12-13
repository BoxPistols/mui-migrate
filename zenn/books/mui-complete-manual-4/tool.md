---
title: "mui-migrateで直す"
---

:::message
道具mui-migrateのリポジトリは、この章を書いた時点（2026年12月）ではまだ公開していません。この章のコマンドの`<owner>`は、公開したときに実際の場所に書き換えます。それまでは、道具が何を検査してどう直すかを知るための資料として読んでください。
:::

## 道具を入れる

mui-migrateはnpmには公開していません。GitHubのリポジトリから入れます。リポジトリを読める権限が要ります。

Claude Codeのプラグインとして入れるときは、Claude Codeの中で次の2行を実行します。

```
/plugin marketplace add BoxPistols/mui-migrate@plugin
/plugin install mui-migrate@mui-migrate
```

続けて、リポジトリの`docs/CLAUDE.md.append`の数行を、自分のプロジェクトの`CLAUDE.md`に足します。AIがスタイルを書く前に決まりを読むようになります。

CLIだけを使うときは、リポジトリを手元に置きます。

```bash
git clone https://github.com/<owner>/mui-migrate.git
cd mui-migrate
npm ci
```

CLIは、対象のプロジェクトに入っている`typescript`を使ってコードを読みます。対象のプロジェクトで`npm install`が済んでいる必要があります。

自分のプロジェクトの一番上のフォルダで`init`を1回実行すると、設定のファイル（`.claude/mui-migrate/config.json`）ができ、ESLintとコミット前の検査に足す行が、そのまま貼れる形で表示されます。

```bash
node <mui-migrateの場所>/cli/mui-migrate.mjs init
```

表示されたとおりに`eslint.config.js`へ2行を足すと、ESLintが検知し、`eslint --fix`（エディタの保存時の修正でも同じ）が直します。直すのは、同じ見た目のまま移せるものだけです。ループの中の`sx`は`styled`の部品になり、設定の`tokens`に対応を書いた色と余白はテーマの値になります。ループの変数を参照する`sx`のように人が決める箇所は、直さずに知らせます。

## 実行する

自分のプロジェクトの一番上のフォルダ（`package.json`のある場所）で実行します。`<mui-migrateの場所>`は、上でcloneしたフォルダです。

まず一覧を出します。ファイルは変わりません。

```bash
node <mui-migrateの場所>/cli/mui-migrate.mjs audit src
```

一覧で`HIGH`の付いたファイルを1つ選び、書き換えの差分を見ます。これもファイルは変わりません。

```bash
node <mui-migrateの場所>/cli/mui-migrate.mjs convert src/components/TaskList.tsx
```

差分を読んで問題が無ければ、`--write`を付けて書き換えます。1つのファイルを書き換えたら、画面で見た目を確かめてからコミットし、次のファイルに進みます。機能の変更と同じコミットに混ぜないでください。

```bash
node <mui-migrateの場所>/cli/mui-migrate.mjs convert src/components/TaskList.tsx --write
```

自分の変更した行だけを検査するときは`check`を使います。問題が無ければ何も出ません。

```bash
node <mui-migrateの場所>/cli/mui-migrate.mjs check
```

## 出力の読み方

`audit`は、`sx`の場所を優先度の順に表にします。同梱の見本に実行すると、先頭は次のようになります。

```
sx: 22 か所（3 ファイル） HIGH 9 / MEDIUM 6 / LOW 7
直書きの色 7 / 直書きの長さ 9
```

続けて、次の表が出ます。端末には`|`で区切った文字として出ます。

| 優先度 | 場所 | 要素 | ループ | キー数 | 直書き |
|---|---|---|---|---|---|
| HIGH | sandbox/src/components/TaskList.tsx:13 | ListItem | 1 | 5 | 1 |
| MEDIUM | sandbox/src/components/StatusPanel.tsx:6 | Paper | 0 | 3 | 1 |
| LOW | sandbox/src/components/TaskList.tsx:7 | Box | 0 | 4 | 0 |

- 優先度：`HIGH`はループの中の`sx`で、`styled`にする対象です。`MEDIUM`はループの外で、直書きの値があるか、指定が5つ以上あるものです。`LOW`はそのままでよいことが多いものです
- 場所：ファイルと行の番号です
- ループ：`.map()`の何重目の中にあるかです。0はループの外です
- キー数：`sx`に書かれた指定（`p`、`color`など）の数です
- 直書き：テーマの値を使っていない色や長さの数です

`convert`は、変換前と変換後を`-`と`+`の行で並べ、最後にまとめと解説の場所を出します。

```
TaskList.tsx: styledにした2か所、sxのまま直した1か所（ドライラン。書き込むには --write）
  sxのまま8行目 <Typography>: typography: 'h6' → variant="h6"
  残した24行目 <Chip>: 変数 t を参照しています（props で受け取る形に直す必要があります）
  解説: ループの中のsxは、名前の付いたstyledの部品にする（…/rules/loop-sx-to-styled.md）  公式: https://mui.com/…
```

- 「styledにした」：ループの中の`sx`を、ファイルの末尾に作った`styled`の部品に移した数です。部品の名前（`TaskListListItem`など）は機械的に付くので、役割の名前に変えてください
- 「sxのまま直した」：`sx`は残し、値だけをテーマの書き方に直した箇所です
- 「残した」：自動では直せないので、人が決める箇所です。理由が1行で付きます。理由が「変数 … を参照しています」の箇所は、`convert`に`--props`を付けると移せるものがあります（条件で切り替わる値はpropsと`variants`に、文字列の値はCSS変数に移します）。移せる形と移せない形は、「ループの変数で変わる見た目は、propsかCSS変数で渡す」の章にあります
- 「解説」：その直しに当たるページの場所と、根拠にしたMUI公式のページです

## 見た目が変わっていないか確かめる

自分のプロジェクトでは、書き換えたファイルを使っている画面を開き、ライトとダークの両方で、変換前と同じに見えるかを確かめます。マウスを載せたときの色（`&:hover`）も見ます。

同梱の見本で、変換の手順ごとに見た目が変わらないことを確かめる画面もあります。mui-migrateのフォルダで次を実行し、http://localhost:5180/#process を開きます。

```bash
cd visual-test
npm ci
npx playwright install chromium
npm run compare
npm run dev
```

`npm run compare`は、見本を手順ごとにライト・ダーク、幅375pxと1280px、通常とマウスを載せた状態で撮り、1つ前の手順と画素単位で比べます。画面の上部の「直すつもりのない見た目の変化」が0件なら、意図しない変化はありません。直すつもりで変えた手順（ダークの色を直したときなど）は、変換前と変換後を並べて表示します。

## AIへの頼み方

プラグインを入れているときは、次のように頼めます。

- 自分の変更した行だけを直してもらう：`/mui-migrate:sx-fix`
- 既存のファイルを1つずつ移してもらう：`/mui-migrate:sx-migrate 1`（数は一度に移すファイルの数）。進み具合は`/mui-migrate:sx-migrate status`で見られます
- 直した理由を聞く：「このsxをstyledにしたのはなぜ？」「このコードの何が問題？」と聞くと、`sx-explain`のスキルが解説を読んで答えます

プラグインを入れていないときは、解説のファイルを読むよう指示してから頼みます。

```
mui-migrateのrules/start.mdの「使い分けの表」と、当たるrules/*.mdを読んでから、
src/components/TaskList.tsxのsxを直してください。
ループの中のsxはstyledに、1か所だけのsxはsxのまま残し、色と余白はテーマの値にしてください。
直した箇所ごとに、どの解説に当たるかと、MUI公式のURLを添えてください。
自動で決められない箇所（色をどのテーマの色にするかなど）は直さずに一覧にしてください。
```

AIの答えを受け取ったら、差分の行数が想定より多くないか（頼んでいない箇所まで変えていないか）と、ライトとダークで見た目が変わっていないかを確かめます。
