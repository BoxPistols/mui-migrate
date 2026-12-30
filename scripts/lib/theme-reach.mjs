// MUIのstyledで作った部品が、テーマのcomponentsから変えられるかを調べる。
//   named      nameと、slotかoverridesResolverがある。テーマのcomponents.<name>.styleOverridesから変えられる
//   element    HTMLの要素から作り、上の組がそろっていない。テーマのstyleOverridesからは変えられない
//   component  部品を包み、上の組がそろっていない。指定は、包んだ部品のテーマの指定より後に当たる
//   unknown    設定を変数やスプレッドで渡していて、コードの形だけでは決められない
// nameだけではstyleOverridesが効かない（どのスロットの指定かが決まらない）。slotの代わりにoverridesResolverで決める書き方もある（react-adminなど）。
// Emotionのstyledはnameとslotを読まないので、対象にしない

const FROM = /^@mui\/(material|system|joy)(\/styles|\/styled|\/createStyled)?$/;

/** 1ファイルを調べる。返す各件: { line, component, target, kind, exported } */
export function findStyled(ts, src, file = "file.tsx") {
  if (!src.includes("styled")) return [];
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, /\.[cm]?[jt]sx$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const styledNames = new Set();
  const exported = new Set();
  for (const st of sf.statements) {
    if (ts.isImportDeclaration(st) && FROM.test(st.moduleSpecifier.text) && st.importClause) {
      const { name, namedBindings } = st.importClause;
      if (name && /\/styled$/.test(st.moduleSpecifier.text)) styledNames.add(name.text);
      if (namedBindings && ts.isNamedImports(namedBindings)) for (const el of namedBindings.elements) if ((el.propertyName ?? el.name).text === "styled") styledNames.add(el.name.text);
    }
    // export { Row }、export { Row as Line }、export default Row
    if (ts.isExportDeclaration(st) && !st.moduleSpecifier && st.exportClause && ts.isNamedExports(st.exportClause)) for (const el of st.exportClause.elements) exported.add((el.propertyName ?? el.name).text);
    if (ts.isExportAssignment(st) && ts.isIdentifier(st.expression)) exported.add(st.expression.text);
  }
  if (!styledNames.size) return [];

  const kindOf = (call) => {
    const [target, options] = call.arguments;
    if (options) {
      if (!ts.isObjectLiteralExpression(options)) return "unknown";
      const keys = new Set(options.properties.map((p) => p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : null));
      if (keys.has("name") && (keys.has("slot") || keys.has("overridesResolver"))) return "named";
      if (options.properties.some((p) => ts.isSpreadAssignment(p))) return "unknown";
    }
    return ts.isStringLiteralLike(target) ? "element" : "component";
  };

  const out = [];
  const visit = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && styledNames.has(node.expression.text) && node.arguments.length) {
      // styled(…)(…) と styled(…)`…` の全体から、代入している変数を探す（as や括弧ははさんでよい）
      let whole = node;
      while (whole.parent && ((ts.isCallExpression(whole.parent) && whole.parent.expression === whole) || (ts.isTaggedTemplateExpression(whole.parent) && whole.parent.tag === whole) || ts.isAsExpression(whole.parent) || ts.isParenthesizedExpression(whole.parent) || ts.isSatisfiesExpression(whole.parent))) whole = whole.parent;
      const decl = ts.isVariableDeclaration(whole.parent) && ts.isIdentifier(whole.parent.name) ? whole.parent : null;
      const component = decl ? decl.name.text : null;
      const statement = decl?.parent.parent;
      const top = statement && ts.isVariableStatement(statement) && statement.parent === sf;
      const isExported = Boolean(top && (statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) || exported.has(component))) || ts.isExportAssignment(whole.parent);
      const target = node.arguments[0];
      out.push({
        line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1,
        component,
        target: ts.isStringLiteralLike(target) ? target.text : target.getText(sf),
        kind: kindOf(node),
        exported: isExported,
      });
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}
