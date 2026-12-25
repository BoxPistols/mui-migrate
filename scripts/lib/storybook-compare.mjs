// 変換の前と後に組み立てたStorybook（build-storybookの出力）を、全ストーリーで撮って比べる。
// ポートを使わず、Playwrightのcontext.routeでフォルダを配信する（サンドボックスやCIで待ち受けが止められていても動く）。
// 前は2回撮り、2回で違うストーリーは「描くたびに変わる」として比べない（地図やアニメーションなど）
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { t } from "./lang.mjs";

const HOST = "http://storybook.test";
const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".wasm": "application/wasm",
};

// 対象のプロジェクトのPlaywrightを使う（mui-migrateはPlaywrightを同梱しない）
// Playwrightを探す場所。--playwrightで渡した場所、プロジェクト、実行した場所、比べるbuildのある場所の順。
// 実行した場所にだけPlaywrightがあるとは限らない（buildを置いた別のプロジェクトにある、など）ので、buildの側からも上へたどる
export function playwrightDirs({ explicit, projectDir, cwd = process.cwd(), builds = [] }) {
  if (explicit) return [path.resolve(explicit)];
  const dirs = [projectDir, cwd];
  for (const b of builds) {
    let d = path.resolve(b);
    while (true) {
      dirs.push(d);
      const up = path.dirname(d);
      if (up === d) break;
      d = up;
    }
  }
  return [...new Set(dirs.filter(Boolean).map((d) => path.resolve(d)))];
}

export async function loadPlaywright(dirs) {
  for (const dir of [].concat(dirs)) {
    // パッケージのフォルダそのもの（node_modules/playwright）を渡されたときは、そのまま読む
    const own = fs.existsSync(path.join(dir, "package.json")) && /^(playwright|@playwright\/test|playwright-core)$/.test(JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).name ?? "");
    for (const name of own ? [dir] : ["playwright", "@playwright/test", "playwright-core"]) {
      try {
        const file = createRequire(path.join(own ? path.dirname(dir) : dir, "package.json")).resolve(name);
        const mod = await import(pathToFileURL(file).href);
        const chromium = mod.chromium ?? mod.default?.chromium;
        if (chromium) return chromium;
      } catch {
        // 次の名前を試す
      }
    }
  }
  throw new Error(t("Playwrightが見つかりません。対象のプロジェクトでnpm install -D playwrightとnpx playwright install chromiumを実行するか、--playwright <Playwrightのあるプロジェクトのフォルダ>で場所を渡してください", "Playwright was not found. Run npm install -D playwright and npx playwright install chromium in this project, or pass --playwright <a project folder that has Playwright>"));
}

// index.json（Storybook 7以降）からストーリーのidを読む。Docsのページは比べない
export function storyIds(dir) {
  const file = path.join(dir, "index.json");
  if (!fs.existsSync(file)) throw new Error(t(`${file}がありません。build-storybookで組み立てたフォルダを指定してください`, `${file} is missing. Pass a folder built with build-storybook`));
  const index = JSON.parse(fs.readFileSync(file, "utf8"));
  return Object.values(index.entries ?? index.stories ?? {}).filter((e) => (e.type ?? "story") === "story").map((e) => e.id);
}

// URLのパスを、配信するフォルダの中のファイルにする。フォルダの外を指すものはnull
export function resolveFile(dir, pathname) {
  const root = path.resolve(dir);
  let p = path.resolve(root, "." + decodeURIComponent(pathname));
  if (p !== root && !p.startsWith(root + path.sep)) return null;
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
  return fs.existsSync(p) ? p : null;
}

// 2回の撮影の、計算後のスタイルと位置の違いを、読める行にする
export function styleDiff(a, b) {
  if (a.length !== b.length) return [`要素の数${a.length}→${b.length}`];
  const out = [];
  a.forEach((e, i) => {
    const f = b[i];
    const keys = Object.keys(e.style).filter((k) => e.style[k] !== f.style[k]);
    if (e.tag === f.tag && e.rect === f.rect && !keys.length) return;
    const tag = e.tag === f.tag ? e.tag : `${e.tag}→${f.tag}`;
    const parts = [];
    if (e.rect !== f.rect) parts.push(`位置${e.rect}→${f.rect}`);
    for (const k of keys.slice(0, 4)) parts.push(`${k}: ${e.style[k]}→${f.style[k]}`);
    out.push(`${i}番めの要素（${tag}）: ${parts.join("、")}`);
  });
  return out;
}

