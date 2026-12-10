// engineが出す文言が、すべて英語の表に載っていることを確かめる。engineに文言を足して表に足し忘れると落ちる
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { translateEngineMessage } from "../src/engine-messages.mjs";

const JA = /[\u3040-\u30ff\u4e00-\u9fff]/;
const source = readFileSync(new URL("../../engine/engine.js", import.meta.url), "utf8");

// push( の引数の文字列（テンプレートの ${...} は仮の値にする）を取り出す
function messages() {
  const out = [];
  const re = /(?:push\(|\? |: )(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*")/g;
  for (const m of source.matchAll(re)) {
    const raw = m[1].slice(1, -1);
    if (!JA.test(raw)) continue;
    out.push(raw.replace(/\$\{[^}]*(?:\{[^}]*\}[^}]*)*\}/g, "x"));
  }
  return out;
}

test("engineの文言は、すべて英語に置き換わる", () => {
  const list = messages();
  assert.ok(list.length >= 20, `取り出せた文言が少ない: ${list.length}`);
  for (const text of list) assert.doesNotMatch(translateEngineMessage(text), JA, text);
});

test("行番号つきの注意も、中身まで英語になる", () => {
  assert.equal(
    translateEngineMessage("6行目 <Paper>: bgcolor: '#1c2320' は直書きの色です（どのトークンに当てるかは人が決める）"),
    "Line 6 <Paper>: bgcolor: '#1c2320' is a hard-coded color (a person decides which token it maps to)",
  );
});
