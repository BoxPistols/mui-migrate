// .map() / .flatMap() のコールバック内にある sx を検知する。件数ぶんスタイル計算が走るため styled にする。
// 自動修正は engine の変換をそのまま使う（CLI の convert と同じ結果になる）。
import { engineFor, tokensFor, useVarsFor, dynamicPropsFor, styledTargetsFor, serverComponentsFor, englishFor, TOKENS_SCHEMA } from "../lib/engine.js";

const LOOP_METHODS = new Set(["map", "flatMap"]);

// 変換の前後で変わらない先頭と末尾を除き、書き換える範囲を小さくする（ほかのルールの修正とぶつかりにくくする）
function changedRange(before, after) {
  let head = 0;
  while (head < before.length && head < after.length && before[head] === after[head]) head++;
  let tail = 0;
  while (tail < before.length - head && tail < after.length - head && before[before.length - 1 - tail] === after[after.length - 1 - tail]) tail++;
  return { range: [head, before.length - tail], text: after.slice(head, after.length - tail) };
}

export default {
  meta: {
    type: "suggestion",
    docs: { description: "繰り返し描画される要素に sx を使わない（styled にする）" },
    fixable: "code",
    hasSuggestions: true,
    schema: [
      {
        type: "object",
        properties: {
          // auto: eslint --fix で直す / suggest: エディタの候補として出すだけ / off: 検知だけ
          fix: { enum: ["auto", "suggest", "off"] },
          // 色の書き方。"fallback"（既定）: (theme.vars || theme).palette / true: theme.vars.palette / false: theme.palette
          useVars: { enum: [true, false, "fallback"] },
          placement: { enum: ["bottom", "afterImports"] },
          // true: 繰り返しの変数などで変わる値も直す（条件で切り替わる値は props と variants、文字列の値は CSS 変数）。既定は false
          dynamicProps: { type: "boolean" },
          serverComponents: { type: "boolean" },
          // MUI以外の部品のうち、classNameを受け取ると確かめたものの名前。書いた名前だけstyledに移す
          styledTargets: { type: "array", items: { type: "string" } },
          tokens: TOKENS_SCHEMA,
        },
        additionalProperties: false,
      },
    ],
    messages: {
      loopSx: "繰り返し描画される <{{tag}}> に sx があります。styled にしてください（件数ぶんスタイル計算が走ります）",
      convertFile: "このファイルの繰り返し描画の sx を styled にする",
      loopSxEn: "<{{tag}}> is rendered in a loop with sx. Use styled instead (styles are computed once per item)",
      convertFileEn: "Convert the loop sx in this file to styled",
    },
  },
  create(context) {
    const sourceCode = context.sourceCode ?? context.getSourceCode();
    const option = context.options[0] ?? {};
    const mode = option.fix ?? "auto";
    const cwd = context.cwd ?? process.cwd();
    const english = englishFor(cwd);

    // styled への変換は import と定義の追加を伴うので、1か所ずつではなくファイル全体を1回で直す。
    // 変換できる箇所の最初の報告にだけ修正を付ける（複数の報告に付けると、同じ範囲の修正として1つしか当たらない）
    let plan;
    let attached = false;
    function conversion() {
      if (plan !== undefined) return plan;
      plan = null;
      if (mode === "off") return plan;
      try {
        const engine = engineFor(cwd);
        if (!engine) return plan;
        const source = sourceCode.text;
        const opts = {
          useVars: useVarsFor(cwd, option.useVars),
          placement: option.placement ?? "bottom",
          tokens: tokensFor(cwd, option.tokens),
          dynamicProps: dynamicPropsFor(cwd, option.dynamicProps),
          styledTargets: styledTargetsFor(cwd, option.styledTargets),
          serverComponents: serverComponentsFor(cwd, option.serverComponents, context.filename ?? context.getFilename()),
          dedupe: true,
          // .jsx / .js には型の指定（as typeof ...）を書けない
          typescript: /\.[cm]?tsx?$/.test(context.filename ?? context.getFilename()),
        };
        const isTarget = (s) => s.status !== "skip" && s.loopDepth > 0;
        const analysis = engine.analyze(source, { ...opts, nameOnly: isTarget });
        const targets = analysis.sites.filter(isTarget);
        if (analysis.parseErrors || !targets.length) return plan;
        const result = engine.apply(source, targets.map((site) => ({ site, name: site.defaultName })), opts);
        if (!result.changed || result.syntaxErrors) return plan;
        plan = { starts: new Set(targets.map((s) => s.id)), ...changedRange(source, result.code) };
      } catch {
        // 変換の側の不具合で検知を止めない
        plan = null;
      }
      return plan;
    }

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
        const report = { node, messageId: english ? "loopSxEn" : "loopSx", data: { tag } };
        const converted = conversion();
        if (converted && converted.starts.has(node.range[0])) {
          const fix = (fixer) => fixer.replaceTextRange(converted.range, converted.text);
          if (mode === "suggest") report.suggest = [{ messageId: english ? "convertFileEn" : "convertFile", fix }];
          else if (!attached) {
            attached = true;
            report.fix = fix;
          }
        }
        context.report(report);
      },
    };
  },
};
