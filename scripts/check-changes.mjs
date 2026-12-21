#!/usr/bin/env node
// 変更した行だけを調べる。既存コードの違反は対象にしない。
//   node .claude/mui-migrate/bin/check-changes.mjs            作業中の変更（未コミットすべて）
//   node .claude/mui-migrate/bin/check-changes.mjs --staged   コミット予定の変更（pre-commit 用）
//   node scripts/check-changes.mjs --range origin/main   基準ブランチからの変更（CI 用）
//   --json を付けると結果を JSON で出す（/mui-migrate:sx-fix が使う。終了コードは常に 0）
// 終了コード: モードが new / touched で違反があれば 1。off / warn では常に 0
import { loadConfig, projectDir, MODE_LABELS, MODE_LABELS_EN } from "./lib/config.mjs";
import { t } from "./lib/lang.mjs";
import { changedFiles } from "./lib/diff.mjs";
import { checkFile, formatViolations } from "./lib/check.mjs";
import { finish } from "./lib/output.mjs";

const staged = process.argv.includes("--staged");
const rangeIdx = process.argv.indexOf("--range");
const range = rangeIdx >= 0 ? process.argv[rangeIdx + 1] : null; // 例: --range origin/main（CI 用）
const asJson = process.argv.includes("--json");
const cfg = loadConfig();
process.chdir(projectDir());

if (cfg.mode === "off" && !asJson) process.exit(0);

const results = changedFiles({ staged, range }).map((f) => checkFile(f, cfg, { staged, range })).filter(Boolean);
const withViolations = results.filter((r) => r.violations.length > 0);

if (asJson) await finish(0, JSON.stringify({ mode: cfg.mode, staged, results: withViolations }, null, 2));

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
