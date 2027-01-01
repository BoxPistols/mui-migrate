# mui-migrate

[English](README.md) | [日本語](README.ja.md)

- 変換の過程と速さの測定: https://mui-migrate.netlify.app/
- ブラウザで動く変換ツール: https://mui-migrate.netlify.app/converter/
- 解説の本「MUI完全日本語マニュアル」（Zenn）: https://zenn.dev/ait?tab=books

MUI の `sx` で書かれたスタイルを、`styled` コンポーネントとテーマの値へ移すためのツール群です。Claude Code プラグイン、ESLint プラグイン、CLI、GitHub Action、ブラウザで動く変換ツールがあり、すべて同じ変換エンジンを使います。

sx をインラインで書く開発者が多く、`styled` にまだ慣れていないチームを想定しています。新しく書くコードは最初から正しい形で書き、チェックは変更した行だけにかけ、既存のコードは頼まれたときにファイル単位で移します。

npm レジストリには公開しません。配布はすべてこの GitHub リポジトリから行います。

> **状態: v0.4（初期のバージョン）** エンジン、CLI、ESLintのルール（`--fix`を含む）、フック、プラグインの定義はテスト済みです。`eslint --fix`、フック、`/mui-migrate:sx-fix`は、実際のMUIのリポジトリで動かして確かめました。marketplaceからの導入と、公開されているNext.jsのダッシュボードでの変換も確かめました。詳しくは [docs/status.md](docs/status.md) を見てください。

## 目次

