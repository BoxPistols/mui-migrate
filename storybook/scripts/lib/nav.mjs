// 公式サイトのナビ（docs/data/material/pages.tsとpagesApi.js）を読み、ページごとにサイドバーの場所を決める。
// 名前の無い項目は、公式サイトと同じくdocs/translations/translations.jsonのpagesから名前を引く
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { CACHE_DOCS, CACHE_TRANSLATIONS } from "./paths.mjs";

function literal(node, refs) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map((e) => literal(e, refs));
  if (ts.isObjectLiteralExpression(node)) {
    const out = {};
    for (const prop of node.properties) {
      if (!ts.isPropertyAssignment(prop)) continue;
      const name = prop.name.getText();
      // アイコンなど、文字でない値は使わない
      if (["pathname", "title", "subheader", "children"].includes(name)) out[name] = literal(prop.initializer, refs);
    }
    return out;
  }
  if (ts.isIdentifier(node) && refs[node.text]) return refs[node.text];
  return undefined;
}

function parseArray(file, pick, refs = {}) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let found;
  const visit = (node) => {
    if (found) return;
    const value = pick(node);
    if (value) found = literal(value, refs);
    else ts.forEachChild(node, visit);
  };
  visit(source);
  if (!Array.isArray(found)) throw new Error(`ナビの配列を読めませんでした: ${file}`);
  return found;
}

// Storybookのタイトルでは / が階層の区切りになる。絵文字は使わない決まりなので外す
function clean(title) {
  return title
    .replace(/[\p{Extended_Pictographic}️]/gu, "")
    .replace(/\//g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

// 戻り値: 公式のナビの順に並べた { pageId, titlePath: string[] }
export function loadNav({ urls, pages }) {
  const translations = JSON.parse(fs.readFileSync(CACHE_TRANSLATIONS, "utf8")).pages;
  const pagesApi = parseArray(path.join(CACHE_DOCS, "pagesApi.js"), (n) => (ts.isExportAssignment(n) ? n.expression : null));
  const nav = parseArray(
    path.join(CACHE_DOCS, "pages.ts"),
    (n) => (ts.isVariableDeclaration(n) && n.name.getText() === "pages" && n.initializer ? n.initializer : null),
    { pagesApi },
  );
  const byUrl = Object.fromEntries(Object.entries(urls).map(([id, url]) => [url, id]));
  const pageTitle = Object.fromEntries(pages.map((p) => [p.id, p.title]));
  const out = [];
  const walk = (items, parents) => {
    for (const item of items) {
      if (item.children) {
        const key = item.subheader ?? item.pathname;
        const name = item.title ?? translations[key] ?? key;
        walk(item.children, [...parents, clean(name)]);
        continue;
      }
      const pageId = byUrl[item.pathname.endsWith("/") ? item.pathname : `${item.pathname}/`];
      // 外のサイト（MUI Xやテンプレートの店）へのリンクと、ページの無い項目は外す
      if (!pageId) continue;
      const name = item.title ?? translations[item.pathname] ?? pageTitle[pageId];
      out.push({ pageId, titlePath: [...parents, clean(name)] });
    }
  };
  walk(nav, []);
  return out;
}
