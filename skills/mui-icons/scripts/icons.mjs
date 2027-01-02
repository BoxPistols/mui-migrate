#!/usr/bin/env node
// プロダクトが使っているMUIのアイコンを集め、1枚のHTMLで探せるようにする。読むだけで、ソースは書き換えない。
//   node icons.mjs [プロジェクトのフォルダ] [--src <dir>] [--out <file.html>] [--json] [--group-depth <n>] [--lang en]
// 集めるのは3つの書き方: importの書き方（@mui/icons-material）、フォントの書き方（<Icon>add</Icon>）、独自のSVGアイコン
// （createSvgIconとSvgIconを返す部品）。名前を式で組み立てている箇所は数えられないので、別に一覧にする。
// アイコンの形は、プロジェクトに入っている@mui/icons-materialの定義から取ってHTMLに埋め込む（外のCDNを読まない）。
// 単体で配るので、mui-migrateのscripts/libを読まない（外すフォルダの並びはscripts/lib/ignore.mjsと同じものを持ち、テストで一致を確かめる）
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const SKIP_DIRS = new Set(["node_modules", "dist", "build", "out", "coverage", ".next", ".git", ".claude", "storybook-static", ".turbo", ".cache", "__testfixtures__", "__fixtures__", "__mocks__"]);
const SOURCE = /\.(tsx?|jsx?|mjs|cjs)$/;
export const VARIANTS = ["Filled", "Outlined", "Rounded", "Sharp", "TwoTone"];
// フォントの書き方では、どの字形を使うかをクラス名で決める
const FONT_CLASS_VARIANT = {
  "material-icons": "Filled",
  "material-icons-outlined": "Outlined",
  "material-icons-round": "Rounded",
  "material-icons-sharp": "Sharp",
  "material-icons-two-tone": "TwoTone",
  "material-symbols-outlined": "Outlined",
  "material-symbols-rounded": "Rounded",
  "material-symbols-sharp": "Sharp",
};
// 形として埋め込む要素と属性。これ以外は描かない（ソースから取った値をそのままHTMLに入れないため）
const SHAPE_TAGS = new Set(["path", "circle", "ellipse", "rect", "polygon", "polyline", "line"]);
const SHAPE_ATTRS = new Set(["d", "cx", "cy", "r", "rx", "ry", "x", "y", "x1", "y1", "x2", "y2", "width", "height", "points", "opacity", "fillOpacity", "fill-opacity", "transform", "fillRule", "fill-rule", "clipRule", "clip-rule", "fill", "stroke", "strokeWidth", "stroke-width", "strokeLinecap", "stroke-linecap", "strokeLinejoin", "stroke-linejoin"]);
// 塗りと線の色は、見えない補助の形（fill="none"）と線だけの形を区別できる値に絞る。決まった色は、ページの文字色で描く
function shapeAttr(key, value) {
  if (!SHAPE_ATTRS.has(key) || value == null) return null;
  if (key === "fill" || key === "stroke") return value === "none" ? "none" : "currentColor";
  return value;
}

// ---- 名前 ----

const ONES = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
const TEENS = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = { 2: "Twenty", 3: "Thirty", 4: "Forty", 5: "Fifty", 6: "Sixty", 7: "Seventy", 8: "Eighty", 9: "Ninety" };

// @mui/icons-materialが数字を語に直す書き方（20mpはTwentyZeroMp、30fpsはThirtyFps、360はThreeSixty）
function numberWord(digits) {
  if (digits === "360") return "ThreeSixty";
  const n = Number(digits);
  if (digits.length === 1) return ONES[n];
  if (digits.length === 2) {
    if (n < 20) return TEENS[n - 10];
    if (n === 20) return "TwentyZero";
    return TENS[digits[0]] + (digits[1] === "0" ? "" : ONES[Number(digits[1])]);
  }
  return [...digits].map((d) => ONES[Number(d)]).join("");
}

/** フォントの名前（add_circle、3d_rotation）を、importの部品名（AddCircle、ThreeDRotation）にする */
export function fontToComponent(name) {
  return name
    .trim()
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((token, i) => {
      // 語に直すのは名前の先頭の数字だけ（filter_1はFilter1のまま）
      const m = i === 0 && token.match(/^(\d+)(.*)$/);
      const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "");
      return m ? numberWord(m[1]) + cap(m[2]) : cap(token);
    })
    .join("");
}

// 数字の区切りが規則どおりでない名前と、数の語で始まるが数字から作られていない名前
const FONT_NAME_EXCEPTIONS = {
  Co2: "co2",
  Crop169: "crop_16_9",
  Crop32: "crop_3_2",
  Crop54: "crop_5_4",
  Crop75: "crop_7_5",
  Grid3x3: "grid_3x3",
  Grid4x4: "grid_4x4",
  StarBorderPurple500: "star_border_purple500",
  StarPurple500: "star_purple500",
  TwoWheeler: "two_wheeler",
};

/** 部品名からフォントの名前を作る。数字で始まる名前は語から数字へ戻せないので null */
export function componentToFont(name) {
  if (Object.hasOwn(FONT_NAME_EXCEPTIONS, name)) return FONT_NAME_EXCEPTIONS[name];
  if (/^(Zero|One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|Fourteen|Fifteen|Sixteen|Seventeen|Eighteen|Nineteen|Twenty|Thirty|Forty|Fifty|Sixty|Seventy|Eighty|Ninety)[A-Z]/.test(name)) return null;
  return name.replace(/(?<=[A-Za-z0-9])(?=[A-Z])|(?<=[A-Za-z])(?=\d)/g, "_").toLowerCase();
}

/** AddOutlinedを、元の名前Addと変種Outlinedに分ける */
export function splitVariant(component) {
  for (const v of VARIANTS.slice(1)) {
    if (component.endsWith(v) && component.length > v.length) return { base: component.slice(0, -v.length), variant: v };
  }
  return { base: component, variant: "Filled" };
}

const fullName = (base, variant) => (variant === "Filled" ? base : base + variant);
/** 検索で、snake_caseとPascalCaseのどちらで打っても当たるようにそろえる */
export const searchKey = (s) => String(s).toLowerCase().replace(/[\s_-]+/g, "");

// ---- 読む道具 ----

function loadTypescript(root) {
  const ok = (ts) => ts && [5, 6].includes(Number(String(ts.version).split(".")[0])) && typeof ts.createSourceFile === "function";
  for (const from of [path.join(root, "package.json"), fileURLToPath(import.meta.url)]) {
    try {
      const ts = createRequire(from)("typescript");
      if (ok(ts)) return ts;
    } catch {}
  }
  throw new Error("typescript 5か6が見つかりません。プロジェクトかmui-migrateに入れてください / typescript 5 or 6 was not found");
}

function listFiles(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) listFiles(path.join(dir, e.name), base, out);
    } else if (SOURCE.test(e.name) && !e.name.endsWith(".d.ts")) {
      out.push(path.join(dir, e.name));
    }
  }
  return out;
}

