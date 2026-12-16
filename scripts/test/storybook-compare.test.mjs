// compare-storybookの、ブラウザを使わない部分の検査（ストーリーの一覧、配信するファイルの解決、スタイルの違いの書き方）
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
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
