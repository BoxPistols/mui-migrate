#!/usr/bin/env node
// デモをブラウザで描き、本に載せる画像（PNG）を撮る。
//
//   node scripts/shoot.mjs                     すべてのデモ
//   node scripts/shoot.mjs components/buttons  id がこの文字で始まるデモだけ
//
// Zenn の本は1章が50,000字までで、見本を html-embed で章に埋め込むと、同じ部品の章がいくつにも分かれる。
// 画像なら章の字数をほとんど使わないので、本にはこの画像を載せる（置き場所は zenn/reference/images、
// 書き出すときに Zenn のリポジトリの /images へ写す）。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
// 写真の代わりに置く絵は、埋め込みの見本と同じものを使う
import { PLACEHOLDER_SVG } from "./capture.mjs";
import { bookDemos, loadDemos } from "./extract.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const DIST = path.join(ROOT, "dist");
const OUT = path.resolve(ROOT, "..", "reference", "images");

const ORIGIN = "http://localhost:4173";
// Zenn の本文の幅（PCで約700px）
const WIDTH = 700;
// 画素の密度の高い画面でもぼやけないように、2倍の密度で撮る。章には幅を書いて、元の大きさで出す
const SCALE = 2;
// Zenn が受け取る画像は1つ3MBまで
const MAX_BYTES = 3 * 1000 * 1000;
// 画面の高さ。これの何倍もあるデモ（長い一覧を流して、下に固定したバーを見せるものなど）は、画面に見える範囲だけを撮る
const HEIGHT = 900;
const MAX_HEIGHT = 2400;
const WORKERS = 6;

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json" };

async function main() {
  const prefixes = process.argv.slice(2);
  const { usable } = loadDemos();
  const ids = [...usable.map(([id]) => id), ...bookDemos()].filter((id) => prefixes.length === 0 || prefixes.some((prefix) => id.startsWith(prefix)));

  const indexFile = path.join(OUT, "index.json");
  const index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, "utf8")) : {};

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: SCALE, reducedMotion: "reduce" });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    const image = route.request().resourceType() === "image";
    if (url.origin === ORIGIN) {
      const file = path.join(DIST, url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname));
      if (file.startsWith(DIST) && fs.existsSync(file)) {
        return route.fulfill({ status: 200, contentType: MIME[path.extname(file)] ?? "application/octet-stream", body: fs.readFileSync(file) });
      }
      // 公式のサイトの中の画像（/static/images/…）は、同じ絵で返す
      return image ? route.fulfill({ status: 200, contentType: "image/svg+xml", body: PLACEHOLDER_SVG }) : route.fulfill({ status: 404, body: "" });
    }
    // 外の画像も同じ絵で返す（撮った結果が通信の状態で変わらないようにする）
    return image ? route.fulfill({ status: 200, contentType: "image/svg+xml", body: PLACEHOLDER_SVG }) : route.abort();
  });

  const queue = [...ids];
  const results = {};
  let done = 0;
  const work = async () => {
    const page = await context.newPage();
    for (let id = queue.shift(); id; id = queue.shift()) {
      const file = path.join(OUT, `${id}.png`);
      try {
        await page.goto(`${ORIGIN}/index.html?demo=${encodeURIComponent(id)}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__demo, null, { timeout: 15000 });
        const state = await page.evaluate(() => window.__demo);
        if (state.status !== "ok") throw new Error(`描けませんでした: ${state.message ?? state.status}`);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(350);
        const root = page.locator("#root");
        const box = await root.boundingBox();
        // 見えない要素は位置が取れない。そのまま進むと理由の分からないエラーになるので、ここで理由を書いて飛ばす
        if (!box) throw new Error("#root の位置が取れませんでした（画面に何も描かれていません）");
        const clipped = box.height > MAX_HEIGHT;
        const shot = clipped
          ? await page.screenshot({ animations: "disabled", caret: "hide", clip: { x: box.x, y: 0, width: box.width, height: HEIGHT } })
          : await root.screenshot({ animations: "disabled", caret: "hide" });
        if (shot.length > MAX_BYTES) throw new Error(`画像が3MBを超えます（${shot.length}バイト）`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, shot);
        results[id] = { width: Math.round(box.width), height: clipped ? HEIGHT : Math.round(box.height), bytes: shot.length, ...(clipped ? { clipped: true } : {}) };
      } catch (error) {
        results[id] = { skip: String(error.message ?? error).split("\n")[0].slice(0, 200) };
        fs.rmSync(file, { force: true });
      }
      done += 1;
      if (done % 50 === 0) console.log(`${done} / ${ids.length}`);
    }
    await page.close();
  };
  await Promise.all(Array.from({ length: Math.min(WORKERS, ids.length) }, work));
  await browser.close();

  Object.assign(index, results);
  // 画像を撮れなかったデモは、一覧に残さない（本は、一覧にあるデモだけに画像を載せる）
  const sorted = Object.fromEntries(Object.keys(index).sort().filter((id) => !index[id].skip).map((id) => [id, { width: index[id].width, height: index[id].height, ...(index[id].clipped ? { clipped: true } : {}) }]));
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(indexFile, `${JSON.stringify(sorted, null, 1)}\n`);

  const ok = Object.values(results).filter((entry) => !entry.skip);
  const skipped = Object.entries(results).filter(([, entry]) => entry.skip);
  console.log(`${ok.length} 個を撮りました。撮れなかったデモ ${skipped.length} 個`);
  for (const [id, entry] of skipped) console.log(`  - ${id}: ${entry.skip}`);
  if (ok.length > 0) {
    const bytes = ok.map((entry) => entry.bytes).sort((a, b) => a - b);
    console.log(`大きさ: 中央 ${bytes[Math.floor(bytes.length / 2)]} / 最大 ${bytes.at(-1)} / 合計 ${bytes.reduce((a, b) => a + b, 0)} バイト`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