/** 上のフォルダへたどって、入っている@mui/icons-materialを探す */
export function findIconsMaterial(root) {
  let dir = path.resolve(root);
  for (;;) {
    const candidate = path.join(dir, "node_modules", "@mui", "icons-material");
    if (fs.existsSync(path.join(candidate, "package.json"))) {
      const { version } = JSON.parse(fs.readFileSync(path.join(candidate, "package.json"), "utf8"));
      return { dir: candidate, version };
    }
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

function scriptKind(ts, file) {
  if (file.endsWith(".tsx")) return ts.ScriptKind.TSX;
  if (file.endsWith(".ts")) return ts.ScriptKind.TS;
  return ts.ScriptKind.JSX;
}

const lineOf = (sf, node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
const lineText = (sf, node) => sf.text.split("\n")[lineOf(sf, node) - 1].trim().slice(0, 160);

function literalText(ts, node) {
  if (!node) return null;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return node.text;
  return null;
}

function attrValue(ts, attr) {
  if (!attr.initializer) return null;
  if (ts.isStringLiteral(attr.initializer)) return attr.initializer.text;
  if (ts.isJsxExpression(attr.initializer)) return literalText(ts, attr.initializer.expression);
  return null;
}

const tagName = (ts, el) => (ts.isJsxElement(el) ? el.openingElement.tagName : el.tagName).getText();
const attributesOf = (ts, el) => (ts.isJsxElement(el) ? el.openingElement.attributes : el.attributes).properties;

/** JSXで書いた形（<path d="…" />）を集める。値が式のものは描けないので外す */
function jsxShapes(ts, node) {
  const shapes = [];
  const visit = (n) => {
    if ((ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n)) && SHAPE_TAGS.has(tagName(ts, n))) {
      const attrs = {};
      for (const a of attributesOf(ts, n)) {
        if (!ts.isJsxAttribute(a)) continue;
        const key = a.name.getText();
        const value = shapeAttr(key, attrValue(ts, a));
        if (value != null) attrs[key] = value;
      }
      if (Object.keys(attrs).length) shapes.push({ tag: tagName(ts, n), attrs });
    }
    ts.forEachChild(n, visit);
  };
  visit(node);
  return shapes;
}

/** @mui/icons-materialの定義（_jsx("path", { d: "…" })の並び）から形を取る */
function packageShapes(ts, file) {
  const text = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const shapes = [];
  const visit = (n) => {
    if (ts.isCallExpression(n) && /(^|\.|_)jsxs?\)?$/.test(n.expression.getText(sf)) && n.arguments.length >= 2) {
      const tag = literalText(ts, n.arguments[0]);
      const props = n.arguments[1];
      if (SHAPE_TAGS.has(tag) && ts.isObjectLiteralExpression(props)) {
        const attrs = {};
        for (const p of props.properties) {
          if (!ts.isPropertyAssignment(p)) continue;
          const key = p.name.getText(sf).replace(/^["']|["']$/g, "");
          const value = shapeAttr(key, literalText(ts, p.initializer));
          if (value != null) attrs[key] = value;
        }
        if (Object.keys(attrs).length) shapes.push({ tag, attrs });
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return shapes;
}

// ---- 1つのファイルを読む ----

/** 名前がどこで宣言されたものかを返す関数を作る。ファイルの直下（importを含む）なら0、内側の宣言ならその範囲の番号 */
function scopeResolver(ts) {
  const declared = new Map(); // 範囲のノード → { id, names }
  const bind = (name, names) => {
    if (ts.isIdentifier(name)) names.add(name.text);
    else for (const el of name.elements) if (ts.isBindingElement(el)) bind(el.name, names);
  };
  const bindList = (list, names) => list.declarations.forEach((d) => bind(d.name, names));
  const bindStatements = (statements, names) => {
    for (const st of statements) {
      if (ts.isVariableStatement(st)) bindList(st.declarationList, names);
      else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st) || ts.isEnumDeclaration(st)) && st.name) names.add(st.name.text);
    }
  };
  // varは、どのブロックに書いても関数の全体で見える
  const bindVars = (node, names) => {
    if (ts.isFunctionLike(node)) return;
    if (ts.isVariableDeclarationList(node) && !(node.flags & ts.NodeFlags.BlockScoped)) bindList(node, names);
    ts.forEachChild(node, (c) => bindVars(c, names));
  };
  const namesOf = (node) => {
    const names = new Set();
    if (ts.isFunctionLike(node)) {
      for (const p of node.parameters) bind(p.name, names);
      if (ts.isFunctionExpression(node) && node.name) names.add(node.name.text);
      if (node.body) bindVars(node.body, names);
    } else if (ts.isBlock(node) || ts.isModuleBlock(node)) bindStatements(node.statements, names);
    else if (ts.isCaseBlock(node)) node.clauses.forEach((c) => bindStatements(c.statements, names));
    else if (ts.isForStatement(node) || ts.isForInStatement(node) || ts.isForOfStatement(node)) {
      if (node.initializer && ts.isVariableDeclarationList(node.initializer)) bindList(node.initializer, names);
    } else if (ts.isCatchClause(node) && node.variableDeclaration) bind(node.variableDeclaration.name, names);
    return names;
  };
  return (id) => {
    for (let n = id.parent; n && !ts.isSourceFile(n); n = n.parent) {
      if (!declared.has(n)) declared.set(n, { id: declared.size + 1, names: namesOf(n) });
      const scope = declared.get(n);
      if (scope.names.has(id.text)) return scope.id;
    }
    return 0;
  };
}

function isIconsPackage(src) {
  return src === "@mui/icons-material" || src === "@mui/icons-material/esm";
}

function scanFile(ts, file, rel) {
  const text = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, scriptKind(ts, file));
  const iconLocals = new Map(); // ローカルの名前 → { base, variant }
  const namespaces = new Set(); // import * as Icons from '@mui/icons-material'
  const fontLocals = new Set();
  const svgIconLocals = new Set();
  const createLocals = new Set();
  const imports = new Map(); // ローカルの名前 → importした場所（独自のSVGアイコンの使用箇所を結ぶため）
  const scopeOf = scopeResolver(ts);
  /** importした名前への参照か（同じ名前の引数や変数で隠れていないか） */
  const refersTo = (locals, node) => ts.isIdentifier(node) && locals.has(node.text) && scopeOf(node) === 0;
  const tagNode = (el) => (ts.isJsxElement(el) ? el.openingElement.tagName : el.tagName);
  const out = { defaultName: null, uses: [], uncounted: [], defs: [], refs: [], imports };

  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !ts.isStringLiteral(st.moduleSpecifier) || !st.importClause) continue;
    const src = st.moduleSpecifier.text;
    const clause = st.importClause;
    const named = clause.namedBindings && ts.isNamedImports(clause.namedBindings) ? clause.namedBindings.elements : [];
    const single = src.match(/^@mui\/icons-material\/(?:esm\/)?([A-Za-z0-9]+)$/);
    if (single && clause.name) iconLocals.set(clause.name.text, splitVariant(single[1]));
    if (isIconsPackage(src)) {
      for (const el of named) {
        const imported = (el.propertyName ?? el.name).text;
        if (imported !== "default") iconLocals.set(el.name.text, splitVariant(imported));
      }
      if (clause.namedBindings && ts.isNamespaceImport(clause.namedBindings)) namespaces.add(clause.namedBindings.name.text);
      continue;
    }
    if (src === "@mui/material/Icon" && clause.name) fontLocals.add(clause.name.text);
    if (src === "@mui/material/SvgIcon" && clause.name) svgIconLocals.add(clause.name.text);
    if (/^@mui\/material\/utils(\/createSvgIcon)?$/.test(src) && clause.name) createLocals.add(clause.name.text);
    if (src === "@mui/material" || src === "@mui/material/utils") {
      for (const el of named) {
        const imported = (el.propertyName ?? el.name).text;
        if (imported === "Icon") fontLocals.add(el.name.text);
        if (imported === "SvgIcon") svgIconLocals.add(el.name.text);
        if (imported === "createSvgIcon") createLocals.add(el.name.text);
      }
      continue;
    }
    if (src.startsWith("@mui/")) continue;
    if (clause.name) imports.set(clause.name.text, { src, imported: "default" });
    for (const el of named) imports.set(el.name.text, { src, imported: (el.propertyName ?? el.name).text });
  }

  const declaration = (node) => {
    // const Name = createSvgIcon(...) / const Name = (props) => <SvgIcon>… / function Name() { return <SvgIcon>… }
    let n = node.parent;
    while (n && !ts.isVariableDeclaration(n) && !ts.isFunctionDeclaration(n) && !ts.isSourceFile(n)) n = n.parent;
    if (n && (ts.isVariableDeclaration(n) || ts.isFunctionDeclaration(n)) && n.name && ts.isIdentifier(n.name)) return n.name;
    return null;
  };
  for (const st of sf.statements) {
    // export default Name; / export default function Name() {} / export { Name as default };
    if (ts.isExportAssignment(st) && ts.isIdentifier(st.expression)) out.defaultName = st.expression.text;
    if (ts.isFunctionDeclaration(st) && st.name && st.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)) out.defaultName = st.name.text;
    if (ts.isExportDeclaration(st) && !st.moduleSpecifier && st.exportClause && ts.isNamedExports(st.exportClause)) {
      for (const el of st.exportClause.elements) if (el.name.text === "default" && el.propertyName) out.defaultName = el.propertyName.text;
    }
  }
  const isReference = (id) => {
    const p = id.parent;
    // export default Name; は定義を外へ出すだけで、使っている箇所ではない
    if (ts.isImportSpecifier(p) || ts.isImportClause(p) || ts.isNamespaceImport(p) || ts.isExportSpecifier(p) || ts.isExportAssignment(p)) return false;
    if (ts.isPropertyAccessExpression(p) && p.name === id) return false;
    if ((ts.isPropertyAssignment(p) || ts.isJsxAttribute(p) || ts.isPropertySignature(p) || ts.isMethodDeclaration(p)) && p.name === id) return false;
    if ((ts.isVariableDeclaration(p) || ts.isFunctionDeclaration(p) || ts.isParameter(p)) && p.name === id) return false;
    if (ts.isBindingElement(p) && (p.name === id || p.propertyName === id)) return false;
    if (ts.isJsxClosingElement(p)) return false;
    return true;
  };
  const seenSvgIconDefs = new Set();

  const visit = (node) => {
    if (ts.isIdentifier(node) && isReference(node)) {
      const scope = scopeOf(node);
      const icon = scope === 0 && iconLocals.get(node.text);
      if (icon) out.uses.push({ ...icon, style: "import", line: lineOf(sf, node) });
      else out.refs.push({ name: node.text, scope, line: lineOf(sf, node) });
    }
    // Icons.Add は数え、Icons[name] は数えられない箇所にする
    if (ts.isPropertyAccessExpression(node) && !ts.isJsxClosingElement(node.parent) && refersTo(namespaces, node.expression)) {
      out.uses.push({ ...splitVariant(node.name.text), style: "import", line: lineOf(sf, node) });
    }
    if (ts.isElementAccessExpression(node) && refersTo(namespaces, node.expression)) {
      const name = literalText(ts, node.argumentExpression);
      if (name) out.uses.push({ ...splitVariant(name), style: "import", line: lineOf(sf, node) });
      else out.uncounted.push({ line: lineOf(sf, node), text: lineText(sf, node), reason: "namespace" });
    }
    if ((ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) && refersTo(fontLocals, tagNode(node))) {
      let variant = "Filled";
      for (const a of attributesOf(ts, node)) {
        if (!ts.isJsxAttribute(a) || !["baseClassName", "className"].includes(a.name.getText())) continue;
        const v = attrValue(ts, a);
        const cls = v && v.split(/\s+/).find((c) => FONT_CLASS_VARIANT[c]);
        if (cls) variant = FONT_CLASS_VARIANT[cls];
      }
      const children = ts.isJsxElement(node) ? node.children.filter((c) => !(ts.isJsxText(c) && !c.text.trim())) : [];
      let name = null;
      if (children.length === 1 && ts.isJsxText(children[0])) name = children[0].text.trim();
      else if (children.length === 1 && ts.isJsxExpression(children[0])) name = literalText(ts, children[0].expression);
      if (name && /^[a-z0-9_]+$/.test(name)) {
        out.uses.push({ ...{ base: fontToComponent(name), variant }, style: "font", font: name, line: lineOf(sf, node) });
      } else {
        // 中身が無いものは、クラス名で選ぶ別のフォント（Font Awesomeなど）か、propsで渡しているもの
        out.uncounted.push({ line: lineOf(sf, node), text: lineText(sf, node), reason: children.length ? "font" : "fontEmpty" });
      }
    }
    if (ts.isCallExpression(node) && refersTo(createLocals, node.expression)) {
      const id = declaration(node);
      const name = id?.text ?? literalText(ts, node.arguments[1]);
      // export default createSvgIcon(…, 'Name') は、2つめの引数の名前で扱う
      if (name && !id && ts.isExportAssignment(node.parent)) out.defaultName = name;
      if (name) out.defs.push({ name, scope: id ? scopeOf(id) : 0, kind: "createSvgIcon", line: lineOf(sf, node), shapes: node.arguments[0] ? jsxShapes(ts, node.arguments[0]) : [] });
    }
    if ((ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) && refersTo(svgIconLocals, tagNode(node))) {
      const id = declaration(node);
      const name = id?.text;
      if (name && /^[A-Z]/.test(name) && !seenSvgIconDefs.has(name)) {
        seenSvgIconDefs.add(name);
        out.defs.push({ name, scope: scopeOf(id), kind: "SvgIcon", line: lineOf(sf, node), shapes: jsxShapes(ts, node) });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

// ---- まとめる ----

function groupOf(rel, depth) {
  const dir = path.posix.dirname(rel);
  if (dir === ".") return ".";
  return depth > 0 ? dir.split("/").slice(0, depth).join("/") : dir;
}

function resolveImport(fromRel, src, known) {
  if (!src.startsWith(".")) return null;
  const base = path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), src));
  const candidates = [base, ...[".tsx", ".ts", ".jsx", ".js", ".mjs"].flatMap((e) => [base + e, `${base}/index${e}`])];
  return candidates.find((c) => known.has(c)) ?? null;
}

