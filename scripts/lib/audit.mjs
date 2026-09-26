// sx の使用箇所を TypeScript の構文木で調べる。AI は使わない。
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { projectDir } from "./config.mjs";

const require = createRequire(path.join(projectDir(), "package.json"));
const ts = require("typescript");

const IGNORE_DIRS = new Set(["node_modules", ".next", "dist", "build", "storybook-static", ".git", ".claude"]);
const LOOP_METHODS = new Set(["map", "flatMap"]);
const COLOR_PROPS = new Set([
  "color", "bgcolor", "backgroundColor", "background", "borderColor",
  "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor",
  "outlineColor", "fill", "stroke",
]);
const KEYWORD_COLORS = new Set(["inherit", "transparent", "currentColor", "divider", "initial", "unset", "none"]);
const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
const RAW_LENGTH = /^-?\d+(\.\d+)?(px|rem|em)$/;

export function isTarget(file) {
  return /\.(tsx|jsx)$/.test(file) && !/\.(stories|test|spec)\./.test(file);
}

export function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, files);
    else if (isTarget(p)) files.push(p);
  }
  return files;
}

const lineOf = (sf, node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;

function loopDepth(node) {
  let depth = 0;
  for (let n = node.parent; n; n = n.parent) {
    if (
      (ts.isArrowFunction(n) || ts.isFunctionExpression(n)) &&
      n.parent && ts.isCallExpression(n.parent) &&
      ts.isPropertyAccessExpression(n.parent.expression) &&
      LOOP_METHODS.has(n.parent.expression.name.text)
    ) depth++;
  }
  return depth;
}

function elementName(attr) {
  const owner = attr.parent?.parent;
  return owner && owner.tagName ? owner.tagName.getText() : "?";
}

function objectLiterals(expr, acc = []) {
  if (!expr) return acc;
  if (ts.isParenthesizedExpression(expr)) return objectLiterals(expr.expression, acc);
  if (ts.isObjectLiteralExpression(expr)) acc.push(expr);
  else if (ts.isArrayLiteralExpression(expr)) expr.elements.forEach((e) => objectLiterals(e, acc));
  else if (ts.isArrowFunction(expr)) objectLiterals(expr.body, acc);
  else if (ts.isBinaryExpression(expr)) objectLiterals(expr.right, acc);
  else if (ts.isConditionalExpression(expr)) { objectLiterals(expr.whenTrue, acc); objectLiterals(expr.whenFalse, acc); }
  return acc;
}

function collectRaw(obj, sf, file, element, out, prefix = "") {
  for (const prop of obj.properties) {
    if (!ts.isPropertyAssignment(prop)) continue;
    const key = prop.name.getText(sf).replace(/^['"]|['"]$/g, "");
    const init = prop.initializer;
    if (ts.isObjectLiteralExpression(init)) {
      collectRaw(init, sf, file, element, out, prefix ? `${prefix} > ${key}` : key);
      continue;
    }
    if (!ts.isStringLiteralLike(init)) continue;
    const value = init.text;
    const where = { file, line: lineOf(sf, prop), element, property: key, selector: prefix || null, value };
    if (RAW_COLOR.test(value)) out.rawColors.push(where);
    else if (RAW_LENGTH.test(value)) out.rawLengths.push(where);
    else if (COLOR_PROPS.has(key) && /^[a-z]+$/i.test(value) && !KEYWORD_COLORS.has(value)) out.rawColors.push(where);
  }
}

/** 1ファイルを調べる */
export function auditSource(file, src = fs.readFileSync(file, "utf8")) {
  const out = { sites: [], rawColors: [], rawLengths: [] };
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (node) => {
    if (ts.isJsxAttribute(node) && node.name.getText(sf) === "sx" && node.initializer && ts.isJsxExpression(node.initializer)) {
      const expr = node.initializer.expression;
      const objs = objectLiterals(expr);
      const element = elementName(node);
      const before = out.rawColors.length + out.rawLengths.length;
      objs.forEach((o) => collectRaw(o, sf, file, element, out));
      const rawCount = out.rawColors.length + out.rawLengths.length - before;
      const keyCount = objs.reduce((n, o) => n + o.properties.length, 0);
      const depth = loopDepth(node);
      const start = lineOf(sf, node);
      const end = sf.getLineAndCharacterOfPosition(node.getEnd()).line + 1;
      const priority = depth > 0 ? "HIGH" : rawCount > 0 || keyCount >= 5 ? "MEDIUM" : "LOW";
      out.sites.push({ file, line: start, endLine: end, element, loopDepth: depth, keyCount, rawCount, priority });
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

/** ディレクトリ全体を調べる */
export function auditDir(root) {
  const result = { root, generatedAt: new Date().toISOString(), sites: [], rawColors: [], rawLengths: [] };
  for (const file of walk(root)) {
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
