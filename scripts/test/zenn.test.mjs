// Zenn のブックが解説（rules/）と合っていること、Zenn が受け付ける形であることを確かめる。実行: node --test scripts/test/zenn.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, BOOK, CHAPTERS } from "../build-zenn.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const DIR = path.join(ROOT, "zenn", "books", BOOK.slug);

test("書き出し済みのブックは、解説から作り直したものと同じ", () => {
  const files = build();
  for (const [name, text] of Object.entries(files)) {
    assert.equal(fs.readFileSync(path.join(DIR, name), "utf8"), text, `${name} が古い。node scripts/build-zenn.mjs を実行する`);
  }
  // 章の一覧に無いファイルが残っていない（章を外したときの消し忘れ）
  assert.deepEqual(fs.readdirSync(DIR).sort(), Object.keys(files).sort());
});

test("Zenn の決まりに合っている", () => {
  assert.match(BOOK.slug, /^[a-z0-9_-]{12,50}$/);
  assert.ok(BOOK.topics.length <= 5);
  for (const c of CHAPTERS) assert.match(c.slug, /^[a-z0-9_-]{1,50}$/);
  assert.equal(new Set(CHAPTERS.map((c) => c.slug)).size, CHAPTERS.length);
  const files = build();
  for (const c of CHAPTERS) {
    const text = files[`${c.slug}.md`];
    assert.match(text, /^---\ntitle: ".+"\n---\n/, `${c.slug}.md に title がある`);
    // 章どうしの相対リンクは Zenn では開けない
    assert.doesNotMatch(text, /\]\([a-z0-9-]+\.md\)/, `${c.slug}.md に解説どうしのリンクが残っていない`);
  }
});

test("解説は、qa と start の見出しを除いて、すべてどこかの章に入る", () => {
  const ruleIds = fs.readdirSync(path.join(ROOT, "rules")).filter((f) => f.endsWith(".md") && f !== "README.md").map((f) => f.replace(/\.md$/, ""));
  const used = new Set(CHAPTERS.map((c) => c.rule ?? c.slug));
  for (const id of ruleIds) assert.ok(used.has(id), `${id}.md がブックに入っていない`);
});

test("zenn/chaptersの章は、すべてブックに入る", () => {
  const written = fs.readdirSync(path.join(ROOT, "zenn", "chapters")).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, "")).sort();
  const listed = CHAPTERS.filter((c) => c.from === "chapter").map((c) => c.slug).sort();
  assert.deepEqual(written, listed);
});

test("ユーザー名を渡すと、章どうしのリンクが Zenn の URL になる", () => {
  const files = build({ user: "example-user" });
  assert.match(files["choosing.md"], /\]\(https:\/\/zenn\.dev\/example-user\/books\/mui-complete-manual\/viewer\/one-off-sx\)/);
});
