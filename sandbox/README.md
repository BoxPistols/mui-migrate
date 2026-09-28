# sandbox

[English](#english) | [日本語](#日本語)

## English

Sample code for trying the CLI, the ESLint rules and the Claude Code plugin without touching a real project. It cannot be built (React and MUI are not installed).

```bash
npm run sandbox:audit      # list every sx
npm run sandbox:lint       # ESLint rules (no-loop-sx / no-raw-sx-values)
npm run sandbox:dry-run    # show the conversion as a diff (no files are changed)
npm run sandbox:convert    # write the conversion; undo with: git checkout sandbox
```

Try the Claude Code plugin by loading this repository directly:

```bash
cd sandbox
claude --plugin-dir ..
> /mui-migrate:sx-mode
> /mui-migrate:sx-fix
> /mui-migrate:sx-migrate status
```

`.claude/mui-migrate/config.json` here points ESLint at the repository's own `node_modules`.

## 日本語

CLI・ESLint ルール・Claude Code プラグインを、実際のリポジトリを触らずに試すための見本コードです。ビルドはできません（React や MUI は入れていません）。

```bash
npm run sandbox:audit      # sx の一覧
npm run sandbox:lint       # ESLint ルール（no-loop-sx / no-raw-sx-values）
npm run sandbox:dry-run    # 変換の差分を表示（ファイルは変えない）
npm run sandbox:convert    # 書き換える。git checkout sandbox で元に戻せる
```

Claude Code のプラグインを試す（このリポジトリを直接読み込む）:

```bash
cd sandbox
claude --plugin-dir ..
> /mui-migrate:sx-mode
> /mui-migrate:sx-fix
> /mui-migrate:sx-migrate status
```

ここの `.claude/mui-migrate/config.json` は、ESLint をリポジトリ直下の `node_modules` から呼ぶ設定です。
