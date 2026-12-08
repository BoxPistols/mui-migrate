# mui-migrate

[English](README.md) | [日本語](README.ja.md)

MUI の `sx` で書かれたスタイルを、`styled` コンポーネントとテーマの値へ移すためのツール群です。Claude Code プラグイン、ESLint プラグイン、CLI、GitHub Action、ブラウザで動く変換ツールがあり、すべて同じ変換エンジンを使います。

sx をインラインで書く開発者が多く、`styled` にまだ慣れていないチームを想定しています。新しく書くコードは最初から正しい形で書き、チェックは変更した行だけにかけ、既存のコードは頼まれたときにファイル単位で移します。

npm レジストリには公開しません。配布はすべてこの GitHub リポジトリから行います。

> **状態: v0.1（初期版）** エンジン、CLI、ESLint ルール、フック、プラグインの定義はテスト済みです。Skills と Agents は、実際の Claude Code のセッションではまだ動かしていません。詳しくは [docs/status.md](docs/status.md) を見てください。

## 目次

- [できること](#できること)
- [まず試す](#まず試す)
- [Claude Code プラグイン](#claude-code-プラグイン)
- [CLI](#cli)
- [ESLint プラグイン](#eslint-プラグイン)
- [GitHub Action](#github-action)
- [Web の変換ツール](#web-の変換ツール)
- [設定](#設定)
- [解説とQ&A](#解説とqa)
- [変換の規則](#変換の規則)
- [制約](#制約)
- [開発](#開発)
- [このリポジトリを公開する手順](#このリポジトリを公開する手順)

## できること

| 問題 | mui-migrate がすること |
|---|---|
| `.map()` の中の要素に付いた `sx` が、件数ぶんスタイルを計算し直す | 検知し（ESLint の `no-loop-sx`）、`styled` コンポーネントに変換する |
| 色や長さの直書き（`'#333'`、`'13px'`）がテーマやダークモードに追従しない | 検知し（`no-raw-sx-values`）、`theme.vars.palette.*` や `theme.spacing()` への置き換えを案内する |
| 手で `sx` を移すと見た目が変わる（`mt: 2` は 2px ではなく 16px） | MUI と同じ解釈で値を変換する（spacing、palette のパス、割合、`borderRadius`、レスポンシブ指定） |
| 機能の変更とリファクタが混ざり、レビューできない | 変更した行だけを検査する。大きな移行はファイル単位で、別のコミットに分けて行う |

書き換えは常にドライランが既定です。CLI は `--write` を付けたときだけ書き込み、Web の変換ツールはファイルに触れません。

## まず試す

自分のプロジェクトを触らずに、同梱の見本コードで試せます。

```bash
git clone https://github.com/<owner>/mui-migrate.git
cd mui-migrate
npm ci
npm run sandbox:audit     # sandbox/src の sx を優先度付きで一覧にする
npm run sandbox:dry-run   # 変換を差分で表示する（ファイルは変えない）
npm run sandbox:lint      # 見本に ESLint ルールをかける
```

同じ見本で Claude Code プラグインも試せます。

```bash
cd sandbox
claude --plugin-dir ..
```

```
/mui-migrate:sx-mode
/mui-migrate:sx-fix
/mui-migrate:sx-migrate status
```

## Claude Code プラグイン

### 導入

```
/plugin marketplace add <owner>/mui-migrate
/plugin install mui-migrate@mui-migrate
```

更新は `/plugin update` です。コマンドにはすべて `/mui-migrate:<名前>` の名前空間が付きます。

[docs/CLAUDE.md.append](docs/CLAUDE.md.append) の数行を、プロジェクトの `CLAUDE.md` にも足してください。

### 含まれるもの

| 種類 | 名前 | 役割 |
|---|---|---|
| Skill（自動） | `mui-styling` | 新しくスタイルを書くときの決まり。`sx` でよい場合と `styled` にする場合 |
| Skill（自動） | `sx-to-styled` | `sx` を `styled` に移すときの変換表 |
| Skill（自動） | `theme-token-mapping` | 直書きの値をテーマの値に置き換える（ダークモードを含む） |
| Skill（自動） | `sx-explain` | 直した理由を、解説（`rules/`）とMUI公式のページを引いて説明する |
| Skill（自動） | `jev-sx-triage` | 直書きの色の一括仕分け（キーがあれば Jev、無ければ Claude） |
| コマンド | `/mui-migrate:sx-fix [--staged]` | 変更した行の問題だけを直す |
| コマンド | `/mui-migrate:sx-migrate [件数 \| ファイル \| status]` | 既存コードのファイル単位の移行と、進み具合の記録 |
| コマンド | `/mui-migrate:sx-mode [モード] [shared]` | チェックのモードを表示・変更する |
| Agent | `sx-refactorer` | 移行中に1ファイルを変換する |
| Agent | `sx-change-reviewer` | 差分から変換ミスを探す（編集しない） |
| Hook | `SessionStart` | 今のモードと Jev キーの有無を Claude に伝える |
| Hook | `PostToolUse`（Edit/Write） | 編集したファイルの変更行だけを検査する。指摘には当たる解説とMUI公式のURLを添える |

### モード

チェックの強さを決めます。`/mui-migrate:sx-mode` で変更します。

| モード | Claude が編集したとき | コミット時・CI | 使う時期 |
|---|---|---|---|
| `off` | 何もしない | 何もしない | 一時的に止めたいとき |
| `warn` | 変更行の問題を知らせる（直さない） | 知らせる（止めない） | 導入直後、リリース前 |
| `new`（既定） | 変更行の問題を Claude に差し戻して直させる | 変更行に問題があれば止める | 普段 |
| `touched` | `new` に加え、同じファイルの既存のループ内 `sx` を別コミットで直す提案をする | `new` と同じ | 少しずつ移行したい時期 |

どのモードでも、既存のコードをまとめて変換することはありません。それは `/mui-migrate:sx-migrate` で行います。

### 既存コードの移行

`/mui-migrate:sx-migrate` は、ファイルごとの進み具合を `.claude/mui-migrate/migration.json` に記録します（コミットしてチームで共有します）。

| 状態 | 意味 |
|---|---|
| （記録なし） | 未検査 |
| `detected`（検知済み） | 件数と優先度が分かっている |
| `converted`（変換済み・未確認） | 書き換えたが、見た目の確認がまだ |
| `verified`（確認済み） | light / dark で見た目の差分が無い |
| `excluded`（除外） | `sx` のまま残す（理由が必須） |

ループ内の `sx` が残っているファイルは確認済みにできません。確認済みのファイルに新しいループ内の `sx` が見つかると、次の同期で検知済みに戻ります。

## CLI

プロジェクトのルートで実行します。プロジェクトの `typescript` を使います。対応するのは`typescript`の5系と6系です。7系（Goで書き直されたもの）はコードを読むためのAPIを持たないので、そのときはmui-migrateに同梱の`typescript`で読み、その旨を表示します。

```bash
node <mui-migrate の場所>/cli/mui-migrate.mjs <コマンド>
```

| コマンド | 内容 |
|---|---|
| `audit [dir] [--json]` | すべての `sx` を優先度付き（HIGH = ループ内）で一覧にし、直書きの数を数える |
| `convert <file...>` | 変換を差分で表示する。書き込まない |
| `convert <file...> --write` | ファイルを書き換え、プロジェクトに Prettier があれば整形する |
| `check` | コミットしていない変更行だけを検査する |
| `check --staged` | ステージした行だけを検査する（pre-commit 用） |
| `check --range origin/main` | 基準のコミットからの変更行を検査する（CI 用） |

`convert`は、既定ではループ内の`sx`だけを`styled`にし、ほかの`sx`は`sx`のまま値を直します（`typography`の上書きを`variant`に、`palette.mode`の分岐を`theme.applyStyles`に、`#fff`などを`common.white`に）。`convert`のオプション: `--all`（ループの外の`sx`も`styled`にする）、`--no-vars`（`theme.vars.palette`ではなく`theme.palette`を使う）、`--after-imports`（定義をファイル末尾ではなくimportの直後に置く）、`--no-format`（Prettierを使わない）。

例: husky でコミット前チェックを足す

```bash
# .husky/pre-commit
node <mui-migrate の場所>/cli/mui-migrate.mjs check --staged
```

## ESLint プラグイン

GitHub の Release に tarball として添付します。npm レジストリにはありません。

```json
{
  "devDependencies": {
    "eslint-plugin-mui-migrate": "https://github.com/<owner>/mui-migrate/releases/download/v0.1.0/eslint-plugin-mui-migrate-0.1.0.tgz"
  }
}
```

```js
// eslint.config.js
import muiMigrate from "eslint-plugin-mui-migrate";

export default [
  { files: ["src/**/*.tsx"], ...muiMigrate.configs.recommended },
];
```

lockfile に tarball の integrity が記録されるので、ファイルが改ざんされれば検知できます。更新は URL の版を上げるだけです。

| ルール | 既定 | 検知するもの |
|---|---|---|
| `mui-migrate/no-loop-sx` | error | `.map()` / `.flatMap()` の中で描画される要素の `sx` |
| `mui-migrate/no-raw-sx-values` | warn | `sx` の中の直書きの色（`#hex`、`rgb()`、`hsl()`）と長さ（`px`、`rem`、`em`） |

ESLint は検知だけを行います。変換は CLI か Claude Code プラグインが行います。定義の追加、タグ名の変更、import の調整を同時に行い、名前も決める必要があるためです。

## GitHub Action

プルリクエストで変更した行だけを検査します。既存のコードでビルドが落ちることはありません。

```yaml
on: pull_request
jobs:
  sx:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - uses: <owner>/mui-migrate/actions/check@v0.1.0
        with: { base: ${{ github.base_ref }} }
```

Action は tag か commit SHA で固定してください。

## Web の変換ツール

貼り付けたコードを変換し、結果と差分を並べて表示する1ページのツールです。https://mui-migrate.netlify.app/converter/ で公開しています。手元では `npm run web:build` で作れます。

- どの `sx` を変換するかを選び、生成されるコンポーネントの名前を変え、コードと差分の表示を切り替えられます
- 各 `sx` に「変換できる」「注意あり」「手作業か AI」の区分と理由を表示します
- Claude の中で開くと AI 機能が使えます。名前の提案、規則で変換できない `sx`（props に依存する値など）の変換案、差分の確認です

画面は今のところ日本語だけです。

## 設定

次の順で読みます（上が優先）。

1. 環境変数 `SX_MIGRATION_MODE`（CI 用）
2. `.claude/mui-migrate/config.local.json` — 個人用。`.gitignore` に入れる
3. `.claude/mui-migrate/config.json` — チーム共通
4. 既定値

```json
{
  "mode": "new",
  "srcDir": "src",
  "lintCommand": "npx --no eslint --no-warn-ignored --format json",
  "lintRules": ["mui-migrate/", "no-raw-values", "no-restyle"],
  "vrtCommand": ""
}
```

| キー | 内容 |
|---|---|
| `mode` | `off` / `warn` / `new` / `touched` |
| `srcDir` | `audit` と `/mui-migrate:sx-migrate` が調べるディレクトリ |
| `lintCommand` | ESLint の JSON 出力を返すコマンド。末尾にファイルのパスが付く。`npx --no` は自動ダウンロードを止める指定 |
| `lintRules` | 違反として扱うルール ID（部分一致）。空配列ならすべてのルール |
| `vrtCommand` | 見た目の差分テストのコマンド（例: `npx test-storybook`）。空なら移行は「変換済み・未確認」で止まる |

`lintCommand` は書かれたとおりに実行されます。信頼できるリポジトリでだけ使ってください。

### Jev（任意）

大量の直書きの色を [Jev](https://typesafe.ai) で一括仕分けしたいときは、自分のキーを `.claude/settings.local.json`（コミットしない）に置きます。

```json
{ "env": { "TYPESAFE_API_KEY": "自分のキー" } }
```

キーが無ければ、同じ基準で Claude が判定します。プラグインを使うのにキーは要りません。

## 解説とQ&A

`rules/`に、mui-migrateが直す・指摘する書き方ごとの解説があります。1つのファイルに「何が問題か」「どう直すか」「アンチパターン」「正解例」「確かめ方」と、根拠にしたMUI公式のページを書いています。`rules/qa.md`は、よく出る疑問への答えです。初めて使うときは`rules/start.md`（入れ方、実行のしかた、出力の読み方、AIへの頼み方、使い分けの表）から読んでください。

同じ解説を3か所から引きます。

- CLIの`convert`と、Hookの指摘: 当たる解説の場所と、MUI公式のURLを1行ずつ添える
- Claude Codeの`sx-explain`スキル: 「なぜ直したのか」と聞かれたときに、解説を読んで、ユーザーのコードに当てはめて説明する
- 検査の画面（`visual-test`で`nr dev`、http://localhost:5180/ ）: 変換の手順ごとに「なぜ直すか」を出し、「解説とQ&A」と「速さの測定」のページも持つ

解説を直すときは`rules/`だけを直し、`npm test`で見出しの形と結びつきを確かめます。

## 変換の規則

`sx` の値は CSS そのものではなく、MUI が解釈してから CSS になります。変換も同じ解釈を使います。

| `sx` | `styled` |
|---|---|
| `mt: 2`、`p: 1.5`、`gap: 1` | `theme.spacing(2)`（2px ではない） |
| `mx: 2` / `py: 1` | 左右・上下の2つに分ける |
| `bgcolor` | `backgroundColor` |
| `color: 'text.secondary'` | `theme.vars.palette.text.secondary` |
| `width: 1`、`width: 0.5` | `'100%'`、`'50%'` |
| `maxWidth: 'md'` | `theme.breakpoints.values.md` |
| `borderRadius: 2` | `theme.shape.borderRadius`が数値なら`* 2`、文字列なら`calc(… * 2)`（`borderRadius: 1`は`theme.shape.borderRadius`のまま） |
| `border: 1` | `'1px solid'` |
| `boxShadow: 3` / `zIndex: 'modal'` | `theme.shadows[3]` / `theme.zIndex.modal` |
| `typography: 'body2'` | `...theme.typography.body2` |
| `{ xs: 1, md: 2 }` / `[1, 2]` | 基本値 + `[theme.breakpoints.up('md')]` |
| `'&:hover': { ... }` | 入れ子のまま移し、中の値も変換する |
| `(t) => ({ ... })` | `styled` の関数になり、`t` は `theme` に置き換わる |
| `<Box component="section" sx>` | `styled('section')` |

`sx` の中のコメントは残ります。規則の全体は [skills/sx-to-styled/SKILL.md](skills/sx-to-styled/SKILL.md) にあります。

次の `sx` は変換せず、理由を表示します: コンポーネント内の変数や props を参照する `sx`、配列や条件で切り替える `sx`、外から渡される `sx`、HTML 要素に付いた `sx`。これらは Web の変換ツールの AI 機能か `/mui-migrate:sx-fix` で直します。

## 制約

- 既定の名前は機械的です（`TaskListListItem`）。Web の変換ツールの名前の提案を使うか、名前を変えてください
- 直書きの色は知らせるだけで、トークンには置き換えません。どのトークンが合うかはテーマによって変わるためです
- 直書きの検知は文字列リテラルだけです。三項演算子やテンプレート文字列の中は拾いません
- `{` の直後に書いたコメント（`'&:hover': { // …` など）は消えます
- MUI の公式 codemod があるもの（非推奨 props、システム props、Grid の移行）は作り直しません。[docs/action-catalog.md](docs/action-catalog.md) を見てください
- CLI、フック、Web の画面のメッセージは日本語です。Claude はあなたの言語で報告します

## 開発

```bash
npm ci
npm test                  # エンジンの fixture、scripts、ESLint ルール
npm run validate:plugin   # claude plugin validate（Claude Code の CLI が必要）
npm run web:build
```

テストケースを足すときは、`engine/test/fixtures/` に `名前.input.tsx` を置き、`npm run test:update` で `名前.expected.tsx` を作ります。コミットする前に、作られたファイルの中身を確認してください。

```
.claude-plugin/   plugin.json と marketplace.json（このリポジトリ自体がプラグイン）
skills/ agents/ hooks/   Claude Code の部品
engine/           変換エンジン（依存は typescript だけ）と fixture
cli/              CLI の入口
scripts/          変更行の検査、移行の状態、モード切替、Jev の仕分け
eslint-plugin/    ESLint ルールとテスト
actions/check/    プルリクエスト用の composite action
web/              Web の変換ツール（build 時にエンジンを組み込む）
sandbox/          安全に試すための見本コード
docs/             状態、対応の一覧、CLAUDE.md に足す数行
```

## このリポジトリを公開する手順

1. GitHub に空のリポジトリ `mui-migrate` を作る
2. `.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json`、`LICENSE` の `TBD` と、README の `<owner>` を自分の GitHub アカウント名に置き換える
3. push する

   ```bash
   git remote add origin git@github.com:<owner>/mui-migrate.git
   git push -u origin main
   ```

4. tagをpushしてリリースする。ESLintプラグインのtarballがReleaseに付きます

   ```bash
   git tag v0.1.0
   git push origin v0.1.0
   ```

5. 比較の画面とWebの変換ツールはNetlifyに手元から配置します。検査と測定の結果が手元にしか無いため、Netlify側ではビルドしません。`visual-test`で`npm run compare`と`npm run bench`を実行してから、次を実行します

   ```bash
   npm run site:build
   netlify deploy --no-build --prod --dir dist/site
   ```

## ライセンス

MIT
