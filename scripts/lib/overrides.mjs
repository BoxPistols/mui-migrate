// テーマや部品の指定を、強さで打ち消す書き方を探す。sx・styled・CSSの文字のどれに書いてあっても見つける。
//   important  `!important`
//   doubled    同じクラスを重ねて詳細度を上げる（`&&`、`.MuiChip-root.MuiChip-root`）
//   reach      ほかの部品の内側のクラスへ外から指定する（`& .MuiOutlinedInput-notchedOutline`）
// importantとdoubledは検査で止める対象、reachは一覧に出すだけ（公式も案内している書き方で、テーマに移す候補として見る）。
// sxの解析（engine）とは別に、文字列とテンプレートの中だけを読む。コメントや識別子は読まない。
// 読む位置を、スタイルを書く場所に限る（画面の文言、シェルの連結、URLを数えないため）。
//   doubledとreach  セレクターの位置: オブジェクトのキーと、CSSのテンプレートの中の`{`の前
//   important       値の位置: オブジェクトの値と、CSSのテンプレートの中（CSSのコメントと引用符の中は除く）

const IMPORTANT = /!\s*important\b/g;
const DOUBLED = /&&+|(\.[A-Za-z_][\w-]*)\1+(?![\w-])/g;
// 状態のクラス（.Mui-selectedなど）は自分の状態なので数えない
const REACH = /(?:^|[\s>+~,])\.(Mui[A-Z]\w*-\w+)/g;
// テンプレートの`& .${outlinedInputClasses.notchedOutline}`の形
const REACH_BEFORE_EXPR = /(?:^|[\s>+~,])\.$/;
const STYLE_TAG = /^(styled|css|keyframes|createGlobalStyle|injectGlobal)\b/;
// 残す理由は、コメントの中に`mui-migrate-allow: 理由`の形で書いたものだけを受け取る
const ALLOW = /(?:\/\/|\/\*|^\s*\*).*\bmui-migrate-allow:\s*\S/;
const COMMENT_LINE = /^\s*(\/\/|\/\*|\*|\{\/\*)/;
// この名前がコードに出てくるファイルはテーマの側とみなし、ほかの部品のクラスへの指定を数えない（テーマがその置き場所のため）
const THEME_NAMES = new Set(["createTheme", "extendTheme", "styleOverrides", "ThemeOptions"]);

export function isOverrideTarget(file) {
  return /\.[cm]?[jt]sx?$/.test(file) && !/\.(test|spec)\.|\.d\.ts$/.test(file);
}

// CSSのコメントと引用符の中を、長さを変えずに空白にする（位置をずらさないため）
function blankCss(text) {
  return text.replace(/\/\*[\s\S]*?\*\/|'[^'\n]*'|"[^"\n]*"/g, (m) => " ".repeat(m.length));
}

// CSSの文字から、セレクターの部分（`{`の前）を取り出す。openは、後ろに`${`が続いて文が終わっていないとき
function selectorSegments(css, open) {
  const out = [];
  let from = 0;
  for (let i = 0; i <= css.length; i++) {
    const ch = css[i];
    if (i < css.length && ch !== "{" && ch !== "}" && ch !== ";") continue;
    const text = css.slice(from, i);
    // 終わっていない最後の部分は、`margin: ${x}`のような宣言でなければセレクターの途中とみなす
    if (ch === "{" || (i === css.length && open && !/^\s*[a-z-]+\s*:/.test(text))) out.push({ text, offset: from });
    from = i + 1;
  }
  return out;
}

/**
 * 1ファイルを調べる。返す各件: { line, kind, text, allowed }
 * allowedは、同じ行か前の行のコメントに`mui-migrate-allow: 理由`と書いてあるもの
 */
export function findOverrides(ts, src, file = "file.tsx") {
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, /\.[cm]?[jt]sx$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const lines = src.split("\n");
  const K = ts.SyntaxKind;
  let inTheme = false;
  const found = [];
  const seen = new Set();
  const add = (pos, kind, text) => {
    const line = sf.getLineAndCharacterOfPosition(pos).line + 1;
    const key = `${pos}:${kind}`;
    if (seen.has(key)) return;
    seen.add(key);
    // 前の行は、コメントだけの行のときに限る（前の行の末尾のコメントは、その行のためのもの）
    const prev = lines[line - 2] ?? "";
    const allowed = ALLOW.test(lines[line - 1] ?? "") || (COMMENT_LINE.test(prev) && ALLOW.test(prev));
    found.push({ pos, line, kind, text, allowed });
  };

  // テンプレートのかけら（先頭・途中・末尾）は、テンプレート全体の位置で判定する
  const wholeOf = (node) => (node.kind === K.TemplateHead ? node.parent : node.kind === K.TemplateMiddle || node.kind === K.TemplateTail ? node.parent.parent : node);
  // オブジェクトのキー（'&&': {…}、[`& .${classes.root}`]: {…}）
  const isKey = (whole) => {
    const p = whole.parent;
    return Boolean(p) && ((ts.isPropertyAssignment(p) && p.name === whole) || ts.isComputedPropertyName(p));
  };
  // CSSを書くテンプレート: styled.div`…`、css`…`、styled(Box)(({ theme }) => `…`)
  const isCssTemplate = (whole) => {
    if (!ts.isTemplateLiteral(whole)) return false;
    const p = whole.parent;
    if (ts.isTaggedTemplateExpression(p) && p.template === whole) return STYLE_TAG.test(p.tag.getText(sf));
    let up = p;
    while (up && (ts.isArrowFunction(up) || ts.isFunctionExpression(up) || ts.isBlock(up) || ts.isReturnStatement(up) || ts.isParenthesizedExpression(up) || ts.isConditionalExpression(up))) up = up.parent;
    return Boolean(up) && ts.isCallExpression(up) && STYLE_TAG.test(up.expression.getText(sf));
  };
  // オブジェクトの値（color: 'red !important'、color: on ? 'red !important' : 'blue'）
  const isValue = (whole) => {
    let node = whole;
    let up = node.parent;
    while (up && (ts.isConditionalExpression(up) || ts.isParenthesizedExpression(up) || ts.isBinaryExpression(up) || ts.isArrayLiteralExpression(up))) [node, up] = [up, up.parent];
    return Boolean(up) && ts.isPropertyAssignment(up) && up.initializer === node;
  };
  // テンプレートのかけらの後ろに続く式（`.${classes.root}`のclasses.root）
  const exprAfter = (node) => {
    if (node.kind === K.TemplateHead) return node.parent.templateSpans[0]?.expression;
    if (node.kind === K.TemplateMiddle) {
      const spans = node.parent.parent.templateSpans;
      return spans[spans.indexOf(node.parent) + 1]?.expression;
    }
    return null;
  };

  // このファイルの直下で定義した名前。自分の部品のクラスの一覧（const classes = { … }）への指定は、ほかの部品への指定ではない
  const ownNames = new Set();
  for (const st of sf.statements) {
    if (st.kind === K.VariableStatement) for (const d of st.declarationList.declarations) if (d.name.kind === K.Identifier) ownNames.add(d.name.text);
  }
  const rootName = (expr) => {
    let e = expr;
    while (e.expression) e = e.expression;
    return e.kind === K.Identifier ? e.text : "";
  };

  const visit = (node) => {
    if (node.kind === K.Identifier && THEME_NAMES.has(node.text)) inTheme = true;
    const literal = node.kind === K.StringLiteral || node.kind === K.NoSubstitutionTemplateLiteral || node.kind === K.TemplateHead || node.kind === K.TemplateMiddle || node.kind === K.TemplateTail;
    if (literal) {
      const whole = wholeOf(node);
      // キーは、セレクターの書き出し（&、.、>、:、[ など）で始まるものだけを読む（{ "build && test": 1 }のようなキーを数えない）
      const key = isKey(whole) && (node !== whole || /^\s*[&.>+~:#[*@]/.test(src.slice(node.getStart(sf) + 1, node.end - 1)));
      const css = !key && isCssTemplate(whole);
      if (key || css || isValue(whole)) {
        // 引用符と`${`・`}`を除いた中身と、その位置
        const open = node.kind === K.TemplateHead || node.kind === K.TemplateMiddle;
        const start = node.getStart(sf) + 1;
        const raw = src.slice(start, node.end - (open ? 2 : 1));
        const text = css ? blankCss(raw) : raw;
        if (!key) for (const m of text.matchAll(IMPORTANT)) add(start + m.index, "important", "!important");
        if (key || css) {
          const expr = open ? exprAfter(node) : null;
          for (const seg of key ? [{ text, offset: 0 }] : selectorSegments(text, open)) {
            for (const m of seg.text.matchAll(DOUBLED)) add(start + seg.offset + m.index, "doubled", m[0]);
            for (const m of seg.text.matchAll(REACH)) add(start + seg.offset + m.index, "reach", `.${m[1]}`);
            const last = seg.offset + seg.text.length === text.length;
            if (expr && last && REACH_BEFORE_EXPR.test(seg.text) && /classes\b/i.test(expr.getText(sf)) && !ownNames.has(rootName(expr))) add(start + text.length, "reach", `.\${${expr.getText(sf)}}`);
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found
    .filter((o) => !(inTheme && o.kind === "reach"))
    .sort((a, b) => a.pos - b.pos)
    .map(({ pos, ...rest }) => rest);
}
