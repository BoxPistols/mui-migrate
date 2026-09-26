# sandbox

CLI とプラグインの動きを、実際のリポジトリを触らずに確かめるための見本コードです。
ビルドはできません（依存は入れていません）。変換の入出力を見るためだけのものです。

```bash
pnpm sandbox:audit                 # sx の一覧
pnpm sandbox:dry-run               # 変換の差分を表示（ファイルは変えない）
pnpm sandbox:convert               # --write で書き換える。git checkout sandbox で元に戻せる
```

Claude Code のプラグインを試すときは、このディレクトリで `claude` を起動し、`/sx-audit` や `/sx-fix` を使います。
（`packages/claude-plugin/.claude` を sandbox にコピーするか、プラグインとして読み込む）
