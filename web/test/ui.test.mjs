// 変換ページを実際のブラウザで動かし、同じ行の同じ要素を別々に選べることと、言語の切り替えで止まらないことを確かめる。
// Playwrightはvisual-testのものを使う。無いとき（CIのnpm testなど）は飛ばす
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const VT = path.join(ROOT, "visual-test", "package.json");
let browser;
let missing = "visual-testにPlaywrightがありません";
try {
  const { chromium } = createRequire(VT)("playwright");
  missing = "PlaywrightのChromiumがありません";
  browser = await chromium.launch();
} catch (e) {
  // 入っていない環境では飛ばす。ほかの理由で起動できないときは失敗にする
  if (e.code !== "MODULE_NOT_FOUND" && !/Executable doesn't exist/.test(e.message)) throw e;
}
const opts = { skip: !browser && missing };
const TS = path.join(ROOT, "node_modules/typescript/lib/typescript.js");
const HTML = path.join(ROOT, "web/sx-to-styled-converter.html");

before(async () => {
  if (!browser) return;
  // 組み立てた画面はgitの外なので、いまのコードから作り直す
  assert.equal(spawnSync(process.execPath, [path.join(ROOT, "web/build.mjs")]).status, 0);
});
after(async () => browser?.close());

const PAIR = `import { Box, Paper } from "@mui/material";\nexport const A = () => <><Box sx={{ p: 1 }} /><Box sx={{ p: 2 }} /></>;\n`;
const SKIPS = `import { Paper } from "@mui/material";\nexport const A = ({ s, t }) => <><Paper sx={s} /><Paper sx={t} /></>;\n`;

// aiは作業の種類ごとの応答。Claudeの画面の呼び出し口（window.claude）の代わりにする
async function open({ source = PAIR, lang = "ja", ai = null } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: "ja-JP" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.hostname === "site.test") return route.fulfill({ contentType: "text/html; charset=utf-8", body: u.pathname === "/" ? fs.readFileSync(HTML, "utf8") : "" });
    if (/typescript/.test(u.pathname)) return route.fulfill({ contentType: "text/javascript", body: fs.readFileSync(TS, "utf8") });
    return route.abort();
  });
  await page.addInitScript(({ source, lang, ai }) => {
    if (source != null) localStorage.setItem("sx2styled:v1", JSON.stringify({ source, initial: "all" }));
    localStorage.setItem("mui-migrate:lang", lang);
    if (ai) {
      // window.releaseを呼ぶまで応答を返さない
      window.calls = [];
      window.claude = { use: async () => ({ json: (prompt) => new Promise((resolve) => { window.calls.push(prompt); window.release = (out) => resolve(out); }) }) };
    }
  }, { source, lang, ai });
  await page.goto("http://site.test/");
  await page.waitForFunction(() => document.querySelector("#output")?.textContent.length > 0);
  const output = () => page.locator("#output").innerText();
  const result = () => page.evaluate(() => [...document.querySelectorAll("#output .ln:not(.del) .tx:last-child")].map((e) => e.textContent).join("\n"));
  return { page, errors, output, result, close: () => ctx.close() };
}
const setSource = async (page, text) => { await page.fill("#input", text); await page.waitForTimeout(400); };

test("同じ行の同じ要素を、1つずつ選べる", opts, async () => {
  const p = await open();
  const boxes = p.page.locator("#sites input[type=checkbox]");
  assert.equal(await boxes.count(), 2);
  await boxes.nth(0).uncheck();
  assert.match(await p.page.locator("#summary").innerText(), /1 か所を変換中/);
  const out = await p.result();
  assert.match(out, /sx=\{\{ p: 1 \}\}/, "外したほうは残る");
  assert.doesNotMatch(out, /sx=\{\{ p: 2 \}\}/, "選んだままのほうは変換する");
  assert.equal(await boxes.nth(1).isChecked(), true);
  assert.deepEqual(p.errors, []);
  await p.close();
});

test("同じ行の同じ要素の名前を、1つずつ変えられる", opts, async () => {
  const p = await open();
  const names = p.page.locator("#sites .name-input");
  const second = await names.nth(1).inputValue();
  await names.nth(0).fill("TaskRow");
  await names.nth(0).press("Tab");
  const out = await p.result();
  assert.equal(out.match(/const TaskRow = /g)?.length, 1);
  assert.ok(out.includes(`const ${second} = `), "もう一方は元の名前のまま");
  assert.deepEqual(p.errors, []);
  await p.close();
});

