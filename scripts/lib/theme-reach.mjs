// MUIのstyledで作った部品が、テーマのcomponentsから変えられるかを調べる。
//   named      nameと、slotかoverridesResolverがある。テーマのcomponents.<name>.styleOverridesから変えられる
//   element    HTMLの要素から作り、上の組がそろっていない。テーマのstyleOverridesからは変えられない
//   component  部品を包み、上の組がそろっていない。指定は、包んだ部品のテーマの指定より後に当たる
//   unknown    設定を変数やスプレッドで渡していて、コードの形だけでは決められない
// nameだけではstyleOverridesが効かない（どのスロットの指定かが決まらない）。slotの代わりにoverridesResolverで決める書き方もある（react-adminなど）。
// Emotionのstyledはnameとslotを読まないので、対象にしない

const FROM = /^@mui\/(material|system|joy)(\/styles|\/styled|\/createStyled)?$/;

// 括弧と型の書き足し（as・satisfies・!・<T>）を外した中身
function unwrap(ts, node) {
  let n = node;
  while (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || ts.isSatisfiesExpression(n) || ts.isNonNullExpression(n) || ts.isTypeAssertionExpression(n)) n = n.expression;
  return n;
}

// 束縛の名前（const styled、const { styled }、引数）にnameがあるか
function binds(ts, bindingName, name) {
  if (ts.isIdentifier(bindingName)) return bindingName.text === name;
  return bindingName.elements.some((el) => ts.isBindingElement(el) && binds(ts, el.name, name));
}

// importした名前を、囲んでいる関数やブロックの中の宣言が隠しているか
function isShadowed(ts, node, name) {
  for (let up = node.parent; up && !ts.isSourceFile(up); up = up.parent) {
    if (ts.isFunctionLike(up) && up.parameters.some((p) => binds(ts, p.name, name))) return true;
    if (!ts.isBlock(up)) continue;
    for (const st of up.statements) {
      if (ts.isVariableStatement(st) && st.declarationList.declarations.some((d) => binds(ts, d.name, name))) return true;
      if (ts.isFunctionDeclaration(st) && st.name?.text === name) return true;
    }
  }
  return false;
}

/** 1ファイルを調べる。返す各件: { line, component, target, kind, exported } */
export function findStyled(ts, src, file = "file.tsx") {
  if (!src.includes("styled")) return [];
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, /\.[cm]?[jt]sx$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const styledNames = new Set();
  const namespaces = new Set();
  const exported = new Set();
  for (const st of sf.statements) {
    if (ts.isImportDeclaration(st) && FROM.test(st.moduleSpecifier.text) && st.importClause) {
      const { name, namedBindings } = st.importClause;
      if (name && /\/styled$/.test(st.moduleSpecifier.text)) styledNames.add(name.text);
      if (namedBindings && ts.isNamespaceImport(namedBindings)) namespaces.add(namedBindings.name.text);
      if (namedBindings && ts.isNamedImports(namedBindings)) for (const el of namedBindings.elements) if ((el.propertyName ?? el.name).text === "styled") styledNames.add(el.name.text);
    }
    // export { Row }、export { Row as Line }、export default Row
    if (ts.isExportDeclaration(st) && !st.moduleSpecifier && st.exportClause && ts.isNamedExports(st.exportClause)) for (const el of st.exportClause.elements) exported.add((el.propertyName ?? el.name).text);
    if (ts.isExportAssignment(st) && ts.isIdentifier(unwrap(ts, st.expression))) exported.add(unwrap(ts, st.expression).text);
  }
  if (!styledNames.size && !namespaces.size) return [];

  // styled(…) と、import * as で読んだ styles.styled(…)
  const isStyledCall = (node) => {
    if (!ts.isCallExpression(node) || !node.arguments.length) return false;
    const fn = node.expression;
    if (ts.isIdentifier(fn)) return styledNames.has(fn.text) && !isShadowed(ts, node, fn.text);
    return ts.isPropertyAccessExpression(fn) && fn.name.text === "styled" && ts.isIdentifier(fn.expression) && namespaces.has(fn.expression.text) && !isShadowed(ts, node, fn.expression.text);
  };

  const kindOf = (call) => {
    const [target, options] = call.arguments.map((a) => unwrap(ts, a));
    if (options) {
      if (!ts.isObjectLiteralExpression(options)) return "unknown";
      // スプレッドは、前に書いたキーを上書きできる。最後のスプレッドより後ろに書いたキーだけを確かなものとする
      const props = options.properties;
      const last = props.findLastIndex((p) => ts.isSpreadAssignment(p));
      const keys = new Set(props.slice(last + 1).map((p) => p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : null));
      if (keys.has("name") && (keys.has("slot") || keys.has("overridesResolver"))) return "named";
      if (last >= 0) return "unknown";
    }
    return ts.isStringLiteralLike(target) ? "element" : "component";
  };

  const out = [];
  const visit = (node) => {
    if (isStyledCall(node)) {
      // styled(…)(…) と styled(…)`…` の全体から、代入している変数を探す（as や括弧ははさんでよい）
      let whole = node;
      while (whole.parent && ((ts.isCallExpression(whole.parent) && whole.parent.expression === whole) || (ts.isTaggedTemplateExpression(whole.parent) && whole.parent.tag === whole) || ts.isAsExpression(whole.parent) || ts.isParenthesizedExpression(whole.parent) || ts.isSatisfiesExpression(whole.parent))) whole = whole.parent;
      const decl = ts.isVariableDeclaration(whole.parent) && ts.isIdentifier(whole.parent.name) ? whole.parent : null;
      const component = decl ? decl.name.text : null;
      const statement = decl?.parent.parent;
      const top = statement && ts.isVariableStatement(statement) && statement.parent === sf;
      const isExported = Boolean(top && (statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) || exported.has(component))) || ts.isExportAssignment(whole.parent);
      const target = unwrap(ts, node.arguments[0]);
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
