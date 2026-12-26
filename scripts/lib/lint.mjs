// mui-lint（ESLint）を1ファイルにかけ、対象ルールの違反だけを返す。
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { projectDir } from "./config.mjs";
import { t } from "./lang.mjs";

// 二重引用符の中では $ や ` をシェルが読み替えるので（$id.tsx など）、単一引用符で囲む。cmd.exeは単一引用符を知らない
const quoteArg = (s) => (process.platform === "win32" ? `"${s}"` : `'${s.replace(/'/g, "'\\''")}'`);

/**
 * src は調べる本文。作業ツリーのファイルと同じならファイルをそのまま渡し、違うとき（ステージやHEADの本文）は、
 * 利用者のファイルを書き換えずに、ESLintの --stdin で本文を渡す
 */
export function lintFile(file, cfg, src) {
  const onDisk = fs.existsSync(file) && fs.readFileSync(file, "utf8") === src;
  // --stdin を知らないコマンドは作業ツリーのファイルを読んでしまうので、ESLintを呼んでいると分かるときだけ使う
  if (!onDisk && !/eslint/i.test(cfg.lintCommand)) {
    return { available: false, skipped: true, messages: [], error: t("lintCommandに、ステージやHEADの本文を渡せません", "lintCommand cannot take the staged or HEAD content") };
  }
  // npm runは、--より後ろだけをスクリプトに渡す。無いと、--stdinをnpmのオプションとして読む
  const separator = !onDisk && /\bnpm\s+(run|run-script)\s/.test(cfg.lintCommand) && !/\s--(\s|$)/.test(cfg.lintCommand) ? "-- " : "";
  // 設定のコマンドはシェル経由で実行し、ファイル名は引用符で囲む
  const r = spawnSync(`${cfg.lintCommand} ${separator}${onDisk ? "" : "--stdin --stdin-filename "}${quoteArg(file)}`, { cwd: projectDir(), encoding: "utf8", timeout: 60_000, shell: true, ...(onDisk ? {} : { input: src }) });
  if (r.error || r.status === 127) return { available: false, messages: [], error: r.error ? r.error.message : t("コマンドが見つかりません", "command not found") };
  let parsed;
  try {
    parsed = JSON.parse(r.stdout);
  } catch {
    return { available: false, messages: [], error: (r.stderr || r.stdout || "").trim().split("\n")[0] };
  }
  const rules = cfg.lintRules ?? [];
  const messages = parsed
    .flatMap((f) => f.messages ?? [])
    .filter((m) => m.ruleId && (rules.length === 0 || rules.some((id) => m.ruleId.includes(id))))
    .map((m) => ({ line: m.line, column: m.column, ruleId: m.ruleId, message: m.message }));
  return { available: true, messages };
}
