// mui-lint（ESLint）を1ファイルにかけ、対象ルールの違反だけを返す。
import { spawnSync } from "node:child_process";
import { projectDir } from "./config.mjs";

export function lintFile(file, cfg) {
  const [cmd, ...args] = cfg.lintCommand.split(" ").filter(Boolean);
  const r = spawnSync(cmd, [...args, file], { cwd: projectDir(), encoding: "utf8", timeout: 60_000 });
  if (r.error) return { available: false, messages: [], error: r.error.message };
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