// 時刻と乱数を固定し、アニメーションを止めて撮る
async function shoot(browser, dir, id, { mutate = false, wait = 700 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce", locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  try {
    await ctx.addInitScript(() => {
      const T = new Date("2026-01-15T10:00:00+09:00").getTime();
      const D = Date;
      // newを付けないDate()は文字列を返すので、関数のまま差し替える
      function FixedDate(...a) {
        if (!new.target) return new D(T).toString();
        return new D(...(a.length ? a : [T]));
      }
      FixedDate.prototype = D.prototype;
      FixedDate.now = () => T;
      FixedDate.parse = D.parse;
      FixedDate.UTC = D.UTC;
      globalThis.Date = FixedDate;
      let s = 1;
      Math.random = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    });
    // 外への通信（地図のタイル、Webフォントなど）は止める。前と後で同じ条件にするため
    await ctx.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.origin !== HOST) return route.abort();
      const p = resolveFile(dir, u.pathname);
      if (!p) return route.fulfill({ status: 404, body: "" });
      return route.fulfill({ status: 200, body: fs.readFileSync(p), headers: { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" } });
    });
    const page = await ctx.newPage();
    await page.goto(`${HOST}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`, { waitUntil: "load" });
    await page.waitForSelector("#storybook-root > *, #root > *", { timeout: 15000 }).catch(() => {});
    await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}" });
    // 描画で例外が出たストーリーは、Storybookのエラーの画面になる。一致として数えない
    if (await page.evaluate(() => document.body.classList.contains("sb-show-errordisplay"))) throw new Error("描画でエラーが出ました");
    // 今の値に1pxを足す（既に1pxの要素でも値が変わるように）
    if (mutate) await page.evaluate(() => {
      const el = document.querySelector("#storybook-root > *, #root > *");
      if (el) el.style.setProperty("padding-top", `${parseFloat(getComputedStyle(el).paddingTop) + 1}px`, "important");
    });
    await page.waitForTimeout(wait);
    const png = await page.screenshot({ fullPage: true });
    const styles = await page.evaluate(() => [...document.querySelectorAll("#storybook-root *, #root *")].filter((el) => !el.closest("canvas")).map((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const style = {};
      for (const k of cs) if (!k.startsWith("--")) style[k] = cs.getPropertyValue(k);
      return { tag: el.tagName, rect: [r.x, r.y, r.width, r.height].map(Math.round).join(","), style };
    }));
    return { png, styles };
  } finally {
    await ctx.close();
  }
}

// 結果のまとめ。same: 1つ以上を比べて差が無く、1pxの変更も見つけられた / different: 差があった、撮れなかった /
// unknown: 1つも比べられなかったか、比べ方が差を見つけられなかった（見た目が同じだとは言えない）
export function verdictOf(r) {
  if (r.imageDiff.length || r.styleDiff.length || r.failed.length || r.added.length || r.removed.length) return "different";
  return r.compared > 0 && r.mutationDetected === true ? "same" : "unknown";
}

// beforeとafterはbuild-storybookの出力のフォルダ。結果と、違ったストーリーの画像をoutDirに書く
export async function compareStorybooks({ chromium, before, after, outDir, only, workers = 4, onProgress = () => {} }) {
  const pick = (dir) => storyIds(dir).filter((id) => !only || id.includes(only));
  const beforeIds = pick(before);
  const afterIds = new Set(pick(after));
  // 両方にあるストーリーを撮って比べる。片方にしか無いストーリーは、増えた・消えたとして知らせる
  const ids = beforeIds.filter((id) => afterIds.has(id));
  const added = [...afterIds].filter((id) => !beforeIds.includes(id));
  const removed = beforeIds.filter((id) => !afterIds.has(id));
  fs.mkdirSync(outDir, { recursive: true });
  const result = { stories: ids.length, compared: 0, elements: 0, same: [], imageDiff: [], styleDiff: [], unstable: [], failed: [], added, removed, mutationDetected: null };
  const browser = await chromium.launch();
  const queue = [...ids];
  let done = 0;
  async function worker() {
    while (queue.length) {
      const id = queue.shift();
      try {
        const a1 = await shoot(browser, before, id);
        const a2 = await shoot(browser, before, id);
        if (!a1.png.equals(a2.png) || styleDiff(a1.styles, a2.styles).length) { result.unstable.push(id); continue; }
        const b = await shoot(browser, after, id);
        result.compared++;
        result.elements += a1.styles.length;
        const img = !a1.png.equals(b.png);
        const d = styleDiff(a1.styles, b.styles);
        if (img) {
          result.imageDiff.push(id);
          fs.writeFileSync(path.join(outDir, `${id}-before.png`), a1.png);
          fs.writeFileSync(path.join(outDir, `${id}-after.png`), b.png);
        }
        if (d.length) result.styleDiff.push({ id, count: d.length, diff: d.slice(0, 5) });
        if (!img && !d.length) result.same.push(id);
      } catch (e) {
        result.failed.push({ id, error: String(e.message).split("\n")[0].slice(0, 200) });
      } finally {
        onProgress(++done, ids.length);
      }
    }
  }
  try {
    await Promise.all(Array.from({ length: Math.max(1, workers) }, worker));
    // 比べ方が差を見つけられるかを、一致したストーリーの1つで、後の側に1pxの余白を足して確かめる
    if (result.same.length) {
      const id = result.same[0];
      const a = await shoot(browser, before, id);
      const m = await shoot(browser, after, id, { mutate: true });
      result.mutationDetected = !a.png.equals(m.png) || styleDiff(a.styles, m.styles).length > 0;
    }
  } finally {
    await browser.close();
  }
  result.verdict = verdictOf(result);
  fs.writeFileSync(path.join(outDir, "result.json"), JSON.stringify(result, null, 2));
  return result;
}
