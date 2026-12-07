// 1ファイルについて「変更した行の違反」と「変更していない既存のループ内 sx」を分けて返す。
import fs from "node:fs";
import { auditSource, isTarget } from "./audit.mjs";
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

  for (const s of audit.sites) {
    if (s.loopDepth > 0 && overlaps(s, changed)) {
      violations.push({ line: s.line, kind: "loop-sx", detail: `繰り返し描画される <${s.element}> に sx があります。styled にしてください` });
    }
  }

  if (lint.available) {
    for (const m of lint.messages) {
      if (inChanged(m.line, changed)) violations.push({ line: m.line, kind: m.ruleId, detail: m.message });
    }
  } else {
    // リンターが使えないときは監査の直書き検知で代わりにする
    for (const r of [...audit.rawColors, ...audit.rawLengths]) {
      if (inChanged(r.line, changed)) {
        violations.push({ line: r.line, kind: "raw-value", detail: `${r.property}: '${r.value}' が直書きです。テーマの値にしてください` });
      }
    }
  }

  const legacyHigh = audit.sites.filter((s) => s.loopDepth > 0 && !overlaps(s, changed));
  violations.sort((a, b) => a.line - b.line);
  return { file, changedAll: changed.all, violations, legacyHigh, lintAvailable: lint.available, lintError: lint.error };
}

// 違反ごとに、当たる解説とMUI公式のページを1行添える（直す側が理由を知らずに直さないように）
export function formatViolations(r) {
  const rules = loadRules();
  return r.violations
    .map((v) => {
      const line = ruleLine(rules, ruleForViolation(v.kind, v.detail));
      return `  ${r.file}:${v.line} [${v.kind}] ${v.detail}${line ? `\n    ${line}` : ""}`;
    })
    .join("\n");
}
