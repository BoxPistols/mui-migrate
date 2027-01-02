// sx の使用箇所を調べる。解析そのものは engine に任せ、ここではファイルの走査と集計だけを行う。
import { IGNORE_DIRS } from "./ignore.mjs";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { projectDir } from "./config.mjs";
import { loadTypescript } from "./typescript.mjs";
import { findOverrides, isOverrideTarget } from "./overrides.mjs";
import { findStyled } from "./theme-reach.mjs";

// typescript は対象プロジェクトのもの（対応していなければこのプラグインのもの）、engine はこのプラグインのものを使う
// 使えるtypescriptが無いときは、スタックではなく何を入れればよいかの文言を出して止める
let ts;
try {
  ts = loadTypescript(projectDir());
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
const engine = createRequire(import.meta.url)("../../engine/engine.js")(ts);

/** sxを調べる対象か。storiesをtrueにすると、Storybookの見本（*.stories.*）も対象にする */
export function isTarget(file, { stories = false } = {}) {
  return /\.(tsx|jsx)$/.test(file) && !/\.(test|spec)\./.test(file) && (stories || !/\.stories\./.test(file));
}

export function walk(dir, files = [], accept = isTarget) {
  if (!fs.existsSync(dir)) return files;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, files, accept);
    else if (accept(p)) files.push(p);
  }
  return files;
}

/** テーマを打ち消す書き方を1ファイルで探す（scripts/lib/overrides.mjs）。見本と.tsも対象 */
export function overridesSource(file, src = fs.readFileSync(file, "utf8")) {
  if (!isOverrideTarget(file)) return [];
  return findOverrides(ts, src, file).map((o) => ({ file, ...o }));
}

function priorityOf(site) {
  if (site.loopDepth > 0) return "HIGH";
  if ((site.raw || []).length > 0 || site.keyCount >= 5) return "MEDIUM";
  return "LOW";
}

/** 1ファイルを調べる。engine の解析結果を、監査・検査・仕分けが使う形に直す */
export function auditSource(file, src = fs.readFileSync(file, "utf8")) {
  const out = { sites: [], rawColors: [], rawLengths: [] };
  const { sites } = engine.analyze(src, { useVars: true });
  for (const s of sites) {
    const raw = s.raw || [];
    out.sites.push({
      file, line: s.line, endLine: s.endLine, element: s.tag,
      loopDepth: s.loopDepth, keyCount: s.keyCount, rawCount: raw.length,
      status: s.status, priority: priorityOf(s),
    });
    for (const r of raw) {
      const where = { file, line: r.line, element: s.tag, property: r.property, selector: r.selector, value: r.value };
      (r.kind === "color" ? out.rawColors : out.rawLengths).push(where);
    }
  }
  return out;
}

/** ディレクトリ全体を調べる */
export function auditDir(root, { stories = false } = {}) {
  const result = { root, generatedAt: new Date().toISOString(), sites: [], rawColors: [], rawLengths: [], overrides: [], styled: [] };
  for (const file of walk(root, [], isOverrideTarget)) result.overrides.push(...overridesSource(file));
  // styledは.tsにも書けるので、sxと違って.tsも見る。見本はsxと同じ扱いにする
  for (const file of walk(root, [], (f) => isOverrideTarget(f) && (stories || !/\.stories\./.test(f)))) {
    result.styled.push(...findStyled(ts, fs.readFileSync(file, "utf8"), file).map((s) => ({ file, ...s })));
  }
  for (const file of walk(root, [], (f) => isTarget(f, { stories }))) {
    const r = auditSource(file);
    result.sites.push(...r.sites);
    result.rawColors.push(...r.rawColors);
    result.rawLengths.push(...r.rawLengths);
  }
  const order = { HIGH: 0, MEDIUM: 1, LOW: 2 };
  result.sites.sort((a, b) => order[a.priority] - order[b.priority] || b.keyCount - a.keyCount);
  return result;
}

/** ファイルごとの集計 */
export function summarizeByFile(result) {
  const map = new Map();
  for (const s of result.sites) {
    const f = map.get(s.file) ?? { file: s.file, sites: 0, high: 0, medium: 0, low: 0, raw: 0 };
    f.sites++;
    f[s.priority.toLowerCase()]++;
    f.raw += s.rawCount;
    map.set(s.file, f);
  }
  return [...map.values()];
}
