# mui-migrate

MUI の `sx` で書かれたスタイルを、`styled` とテーマの値へ移すためのツール群です。styled に慣れていない開発者が、普段の作業の中で少しずつ書き方を揃えられることを目的にしています。

npm レジストリには公開しません。配布は GitHub だけで行います（`npm pack` で tarball を作りますが、レジストリには送りません）。

| 使いたいもの | 入手方法 |
|---|---|
| Claude Code プラグイン（Skills・Hooks・Agents・CLI 同梱） | `/plugin marketplace add <あなた>/mui-migrate` → `/plugin install mui-migrate@mui-migrate`。コマンドは `/mui-migrate:sx-fix` のように名前空間が付く |
| ESLint プラグイン | Release に添付される tarball を `package.json` から参照（下記） |
| GitHub Action（PR の変更行だけ検査） | `uses: <あなた>/mui-migrate/actions/check@v0.1.0` |
| Web の変換ツール | GitHub Pages（Release 時に自動で更新） |
| CLI だけ | リポジトリを clone して `node cli/mui-migrate.mjs` |

書き換えは常にドライランが既定です。CLI は `--write` を付けるまでファイルを変えず、Web の変換ツールは貼り付けたコードを変換して見せるだけです。

## 構成

```
.claude-plugin/   plugin.json と marketplace.json（このリポジトリ自体がプラグイン）
skills/ agents/ hooks/   Claude Code 用。Hooks は ${CLAUDE_PLUGIN_ROOT} からスクリプトを node で実行
engine/           変換エンジン（依存は typescript だけ）と fixture テスト
bin/              CLI: audit / convert / check
scripts/          変更行の検査、集中移行の状態管理、モード切替、Jev の仕分け（Hooks と Skills が呼ぶ）
eslint-plugin/    no-loop-sx / no-raw-sx-values。Release で tarball にする
actions/check/    PR 用の composite action
web/              変換ツール（build で engine を組み込む）
sandbox/          試すための見本コード
docs/             対応の一覧、スキャナの項目、Jev の判定基準
```

## 手元で動かす

```bash
npm ci
npm test                 # engine の fixture、scripts、ESLint ルールのテスト
npm run validate:plugin  # claude plugin validate（Claude Code の CLI が必要）
npm run sandbox:audit    # 見本コードの sx を一覧にする
npm run sandbox:lint     # ESLint ルール
npm run sandbox:dry-run  # 変換の差分を表示（ファイルは変えない）
npm run sandbox:convert  # 書き換える（git checkout sandbox で戻せる）
npm run web:build        # web/sx-to-styled-converter.html を作る
```

## 導入（自分のリポジトリ）

1. Claude Code でプラグインを入れる（上の表）。`.claude/mui-migrate/config.json` を作ってモードと ESLint の呼び方を書く（無ければ既定値: モード `new`、`npx --no eslint --format json`）
2. ESLint に検知ルールを入れる

   ```json
   "devDependencies": {
     "eslint-plugin-mui-migrate": "https://github.com/<あなた>/mui-migrate/releases/download/v0.1.0/eslint-plugin-mui-migrate-0.1.0.tgz"
   }
   ```

   ```js
   // eslint.config.js
   import muiMigrate from "eslint-plugin-mui-migrate";
   export default [{ files: ["src/**/*.tsx"], ...muiMigrate.configs.recommended }];
   ```

   lockfile に integrity が残るので、改ざんは検知できます。更新は URL の版を上げるだけです。
3. PR の検査を足す

   ```yaml
   - uses: actions/checkout@v4
     with: { fetch-depth: 0 }
   - uses: actions/setup-node@v4
     with: { node-version: 22 }
   - run: npm ci                       # ESLint プラグインを含む依存を入れる
   - uses: <あなた>/mui-migrate/actions/check@v0.1.0
     with: { base: ${{ github.base_ref }} }
   ```

4. `docs/CLAUDE.md.append` の数行を自分の `CLAUDE.md` に足す

## 検知と変換の分担

- 検知は ESLint。エディタ、pre-commit、CI、Claude Code の Hooks がすべて同じルールを呼ぶ
- 変換はプラグイン同梱の CLI（TypeScript の構文木で書き換える）。ESLint の `--fix` には載せない。定義の追加、タグ名の変更、import の調整という多点編集と命名を伴うため
- 見た目の確認は Storybook の test-runner か Chromatic（`config.json` の `vrtCommand`）
- 提案と判断は Claude Code の Skills と Agents。大量の仕分けは Jev

公式の codemod があるもの（非推奨 props、システム props、Grid の移行）は自作しません。検知して順番を決め、公式の codemod を走らせる役に徹します。

## 版の管理

git の tag（`v0.1.0`）が版です。tag を push すると Release が作られ、ESLint プラグインの tarball が添付され、Web の変換ツールが GitHub Pages に配置されます。導入側は tag か commit SHA で固定してください。

## 状態

`docs/status.md` に、確かめたこと・確かめていないこと・制約・完成の目安を書いています。

## まだ無いもの

- mui-lint のルール（theme の自動探索を使う直書き検知）の取り込み
- スキャナと Jev の仕分け（対応の提案の1層目・2層目）
- MCP（Claude 以外のエージェント向け）
