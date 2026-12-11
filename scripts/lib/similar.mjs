// 同じ見た目の指定が複数のファイルにあるものを探す。共通の部品にまとめる候補を示すためで、書き換えはしない。
// 比べるのは、sx に書いたオブジェクトと、styled(部品)({ ... }) に渡したオブジェクト。値がどれも文字・数・入れ子のオブジェクトのものだけを見る
// （変数や関数を含むと、同じ文字でも意味が同じとは限らないため）。キーの順は揃えて比べる。
import fs from "node:fs";
import { walk } from "./audit.mjs";

const MIN_KEYS = 2;

function literalOf(ts, node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return JSON.stringify(node.text);
  if (ts.isNumericLiteral(node)) return String(Number(node.text));
  if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(node.operand)) return String(-Number(node.operand.text));
  if (node.kind === ts.SyntaxKind.TrueKeyword) return "true";
  if (node.kind === ts.SyntaxKind.FalseKeyword) return "false";
  if (ts.isObjectLiteralExpression(node)) return objectOf(ts, node);
  return null;
}

function keyOf(ts, name) {
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)) return name.text;
  return null;
}

/** 文字・数・入れ子のオブジェクトだけでできたオブジェクトを、キーを並べ替えた1行の文字にする。それ以外は null */
function objectOf(ts, node) {
  const parts = [];
  for (const p of node.properties) {
    if (!ts.isPropertyAssignment(p)) return null;
    const key = keyOf(ts, p.name);
    const value = key === null ? null : literalOf(ts, p.initializer);
    if (value === null) return null;
    parts.push([key, value]);
  }
  parts.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{ ${parts.map(([k, v]) => `${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${v}`).join(", ")} }`;
}

function tagName(ts, node) {
  return node.tagName.getText();
}

/** 1ファイルの中の、比べられる指定を集める */
export function collectStyles(ts, file, src = fs.readFileSync(file, "utf8")) {
  const kind = file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, kind);
  const out = [];
  const push = (node, element, how, obj) => {
    const text = objectOf(ts, obj);
    if (text === null || obj.properties.length < MIN_KEYS) return;
    out.push({ file, line: sf.getLineAndCharacterOfPosition(node.getStart()).line + 1, element, how, style: text });
  };
  const visit = (node) => {
    if (ts.isJsxAttribute(node) && node.name.getText() === "sx" && node.initializer && ts.isJsxExpression(node.initializer)
      && node.initializer.expression && ts.isObjectLiteralExpression(node.initializer.expression)) {
      push(node, tagName(ts, node.parent.parent), "sx", node.initializer.expression);
    }
    // styled(X)({ ... }) と styled('div')({ ... })
    if (ts.isCallExpression(node) && ts.isCallExpression(node.expression) && ts.isIdentifier(node.expression.expression)
      && node.expression.expression.text === "styled" && node.arguments.length === 1 && ts.isObjectLiteralExpression(node.arguments[0])) {
      const target = node.expression.arguments[0];
      const element = target ? (ts.isStringLiteral(target) ? target.text : target.getText()) : "?";
      push(node, element, "styled", node.arguments[0]);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

/** 同じ要素に同じ指定をしている組のうち、2つ以上のファイルに出るものを、出る数の多い順に返す */
export function findSimilar(ts, root) {
  const groups = new Map();
  for (const file of walk(root)) {
    for (const s of collectStyles(ts, file)) {
      const id = `${s.element}\u0000${s.style}`;
      const g = groups.get(id) ?? { element: s.element, style: s.style, places: [] };
      g.places.push({ file: s.file, line: s.line, how: s.how });
      groups.set(id, g);
    }
  }
  return [...groups.values()]
    .filter((g) => new Set(g.places.map((p) => p.file)).size >= 2)
    .sort((a, b) => b.places.length - a.places.length || a.element.localeCompare(b.element));
}
