// 1ファイルについて「変更した行の違反」と「変更していない既存のループ内 sx」を分けて返す。
import fs from "node:fs";
import { auditSource, isTarget } from "./audit.mjs";
import { projectDir, serverComponentsFor, hasUseClient } from "./config.mjs";
import { EN, t } from "./lang.mjs";
import { fileURLToPath } from "node:url";

const RULES_EN_DIR = fileURLToPath(new URL("../../rules/en/", import.meta.url));
import { changedLines, inChanged } from "./diff.mjs";
import { lintFile } from "./lint.mjs";
import { loadRules, ruleForViolation, ruleLine } from "../../rules/rules.mjs";

const overlaps = (site, changed) =>
  changed.all || changed.ranges.some(([a, b]) => site.line <= b && site.endLine >= a);

export function checkFile(file, cfg, { staged = false, range = null } = {}) {
  if (!isTarget(file) || !fs.existsSync(file)) return null;
  const changed = changedLines(file, { staged, range });
  if (!changed.all && changed.ranges.length === 0) return null;

  const audit = auditSource(file);
  const lint = lintFile(file, cfg);
  const violations = [];

  // サーバーコンポーネントでは styled() を呼べない。そのまま styled にすると組み立てが止まるので、先に分ける形を案内する
  const server = serverComponentsFor(projectDir(), cfg, file) && !hasUseClient(fs.readFileSync(file, "utf8"));
  for (const s of audit.sites) {
    if (s.loopDepth > 0 && overlaps(s, changed)) {
      const detail = server
        ? t(
            `繰り返し描画される <${s.element}> に sx があります。このファイルには 'use client' が無く、サーバーコンポーネントでは styled を呼べません。繰り返す部分を 'use client' のファイルの部品に分けてから styled にしてください`,
            `<${s.element}> is rendered in a loop with sx. This file has no 'use client', and styled cannot be called in a server component. Move the repeated part into a component in a 'use client' file, then use styled`,
          )
        : t(`繰り返し描画される <${s.element}> に sx があります。styled にしてください`, `<${s.element}> is rendered in a loop with sx. Use styled instead`);
      violations.push({ line: s.line, kind: "loop-sx", detail });
    }
  }

  const linted = lint.available ? lint.messages.filter((m) => inChanged(m.line, changed)) : [];
  for (const m of linted) violations.push({ line: m.line, kind: m.ruleId, detail: m.message });
  // リンターが使えないとき、またはプロジェクトの ESLint に mui-migrate のルールが入っていないときも直書きを見逃さないように、
  // 監査の直書き検知で補う。リンターが同じ行の同じ値をすでに指摘していれば足さない
  for (const r of [...audit.rawColors, ...audit.rawLengths]) {
    if (!inChanged(r.line, changed)) continue;
    if (linted.some((m) => m.line === r.line && m.message.includes(`'${r.value}'`))) continue;
    violations.push({ line: r.line, kind: "raw-value", detail: t(`${r.property}: '${r.value}' が直書きです。テーマの値にしてください`, `${r.property}: '${r.value}' is hard-coded. Use a theme value`) });
  }

  const legacyHigh = audit.sites.filter((s) => s.loopDepth > 0 && !overlaps(s, changed));
  violations.sort((a, b) => a.line - b.line);
  return { file, changedAll: changed.all, violations, legacyHigh, lintAvailable: lint.available, lintError: lint.error };
}

// 違反ごとに、当たる解説とMUI公式のページを1行添える（直す側が理由を知らずに直さないように）
export function formatViolations(r) {
  const rules = EN ? loadRules(RULES_EN_DIR) : loadRules();
  return r.violations
    .map((v) => {
      const id = ruleForViolation(v.kind, v.detail);
      const rule = rules[id];
      const line = !EN ? ruleLine(rules, id) : rule ? `Guide: ${rule.title} (${rule.file})${rule.refs[0] ? `  MUI docs: ${rule.refs[0].url}` : ""}` : "";
      return `  ${r.file}:${v.line} [${v.kind}] ${v.detail}${line ? `\n    ${line}` : ""}`;
    })
    .join("\n");
}
