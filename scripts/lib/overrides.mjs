// テーマや部品の指定を、強さで打ち消す書き方を探す。sx・styled・CSSの文字のどれに書いてあっても見つける。
//   important  `!important`
//   doubled    同じクラスを重ねて詳細度を上げる（`&&`、`.MuiChip-root.MuiChip-root`）
//   reach      ほかの部品の内側のクラスへ外から指定する（`& .MuiOutlinedInput-notchedOutline`）
// importantとdoubledは検査で止める対象、reachは一覧に出すだけ（公式も案内している書き方で、テーマに移す候補として見る）。
// sxの解析（engine）とは別に、文字列とテンプレートの中だけを読む。コメントや識別子は読まない。
// doubledとreachは、セレクターを書く位置（オブジェクトのキー、styledやcssのテンプレート）にあるものだけを数える。

const IMPORTANT = /!\s*important\b/g;
// `&&`は、後ろがセレクターの続きか文字列の終わりのときだけ数える（画面の文言の"a && b"を数えない）
const DOUBLED = /&&+(?=\s*(?:[.:[>~+,{*#]|['"`]|\$\{|$))|(\.[A-Za-z_][\w-]*)\1+(?![\w-])/g;
// 状態のクラス（.Mui-selectedなど）は自分の状態なので数えない
const REACH = /(?:^.|[\s>+~,])\.(Mui[A-Z]\w*-\w+)/g;
// テンプレートの`& .${outlinedInputClasses.notchedOutline}`の形
const REACH_BEFORE_EXPR = /(?:^.|[\s>+~,}])\.\$\{$/;
const STYLE_TAG = /^(styled|css|keyframes|createGlobalStyle|injectGlobal)\b/;
const ALLOW = /mui-migrate-allow\b/;
// テーマのファイルでは、ほかの部品のクラスへの指定を数えない（テーマがその置き場所のため）
const THEME_FILE = /\bcreateTheme\s*\(|\bstyleOverrides\b|\bThemeOptions\b|\bComponents</;

export function isOverrideTarget(file) {
  return /\.[cm]?[jt]sx?$/.test(file) && !/\.(test|spec)\.|\.d\.ts$/.test(file);
}

/**
 * 1ファイルを調べる。返す各件: { line, kind, text, allowed }
 * allowedは、同じ行か前の行のコメントにmui-migrate-allowと書いてあるもの
 */
export function findOverrides(ts, src, file = "file.tsx") {
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, /\.[cm]?[jt]sx$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const lines = src.split("\n");
  const inTheme = THEME_FILE.test(src);
  const found = [];
  const seen = new Set();
  const add = (pos, kind, text) => {
    const line = sf.getLineAndCharacterOfPosition(pos).line + 1;
    const key = `${line}:${kind}:${text}`;
    if (seen.has(key)) return;
    seen.add(key);
    // 前の行は、コメントだけの行のときに限る（前の行の末尾のコメントは、その行のためのもの）
    const prev = lines[line - 2] ?? "";
    const allowed = ALLOW.test(lines[line - 1] ?? "") || (/^\s*(\/\/|\/\*|\*|\{\/\*)/.test(prev) && ALLOW.test(prev));
    found.push({ line, kind, text, allowed });
  };
  const K = ts.SyntaxKind;
  // セレクターを書く位置か: オブジェクトのキー（'&&': {…}、[`& .${classes.root}`]: {…}）か、styled・css・keyframes などのテンプレートの中
  const inSelectorPosition = (node) => {
    const piece = node.kind === K.TemplateHead ? node.parent : node.kind === K.TemplateMiddle || node.kind === K.TemplateTail ? node.parent.parent : node;
    const p = piece.parent;
    if (!p) return false;
    if (ts.isPropertyAssignment(p) && p.name === piece) return true;
    if (ts.isComputedPropertyName(p)) return true;
    if (ts.isTaggedTemplateExpression(p) && p.template === piece) return STYLE_TAG.test(p.tag.getText(sf));
    // styled(Box)(({ theme }) => `&& { margin: 0; }`) のように、styledに渡した関数が返すテンプレート
    if (!ts.isTemplateLiteral(piece)) return false;
    let up = p;
    while (up && (ts.isArrowFunction(up) || ts.isFunctionExpression(up) || ts.isBlock(up) || ts.isReturnStatement(up) || ts.isParenthesizedExpression(up) || ts.isConditionalExpression(up))) up = up.parent;
    return Boolean(up) && ts.isCallExpression(up) && STYLE_TAG.test(up.expression.getText(sf));
  };
  const visit = (node) => {
    const literal = node.kind === K.StringLiteral || node.kind === K.NoSubstitutionTemplateLiteral || node.kind === K.TemplateHead || node.kind === K.TemplateMiddle || node.kind === K.TemplateTail;
    // importとexportの読み込み元は見ない
    const moduleName = node.kind === K.StringLiteral && node.parent && (ts.isImportDeclaration(node.parent) || ts.isExportDeclaration(node.parent));
    if (literal && !moduleName) {
      const start = node.getStart(sf);
      const raw = src.slice(start, node.end);
      for (const m of raw.matchAll(IMPORTANT)) add(start + m.index, "important", "!important");
      // 重ね書きとほかの部品のクラスは、セレクターを書く位置だけで数える（シェルの "a && b" や URL を数えない）
      const selector = inSelectorPosition(node);
      if (selector) for (const m of raw.matchAll(DOUBLED)) add(start + m.index, "doubled", m[0]);
      if (selector && !inTheme) {
        for (const m of raw.matchAll(REACH)) add(start + m.index + 1, "reach", `.${m[1]}`);
        if ((node.kind === K.TemplateHead || node.kind === K.TemplateMiddle) && REACH_BEFORE_EXPR.test(raw)) {
          const span = node.kind === K.TemplateHead ? node.parent.templateSpans[0] : node.parent.parent.templateSpans[node.parent.parent.templateSpans.indexOf(node.parent) + 1];
          const expr = span?.expression.getText(sf) ?? "";
          if (/classes\b/i.test(expr)) add(node.end - 3, "reach", `.\${${expr}}`);
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found.sort((a, b) => a.line - b.line);
}
