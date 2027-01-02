// 1ファイルについて「変更した行の違反」と「変更していない既存のループ内 sx」を分けて返す。
import { auditSource, isTarget, overridesSource } from "./audit.mjs";
import { isOverrideTarget } from "./overrides.mjs";
import { projectDir, serverComponentsFor, hasUseClient } from "./config.mjs";
import { EN, t } from "./lang.mjs";
import { fileURLToPath } from "node:url";

const RULES_EN_DIR = fileURLToPath(new URL("../../rules/en/", import.meta.url));
import { changedLines, currentSource, inChanged, previousSource } from "./diff.mjs";
import { lintFile } from "./lint.mjs";
import { loadRules, ruleForViolation, ruleLine } from "../../rules/rules.mjs";

const overlaps = (site, changed) =>
  changed.all || changed.ranges.some(([a, b]) => site.line <= b && site.endLine >= a);

// 変更したループ内sxのうち、変更の前にもあったもの（中の値やまわりを変えただけ）を返す。
// 1. 変わっていない行にあった前のsxは、後ろの同じ行（行のずれを足した位置）にある同じ要素のsxと対にする
// 2. 残った後ろのsxは、同じかたまりの中で書き換えられた前の行にあった同じ要素のsxとだけ対にする。
//    同じ要素が並ぶときは、sxの行の文字が前と同じものを先に選ぶ
// 足しただけのかたまりには前の行が無いので、そこにある後ろのsxはどれも新しく足したものになる
function existingLoopSites(file, src, changed, sites) {
  if (changed.all || !changed.hunks) return new Set();
  const prev = previousSource(changed);
  if (prev == null) return new Set();
  let before, after;
  try {
    before = auditSource(file, prev).sites.filter((s) => s.loopDepth > 0);
    after = auditSource(file, src).sites.filter((s) => s.loopDepth > 0);
  } catch {
    return new Set();
  }
  const inOld = (line) => changed.hunks.find((h) => h.oc > 0 && line >= h.os && line < h.os + h.oc);
  const inNew = (line) => changed.hunks.find((h) => h.nc > 0 && line >= h.ns && line < h.ns + h.nc);
  // 変わっていない前の行の、後ろでの行番号
  const shift = (line) =>
    line + changed.hunks.filter((h) => (h.oc > 0 ? h.os + h.oc - 1 : h.os) < line).reduce((n, h) => n + h.nc - h.oc, 0);

  const used = new Set();
  const paired = new Set();
  for (const o of before) {
    if (inOld(o.line)) continue;
    const at = shift(o.line);
    const match = after.find((s) => !paired.has(s) && s.line === at && s.element === o.element);
    if (match) {
      used.add(o);
      paired.add(match);
    }
  }
  const prevLines = prev.split("\n");
  const nowLines = src.split("\n");
  const text = (lines, s) => (lines[s.line - 1] ?? "").trim();
  const key = (s) => `${s.line}:${s.element}:${s.endLine}`;
  const pairedKeys = new Set([...paired].map(key));
  const existing = new Set();
  for (const s of sites) {
    if (pairedKeys.has(key(s))) {
      existing.add(s);
      continue;
    }
    const h = inNew(s.line);
    if (!h || h.oc === 0) continue;
    const candidates = before.filter((o) => !used.has(o) && o.element === s.element && o.line >= h.os && o.line < h.os + h.oc);
    const match = candidates.find((o) => text(prevLines, o) === text(nowLines, s)) ?? candidates[0];
    if (!match) continue;
    used.add(match);
    existing.add(s);
  }
  return existing;
}

/** 1ファイルを調べる。変更した行も、調べる本文も、同じ時点（作業ツリー、staged はインデックス、range は HEAD）から取る */
export function checkFile(file, cfg, { staged = false, range = null } = {}) {
  // sxの検査は.tsxと.jsxだけ（設定のstoriesがtrueなら見本も）。テーマを打ち消す書き方は.tsと見本でも見る
  const sx = isTarget(file, { stories: cfg.stories === true });
  if (!sx && !isOverrideTarget(file)) return null;
  const src = currentSource(file, { staged, range });
  if (src === null) return null;
  const changed = changedLines(file, { staged, range });
  if (!changed.all && changed.ranges.length === 0) return null;

  const audit = sx ? auditSource(file, src) : { sites: [], rawColors: [], rawLengths: [] };
  const lint = sx ? lintFile(file, cfg, src) : { available: true, messages: [] };
  const violations = [];

  // ほかの部品のクラスへの指定（reach）は公式も案内している書き方なので、ここでは止めない（auditの一覧に出す）
  const allow = t("理由があって残すときは、同じ行か前の行のコメントに`mui-migrate-allow: 理由`と書きます", "To keep it for a reason, write mui-migrate-allow: <reason> in a comment on the same or the previous line");
  for (const o of overridesSource(file, src)) {
    if (o.allowed || o.kind === "reach" || !inChanged(o.line, changed)) continue;
    const detail =
      o.kind === "important"
        ? t(`!importantで、テーマや部品の指定を打ち消しています。テーマのstyleOverridesかvariantsに移すか、強さを上げずに書いてください。${allow}`, `!important overrides the theme or the component by force. Move the style to the theme's styleOverrides or variants, or write it without raising its strength. ${allow}`)
        : t(`同じクラスを重ねて（${o.text}）、指定の強さを上げています。テーマのstyleOverridesかvariantsに移すか、強さを上げずに書いてください。${allow}`, `The class is doubled (${o.text}) to raise specificity. Move the style to the theme's styleOverrides or variants, or write it without raising its strength. ${allow}`);
    violations.push({ line: o.line, kind: "theme-override", detail });
  }

  // サーバーコンポーネントでは styled() を呼べない。そのまま styled にすると組み立てが止まるので、先に分ける形を案内する
  const server = serverComponentsFor(projectDir(), cfg, file) && !hasUseClient(src);
  // 変更の前からあったループ内sxは、中の値やまわりを変えただけなので止めない。
  // 止めると、頼まれた変更のついでに要素ごとstyledへ書き換えることになり、依頼の範囲を超える
  const touched = audit.sites.filter((s) => s.loopDepth > 0 && overlaps(s, changed));
  const existing = existingLoopSites(file, src, changed, touched);
  const editedExisting = touched.filter((s) => existing.has(s));
  for (const s of touched) {
    if (!existing.has(s)) {
      const detail = server
        ? t(
            `繰り返し描画される <${s.element}> に sx があります。このファイルには 'use client' が無く、サーバーコンポーネントでは styled を呼べません。繰り返す部分を 'use client' のファイルの部品に分けてから styled にしてください`,
            `<${s.element}> is rendered in a loop with sx. This file has no 'use client', and styled cannot be called in a server component. Move the repeated part into a component in a 'use client' file, then use styled`,
          )
        : t(`繰り返し描画される <${s.element}> に sx があります。styled にしてください`, `<${s.element}> is rendered in a loop with sx. Use styled instead`);
      violations.push({ line: s.line, kind: "loop-sx", detail });
    }
  }

  // ループ内sxは上で前と後を突き合わせて判定したので、ESLintのno-loop-sx（変更した行にあるだけで指摘する）は使わない
  const linted = lint.available ? lint.messages.filter((m) => inChanged(m.line, changed) && !/(^|\/)no-loop-sx$/.test(m.ruleId ?? "")) : [];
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
  return { file, changedAll: changed.all, violations, legacyHigh, editedExisting, lintAvailable: lint.available, lintError: lint.error, lintSkipped: lint.skipped === true };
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
