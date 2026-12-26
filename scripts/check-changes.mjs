#!/usr/bin/env node
// 変更した行だけを調べる。既存コードの違反は対象にしない。
//   node .claude/mui-migrate/bin/check-changes.mjs            作業中の変更（未コミットすべて）
//   node .claude/mui-migrate/bin/check-changes.mjs --staged   コミット予定の変更（pre-commit 用）
//   node scripts/check-changes.mjs --range origin/main   基準ブランチからの変更（CI 用）
//   --json を付けると結果を JSON で出す（/mui-migrate:sx-fix が使う。違反があっても終了コードは 0）
// 調べる本文は、変更した行と同じ時点のもの（作業中のファイル、--staged はインデックス、--range は HEAD）
// 終了コード: モードが new / touched で違反があれば 1。off / warn では 0。Gitの比較に失敗して調べられなかったときは、モードと --json によらず 2
import { loadConfig, projectDir, MODE_LABELS, MODE_LABELS_EN } from "./lib/config.mjs";
import { t } from "./lib/lang.mjs";
import { changedFiles, GitError } from "./lib/diff.mjs";
import { checkFile, formatViolations } from "./lib/check.mjs";
import { finish } from "./lib/output.mjs";

const staged = process.argv.includes("--staged");
const rangeIdx = process.argv.indexOf("--range");
const range = rangeIdx >= 0 ? process.argv[rangeIdx + 1] : null; // 例: --range origin/main（CI 用）
const asJson = process.argv.includes("--json");
const cfg = loadConfig();
process.chdir(projectDir());

if (cfg.mode === "off" && !asJson) process.exit(0);

let results;
try {
  if (rangeIdx >= 0 && (!range || range.startsWith("--"))) throw new GitError(t("--range には、比べる基準のブランチかコミットを指定してください（例: --range origin/main）", "--range needs a branch or commit to compare with (for example: --range origin/main)"));
  results = changedFiles({ staged, range }).map((f) => checkFile(f, cfg, { staged, range })).filter(Boolean);
} catch (e) {
  if (!(e instanceof GitError)) throw e;
  console.error(`[sx] ${e.message}`);
  if (asJson) await finish(2, JSON.stringify({ mode: cfg.mode, staged, results: [], error: e.message }, null, 2));
  process.exit(2);
}
if (results.some((r) => r.lintSkipped)) {
  console.error(t("[sx] lintCommandがESLintを直接呼ぶ形でないため、作業中と内容の違うファイルは、組み込みの検査だけで調べました", "[sx] lintCommand does not call ESLint directly, so files that differ from the working tree were checked with the built-in checks only"));
}
const withViolations = results.filter((r) => r.violations.length > 0);

// lintSkippedは、リンターに本文を渡せず、組み込みの検査だけで調べたファイル
const lintSkipped = results.filter((r) => r.lintSkipped).map((r) => r.file);
if (asJson) await finish(0, JSON.stringify({ mode: cfg.mode, staged, results: withViolations, ...(lintSkipped.length ? { lintSkipped } : {}) }, null, 2));

if (withViolations.length === 0) process.exit(0);

const total = withViolations.reduce((n, r) => n + r.violations.length, 0);
const lines = [
  t(`[sx] 変更した行に ${total} 件の指摘があります（モード: ${MODE_LABELS[cfg.mode]}）`, `[sx] ${total} problem(s) in the changed lines (mode: ${MODE_LABELS_EN[cfg.mode]})`),
  ...withViolations.map(formatViolations),
  "",
  t("Claude Code で /mui-migrate:sx-fix を実行すると、変更した行の範囲だけを直せます。", "Run /mui-migrate:sx-fix in Claude Code to fix only the changed lines, or npx mui-migrate convert <file> to see what can be converted."),
];
if (withViolations.some((r) => !r.lintAvailable)) {
  lines.push(t("（リンターを呼べなかったため、直書きの検知は簡易版で行いました）", "(The linter could not be run, so hard-coded values were detected with the built-in check)"));
}

if (cfg.mode === "warn") await finish(0, lines.join("\n"));
await finish(1, lines.join("\n"), process.stderr);
