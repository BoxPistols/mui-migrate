// compare-storybookの、ブラウザを使わない部分の検査（ストーリーの一覧、配信するファイルの解決、スタイルの違いの書き方）
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { storyIds, resolveFile, styleDiff, playwrightDirs, loadPlaywright } from "../lib/storybook-compare.mjs";

function makeBuild() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-sb-"));
  fs.writeFileSync(path.join(dir, "iframe.html"), "<html></html>");
  fs.mkdirSync(path.join(dir, "assets"));
  fs.writeFileSync(path.join(dir, "assets", "a.js"), "");
  fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify({ v: 5, entries: {
    "task-list--default": { id: "task-list--default", type: "story" },
    "task-list--docs": { id: "task-list--docs", type: "docs" },
    "task-list--empty": { id: "task-list--empty", type: "story" },
  } }));
  return dir;
}

test("ストーリーだけを読み、Docsのページは比べない", () => {
  assert.deepEqual(storyIds(makeBuild()), ["task-list--default", "task-list--empty"]);
});

test("index.jsonが無いフォルダは、何を指定すればよいかを知らせる", () => {
  assert.throws(() => storyIds(fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-sb-"))), /build-storybook/);
});

test("配信するのはフォルダの中のファイルだけ", () => {
  const dir = makeBuild();
  assert.equal(resolveFile(dir, "/assets/a.js"), path.join(dir, "assets", "a.js"));
  assert.equal(resolveFile(dir, "/iframe.html"), path.join(dir, "iframe.html"));
  assert.equal(resolveFile(dir, "/missing.js"), null);
  assert.equal(resolveFile(dir, "/%2e%2e/%2e%2e/etc/hosts"), null);
});

test("スタイルの違いは、要素の順番と変わった指定で書く", () => {
  const a = [{ tag: "DIV", rect: "0,0,10,10", style: { color: "red", padding: "0px" } }];
  assert.deepEqual(styleDiff(a, a), []);
  const b = [{ tag: "DIV", rect: "0,0,10,12", style: { color: "blue", padding: "0px" } }];
  assert.deepEqual(styleDiff(a, b), ["0番めの要素（DIV）: 位置0,0,10,10→0,0,10,12、color: red→blue"]);
  assert.deepEqual(styleDiff(a, []), ["要素の数1→0"]);
});

test("Playwrightは、プロジェクト・実行した場所・buildのある場所から上へたどって探す", () => {
  const dirs = playwrightDirs({ projectDir: "/p", cwd: "/c", builds: ["/w/a/sb-before"] });
  assert.deepEqual(dirs.slice(0, 5), ["/p", "/c", "/w/a/sb-before", "/w/a", "/w"]);
  assert.deepEqual(playwrightDirs({ explicit: "/x", projectDir: "/p", cwd: "/c", builds: ["/w"] }), ["/x"]);
});

// visual-testにPlaywrightがあるときだけ、渡した場所から読めることを確かめる
const VT = fileURLToPath(new URL("../../visual-test/", import.meta.url));
const hasPw = fs.existsSync(path.join(VT, "node_modules/playwright/package.json"));
test("--playwrightで渡した場所（プロジェクトかパッケージのフォルダ）から読む", { skip: !hasPw && "visual-testにPlaywrightがありません" }, async () => {
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-nopw-"));
  await assert.rejects(loadPlaywright([empty]), /--playwright/);
  assert.equal(typeof (await loadPlaywright([empty, VT])).launch, "function");
  assert.equal(typeof (await loadPlaywright([path.join(VT, "node_modules/playwright")])).launch, "function");
});

// ブラウザの代わり。ストーリーの本文（assets/<id>.txt）を画像として返す。本文がrandomなら撮るたびに変わる
const FAKE_PLAYWRIGHT = `
let shots = 0;
export const chromium = { launch: async () => ({ close: async () => {}, newContext: async () => {
  let handler, body = "", mutated = false;
  return { addInitScript: async () => {}, close: async () => {}, route: async (_, fn) => { handler = fn; }, newPage: async () => ({
    goto: async (url) => {
      const id = new URL(url).searchParams.get("id");
      await handler({ request: () => ({ url: () => "http://storybook.test/assets/" + id + ".txt" }), abort() {}, fulfill: (r) => { body = String(r.body); } });
    },
    waitForSelector: async () => {}, addStyleTag: async () => {}, waitForTimeout: async () => {},
    evaluate: async (fn) => { const s = String(fn); if (s.includes("errordisplay")) return false; if (s.includes("padding-top")) { mutated = true; return; } return []; },
    screenshot: async () => Buffer.from(body + (body === "random" ? shots++ : "") + (mutated && body !== "blind" ? "+1px" : "")),
  }) };
} }) };`;

function compare(before, after, ...args) {
  const top = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-cmp-"));
  const build = (name, stories) => {
    const dir = path.join(top, name);
    fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
    fs.writeFileSync(path.join(dir, "iframe.html"), "");
    fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify({ entries: Object.fromEntries(Object.keys(stories).map((id) => [id, { id, type: "story" }])) }));
    for (const [id, text] of Object.entries(stories)) fs.writeFileSync(path.join(dir, "assets", `${id}.txt`), text);
    return dir;
  };
  const pw = path.join(top, "node_modules/playwright");
  fs.mkdirSync(pw, { recursive: true });
  fs.writeFileSync(path.join(pw, "package.json"), JSON.stringify({ name: "playwright", type: "module", main: "index.js" }));
  fs.writeFileSync(path.join(pw, "index.js"), FAKE_PLAYWRIGHT);
  const script = fileURLToPath(new URL("../compare-storybook.mjs", import.meta.url));
  const run = (...more) => spawnSync(process.execPath, [script, build("before", before), build("after", after), "--playwright", top, "--out", path.join(top, "out"), ...args, ...more], { cwd: top, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: top, MUI_MIGRATE_LANG: "ja" } });
  return { text: run(), json: run("--json"), saved: () => JSON.parse(fs.readFileSync(path.join(top, "out/result.json"), "utf8")) };
}

for (const [label, before, after, args, status, verdict] of [
  ["1件以上を比べて差が無ければ0", { a: "x" }, { a: "x" }, [], 0, "same"],
  ["差があれば0以外", { a: "x", b: "y" }, { a: "x", b: "z" }, [], 1, "different"],
  ["--onlyに合うストーリーが無ければ、確かめられなかったとして0以外", { a: "x" }, { a: "x" }, ["--only", "zzz"], 1, "unknown"],
  ["全部が描くたびに変わるなら、確かめられなかったとして0以外", { a: "random", b: "random" }, { a: "random", b: "random" }, [], 1, "unknown"],
  ["ストーリーが1つも無ければ、確かめられなかったとして0以外", {}, {}, [], 1, "unknown"],
  ["1pxの変更を見つけられないなら、確かめられなかったとして0以外", { a: "blind" }, { a: "blind" }, [], 1, "unknown"],
]) {
  test(`compare-storybook: ${label}`, () => {
    const r = compare(before, after, ...args);
    assert.equal(r.text.status, status, r.text.stdout + r.text.stderr);
    assert.equal(r.json.status, status, r.json.stderr);
    assert.equal(JSON.parse(r.json.stdout).verdict, verdict);
    assert.equal(r.saved().verdict, verdict);
    if (verdict === "unknown") assert.match(r.text.stdout, /確かめられませんでした/);
    else assert.doesNotMatch(r.text.stdout, /見た目が同じかを確かめられませんでした/);
  });
}
