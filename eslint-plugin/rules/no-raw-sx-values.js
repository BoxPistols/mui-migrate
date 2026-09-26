// sx の中の直書きの色（#hex, rgb(), hsl()）と長さ（px / rem / em）を検知する。
const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
const RAW_LENGTH = /^-?\d+(\.\d+)?(px|rem|em)$/;

export default {
  meta: {
    type: "suggestion",
    docs: { description: "sx に色や長さを直書きしない（テーマの値を使う）" },
    schema: [],
    messages: {
      rawColor: "{{key}}: '{{value}}' は直書きの色です。テーマの値（theme.vars.palette.*）にしてください",
      rawLength: "{{key}}: '{{value}}' は直書きの長さです。theme.spacing() などにしてください",
    },
  },
  create(context) {
    function keyName(prop) {
      const k = prop.key;
      if (k.type === "Identifier") return k.name;
      if (k.type === "Literal") return String(k.value);
      return null;
    }
    function visit(obj) {
      for (const prop of obj.properties) {
        if (prop.type !== "Property") continue;
        const key = keyName(prop) ?? "?";
        const v = prop.value;
        if (v.type === "ObjectExpression") { visit(v); continue; }
        if (v.type === "ArrayExpression") { v.elements.forEach((e) => e && e.type === "ObjectExpression" && visit(e)); continue; }
        if (v.type !== "Literal" || typeof v.value !== "string") continue;
        if (RAW_COLOR.test(v.value)) context.report({ node: v, messageId: "rawColor", data: { key, value: v.value } });
        else if (RAW_LENGTH.test(v.value)) context.report({ node: v, messageId: "rawLength", data: { key, value: v.value } });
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