/** 外のパッケージからのimportか。@/のような別名のパスと、リポジトリの中のパッケージは外に数えない */
function externalChecker(root) {
  let declared = {};
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    declared = { ...pkg.peerDependencies, ...pkg.devDependencies, ...pkg.dependencies };
  } catch {}
  const cache = new Map();
  const check = (name) => {
    for (let dir = root; ; dir = path.dirname(dir)) {
      const installed = path.join(dir, "node_modules", name);
      if (fs.existsSync(installed)) return fs.realpathSync(installed).split(path.sep).includes("node_modules");
      if (path.dirname(dir) === dir) break;
    }
    return Object.hasOwn(declared, name) && !/^(workspace|file|link|portal):/.test(declared[name]);
  };
  return (src) => {
    const name = src.match(/^(@[^/]+\/[^/]+|[^@./~#][^/]*)/)?.[0];
    if (!name) return false;
    if (!cache.has(name)) cache.set(name, check(name));
    return cache.get(name);
  };
}

/**
 * プロジェクトを読んで、アイコンごとの使用箇所を返す。
 * @param {string} root プロジェクトのフォルダ
 * @param {{ src?: string, groupDepth?: number }} options src: 読むフォルダ（既定はsrcがあればsrc、無ければroot）。groupDepth: まとまりにするフォルダの深さ（0はファイルのあるフォルダ）
 */
export function scanIcons(root, { src, groupDepth = 0 } = {}) {
  const base = path.resolve(root);
  const srcDir = path.resolve(base, src ?? (fs.existsSync(path.join(base, "src")) ? "src" : "."));
  const ts = loadTypescript(base);
  const pkg = findIconsMaterial(base);
  const files = listFiles(srcDir);
  const rels = new Map(files.map((f) => [path.relative(base, f).split(path.sep).join("/"), f]));
  const scanned = new Map();
  for (const [rel, file] of rels) scanned.set(rel, scanFile(ts, file, rel));

  const icons = new Map();
  const iconFor = (baseName) => {
    if (!icons.has(baseName)) icons.set(baseName, { name: baseName, font: new Set(), styles: { import: 0, font: 0 }, variants: {}, count: 0, locations: [] });
    return icons.get(baseName);
  };
  const uncounted = [];
  const filesWithIcons = new Set();
  for (const [rel, r] of scanned) {
    for (const u of r.uses) {
      const icon = iconFor(u.base);
      icon.count++;
      icon.styles[u.style]++;
      icon.variants[u.variant] = (icon.variants[u.variant] ?? 0) + 1;
      if (u.font) icon.font.add(u.font);
      icon.locations.push({ file: rel, line: u.line, style: u.style, variant: u.variant, group: groupOf(rel, groupDepth) });
      filesWithIcons.add(rel);
    }
    for (const x of r.uncounted) uncounted.push({ file: rel, ...x });
  }

  // 独自のSVGアイコン: 定義した名前を、同じファイルの参照と、その定義をimportしたファイルの参照で数える
  const defs = [];
  for (const [rel, r] of scanned) for (const d of r.defs) defs.push({ ...d, file: rel });
  const isExternal = externalChecker(base);
  const custom = defs.map((d) => {
    const locations = [];
    for (const [rel, r] of scanned) {
      const locals = new Set();
      for (const [name, imp] of r.imports) {
        const target = resolveImport(rel, imp.src, rels);
        if (target) {
          if (target !== d.file) continue;
          // default importは好きな名前を付けられるので、定義のファイルが何をdefaultで出しているかで結ぶ
          const { defaultName } = scanned.get(target);
          if (imp.imported === "default" ? (defaultName ?? name) === d.name : imp.imported === d.name) locals.add(name);
          continue;
        }
        // 別名のimport（@/components/iconsなど）は場所を解けないので、同じ名前の定義が1つだけなら結ぶ
        const sameName = imp.imported === d.name || (imp.imported === "default" && name === d.name);
        if (sameName && !isExternal(imp.src) && defs.filter((x) => x.name === d.name).length === 1) locals.add(name);
      }
      for (const ref of r.refs) {
        const own = rel === d.file && ref.name === d.name && ref.scope === d.scope && ref.line !== d.line;
        if (own || (locals.has(ref.name) && ref.scope === 0)) locations.push({ file: rel, line: ref.line, group: groupOf(rel, groupDepth) });
      }
    }
    for (const l of locations) filesWithIcons.add(l.file);
    return { name: d.name, kind: d.kind, file: d.file, line: d.line, shapes: d.shapes.length ? d.shapes : null, count: locations.length, locations };
  });

  // 形と、入っている@mui/icons-materialに実在するか
  const shapeCache = new Map();
  const lookup = (name) => {
    if (!pkg) return { exists: null, shapes: null };
    if (!shapeCache.has(name)) {
      const file = [".mjs", ".js"].map((e) => path.join(pkg.dir, name + e)).find((f) => fs.existsSync(f));
      shapeCache.set(name, file ? { exists: true, shapes: packageShapes(ts, file) } : { exists: false, shapes: null });
    }
    return shapeCache.get(name);
  };
  const list = [...icons.values()].map((icon) => {
    const variants = Object.keys(icon.variants).sort((a, b) => icon.variants[b] - icon.variants[a] || VARIANTS.indexOf(a) - VARIANTS.indexOf(b));
    const exists = Object.fromEntries(variants.map((v) => [v, lookup(fullName(icon.name, v)).exists]));
    // 描くのは、いちばん多く使っている変種。引けなければ、ほかの変種、塗りの順に試す
    const shown = [...variants, "Filled"].find((v) => lookup(fullName(icon.name, v)).shapes?.length);
    const styles = Object.entries(icon.styles).filter(([, n]) => n > 0).map(([s]) => s);
    return {
      name: icon.name,
      font: [...icon.font].sort(),
      fontName: [...icon.font][0] ?? componentToFont(icon.name),
      count: icon.count,
      // importの1行とコピーに使う名前。いちばん多く使っている変種の名前にする
      importName: fullName(icon.name, variants[0]),
      styles: icon.styles,
      variants: icon.variants,
      mixed: { styles: styles.length > 1, variants: variants.length > 1 },
      exists,
      shown: shown ?? null,
      shapes: shown ? lookup(fullName(icon.name, shown)).shapes : null,
      locations: icon.locations.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line),
    };
  });
  list.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const groups = new Map();
  for (const icon of list) for (const l of icon.locations) {
    if (!groups.has(l.group)) groups.set(l.group, new Map());
    const g = groups.get(l.group);
    g.set(icon.name, (g.get(icon.name) ?? 0) + 1);
  }

  return {
    project: path.basename(base),
    src: path.relative(base, srcDir).split(path.sep).join("/") || ".",
    groupDepth,
    iconsMaterial: pkg ? { version: pkg.version } : null,
    files: { scanned: files.length, withIcons: filesWithIcons.size },
    summary: {
      icons: list.length,
      import: list.reduce((n, i) => n + i.styles.import, 0),
      font: list.reduce((n, i) => n + i.styles.font, 0),
      custom: custom.length,
      uncounted: uncounted.length,
      mixed: list.filter((i) => i.mixed.styles || i.mixed.variants).length,
      missing: list.filter((i) => Object.values(i.exists).includes(false)).length,
    },
    icons: list,
    groups: [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([name, m]) => ({ name, icons: [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([n, count]) => ({ name: n, count })) })),
    custom: custom.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
    uncounted: uncounted.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line),
  };
}

