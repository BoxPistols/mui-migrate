// .tsxのコードを色分け用の断片に分け、行ごとに返す。変換ページと検査の画面で同じものを使う。
// TypeScriptの構文解析を通さないのは、検査の画面にTypeScript本体（数MB）を載せないため。
// 文字列・コメント・テンプレートは行をまたいでも正しく切れるよう、全体を1度で走査してから行に分ける。
const TSX_KEYWORDS = new Set([
  "any", "as", "async", "boolean", "await", "break", "case", "catch", "class", "const", "continue", "default", "delete", "do", "else",
  "enum", "export", "extends", "false", "finally", "for", "from", "function", "if", "implements", "import", "in",
  "instanceof", "interface", "keyof", "let", "new", "never", "null", "number", "of", "readonly", "return", "satisfies", "static", "string", "super",
  "switch", "this", "throw", "true", "try", "type", "typeof", "undefined", "unknown", "var", "void", "while", "yield",
]);

const TSX_TOKEN = /(\/\/[^\n]*)|(\/\*[\s\S]*?(?:\*\/|$))|(`(?:\\[\s\S]|[^\\`])*`?)|('(?:\\.|[^\\'\n])*'?|"(?:\\.|[^\\"\n])*"?)|(\b(?:0[xX][\da-fA-F]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)\b)|(<\/?)([A-Za-z_$][\w$.]*)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;

/** @param {string} code @returns {{ text: string, cls: string }[][]} */
export function highlightTsx(code) {
  const lines = [[]];
  const push = (text, cls) => {
    text.split("\n").forEach((part, i) => {
      if (i) lines.push([]);
      if (!part) return;
      const cur = lines[lines.length - 1];
      const last = cur[cur.length - 1];
      if (last && last.cls === cls) last.text += part;
      else cur.push({ text: part, cls });
    });
  };
  // 直前の空白以外の1文字。プロパティ名・キーワード・JSXの判定に使う
  let prev = "";
  TSX_TOKEN.lastIndex = 0;
  let m;
  while ((m = TSX_TOKEN.exec(code))) {
    const [all, line, block, tpl, str, num, lt, tagName, ident, space] = m;
    if (line || block) push(all, "com");
    else if (tpl || str) push(all, "str");
    else if (num) push(all, "num");
    else if (lt) {
      // 識別子や ) の直後の < は型引数か比較なので、タグとして扱わない
      if (/[\w$)\]]/.test(code[m.index - 1] || "")) {
        push("<", "");
        TSX_TOKEN.lastIndex = m.index + 1;
        prev = "<";
        continue;
      }
      push(lt, "");
      push(tagName, "tag");
    } else if (ident) push(ident, classifyIdent(code, TSX_TOKEN.lastIndex, ident, prev));
    else if (space) { push(all, ""); continue; }
    else push(all, "");
    prev = all[all.length - 1];
  }
  return lines;
}

function classifyIdent(code, end, ident, prev) {
  const after = code.slice(end, end + 2);
  if (prev !== "." && TSX_KEYWORDS.has(ident)) return "kw";
  if (after[0] === "(") return "fn";
  if (/^=[{"']/.test(after)) return "attr";
  // { や , の後ろで : が続くものはオブジェクトのキー。三項演算子（`a ? b : c`）の`b`は直前が`?`なので外れる
  if (/^[{,;(]?$/.test(prev) && /^[ \t]*\??:(?!:)/.test(code.slice(end, end + 8))) return "prop";
  if (/^[A-Z]/.test(ident)) return "type";
  return "";
}