test("同じ行の同じ要素から、それぞれの定義へ移れる", opts, async () => {
  const p = await open();
  const marks = [];
  for (const i of [0, 1]) {
    await p.page.locator("#sites [data-def-key]").nth(i).click();
    assert.equal(await p.page.locator('#sites [aria-current="true"]').count(), 1);
    marks.push(await p.page.locator("#output .sym.mark").first().innerText());
  }
  assert.notEqual(marks[0], marks[1]);
  await p.close();
});

test("AIの変換案は、頼んだ箇所だけに入る", opts, async () => {
  const p = await open({ source: SKIPS, ai: true });
  await p.page.locator("#sites .btn-ai").nth(1).click();
  await p.page.waitForFunction(() => window.release);
  await p.page.evaluate(() => window.release({ name: "TaskCard", definition: "const TaskCard = styled(Paper)({ padding: 8 });", opening: "<TaskCard />" }));
  await p.page.waitForFunction(() => document.querySelector("#output").textContent.includes("TaskCard"));
  const out = await p.result();
  assert.match(out, /<Paper sx=\{s\} \/><TaskCard \/>/);
  assert.deepEqual(p.errors, []);
  await p.close();
});

test("AIの名前の提案は、1つずつ別の箇所に入る", opts, async () => {
  const p = await open({ ai: true });
  await p.page.click("#ai-names");
  await p.page.waitForFunction(() => window.release);
  const ids = await p.page.evaluate(() => [...window.calls[0].matchAll(/"id":\s*"([^"]*)"/g)].map((m) => m[1]).filter((id) => id !== "..."));
  assert.equal(new Set(ids).size, 2, `idが重なっている: ${ids}`);
  await p.page.evaluate((ids) => window.release({ names: [{ id: ids[0], name: "FirstRow" }, { id: ids[1], name: "SecondRow" }] }), ids);
  await p.page.waitForFunction(() => document.querySelector("#output").textContent.includes("SecondRow"));
  assert.match(await p.result(), /<FirstRow \/><SecondRow \/>/);
  await p.close();
});

test("入力を変えた後に届いた古い応答は、使わない", opts, async () => {
  for (const [source, button, reply] of [
    [SKIPS, "#sites .btn-ai", { name: "OldCard", definition: "const OldCard = styled(Paper)({ padding: 8 });", opening: "<OldCard />" }],
    [PAIR, "#ai-names", null],
  ]) {
    const p = await open({ source, ai: true });
    await p.page.locator(button).first().click();
    await p.page.waitForFunction(() => window.release);
    const ids = await p.page.evaluate(() => [...window.calls[0].matchAll(/"id":\s*"([^"]*)"/g)].map((m) => m[1]).filter((id) => id !== "..."));
    // 位置は同じで、中身だけが違うコードにする
    await setSource(p.page, source.replace("p: 1", "m: 7").replace("sx={s}", "sx={t}"));
    await p.page.evaluate((out) => window.release(out), reply ?? { names: ids.map((id, i) => ({ id, name: `Old${i}Row` })) });
    await p.page.waitForTimeout(300);
    assert.doesNotMatch(await p.result(), /Old\w*(Row|Card)/, button);
    assert.deepEqual(p.errors, []);
    await p.close();
  }
});

test("言語を往復しても例外が出ず、入力・選択・変えた名前が残り、表示だけが変わる", opts, async () => {
  for (const source of [null, PAIR]) {
    const p = await open({ source });
    const input = await p.page.inputValue("#input");
    await p.page.locator("#sites input[type=checkbox]").nth(1).uncheck();
    await p.page.locator("#sites .name-input").nth(0).fill("TaskRow");
    await p.page.locator("#sites .name-input").nth(0).press("Tab");
    const before = { out: await p.result(), summary: await p.page.locator("#summary").innerText(), list: await p.page.locator("#sites").innerText() };
    assert.match(before.out, /TaskRow/);
    for (const [lang, want] of [["en", /sx props .*Converting/], ["ja", /か所を変換中/], ["en", /sx props/], ["ja", /か所を変換中/]]) {
      await p.page.click(`[data-lang-choice="${lang}"]`);
      await p.page.waitForTimeout(300);
      assert.match(await p.page.locator("#summary").innerText(), want, lang);
      assert.match(await p.page.locator("#sites").innerText(), lang === "en" ? /Line \d+/ : /\d+行目/);
      assert.equal(await p.page.inputValue("#input"), input);
      assert.equal(await p.page.locator("#sites input[type=checkbox]").nth(1).isChecked(), false);
      assert.equal(await p.page.locator("#sites .name-input").nth(0).inputValue(), "TaskRow");
      assert.equal(await p.result(), before.out);
    }
    assert.equal(await p.page.locator("#summary").innerText(), before.summary);
    assert.equal(await p.page.locator("#sites").innerText(), before.list);
    assert.deepEqual(p.errors, []);
    await p.close();
  }
});
