// sx の中の直書きの色（#hex, rgb(), hsl()）と長さ（px / rem / em）を検知する。
// 見た目を変えずにテーマの値へ置き換えられるものだけを自動で直す（common.white / common.black と、tokens に書かれた対応）。
import { engineFor, tokensFor, englishFor, TOKENS_SCHEMA } from "../lib/engine.js";

const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
const RAW_LENGTH = /^-?\d+(\.\d+)?(px|rem|em)$/;

export default {
  meta: {
    type: "suggestion",
    docs: { description: "sx に色や長さを直書きしない（テーマの値を使う）" },
    fixable: "code",
    schema: [
      {
        type: "object",
        properties: {
          // false にすると検知だけを行う
          fix: { type: "boolean" },
          tokens: TOKENS_SCHEMA,
        },
        additionalProperties: false,
      },
    ],
    messages: {
      rawColor: "{{key}}: '{{value}}' は直書きの色です。テーマの値（theme.vars.palette.*）にしてください",
      rawLength: "{{key}}: '{{value}}' は直書きの長さです。theme.spacing() などにしてください",
      rawColorEn: "{{key}}: '{{value}}' is a hard-coded colour. Use a theme value (theme.vars.palette.*)",
      rawLengthEn: "{{key}}: '{{value}}' is a hard-coded length. Use theme.spacing() or another theme value",
    },
  },
  create(context) {
    const sourceCode = context.sourceCode ?? context.getSourceCode();
    const option = context.options[0] ?? {};
    const cwd = context.cwd ?? process.cwd();
    const english = englishFor(cwd);

    // 置き換え先は engine が決める（CLI の convert と同じ結果になる）。決まらない値は検知だけ
    function replacement(key, node) {
      if (option.fix === false || key === null) return null;
      try {
        const engine = engineFor(cwd);
        if (!engine) return null;
        const text = engine.sxTokenText(key, node.value, tokensFor(cwd, option.tokens));
        if (text === null) return null;
        // 元のコードが二重引用符なら、置き換え後も二重引用符にする
        return sourceCode.getText(node).startsWith('"') ? text.replace(/^'(.*)'$/, '"$1"') : text;
      } catch {
        return null;
      }
    }
    function keyName(prop) {
      if (prop.computed) return null;
      const k = prop.key;
      if (k.type === "Identifier") return k.name;
      if (k.type === "Literal") return String(k.value);
      return null;
    }
    function visit(obj) {
      for (const prop of obj.properties) {
        if (prop.type !== "Property") continue;
        const name = keyName(prop);
        const key = name ?? "?";
        const v = prop.value;
        if (v.type === "ObjectExpression") { visit(v); continue; }
        if (v.type === "ArrayExpression") { v.elements.forEach((e) => e && e.type === "ObjectExpression" && visit(e)); continue; }
        if (v.type !== "Literal" || typeof v.value !== "string") continue;
        const messageId = RAW_COLOR.test(v.value) ? "rawColor" : RAW_LENGTH.test(v.value) ? "rawLength" : null;
        if (!messageId) continue;
        const text = replacement(name, v);
        context.report({ node: v, messageId: english ? `${messageId}En` : messageId, data: { key, value: v.value }, fix: text === null ? null : (fixer) => fixer.replaceText(v, text) });
      }
    }
    function fromExpr(expr) {
      if (!expr) return;
      if (expr.type === "ObjectExpression") visit(expr);
      else if (expr.type === "ArrayExpression") expr.elements.forEach((e) => e && fromExpr(e.type === "LogicalExpression" ? e.right : e));
      else if (expr.type === "ArrowFunctionExpression" && expr.body.type === "ObjectExpression") visit(expr.body);
      else if (expr.type === "ConditionalExpression") { fromExpr(expr.consequent); fromExpr(expr.alternate); }
    }
    return {
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "sx") return;
        if (!node.value || node.value.type !== "JSXExpressionContainer") return;
        fromExpr(node.value.expression);
      },
    };
  },
};
