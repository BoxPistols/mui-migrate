// 同じ見た目の指定が複数のファイルにあるものを探す。共通の部品にまとめる候補を示すためで、書き換えはしない。
// 比べるのは、sx に書いたオブジェクトと、styled(部品)({ ... }) に渡したオブジェクト。値がどれも文字・数・入れ子のオブジェクトのものだけを見る
// （変数や関数を含むと、同じ文字でも意味が同じとは限らないため）。キーの順は揃えて比べる。
import fs from "node:fs";
import path from "node:path";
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

// ファイルのimportから、名前 → どこから何を読んだか（共通の部品の案にimportを書くため）
function importsOf(ts, sf) {
  const map = new Map();
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !st.importClause || st.importClause.isTypeOnly) continue;
    const from = st.moduleSpecifier.text;
    if (st.importClause.name) map.set(st.importClause.name.text, { from, imported: "default" });
    const nb = st.importClause.namedBindings;
    if (nb && ts.isNamedImports(nb)) for (const el of nb.elements) map.set(el.name.text, { from, imported: (el.propertyName ?? el.name).text });
  }
  return map;
}

/** 1ファイルの中の、比べられる指定を集める */
export function collectStyles(ts, file, src = fs.readFileSync(file, "utf8")) {
  const kind = file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, kind);
  const out = [];
  const imports = importsOf(ts, sf);
  const push = (node, element, how, obj) => {
    const text = objectOf(ts, obj);
    if (text === null || obj.properties.length < MIN_KEYS) return;
    const source = imports.get(element.split(".")[0]) ?? null;
    out.push({ file, line: sf.getLineAndCharacterOfPosition(node.getStart()).line + 1, element, how, style: text, source });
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
// 部品がどこの何かを1つの文字にする。同じ名前でも別の場所の部品なら別の組にする。
// MUIのdefault import（@mui/material/Button）とnamed import（{ Button } from '@mui/material'）は同じものとして扱う
export function refOf(file, source) {
  if (!source) return "";
  const { from, imported } = source;
  const sub = from.match(/^@mui\/material\/(\w+)$/);
  if (sub && imported === "default") return `@mui/material#${sub[1]}`;
  if (from.startsWith(".")) return `${path.resolve(path.dirname(file), from)}#${imported}`;
  return `${from}#${imported}`;
}

export function findSimilar(ts, root) {
  const groups = new Map();
  for (const file of walk(root)) {
    for (const s of collectStyles(ts, file)) {
      // sxの数（p: 2はtheme.spacing(2)）とstyledの数（px）は、同じ文字でも見た目が違うので分ける
      const id = `${s.element}\u0000${refOf(file, s.source)}\u0000${s.how}\u0000${s.style}`;
      const g = groups.get(id) ?? { element: s.element, how: s.how, style: s.style, source: s.source, places: [] };
      g.places.push({ file: s.file, line: s.line, how: s.how });
      groups.set(id, g);
    }
  }
  return [...groups.values()]
    .filter((g) => new Set(g.places.map((p) => p.file)).size >= 2)
    .sort((a, b) => b.places.length - a.places.length || a.element.localeCompare(b.element));
}

// MUIの部品のうち、共通の部品の名前にそのまま使うとimportとぶつかるもの
const TAKEN = new Set(["Box", "Container", "Grid", "Stack", "Paper", "Card", "List", "ListItem", "Divider", "Link", "Typography", "Button", "Chip", "Avatar", "Badge", "Toolbar"]);

// テーマのcomponentsに自分の部品のキーを書けるようにする型の宣言。
// 型はimport()で読む（importの行に足すと、同じ名前の部品とぶつかる）
function themeTypes(names) {
  return [
    "declare module '@mui/material/styles' {",
    "  interface ComponentNameToClassKey {",
    ...names.map((n) => `    ${n}: 'root';`),
    "  }",
    "  interface Components<Theme = unknown> {",
    ...names.map((n) => `    ${n}?: { styleOverrides?: import('@mui/material/styles').ComponentsOverrides<Theme>['${n}'] };`),
    "  }",
    "}",
    "",
  ].join("\n");
}

/**
 * 候補の組から、共通の部品の案を作る。変換はengineに任せ（sxの変換と同じ書き方と名前になる）、
 * ファイルは書き換えない。返すのは、共通の場所に置くコードと、どの組がどの名前になったか
 */
// themePrefix: 付けると、HTMLの要素から作る部品にnameとslotを付け、テーマのcomponents.<themePrefix><部品の名前>から変えられるようにする。
// MUIの部品を包むものには付けない（テーマのstyleOverridesかvariantsへ移す候補。rules/theme-variants.md）
// styledTargets: MUI以外の部品のうち、classNameを受け取ると確かめたものの名前。ここに無いMUI以外の部品の組は案にしない
export function proposeShared(engine, groups, { styledTargets = [], themePrefix = null } = {}) {
  const usable = groups.filter((g) => g.how === "sx" && (/^[a-z][a-z0-9]*$/.test(g.element) || g.source));
  // 名前 → importの行。HTMLの要素はMUIのBoxのcomponentで変換する
  const imports = new Map([["Box", { ref: "@mui/material#Box", line: 'import Box from "@mui/material/Box";' }]]);
  // 読み込むときに名前を変えた部品も、元の名前で設定に書いてあれば移す
  const targets = [];
  const lines = usable.map((g) => {
    if (/^[a-z]/.test(g.element)) return `<Box component="${g.element}" sx={${g.style}} />`;
    const [first, ...rest] = g.element.split(".");
    const ref = refOf(g.places[0]?.file ?? "", g.source);
    // 同じ名前で別の場所の部品（自作のBoxなど）は、名前を変えて読み込む
    let local = first;
    if (imports.has(local) && imports.get(local).ref !== ref) {
      // 場所の名前を頭に付ける（../ui/Box → UiBox、@acme/design → DesignBox）
      const segs = g.source.from.split("/").filter((x) => x && !x.startsWith(".") && !x.startsWith("@"));
      const hint = (segs.length > 1 ? segs[segs.length - 2] : segs[0]) ?? "Local";
      local = `${hint.replace(/[^A-Za-z0-9]/g, "").replace(/^./, (c) => c.toUpperCase())}${first}`;
      for (let k = 0; imports.has(local) && imports.get(local).ref !== ref; k++) local = `Project${local}`;
    }
    const { from, imported } = g.source;
    if (!imports.has(local)) imports.set(local, { ref, line: imported === "default" ? `import ${local} from "${from}";` : `import { ${imported === local ? local : `${imported} as ${local}`} } from "${from}";` });
    if (styledTargets.includes(g.element)) targets.push([local, ...rest].join("."));
    return `<${[local, ...rest].join(".")} sx={${g.style}} />`;
  });
  if (!lines.length) return { code: "", items: [], skipped: groups };
  const head = [...imports.values()].map((i) => i.line);
  const src = `${head.join("\n")}\nexport function Shared() {\n  return <>\n${lines.map((l) => `    ${l}`).join("\n")}\n  </>;\n}\n`;
  const r = engine.migrate(src, { scope: "all", dedupe: false, useVars: "fallback", typescript: true, styledTargets: targets });
  const first = head.length + 3; // 1つめの要素の行（importの後に、関数の行とreturnの行がある）
  const byLine = new Map(r.steps.filter((st) => st.kind === "styled").map((st) => [st.line, st.name]));
  const rename = (n) => {
    const short = n.replace(/^Shared/, "");
    return short && !TAKEN.has(short) && !imports.has(short) ? short : n;
  };
  const items = [];
  const skipped = groups.filter((g) => !usable.includes(g) && g.how !== "styled");
  const renames = [];
  usable.forEach((g, i) => {
    const name = byLine.get(first + i);
    if (!name) return skipped.push(g);
    items.push({ ...g, name: rename(name) });
    renames.push([name, rename(name)]);
  });
  // engineが書いた定義だけを取り出し、名前を短くする。使う側のShared() は捨てる
  const body = r.code.slice(r.code.indexOf("\n}\n", r.code.indexOf("export function Shared")) + 3).trim();
  let defs = body;
  // 名前を変えるのは定義の行だけ（CSSの値の文字、たとえばfontFamilyの名前は変えない）
  for (const [from, to] of renames) defs = defs.replace(new RegExp(`^const ${from} = `, "m"), `const ${to} = `);
  if (!defs.trim()) return { code: "", items: [], skipped: groups };
  const themed = [];
  if (themePrefix) {
    for (const it of items) {
      const themeName = `${themePrefix}${it.name}`;
      const next = defs.replace(new RegExp(`^(const ${it.name.replace(/[$]/g, "\\$")} = styled\\('[a-z][a-z0-9]*')\\)`, "m"), (_, head) => `${head}, { name: '${themeName}', slot: 'Root' })`);
      // 同じ定義にまとまった組（divとBoxなど）では、2つめからは定義が付け替え済み
      if (next === defs && !themed.includes(themeName)) continue;
      if (next !== defs) themed.push(themeName);
      defs = next;
      it.themeName = themeName;
    }
  }
  const escape = (n) => n.replace(/[$]/g, "\\$");
  const usedImports = [...imports].filter(([local]) => new RegExp(`(?<![\\w$])${escape(local)}(?![\\w$])`).test(defs)).map(([, i]) => i.line);
  const code = [...usedImports, "import { styled } from '@mui/material/styles';", "", ...(themed.length ? [themeTypes(themed)] : []), ...defs.split(/\n(?=const )/).map((d) => `export ${d.trim()}\n`)].join("\n");
  return { code, items, skipped };
}
