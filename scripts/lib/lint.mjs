// mui-lint（ESLint）を1ファイルにかけ、対象ルールの違反だけを返す。
import { spawnSync } from "node:child_process";
import { projectDir } from "./config.mjs";
import { t } from "./lang.mjs";

export function lintFile(file, cfg) {
  // 設定のコマンドはシェル経由で実行し、ファイル名は引用符で囲む（空白を含むパスに対応）
  const r = spawnSync(`${cfg.lintCommand} "${file.replace(/"/g, '\\"')}"`, { cwd: projectDir(), encoding: "utf8", timeout: 60_000, shell: true });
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