- [できること](#できること)
- [最初にやること：既定の見た目を直す](#最初にやること既定の見た目を直す)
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
- [リリースとデプロイ](#リリースとデプロイ)

## できること

| 問題 | mui-migrate がすること |
|---|---|
| `.map()` の中の要素に付いた `sx` が、件数ぶんスタイルを計算し直す | 検知し（ESLint の `no-loop-sx`）、`styled` コンポーネントに変換する |
| 色や長さの直書き（`'#333'`、`'13px'`）がテーマやダークモードに追従しない | 検知し（`no-raw-sx-values`）、設定の`tokens`に対応があるものはテーマの値に置き換え、残りは置き換え方を案内する |
| 手で `sx` を移すと見た目が変わる（`mt: 2` は 2px ではなく 16px） | MUI と同じ解釈で値を変換する（spacing、palette のパス、割合、`borderRadius`、レスポンシブ指定） |
| 機能の変更とリファクタが混ざり、レビューできない | 変更した行だけを検査する。大きな移行はファイル単位で、別のコミットに分けて行う |

書き換えは常にドライランが既定です。CLI は `--write` を付けたときだけ書き込み、Web の変換ツールはファイルに触れません。

## 最初にやること：既定の見た目を直す

`sx`を移す前に、部品をどう見せたいかを決めます。MUIの既定の見た目はMaterial Design 2がもとで、影を重ね、ボタンの文字は大文字、操作の部品の高さは36〜56px、入力欄のラベルは枠の中から浮き上がり、押すと波紋が広がります。情報の多い画面では、これを部品ごとに`sx`で上書きしがちで、それが`sx`の直書きが増えるもとになります。

`modernize`は、アプリ全体の既定の見た目を変えるテーマのファイルを1つ作ります。部品ごとの上書きが要らなくなります。画面のコード（JSX）は書き換えません。

```bash
npx github:BoxPistols/mui-migrate modernize --list                      # レシピの一覧
npx github:BoxPistols/mui-migrate modernize                             # テーマのファイルの中身を表示する（書き込まない）
npx github:BoxPistols/mui-migrate modernize --out src/theme/modern.ts   # ファイルに書く
```

```ts
import { createModernTheme } from './theme/modern';

// 自分の色やフォントを渡すと、その上に見た目の設定を重ねたテーマを返す
const theme = createModernTheme({ palette: { primary: { main: '#3346D3' } } });
```

| レシピ | 変わること |
|---|---|
| `label` | 入力欄のラベルを枠の外の上に置き、動かさない。必ず入る |
| `flat` | 影を輪郭に替える |
| `ripple` | リップルを止め、フォーカスの輪郭を出す |
| `compact` | 操作の部品、表、リストを1段階小さくし、ボタンと入力欄の高さを32pxにそろえる |
| `corners` | 角の丸みを4pxにし、部品の間でそろえる |
| `text` | ボタンの文字を大文字にしない。ツールチップの文字を12pxにする |
| `spacing` | 既定の余白の偏りを直す |
| `motion` | 動きを短くし、OSの「動きを減らす」設定に従う |
| `color` | 上のバーの塗りをやめ、色の付いたChipを淡い地と濃い文字にする |

`--recipes flat,compact`のように1つずつ足し、そのたびに画面を確かめます。動くラベルを止めることがこのリセットの前提なので、`label`は`--recipes`に書かなくても入ります。`--density enhance`は`unstable_enhanceDensity`（MUI 9.6以降）を使い、`--radius 6`は角の丸みを変えます（`--radius theme`なら元のテーマの値のまま）。フォーカスの輪郭と動きを減らす設定は、入っているMUIのバージョンで使える書き方で出力します。`@mui/x-date-pickers`（`-pro`も可）のv8以降が入っていれば、日付の欄にも同じラベルの位置と32pxの高さの設定を足します。

テーマで見た目が決まったら、既定の見た目を打ち消すためだけに書かれていた`sx`を、このあとの道具で減らしていきます。手順のくわしい説明は、Zennの本「MUI完全日本語マニュアル（4）」の「MUIリセット」の章にあります。

## まず試す

何も入れずに、自分のプロジェクトで試せます。コードは書き換えません。

```bash
npx github:BoxPistols/mui-migrate audit src              # sxを優先度つきで一覧にする
npx github:BoxPistols/mui-migrate convert src/List.tsx   # 変換を差分で表示する
```

ふだん使うときは、プロジェクトに入れます。CLIとESLintプラグインが1つのパッケージに入っています。

```bash
npm i -D https://github.com/BoxPistols/mui-migrate/releases/download/v0.8.0/mui-migrate-0.8.0.tgz
npx mui-migrate init      # 設定のファイルを作り、ESLintとコミット前の検査に足す行を表示する
npx mui-migrate --help
```

パッケージは、GitHubのReleaseに付けたtarballです。ロックファイルにハッシュが記録されるので、中身が変わると検知できます。更新するときは、URLのバージョンを変えます。

Claude Codeプラグインを同梱の見本コードで試すときは、リポジトリをクローンします。

```bash
git clone https://github.com/BoxPistols/mui-migrate.git
cd mui-migrate/sandbox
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
/plugin marketplace add BoxPistols/mui-migrate@plugin
/plugin install mui-migrate@mui-migrate
```

`@plugin`は、プラグインの中身だけを置いたブランチからmarketplaceを足す指定です（約1MB）。付けないと、本の画像を含むリポジトリ全体を取得します。

更新は `/plugin update` です。コマンドにはすべて `/mui-migrate:<名前>` の名前空間が付きます。

[docs/CLAUDE.md.append](docs/CLAUDE.md.append) の数行を、プロジェクトの `CLAUDE.md` にも足してください。

### 含まれるもの

| 種類 | 名前 | 役割 |
|---|---|---|
| Skill（自動） | `mui-styling` | 新しくスタイルを書くときの決まり。`sx` でよい場合と `styled` にする場合 |
| Skill（自動） | `sx-to-styled` | `sx` を `styled` に移すときの変換表 |
| Skill（自動） | `theme-token-mapping` | 直書きの値をテーマの値に置き換える（ダークモードを含む） |
| Skill（自動） | `sx-explain` | 直した理由を、解説（`rules/`）とMUI公式のページを引いて説明する |
| Skill（自動） | `mui-reset` | すでに動いているプロダクトで、MUIの既定の見た目が残っている箇所を調べ、直す案を1つずつ提案して、選ばれたものだけをテーマに重ねる |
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

変更行の検査は、`sx`の問題のほかに、足した`!important`とクラスの重ね書き（`&&`、`.MuiChip-root.MuiChip-root`）も指摘します（`styled`やCSSの文字の中、`.ts`のファイル、Storybookの見本も対象）。テーマや部品の指定を強さで打ち消す書き方で、あとからテーマを変えても効かない箇所になるためです。理由があって残すときは、同じ行か前の行のコメントに`mui-migrate-allow: 理由`と書きます。ほかの部品のクラスへの指定（`& .MuiOutlinedInput-notchedOutline`）は止めず、`audit`の数に出します。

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
npx mui-migrate <コマンド>    # プロジェクトに入れたあと（「まず試す」を参照）
npx mui-migrate --help        # コマンドの一覧
```

| コマンド | 内容 |
|---|---|
| `init` | 設定（`.claude/mui-migrate/config.json`）を作り、ESLintとコミット前チェックに足す行を、そのまま貼れる形で表示する。すでにある設定は書き換えない |
| `audit [dir] [--json] [--stories]` | すべての `sx` を優先度付き（HIGH = ループ内）で一覧にし、直書きの数を数える。テーマを打ち消す書き方（`!important`、`&&`などのクラスの重ね書き、ほかの部品のクラスへの指定）も数える。MUIの`styled`で作った部品が、テーマの`components`から変えられるか（`name`と、`slot`か`overridesResolver`があるか）も数え、変えられないのに`export`しているものは場所も出す。`--stories`でStorybookの見本の`sx`も対象にする |
| `similar [dir] [--json]` | 同じ要素への同じ指定（`sx`のオブジェクトと`styled(...)({...})`）が2つ以上のファイルにあるものを、共通の部品にまとめる候補として出す。書き換えない |
| `similar [dir] --propose [--out <file>]` | `sx`の組を、名前の付いた`styled`の部品にしたコードの案を出す。`--out`でそのファイルに書く（既にあるファイルには書かない）。元のファイルは書き換えない |
| `similar [dir] --propose --theme-prefix <名前>` | HTMLの要素から作る部品に`name`と`slot`を付け、テーマの`components.<名前><部品の名前>.styleOverrides`から見た目を変えられる形にする（例: `App`なら`AppItem`）。テーマに書くための型の宣言も出す。部品を包むもの（`styled(Chip)`など）には付けない。テーマの`defaultProps`には対応しない |
| `upgrade-check [dir] [--files] [--json]` | MUIをv9へ上げるときに書き換えが要る箇所（消えたSystem props・props・アイコン、Gridの書き方、テーマのキー）を種類ごとに数える。出力は件数とファイル数だけで、`--files`のときだけ場所も出す |
| `icons [dir] [--out <file>] [--json] [--group-depth <n>]` | 使っているMUIのアイコン（`@mui/icons-material`のimport、`<Icon>`のフォント、`createSvgIcon`と`SvgIcon`の独自のアイコン）を集め、名前で探せる1枚のHTML（既定は`mui-icons.html`）に書き出す。名前を式で組み立てた箇所は別に一覧にする。書き換えない |
| `compare-storybook <前> <後> [--out <dir>] [--only <文字>] [--workers <数>] [--playwright <dir>]` | 変換や更新の前と後に`build-storybook`で組み立てたフォルダを、全ストーリーで撮って比べる（画像と計算後のスタイル）。前は2回撮り、描くたびに変わるストーリーは比べない。値を1px変えた後でも差が出ることを毎回確かめる。1つも比べられなかったときは、確かめられなかったとして0以外で終わる（`--json`と`result.json`の`verdict`は`same`・`different`・`unknown`）。Playwrightは、対象のプロジェクト・実行した場所・buildのある場所から探す（`--playwright`で場所を渡せる）。結果は既定でOSの一時フォルダに書き、場所を出力の最後に出す |
| `convert <file\|dir...>` | 変換を差分で表示する。書き込まない。フォルダを渡すと、`audit`と同じ決まりで`sx`のあるファイルを集め、件数を先に出す |
| `convert <file\|dir...> --write` | ファイルを書き換え、プロジェクトにPrettierがあれば整形する（変換の前からPrettierの設定どおりでないファイルは、差分を小さく保つために整形しない）。フォルダを渡したときは、どのファイルもgitに追跡されていてコミットしていない変更が無いときだけ書き込み、1つでも当たれば1つも書かずにファイルの名前を出す（書き換えを`git checkout`で戻せるように）。読めないファイルがあっても、ほかのファイルは変換し、終了コードを1にする |
| `<コマンド> --lang en` | 出力を英語にする。チーム全体とESLintの指摘も英語にするときは、設定のファイルに`"lang": "en"`を書く（設定のファイルを新しく作るときは`init --lang en`が書く。既にあるファイルには自分で足す）。環境変数`MUI_MIGRATE_LANG=en`か`ja`は設定より優先する。`compare-storybook`の要素ごとのスタイルの差だけは日本語のまま |
| `check` | コミットしていない変更行だけを検査する。違反があれば1、Gitで比べられず調べられなかったとき（基準が見つからない、Gitの管理下でないなど）は、理由を出して2で終わる |
| `check --staged` | ステージした行だけを、ステージした内容で検査する（pre-commit 用）。作業中の内容と違うファイルには、`lintCommand`に`--stdin`で本文を渡す |
| `check --range origin/main` | 基準のコミットからの変更行を、HEADの内容で検査する（CI 用） |
| `modernize [--out <file>] [--list]` | MUIの既定の見た目（影、リップル、大きさ、角、文字、ラベル、動き）を直すテーマのファイルを作る。[最初にやること](#最初にやること既定の見た目を直す)を参照 |

`audit`・`similar`・`upgrade-check`・`icons`は、次のフォルダを調べません: `node_modules`、`dist`、`build`、`out`、`coverage`、`.next`、`.git`、`.claude`、`storybook-static`、`.turbo`、`.cache`、`__testfixtures__`、`__fixtures__`、`__mocks__`（入れた依存、組み立てた結果、道具の作業用のフォルダ、テストの入力と出力の見本）。

`convert`は、既定ではループ内の`sx`だけを`styled`にし、ほかの`sx`は`sx`のまま値を直します（`typography`の上書きを`variant`に、`palette.mode`の分岐を`theme.applyStyles`に、設定の`tokens`に書いた色と余白をテーマの値に）。中身が同じ`styled`の定義は1つにまとめます。`convert`のオプション: `--all`（ループの外の`sx`も`styled`にする）、`--props`（ループの変数などで変わる値も`styled`に移す。条件で切り替わる値は真偽値のpropsと`variants`に、文字列の値はCSS変数にする。設定の`dynamicProps: true`でも同じ）、`--vars`（色を`theme.vars.palette`で書く）、`--no-vars`（`theme.palette`で書く）、`--after-imports`（定義をファイル末尾ではなくimportの直後に置く）、`--no-format`（Prettierを使わない）。`--vars`も`--no-vars`も付けなければ設定の`useVars`に従い、既定では`(theme.vars || theme).palette`と書きます。

例: husky でコミット前チェックを足す

```bash
# .husky/pre-commit
npx mui-migrate check --staged
```

## ESLint プラグイン

`mui-migrate`のパッケージに入っています（[まず試す](#まず試す)を参照）。

```js
// eslint.config.js
import muiMigrate from "mui-migrate/eslint-plugin";

export default [
  { files: ["src/**/*.tsx"], ...muiMigrate.configs.recommended },
];
```

ESLintのルールだけを使うときのために、プラグインだけのtarballもReleaseに付けています。`devDependencies`に`"eslint-plugin-mui-migrate": "https://github.com/BoxPistols/mui-migrate/releases/download/v0.8.0/eslint-plugin-mui-migrate-0.8.0.tgz"`を足し、`eslint-plugin-mui-migrate`からimportします。

```js
// eslint.config.js
import muiMigrate from "eslint-plugin-mui-migrate";

export default [
  { files: ["src/**/*.tsx"], ...muiMigrate.configs.recommended },
];
```

lockfile に tarball の integrity が記録されるので、ファイルが改ざんされれば検知できます。更新は URL の版を上げるだけです。

| ルール | 既定 | 検知するもの | `eslint --fix` で直すもの |
|---|---|---|---|
| `mui-migrate/no-loop-sx` | error | `.map()` / `.flatMap()` の中で描画される要素の `sx` | 同じ見た目のまま移せる`sx`を`styled`にする。定義の追加、タグ名の変更、importの調整を1回で行う |
| `mui-migrate/no-raw-sx-values` | warn | `sx` の中の直書きの色（`#hex`、`rgb()`、`hsl()`）と長さ（`px`、`rem`、`em`） | 設定の`tokens`に対応が書かれた値を、テーマの値にする |

自動修正はCLIの`convert`と同じengineを使うので、結果は同じになります。エディタの保存時の修正（`source.fixAll.eslint`）でも動きます。

直さずに知らせるだけのものもあります。ループの変数やpropsを参照する`sx`、パレットの色名かどうかを決められない式、`tokens`に対応が無い直書きです。これらはClaude Codeの`/mui-migrate:sx-fix`で直します。

オプションは次のとおりです。書かなければ`.claude/mui-migrate/config.json`の同じ名前の項目を使うので、CLIやHookと設定を分けて書く必要はありません。

```js
{
  files: ["src/**/*.tsx"],
  ...muiMigrate.configs.recommended,
  rules: {
    // fix: "auto"（既定。--fix で直す） / "suggest"（エディタの候補に出すだけ） / "off"（検知だけ）
    // dynamicProps: trueで、繰り返しの変数で変わる値も直す（既定はfalse。CLIの--propsと同じ）
    "mui-migrate/no-loop-sx": ["error", { fix: "auto", useVars: "fallback", placement: "bottom" }],
    // fix: false で検知だけ
    "mui-migrate/no-raw-sx-values": ["warn", { tokens: { common: false, colors: { "#1976d2": "primary.main" }, spacingUnit: 8 } }],
  },
}
```

`styled`にした部品の名前は「コンポーネント名 + 要素名」の機械的なものです。役割に合う名前へは、あとから変えてください。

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
      - uses: BoxPistols/mui-migrate/actions/check@v0.8.0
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
  "lintCommand": "npx --no -- eslint --no-warn-ignored --format json",
  "lintRules": ["mui-migrate/", "no-raw-values", "no-restyle"],
  "vrtCommand": "",
  "useVars": "fallback",
  "tokens": { "common": false, "colors": {}, "spacingUnit": 0 }
}
```

| キー | 内容 |
|---|---|
| `mode` | `off` / `warn` / `new` / `touched` |
| `srcDir` | `audit` と `/mui-migrate:sx-migrate` が調べるディレクトリ |
| `lintCommand` | ESLint の JSON 出力を返すコマンド。末尾にファイルのパスが付く。`npx --no --` は自動ダウンロードを止める指定（後ろの`--`が無いと、npmがESLintのオプションを自分のものとして読み、JSONが返らない） |
| `lintRules` | 違反として扱うルール ID（部分一致）。空配列ならすべてのルール |
| `vrtCommand` | 見た目の差分テストのコマンド（例: `npx test-storybook`）。空なら移行は「変換済み・未確認」で止まる |
| `useVars` | `styled`に移した色の書き方。`"fallback"`は`(theme.vars || theme).palette`（CSS変数のテーマでもそうでないテーマでも動く）、`true`は`theme.vars.palette`（CSS変数のテーマで、`themeCssVarsAugmentation`の型を入れている前提）、`false`は`theme.palette` |
| `dynamicProps` | `true`にすると、ループの変数などで変わる値も`styled`に移す（条件で切り替わる値は真偽値のpropsと`variants`、文字列の値はCSS変数）。propsの名前は条件から機械的に決めるので、変換のあとに確かめる。既定は`false`で、`convert`の`--props`と同じ |
| `stories` | `true`にすると、Storybookの見本（`*.stories.*`）の`sx`も`audit`と変更行の検査の対象にする。見本を書き方の手本にしたいプロジェクト向け。既定は`false`で、`audit`の`--stories`と同じ |
| `lang` | `"en"`にすると、CLI・変更行の検査・ESLintの指摘を英語で出す。既定は日本語 |
| `serverComponents` | `true`にすると、`'use client'`の無いファイルを`styled`に移さない（サーバーコンポーネントでは`styled()`を呼べないため）。書かなければ、変換するファイルから上へたどって最初に見つかった`package.json`の場所で判定し、Next.jsのApp Router（その`package.json`に`next`があり、同じ場所に`app`か`src/app`のフォルダがある）のときだけ`true`になる。モノレポで子のアプリの外にファイルを置いているなど、この判定に当たらないときは`true`を書く。CLI・`eslint --fix`・変更した行の検査が使う |
| `styledTargets` | MUI以外の部品（ライブラリの部品、自作の部品）のうち、`className`を受け取ると確かめたものの名前の並び（例: `["TextField", "DataTable.Col"]`）。`styled(部品)`は指定を`className`で渡すので、`sx`だけを受け取る部品に使うと指定が届かなくなる（型の検査は通る）。このため既定ではMUI以外の部品の`sx`を移さず、理由を出して残す。ここに書いた名前だけ移す。`@mui/`で始まるパッケージの部品（別名で読み込んだものも）と、同じファイルで`styled`で作った部品は、書かなくても移す。CLI・`eslint --fix`・`similar --propose`が使う |
| `tokens.colors` | 直書きの色と、paletteのパスの対応（例: `{ "#1976d2": "primary.main" }`）。書いた色だけを自動で置き換える。大文字と小文字、3桁と6桁の違いは同じ色として扱う |
| `tokens.spacingUnit` | `theme.spacing(1)`のpx（MUIの既定は8）。書くと、余白の`'16px'`を`2`に置き換える。0.5刻みに収まらない値（`'13px'`）は置き換えない |
| `tokens.common` | `true`にすると`#fff`と`#000`を`common.white`と`common.black`に置き換える。テーマが`palette.common`を変えていないときだけ`true`にする |

mui-migrateはテーマのファイルを読みません。`tokens`は、テーマと照らして確かめた対応をプロジェクトが書く場所です。Claude Codeの`theme-token-mapping`スキルは、置き換え先を決めたあと、ここに追記するかを聞きます。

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
- 検査の画面（`visual-test`で`nr dev`、http://localhost:5180/#process ）: 変換の手順ごとに「なぜ直すか」を出し、「解説とQ&A」と「速さの測定」のページも持つ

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
- 直書きの色は、設定の`tokens`に対応が書かれたものだけを置き換えます。どのトークンが合うかはテーマによって変わり、mui-migrateはテーマを読まないためです
- ループの変数やpropsを参照する`sx`は、機械的には`styled`にしません（propsと`variants`で渡す形を決める必要があるため）。`/mui-migrate:sx-fix`で直します
- 直書きの検知は文字列リテラルだけです。三項演算子やテンプレート文字列の中は拾いません
- `{` の直後に書いたコメント（`'&:hover': { // …` など）は消えます
- MUI の公式 codemod があるもの（非推奨 props、システム props、Grid の移行）は作り直しません。[docs/action-catalog.md](docs/action-catalog.md) を見てください
- CLIとESLintのメッセージは、英語を選ばなければ（`--lang en`か`"lang": "en"`）日本語です。フックがClaudeに渡すメッセージは日本語で、Claudeはあなたの言語で報告します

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
patterns/         業務画面の状態別（読み込み中・0件・エラー・過剰）と画面幅別のStorybook
docs/             状態、対応の一覧、CLAUDE.md に足す数行
```

## リリースとデプロイ

1. `package.json`・`eslint-plugin/package.json`・`.claude-plugin/*.json`のバージョンをそろえ（そろっているかは`npm test`が検査します）、tagをpushしてリリースする。`mui-migrate`とESLintプラグインのtarballがReleaseに付きます

   ```bash
   git tag v0.8.0
   git push origin v0.8.0
   ```

2. 比較の画面とWebの変換ツールはNetlifyに手元から配置します。検査と測定の結果が手元にしか無いため、Netlify側ではビルドしません。`visual-test`で`npm run compare`と`npm run bench`を実行してから、次を実行します

   ```bash
   npm run site:build
   netlify deploy --no-build --prod --dir dist/site
   ```

## ライセンス

MIT
