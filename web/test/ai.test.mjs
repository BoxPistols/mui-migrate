// AIの指示文と窓口の入口の検査。Claude APIは呼ばない
import { test } from "node:test";
import assert from "node:assert/strict";
import { AI_LIMITS, aiInputTooLarge, buildAiPrompt, normalizeAiInput } from "../src/ai-prompts.mjs";
import handler from "../../netlify/functions/ai.mjs";

test("知らない作業の種類では指示文を作らない", () => {
  assert.equal(buildAiPrompt("free", { prompt: "anything" }), null);
  assert.equal(normalizeAiInput("free", {}), null);
});

test("受け取った値は長さを切り詰め、文字列以外を捨てる", () => {
  const i = normalizeAiInput("review", { lang: "fr", diff: "x".repeat(AI_LIMITS.diff + 50) });
  assert.equal(i.lang, "ja");
  assert.equal(i.diff.length, AI_LIMITS.diff);
  const c = normalizeAiInput("convert", { taken: ["TaskRow", 3, { a: 1 }], opening: 5 });
  assert.deepEqual(c.taken, ["TaskRow"]);
  assert.equal(c.opening, "");
});

test("変換案の指示文に、パレットの置き場所と閉じ方を書く", () => {
  const p = buildAiPrompt("convert", { useVars: true, selfClosing: true, opening: "<Box sx={{ p: 1 }} />", reasons: ["理由"] });
  assert.match(p, /theme\.vars\.palette\.primary\.main/);
  assert.match(p, /\/> で終える/);
  assert.match(p, /<Box sx=\{\{ p: 1 \}\} \/>/);
  assert.match(buildAiPrompt("review", { lang: "en", diff: "+ a" }), /in English/);
});

test("APIキーが無いときは、使えないと返し、呼び出しを受けない", async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const info = await (await handler(new Request("https://example.com/api/ai"), {})).json();
  assert.deepEqual(info, { available: false });
  const res = await handler(new Request("https://example.com/api/ai", { method: "POST", headers: { origin: "https://example.com" }, body: "{}" }), {});
  assert.equal(res.status, 503);
});

test("別のサイトからの呼び出しと、知らない作業は断る", async () => {
  process.env.ANTHROPIC_API_KEY = "test-placeholder";
  try {
    const other = await handler(new Request("https://example.com/api/ai", { method: "POST", headers: { origin: "https://other.example" }, body: JSON.stringify({ task: "names", input: {} }) }), {});
    assert.equal(other.status, 403);
    const noOrigin = await handler(new Request("https://example.com/api/ai", { method: "POST", body: "{}" }), {});
    assert.equal(noOrigin.status, 403);
    const free = await handler(new Request("https://example.com/api/ai", { method: "POST", headers: { origin: "https://example.com" }, body: JSON.stringify({ task: "free", input: { prompt: "x" } }) }), {});
    assert.equal(free.status, 400);
  } finally {
    delete process.env.ANTHROPIC_API_KEY;
  }
});

test("上限を超えた入力は切り詰めずに413で断る", async () => {
  process.env.ANTHROPIC_API_KEY = "test-placeholder";
  try {
    const big = { opening: "<Box " + "a".repeat(AI_LIMITS.text) + " />" };
    assert.equal(aiInputTooLarge("convert", big), true);
    assert.equal(aiInputTooLarge("names", { items: Array.from({ length: AI_LIMITS.items + 1 }, () => ({})) }), true);
    assert.equal(aiInputTooLarge("names", { items: Array.from({ length: AI_LIMITS.items }, () => ({})) }), false);
    const res = await handler(new Request("https://example.com/api/ai", { method: "POST", headers: { origin: "https://example.com" }, body: JSON.stringify({ task: "convert", input: big }) }), {});
    assert.equal(res.status, 413);
  } finally {
    delete process.env.ANTHROPIC_API_KEY;
  }
});
