// 解説のファイルの形と、変換の記録から解説への結びつきを確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadRules, ruleForChange, ruleForSkipReason, ruleForViolation } from "./rules.mjs";

const rules = loadRules();
const REQUIRED = ["何が問題か", "どう直すか", "アンチパターン", "正解例", "確かめ方"];

test("解説はすべて決まった見出しと、MUI公式のページを持つ", () => {
  for (const r of Object.values(rules).filter((r) => !["qa", "start"].includes(r.id))) {
    assert.deepEqual(r.sections.map((s) => s.heading), REQUIRED, r.id);
    assert.ok(r.refs.length > 0, `${r.id}: refs が無い`);
    for (const ref of r.refs) assert.match(ref.url, /^https:\/\/mui\.com\//, `${r.id}: ${ref.url}`);
    assert.ok(r.title && r.summary, `${r.id}: title か summary が無い`);
    // 題と要約は、検証アプリの画面に文字のまま出る。Markdownの記法を書くと記号が見える
    assert.doesNotMatch(r.title + r.summary, /[`*]/, `${r.id}: titleかsummaryにMarkdownの記法がある`);
  }
});

test("Q&Aは答えを持つ", () => {
  assert.ok(rules.qa.sections.length >= 5);
  for (const s of rules.qa.sections) assert.ok(s.markdown.length > 0, s.heading);
});

test("変換の記録が、存在する解説に結びつく", () => {
  const cases = [
    [ruleForChange("typography: 'h6' → variant=\"h6\""), "typography-variant"],
    [ruleForChange("bgcolor: palette.mode の分岐 → theme.applyStyles('dark')"), "palette-mode-apply-styles"],
    [ruleForChange("bgcolor: '#fff' → 'common.white'"), "raw-color-token"],
    [ruleForChange("6行目 <Paper>: bgcolor: '#1c2320' は直書きの色です（どのトークンに当てるかは人が決める）"), "raw-color-token"],
    [ruleForSkipReason("変数 t を参照しています（props で受け取る形に直す必要があります）"), "dynamic-sx-in-loop"],
    [ruleForViolation("loop-sx"), "loop-sx-to-styled"],
    [ruleForViolation("raw-value", "color: '#333' が直書きです"), "raw-color-token"],
    [ruleForViolation("raw-value", "mt: '13px' が直書きです"), "raw-length-spacing"],
  ];
  for (const [actual, expected] of cases) {
    assert.equal(actual, expected);
    assert.ok(rules[actual], `${actual} の解説が無い`);
  }
});

test("Markdown の HTML は文字を escape する", async () => {
  const { renderMarkdown } = await import("./rules.mjs");
  assert.equal(renderMarkdown("`<div>` と <b>"), "<p><code>&lt;div&gt;</code> と &lt;b&gt;</p>");
});

test("入口のページは使い分けの表を持ち、表の解説へのリンクはすべて存在する解説を指す", () => {
  const start = rules.start;
  assert.ok(start, "start.mdが無い");
  const table = start.sections.find((s) => s.heading === "使い分けの表");
  assert.ok(table, "使い分けの表が無い");
  const ids = [...table.html.matchAll(/href="#guide\/([a-z0-9-]+)"/g)].map((m) => m[1]);
  const ruleIds = Object.keys(rules).filter((id) => !["qa", "start"].includes(id));
  for (const id of ids) assert.ok(rules[id], `${id} の解説が無い`);
  for (const id of ruleIds) assert.ok(ids.includes(id), `${id} が使い分けの表から引かれていない`);
});

test("各解説は入口のページへリンクする", () => {
  for (const r of Object.values(rules).filter((r) => !["qa", "start"].includes(r.id))) {
    assert.ok(r.sections.some((s) => s.html.includes('href="#guide/start"')), r.id);
  }
});

test("Markdownの表と、解説どうしのリンクをHTMLにする", async () => {
  const { renderMarkdown } = await import("./rules.mjs");
  const html = renderMarkdown("| 場面 | 解説 |\n|---|---|\n| 1か所 | [sx](one-off-sx.md) |");
  assert.equal(
    html,
    '<div class="table-scroll"><table><thead><tr><th scope="col">場面</th><th scope="col">解説</th></tr></thead><tbody><tr><td>1か所</td><td><a href="#guide/one-off-sx">sx</a></td></tr></tbody></table></div>',
  );
});

test("番号つきの並びは、順番のある並びのHTMLにする", async () => {
  const { renderMarkdown } = await import("./rules.mjs");
  assert.equal(renderMarkdown("次の順で選びます。\n\n1. 探す\n2. 作る\n\n- 別の話"), "<p>次の順で選びます。</p>\n<ol><li>探す</li><li>作る</li></ol>\n<ul><li>別の話</li></ul>");
});

test("英語の解説は、日本語と同じidと節の数を持ち、決まった見出しで書かれている", () => {
  const en = loadRules(new URL("./en", import.meta.url).pathname);
  assert.deepEqual(Object.keys(en).sort(), Object.keys(rules).sort());
  const REQUIRED_EN = ["What goes wrong", "How to fix", "Anti-pattern", "Correct example", "How to verify"];
  for (const r of Object.values(en)) {
    assert.equal(r.sections.length, rules[r.id].sections.length, r.id);
    assert.ok(r.title && r.summary, `${r.id}: titleかsummaryが無い`);
    assert.doesNotMatch(r.title + r.summary, /[`*]/, `${r.id}: titleかsummaryにMarkdownの記法がある`);
    assert.doesNotMatch(r.title + r.summary + r.sections.map((s) => s.markdown).join(""), /[぀-ヿ一-鿿]/, `${r.id}: 日本語が残っている`);
    if (!["qa", "start"].includes(r.id)) assert.deepEqual(r.sections.map((s) => s.heading), REQUIRED_EN, r.id);
  }
});