// ---- HTML ----

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const kebab = (k) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());

/** 形の並びを、SVGの中身の文字にする。要素と属性は決めたものだけを通し、値はエスケープする */
export function shapesToSvg(shapes) {
  if (!shapes?.length) return "";
  return shapes
    .filter((s) => SHAPE_TAGS.has(s.tag))
    .map((s) => `<${s.tag} ${Object.entries(s.attrs).filter(([k]) => SHAPE_ATTRS.has(k)).map(([k, v]) => `${kebab(k)}="${esc(v)}"`).join(" ")}/>`)
    .join("");
}

// 書き出したHTMLに入れる印。上書きしてよいファイルかをこれで見分ける
const GENERATOR = '<meta name="generator" content="mui-migrate icons">';

const TEXT = {
  ja: {
    title: "アイコンの一覧",
    lead: (r) => `${r.project}（${r.src}）で使っているアイコン。${r.files.scanned}ファイルを読み、${r.files.withIcons}ファイルで見つかりました。`,
    pkg: (r) => (r.iconsMaterial ? `形と実在の確認は、入っている@mui/icons-material ${r.iconsMaterial.version}によるものです。` : "@mui/icons-materialが入っていないので、形を描けず、実在も確かめていません（未確認）。"),
    stats: ["アイコンの種類", "importの書き方", "フォントの書き方", "独自のSVG", "数えられなかった箇所"],
    unitKind: "種類", unitPlace: "か所", unitDef: "個",
    search: "名前で探す（addでもAddでも）",
    tabs: ["全アイコン", "まとまり別", "独自のSVG"],
    empty: "当たるものがありません。",
    mixedStyles: "書き方が混在",
    mixedVariants: "変種が混在",
    missing: "見つからない名前",
    copyName: "名前をコピー",
    copyImport: "importをコピー",
    copyFailed: "コピーできませんでした。文字を選んでコピーしてください。",
    close: "閉じる",
    importLine: "importの書き方",
    fontLine: "フォントの書き方",
    fontUnknown: "数字で始まる名前は、フォントの名前を作れません。",
    exists: { true: "@mui/icons-materialにある", false: "@mui/icons-materialに無い", null: "未確認" },
    variants: "使っている変種",
    places: "使用箇所",
    styleName: { import: "import", font: "フォント" },
    noShape: "形を取れませんでした",
    defined: "定義",
    kind: { createSvgIcon: "createSvgIcon", SvgIcon: "SvgIconを返す部品" },
    uncountedTitle: (n) => `数えられなかった箇所（${n}か所）`,
    uncountedNote: "名前を式で組み立てているか、中身が無いので、どのアイコンかを読み取れません。",
    reason: { font: "<Icon>の中身が式", fontEmpty: "<Icon>に中身が無い（クラス名で選ぶ別のフォントか、propsで渡している）", namespace: "Icons[式]で選んでいる" },
    theme: ["表示テーマ", "自動", "ライト", "ダーク"],
    noCustom: "独自のSVGアイコンはありません。",
    cardHint: "押すと名前をコピーします",
  },
  en: {
    title: "Icons in use",
    lead: (r) => `Icons used in ${r.project} (${r.src}). Read ${r.files.scanned} files; found icons in ${r.files.withIcons}.`,
    pkg: (r) => (r.iconsMaterial ? `Shapes and existence come from the installed @mui/icons-material ${r.iconsMaterial.version}.` : "@mui/icons-material is not installed, so shapes are not drawn and existence is not checked (unchecked)."),
    stats: ["Icons", "Imports", "Font icons", "Custom SVG", "Not counted"],
    unitKind: "", unitPlace: "", unitDef: "",
    search: "Search by name (add or Add)",
    tabs: ["All icons", "By folder", "Custom SVG"],
    empty: "Nothing matches.",
    mixedStyles: "Mixed styles",
    mixedVariants: "Mixed variants",
    missing: "Name not found",
    copyName: "Copy name",
    copyImport: "Copy import",
    copyFailed: "Could not copy. Select the text and copy it.",
    close: "Close",
    importLine: "Import",
    fontLine: "Font",
    fontUnknown: "No font name can be made for a name that starts with a number.",
    exists: { true: "in @mui/icons-material", false: "not in @mui/icons-material", null: "unchecked" },
    variants: "Variants used",
    places: "Used at",
    styleName: { import: "import", font: "font" },
    noShape: "Shape not available",
    defined: "Defined in",
    kind: { createSvgIcon: "createSvgIcon", SvgIcon: "Component returning SvgIcon" },
    uncountedTitle: (n) => `Not counted (${n})`,
    uncountedNote: "The name is built by an expression or missing, so the icon cannot be read.",
    reason: { font: "<Icon> content is an expression", fontEmpty: "<Icon> has no content (another font chosen by class name, or passed through props)", namespace: "Chosen with Icons[expression]" },
    theme: ["Theme", "Auto", "Light", "Dark"],
    noCustom: "No custom SVG icons.",
    cardHint: "Click to copy the name",
  },
};

