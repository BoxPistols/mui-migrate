#!/usr/bin/env node
// できた静的サイト（storybook-static）をヘッドレスのブラウザで開き、Docsのページごとに実行時のエラーを数える。
// ポートを待ち受けずに済むように、Playwrightのcontext.routeで静的ファイルを http://sb.test/ として配る。
// 外のサイト（画像やフォント）への読み込みは止める。その失敗はエラーに数えない。
//
//   node scripts/smoke.mjs                         全ページを、日本語・ライト・既定のテーマで
//   node scripts/smoke.mjs --globals locale:en;scheme:dark;theme:reset
//   node scripts/smoke.mjs --only components-inputs-button--docs
//   node scripts/smoke.mjs --stories               Docsでなく、ストーリーを1つずつ開く
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { PKG } from "./lib/paths.mjs";

const DIST = path.join(PKG, "storybook-static");
const ORIGIN = "http://sb.test";
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function option(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : fallback;
}

const globals = option("--globals", "locale:ja;scheme:light;theme:default");
const only = option("--only", "");
const storiesMode = process.argv.includes("--stories");
const concurrency = Number(option("--concurrency", "4"));
const timeout = Number(option("--timeout", "30000"));

// 外の読み込みを止めたことによる失敗と、Reactの開発用の注意は数えない
const IGNORED = [/Failed to load resource/, /net::ERR_FAILED/, /ERR_BLOCKED_BY_CLIENT/];

async function checkPage(context, entry) {
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message.split("\n")[0]}`));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (!IGNORED.some((re) => re.test(text))) errors.push(`console: ${text.split("\n")[0].slice(0, 300)}`);
  });
  const viewMode = entry.type === "docs" ? "docs" : "story";
  const url = `${ORIGIN}/iframe.html?id=${entry.id}&viewMode=${viewMode}&globals=${globals}`;
  let stories = 0;
  try {
    await page.goto(url, { waitUntil: "load", timeout });
    // Storybookが描き終えると、bodyにsb-show-main（ストーリー）かsb-show-errordisplay（エラー）が付く
    await page.waitForFunction(
      () => /sb-show-(main|errordisplay)/.test(document.body.className) && !document.querySelector(".sb-show-preparing-docs, .sb-show-preparing-story"),
      null,
      { timeout },
    );
    await page.waitForTimeout(800);
    const state = await page.evaluate(() => ({
      errorDisplay: document.body.classList.contains("sb-show-errordisplay"),
      message: document.querySelector("#error-message")?.textContent ?? "",
      stories: document.querySelectorAll(".docs-story").length,
    }));
    if (state.errorDisplay) errors.push(`errordisplay: ${state.message.split("\n")[0]}`);
    stories = state.stories;
  } catch (error) {
    errors.push(`timeout: ${error.message.split("\n")[0]}`);
  }
  await page.close();
  return { id: entry.id, title: entry.title, errors, stories };
}

async function main() {
  if (!fs.existsSync(path.join(DIST, "index.json"))) throw new Error("storybook-staticがありません。npm run build-storybookを先に実行する");
  const index = JSON.parse(fs.readFileSync(path.join(DIST, "index.json"), "utf8"));
  let entries = Object.values(index.entries).filter((e) => (storiesMode ? e.type === "story" : e.type === "docs"));
  if (only) entries = entries.filter((e) => only.split(",").includes(e.id));

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== ORIGIN) return route.abort();
    const rel = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
    const file = path.join(DIST, rel);
    if (!file.startsWith(DIST) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ status: 200, contentType: MIME[path.extname(file)] ?? "application/octet-stream", body: fs.readFileSync(file) });
  });

  const results = [];
  const queue = [...entries];
  let done = 0;
  const worker = async () => {
    for (let entry = queue.shift(); entry; entry = queue.shift()) {
      results.push(await checkPage(context, entry));
      done++;
      if (done % 25 === 0) console.error(`${done}/${entries.length}`);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));
  await browser.close();

  results.sort((a, b) => (a.id < b.id ? -1 : 1));
  const failed = results.filter((r) => r.errors.length);
  const out = path.join(PKG, ".cache", `smoke-${storiesMode ? "stories" : "docs"}-${globals.replace(/[^a-z]+/gi, "-")}.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `${JSON.stringify({ globals, checked: results.length, failed: failed.length, results }, null, 2)}\n`);
  console.log(`${storiesMode ? "ストーリー" : "Docsのページ"} ${results.length}件を開きました（${globals}）。エラーのあったもの ${failed.length}件`);
  for (const r of failed) {
    console.log(`- ${r.id}（${r.title}）`);
    for (const e of [...new Set(r.errors)].slice(0, 5)) console.log(`    ${e}`);
  }
  console.log(`結果: ${out}`);
  if (failed.length) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
