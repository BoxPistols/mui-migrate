// 1ファイルについて「変更した行の違反」と「変更していない既存のループ内 sx」を分けて返す。
import fs from "node:fs";
import { auditSource, isTarget, overridesSource } from "./audit.mjs";
import { isOverrideTarget } from "./overrides.mjs";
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
  // sxの検査は.tsxと.jsxだけ（設定のstoriesがtrueなら見本も）。テーマを打ち消す書き方は.tsと見本でも見る
  const sx = isTarget(file, { stories: cfg.stories === true });
  if ((!sx && !isOverrideTarget(file)) || !fs.existsSync(file)) return null;
  const changed = changedLines(file, { staged, range });
  if (!changed.all && changed.ranges.length === 0) return null;

  const audit = sx ? auditSource(file) : { sites: [], rawColors: [], rawLengths: [] };
  const lint = sx ? lintFile(file, cfg) : { available: true, messages: [] };
  const violations = [];

  // ほかの部品のクラスへの指定（reach）は公式も案内している書き方なので、ここでは止めない（auditの一覧に出す）
  const allow = t("理由があって残すときは、同じ行か前の行のコメントに`mui-migrate-allow: 理由`と書きます", "To keep it for a reason, write mui-migrate-allow: <reason> in a comment on the same or the previous line");
  for (const o of overridesSource(file)) {
    if (o.allowed || o.kind === "reach" || !inChanged(o.line, changed)) continue;
    const detail =
      o.kind === "important"
        ? t(`!importantで、テーマや部品の指定を打ち消しています。テーマのstyleOverridesかvariantsに移すか、強さを上げずに書いてください。${allow}`, `!important overrides the theme or the component by force. Move the style to the theme's styleOverrides or variants, or write it without raising its strength. ${allow}`)
        : t(`同じクラスを重ねて（${o.text}）、指定の強さを上げています。テーマのstyleOverridesかvariantsに移すか、強さを上げずに書いてください。${allow}`, `The class is doubled (${o.text}) to raise specificity. Move the style to the theme's styleOverrides or variants, or write it without raising its strength. ${allow}`);
    violations.push({ line: o.line, kind: "theme-override", detail });
  }

  // サーバーコンポーネントでは styled() を呼べない。そのまま styled にすると組み立てが止まるので、先に分ける形を案内する
  const server = serverComponentsFor(projectDir(), cfg, file) && !hasUseClient(fs.readFileSync(file, "utf8"));
  // sxの始まりの行が変わっていない既存のループ内sxは、中の値を変えただけなので止めない。
  // 止めると、頼まれた変更のついでに要素ごとstyledへ書き換えることになり、依頼の範囲を超える
  const editedExisting = [];
  for (const s of audit.sites) {
    if (s.loopDepth > 0 && overlaps(s, changed) && !inChanged(s.line, changed)) {
      editedExisting.push(s);
      continue;
    }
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
  return { file, changedAll: changed.all, violations, legacyHigh, editedExisting, lintAvailable: lint.available, lintError: lint.error };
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