/** 集めた結果を、外のファイルを読まない1枚のHTMLにする */
export function renderPage(result, { lang = "ja" } = {}) {
  const L = TEXT[lang] ?? TEXT.ja;
  const data = {
    ...result,
    icons: result.icons.map(({ shapes, ...i }) => ({ ...i, svg: shapesToSvg(shapes) })),
    custom: result.custom.map(({ shapes, ...c }) => ({ ...c, svg: shapesToSvg(shapes) })),
  };
  const strings = Object.fromEntries(Object.entries(L).filter(([, v]) => typeof v !== "function"));
  const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  const s = result.summary;
  const stat = (label, value, unit) => `<div class="stat"><dt>${esc(label)}</dt><dd><span class="num">${value}</span>${unit ? `<span class="unit">${esc(unit)}</span>` : ""}</dd></div>`;
  return `<!DOCTYPE html>
<html lang="${lang === "en" ? "en" : "ja"}">
<head>
<meta charset="utf-8">
${GENERATOR}
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(L.title)} — ${esc(result.project)}</title>
<style>
/* 色の役目: 中立色は無彩色。cyanは操作と選択中、orangeは注意（書き方の混在・見つからない名前） */
:root {
  --bg: oklch(0.975 0 0); --surface: oklch(1 0 0); --surface-2: oklch(0.95 0 0); --line: oklch(0.86 0 0);
  --fg: oklch(0.2 0 0); --muted: oklch(0.45 0 0); --accent: oklch(0.5 0.12 230); --on-accent: oklch(1 0 0);
  --warn: oklch(0.5 0.13 60); --warn-weak: oklch(0.95 0.05 75); --overlay: oklch(1 0 0 / 0.86); --shade: oklch(0 0 0 / 0.35);
  color-scheme: light;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: oklch(0.27 0 0); --surface: oklch(0.305 0 0); --surface-2: oklch(0.345 0 0); --line: oklch(0.42 0 0);
    --fg: oklch(0.97 0 0); --muted: oklch(0.78 0 0); --accent: oklch(0.84 0.11 215); --on-accent: oklch(0.2 0 0);
    --warn: oklch(0.82 0.14 70); --warn-weak: oklch(0.36 0.05 70); --overlay: oklch(0.3 0 0 / 0.86); --shade: oklch(0 0 0 / 0.55);
    color-scheme: dark;
  }
}
:root[data-theme="dark"] {
  --bg: oklch(0.27 0 0); --surface: oklch(0.305 0 0); --surface-2: oklch(0.345 0 0); --line: oklch(0.42 0 0);
  --fg: oklch(0.97 0 0); --muted: oklch(0.78 0 0); --accent: oklch(0.84 0.11 215); --on-accent: oklch(0.2 0 0);
  --warn: oklch(0.82 0.14 70); --warn-weak: oklch(0.36 0.05 70); --overlay: oklch(0.3 0 0 / 0.86); --shade: oklch(0 0 0 / 0.55);
  color-scheme: dark;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 15px/1.6 system-ui, "Hiragino Sans", "Yu Gothic UI", sans-serif; }
code, .mono { font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; font-size: 13px; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.wrap { max-width: 1200px; margin: 0 auto; padding: 24px clamp(12px, 3vw, 32px) 64px; }
header { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px 24px; }
h1 { margin: 0; font-size: 24px; }
.lead, .note { margin: 4px 0 0; color: var(--muted); font-size: 14px; }
.theme { display: inline-flex; gap: 2px; padding: 2px; border-radius: 11px; background: var(--surface-2); box-shadow: inset 0 0 0 1px var(--line); }
.theme button, .tabs button { min-height: 40px; padding: 0 14px; border: 0; border-radius: 8px; background: transparent; color: var(--muted); font: inherit; font-size: 14px; cursor: pointer; }
.theme button[aria-pressed="true"], .tabs button[aria-selected="true"] { background: var(--surface); color: var(--fg); box-shadow: 0 0 0 1px var(--line); font-weight: 600; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 8px; margin: 20px 0 0; padding: 0; }
.stat { margin: 0; padding: 12px 16px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.stat dt { color: var(--muted); font-size: 13px; }
.stat dd { margin: 0; }
.num { font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; }
.unit { margin-left: 2px; color: var(--muted); font-size: 13px; }
.controls { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin: 20px 0 12px; }
.search { flex: 1 1 280px; display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--muted); }
.search input { min-height: 44px; padding: 0 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); color: var(--fg); font: inherit; }
.tabs { display: inline-flex; flex-wrap: wrap; gap: 2px; padding: 2px; border-radius: 11px; background: var(--surface-2); box-shadow: inset 0 0 0 1px var(--line); }
.count { color: var(--muted); font-size: 13px; margin: 0 0 8px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
.card { position: relative; display: flex; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.card .main { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 16px 8px 12px; border: 0; border-radius: 12px; background: transparent; color: inherit; font: inherit; cursor: pointer; }
.card .main:hover { background: var(--surface-2); }
.card .more { position: absolute; top: 4px; right: 4px; width: 44px; height: 44px; border: 0; border-radius: 10px; background: transparent; color: var(--muted); font: inherit; font-size: 18px; cursor: pointer; }
.card .more:hover { background: var(--surface-2); color: var(--fg); }
.glyph { width: 32px; height: 32px; fill: currentColor; }
.glyph-none { display: grid; place-items: center; width: 32px; height: 32px; border: 1px dashed var(--line); border-radius: 6px; color: var(--muted); font-size: 12px; }
.name { max-width: 100%; overflow-wrap: anywhere; text-align: center; font-size: 13px; font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; }
.times { max-width: 100%; color: var(--muted); font-size: 12px; overflow-wrap: anywhere; text-align: center; }
.card, .grid > * { min-width: 0; }
.badges { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
.badge { display: inline-flex; align-items: center; gap: 4px; padding: 0 8px; border-radius: 999px; background: var(--warn-weak); color: var(--fg); font-size: 12px; }
.badge::before { content: "!"; color: var(--warn); font-weight: 700; }
section.group { margin: 0 0 24px; }
section.group h2 { margin: 0 0 8px; font-size: 15px; overflow-wrap: anywhere; font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; }
details.uncounted { margin: 16px 0 0; padding: 12px 16px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
details.uncounted summary { cursor: pointer; min-height: 32px; }
.places { margin: 8px 0 0; padding: 0; list-style: none; }
.places li { padding: 6px 0; border-top: 1px solid var(--line); font-size: 13px; overflow-wrap: anywhere; }
.places li:first-child { border-top: 0; }
.places .tag { display: inline-block; margin-left: 8px; color: var(--muted); white-space: nowrap; }
dialog { width: min(640px, calc(100vw - 24px)); max-height: calc(100vh - 48px); padding: 0; border: 1px solid var(--line); border-radius: 16px; background: var(--overlay); color: var(--fg); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
dialog::backdrop { background: var(--shade); }
.dlg { padding: 20px 24px 24px; }
.dlg-head { display: flex; align-items: center; gap: 16px; }
.dlg-head .glyph { width: 72px; height: 72px; }
.dlg-head .glyph-none { width: 72px; height: 72px; }
.dlg-head h2 { margin: 0; font-size: 20px; overflow-wrap: anywhere; font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; }
.dlg-head .close { margin-left: auto; min-width: 44px; min-height: 44px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); color: var(--fg); font: inherit; cursor: pointer; }
.rows { display: grid; grid-template-columns: max-content 1fr; gap: 8px 16px; margin: 16px 0 0; }
.rows dt { color: var(--muted); font-size: 13px; padding-top: 2px; }
.rows dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
.rows code { display: block; padding: 6px 10px; border-radius: 8px; background: var(--surface-2); white-space: pre-wrap; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 0; }
.actions button { min-height: 44px; padding: 0 16px; border: 1px solid var(--accent); border-radius: 10px; background: var(--accent); color: var(--on-accent); font: inherit; font-weight: 600; cursor: pointer; }
.actions button.secondary { background: var(--surface); color: var(--fg); border-color: var(--line); }
.status { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); padding: 10px 16px; border-radius: 10px; background: var(--fg); color: var(--bg); font-size: 14px; pointer-events: none; opacity: 0; }
.status.show { opacity: 1; }
@media (max-width: 600px) {
  .rows { grid-template-columns: 1fr; }
  .grid { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); }
}
@media (prefers-reduced-motion: no-preference) { .status { transition: opacity 0.15s; } }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1>${esc(L.title)}</h1>
      <p class="lead">${esc(L.lead(result))}</p>
      <p class="note">${esc(L.pkg(result))}</p>
    </div>
    <div class="theme" role="group" aria-label="${esc(L.theme[0])}">
      <button type="button" data-theme-choice="auto" aria-pressed="true">${esc(L.theme[1])}</button>
      <button type="button" data-theme-choice="light" aria-pressed="false">${esc(L.theme[2])}</button>
      <button type="button" data-theme-choice="dark" aria-pressed="false">${esc(L.theme[3])}</button>
    </div>
  </header>
  <dl class="stats">
    ${stat(L.stats[0], s.icons, L.unitKind)}
    ${stat(L.stats[1], s.import, L.unitPlace)}
    ${stat(L.stats[2], s.font, L.unitPlace)}
    ${stat(L.stats[3], s.custom, L.unitDef)}
    ${stat(L.stats[4], s.uncounted, L.unitPlace)}
  </dl>
  ${result.uncounted.length ? `<details class="uncounted"><summary>${esc(L.uncountedTitle(result.uncounted.length))}</summary><p class="note">${esc(L.uncountedNote)}</p><ul class="places">${result.uncounted.map((u) => `<li><span class="mono">${esc(u.file)}:${u.line}</span><span class="tag">${esc(L.reason[u.reason])}</span><br><code>${esc(u.text)}</code></li>`).join("")}</ul></details>` : ""}
  <div class="controls">
    <label class="search">${esc(L.search)}<input type="search" id="q" autocomplete="off" spellcheck="false"></label>
    <div class="tabs" role="tablist" aria-label="${esc(L.title)}">
      ${L.tabs.map((name, i) => `<button type="button" role="tab" id="tab-${i}" aria-controls="panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(name)}</button>`).join("")}
    </div>
  </div>
  <div id="panel" role="tabpanel" aria-labelledby="tab-0"></div>
</div>
<dialog id="dlg" aria-labelledby="dlg-title"><div class="dlg" id="dlg-body"></div></dialog>
<div class="status" id="status" role="status" aria-live="polite"></div>
<script>
const DATA = ${json(data)};
const T = ${json(strings)};
const LANG = ${json(lang === "en" ? "en" : "ja")};
const fmt = {
  shown: (n, all) => LANG === "en" ? "Showing " + n + " of " + all : all + "件中" + n + "件を表示",
  times: (n) => LANG === "en" ? n + "×" : n + "回",
  detail: (n) => LANG === "en" ? "Details of " + n : n + "の詳細",
  copied: (s) => (LANG === "en" ? "Copied: " : "コピーしました: ") + s,
  groupNote: (d) => d > 0 ? (LANG === "en" ? "Grouped by the first " + d + " folder level(s) (change with --group-depth)." : "フォルダの上から" + d + "段でまとめています（--group-depthで変えられます）。") : (LANG === "en" ? "Grouped by the folder of each file (change with --group-depth)." : "ファイルのあるフォルダごとにまとめています（--group-depthで変えられます）。"),
};
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const key = (s) => String(s).toLowerCase().replace(/[\\s_-]+/g, "");
const byName = new Map(DATA.icons.map((i) => [i.name, i]));
let tab = 0;

const glyph = (svg) => svg ? '<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + svg + '</svg>' : '<span class="glyph-none" aria-hidden="true">?</span>';
const matches = (names, q) => !q || names.some((n) => key(n).includes(q));
const importName = (icon) => icon.importName;
// 使っている変種の名前（AddOutlinedなど）でも探せるようにする
const namesOf = (icon) => [icon.name, ...icon.font, ...Object.keys(icon.variants).map((v) => v === "Filled" ? icon.name : icon.name + v)];
const badges = (icon) => {
  const b = [];
  if (icon.mixed && icon.mixed.styles) b.push(T.mixedStyles);
  if (icon.mixed && icon.mixed.variants) b.push(T.mixedVariants);
  if (icon.exists && Object.values(icon.exists).includes(false)) b.push(T.missing);
  return b.length ? '<span class="badges">' + b.map((x) => '<span class="badge">' + esc(x) + '</span>').join("") + '</span>' : "";
};
function card(item, count, kind) {
  const copy = kind === "custom" ? item.name : importName(item);
  // 独自のアイコンは同じ名前がほかのファイルにもあるので、詳細は並びの番号で引く
  const ref = kind === "custom" ? String(DATA.custom.indexOf(item)) : item.name;
  return '<li class="card"><button type="button" class="main" data-copy="' + esc(copy) + '" title="' + esc(T.cardHint) + '">' + glyph(item.svg) +
    '<span class="name">' + esc(copy) + '</span><span class="times">' + esc(fmt.times(count)) + '</span>' + (kind === "custom" ? '<span class="times mono">' + esc(item.file) + '</span>' : badges(item)) + '</button>' +
    '<button type="button" class="more" data-open="' + esc(ref) + '" data-kind="' + kind + '" aria-label="' + esc(fmt.detail(kind === "custom" ? copy + " (" + item.file + ")" : copy)) + '">…</button></li>';
}
function render() {
  const q = key($("#q").value.trim());
  const panel = $("#panel");
  panel.setAttribute("aria-labelledby", "tab-" + tab);
  if (tab === 0) {
    const hits = DATA.icons.filter((i) => matches(namesOf(i), q));
    panel.innerHTML = '<p class="count">' + esc(fmt.shown(hits.length, DATA.icons.length)) + '</p>' +
      (hits.length ? '<ul class="grid">' + hits.map((i) => card(i, i.count, "icon")).join("") + '</ul>' : '<p>' + esc(T.empty) + '</p>');
  } else if (tab === 1) {
    const parts = DATA.groups.map((g) => {
      const items = g.icons.filter((x) => { const i = byName.get(x.name); return matches(namesOf(i), q); });
      return items.length ? '<section class="group"><h2>' + esc(g.name) + '</h2><ul class="grid">' + items.map((x) => card(byName.get(x.name), x.count, "icon")).join("") + '</ul></section>' : "";
    }).join("");
    panel.innerHTML = '<p class="count">' + esc(fmt.groupNote(DATA.groupDepth)) + '</p>' + (parts || '<p>' + esc(T.empty) + '</p>');
  } else {
    const hits = DATA.custom.filter((c) => matches([c.name], q));
    panel.innerHTML = !DATA.custom.length ? '<p>' + esc(T.noCustom) + '</p>' : '<p class="count">' + esc(fmt.shown(hits.length, DATA.custom.length)) + '</p>' +
      (hits.length ? '<ul class="grid">' + hits.map((c) => card(c, c.count, "custom")).join("") + '</ul>' : '<p>' + esc(T.empty) + '</p>');
  }
}

let statusTimer;
function say(text) {
  const s = $("#status");
  s.textContent = text;
  s.classList.add("show");
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => s.classList.remove("show"), 1800);
}
// ファイルで開いたページでもコピーできるよう、使えないときは選択してコピーする方法に切り替える
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.append(ta); ta.select();
    const ok = document.execCommand && document.execCommand("copy");
    ta.remove();
    if (!ok) { say(T.copyFailed); return; }
  }
  say(fmt.copied(text));
}

