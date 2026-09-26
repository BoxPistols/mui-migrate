// .map() / .flatMap() のコールバック内にある sx を検知する。件数ぶんスタイル計算が走るため styled にする。
const LOOP_METHODS = new Set(["map", "flatMap"]);

export default {
  meta: {
    type: "suggestion",
    docs: { description: "繰り返し描画される要素に sx を使わない（styled にする）" },
    schema: [],
    messages: { loopSx: "繰り返し描画される <{{tag}}> に sx があります。styled にしてください（件数ぶんスタイル計算が走ります）" },
  },
  create(context) {
    const sourceCode = context.sourceCode ?? context.getSourceCode();
    return {
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "sx") return;
        const ancestors = sourceCode.getAncestors ? sourceCode.getAncestors(node) : context.getAncestors();
        const inLoop = ancestors.some((a, i) => {
          if (a.type !== "ArrowFunctionExpression" && a.type !== "FunctionExpression") return false;
          const parent = ancestors[i - 1];
          return parent && parent.type === "CallExpression" && parent.callee.type === "MemberExpression" &&
            parent.callee.property.type === "Identifier" && LOOP_METHODS.has(parent.callee.property.name);
        });
        if (!inLoop) return;
        const opening = node.parent;
        const tag = sourceCode.getText(opening.name);
        context.report({ node, messageId: "loopSx", data: { tag } });
      },
    };
  },
};
