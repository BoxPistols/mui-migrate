# sandbox

CLI・ESLint ルール・Claude Code プラグインを、実際のリポジトリを触らずに試すための見本コードです。ビルドはできません（React や MUI は入れていません）。

```bash
npm run sandbox:audit      # sx の一覧
npm run sandbox:lint       # ESLint ルール（no-loop-sx / no-raw-sx-values）
npm run sandbox:dry-run    # 変換の差分を表示（ファイルは変えない）
npm run sandbox:convert    # --write で書き換える。git checkout sandbox で元に戻せる
```

Claude Code のプラグインとして試す（このリポジトリを直接読み込む）:

```bash
cd sandbox
claude --plugin-dir ..
> /mui-migrate:sx-mode
> /mui-migrate:sx-fix
> /mui-migrate:sx-migrate status
```

sandbox には `.claude/mui-migrate/config.json` を置いてあり、ESLint はリポジトリ直下の node_modules を使うようにしています。