function openDetail(name, kind, opener) {
  const dlg = $("#dlg");
  const body = $("#dlg-body");
  const places = (list) => '<ul class="places">' + list.map((l) => '<li><span class="mono">' + esc(l.file) + ':' + l.line + '</span>' + (l.style ? '<span class="tag">' + esc(T.styleName[l.style]) + (l.variant && l.variant !== "Filled" ? " · " + esc(l.variant) : "") + '</span>' : "") + '</li>').join("") + '</ul>';
  if (kind === "custom") {
    const c = DATA.custom[Number(name)];
    body.innerHTML = '<div class="dlg-head">' + (c.svg ? glyph(c.svg) : '<span class="glyph-none" aria-hidden="true">?</span>') + '<h2 id="dlg-title">' + esc(c.name) + '</h2><button type="button" class="close" data-close aria-label="' + esc(T.close) + '">×</button></div>' +
      '<dl class="rows"><dt>' + esc(T.defined) + '</dt><dd><span class="mono">' + esc(c.file) + ':' + c.line + '</span>（' + esc(T.kind[c.kind]) + '）' + (c.svg ? "" : '<br>' + esc(T.noShape)) + '</dd>' +
      '<dt>' + esc(T.places) + '（' + c.count + '）</dt><dd>' + places(c.locations) + '</dd></dl>' +
      '<div class="actions"><button type="button" data-copy="' + esc(c.name) + '">' + esc(T.copyName) + '</button></div>';
  } else {
    const i = byName.get(name);
    const full = importName(i);
    const importLine = "import " + full + "Icon from '@mui/icons-material/" + full + "';";
    const fontLine = i.fontName ? "<Icon>" + i.fontName + "</Icon>" : null;
    const variants = Object.entries(i.variants).map(([v, n]) => v + " " + fmt.times(n) + "（" + T.exists[String(i.exists[v])] + "）");
    body.innerHTML = '<div class="dlg-head">' + glyph(i.svg) + '<h2 id="dlg-title">' + esc(full) + '</h2><button type="button" class="close" data-close aria-label="' + esc(T.close) + '">×</button></div>' +
      (badges(i) ? '<p>' + badges(i) + '</p>' : "") +
      '<dl class="rows"><dt>' + esc(T.importLine) + '</dt><dd><code>' + esc(importLine) + '</code></dd>' +
      '<dt>' + esc(T.fontLine) + '</dt><dd>' + (fontLine ? '<code>' + esc(fontLine) + '</code>' : esc(T.fontUnknown)) + '</dd>' +
      '<dt>' + esc(T.variants) + '</dt><dd>' + variants.map(esc).join("<br>") + '</dd>' +
      (i.svg ? "" : '<dt></dt><dd>' + esc(T.noShape) + '</dd>') +
      '<dt>' + esc(T.places) + '（' + i.count + '）</dt><dd>' + places(i.locations) + '</dd></dl>' +
      '<div class="actions"><button type="button" data-copy="' + esc(importLine) + '">' + esc(T.copyImport) + '</button><button type="button" class="secondary" data-copy="' + esc(full) + '">' + esc(T.copyName) + '</button></div>';
  }
  dlg.returnFocus = opener;
  dlg.showModal();
  body.querySelector("[data-close]").focus();
}

document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-copy]");
  if (c) { copy(c.dataset.copy); return; }
  const o = e.target.closest("[data-open]");
  if (o) { openDetail(o.dataset.open, o.dataset.kind, o); return; }
  if (e.target.closest("[data-close]")) $("#dlg").close();
});
// 外側（背景）を押したら閉じる
$("#dlg").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$("#dlg").addEventListener("close", (e) => { if (e.currentTarget.returnFocus && document.contains(e.currentTarget.returnFocus)) e.currentTarget.returnFocus.focus(); });
$("#q").addEventListener("input", render);

// タブは矢印キーで移る（選ばれたタブだけをTabで止まる位置にする）
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(i, focus) {
  tab = i;
  tabs.forEach((t, j) => { t.setAttribute("aria-selected", String(j === i)); t.tabIndex = j === i ? 0 : -1; });
  if (focus) tabs[i].focus();
  render();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(i, false));
  t.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { e.preventDefault(); selectTab((i + d + tabs.length) % tabs.length, true); }
    if (e.key === "Home") { e.preventDefault(); selectTab(0, true); }
    if (e.key === "End") { e.preventDefault(); selectTab(tabs.length - 1, true); }
  });
});

// 表示テーマ: 自動はOSの設定に従う。選んだものは残す（保存できない環境でも自動で表示する）
(function () {
  const KEY = "mui-icons:theme";
  const root = document.documentElement;
  const buttons = document.querySelectorAll("[data-theme-choice]");
  function apply(choice) {
    if (choice === "light" || choice === "dark") root.setAttribute("data-theme", choice);
    else root.removeAttribute("data-theme");
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeChoice === choice)));
  }
  let saved = "auto";
  try { saved = localStorage.getItem(KEY) || "auto"; } catch (e) {}
  apply(saved);
  buttons.forEach((b) => b.addEventListener("click", () => {
    apply(b.dataset.themeChoice);
    try { localStorage.setItem(KEY, b.dataset.themeChoice); } catch (e) {}
  }));
})();
render();
</script>
</body>
</html>
`;
}

// ---- コマンド ----

function printSummary(result, t) {
  const s = result.summary;
  console.log(t(`対象: ${result.project}（${result.src}、${result.files.scanned}ファイル、アイコンのあるファイル${result.files.withIcons}）`, `Target: ${result.project} (${result.src}, ${result.files.scanned} files, ${result.files.withIcons} with icons)`));
  console.log(t(`@mui/icons-material: ${result.iconsMaterial?.version ?? "見つからない（形と実在は未確認）"}`, `@mui/icons-material: ${result.iconsMaterial?.version ?? "not found (shapes and existence unchecked)"}`));
  console.log(t(`アイコン${s.icons}種類 / importの書き方${s.import}か所 / フォントの書き方${s.font}か所 / 独自のSVG${s.custom}個 / 数えられなかった箇所${s.uncounted}か所`, `${s.icons} icons / ${s.import} imports / ${s.font} font icons / ${s.custom} custom SVG / ${s.uncounted} not counted`));
  if (s.mixed) console.log(t(`書き方か変種が混ざっているアイコン: ${s.mixed}種類`, `Icons with mixed styles or variants: ${s.mixed}`));
  if (s.missing) console.log(t(`@mui/icons-materialに見つからない名前: ${s.missing}種類`, `Names not found in @mui/icons-material: ${s.missing}`));
}

/** 書き出してよい場所か。前に書き出した一覧と空のファイルだけを上書きし、ソースやほかのHTMLは消さない */
function outputProblem(file, t) {
  if (!fs.existsSync(file)) return null;
  const stat = fs.statSync(file);
  if (stat.isDirectory()) return t(`${file} はフォルダです。--outには書き出すファイルを指定してください`, `${file} is a folder. Give a file to --out`);
  if (!stat.isFile() || stat.size === 0 || fs.readFileSync(file, "utf8").includes(GENERATOR)) return null;
  return t(`${file} は、この道具が書き出したファイルではないので上書きしません。--outに別の名前を指定してください`, `${file} was not written by this tool, so it is not overwritten. Give another name to --out`);
}

// シンボリックリンク越しに呼ばれても動くように、実体のパスで比べる
if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const valueOf = (name) => {
    const at = args.indexOf(name);
    return at >= 0 ? args[at + 1] : args.find((a) => a.startsWith(name + "="))?.slice(name.length + 1);
  };
  const lang = (valueOf("--lang") ?? process.env.MUI_MIGRATE_LANG) === "en" ? "en" : "ja";
  const t = (ja, en) => (lang === "en" ? en : ja);
  const withValue = new Set(["--src", "--out", "--group-depth", "--lang"]);
  const root = path.resolve(args.find((a, i) => !a.startsWith("--") && !withValue.has(args[i - 1])) ?? ".");
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    console.error(t(`${root} はフォルダではありません。プロジェクトのフォルダを指定してください`, `${root} is not a folder. Give the project folder`));
    process.exit(2);
  }
  const json = args.includes("--json");
  const out = valueOf("--out") ?? (json ? null : "mui-icons.html");
  const problem = out && outputProblem(path.resolve(out), t);
  if (problem) {
    console.error(problem);
    process.exit(2);
  }
  const depth = Number(valueOf("--group-depth") ?? 0);
  let result;
  try {
    result = scanIcons(root, { src: valueOf("--src"), groupDepth: Number.isInteger(depth) && depth >= 0 ? depth : 0 });
  } catch (e) {
    console.error(e.message);
    process.exit(2);
  }
  if (json) console.log(JSON.stringify(result, null, 2));
  if (out) {
    const file = path.resolve(out);
    fs.writeFileSync(file, renderPage(result, { lang }));
    if (!json) {
      printSummary(result, t);
      console.log(t(`書き出しました: ${file}`, `Wrote: ${file}`));
    }
  }
}
