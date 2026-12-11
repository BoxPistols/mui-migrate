#!/usr/bin/env node
// 公式のデモ（src/upstream）のsxをすべてstyledに変換し、変換の前後で同じ画面になるかを確かめる。
//
//   node scripts/convert-check.mjs                     すべてのデモ
//   node scripts/convert-check.mjs components/buttons  id がこの文字で始まるデモだけ
//   node scripts/convert-check.mjs --clean             途中で止めたときに残った一時のファイルを消す
//
// 変換後のコードは、構文として正しくても動かないことがある（theme を受け取らない定義、定義より先に使う要素など）。
// 構文の検査では見つからないので、ここでは次の3つで確かめる。
//   1. 型: 変換後のファイルを型の検査にかけ、元のファイルに無かった誤りを数える
//   2. 画面: 元のデモを2回、変換後を1回描いて、画像が1バイトも違わないかを見る
//   3. スタイル: すべての要素の位置と計算後のスタイルを、そのままの状態と、ホバー・フォーカス・押下を付けた状態で比べる
// 元を2回描くのは、タイマーやアニメーションで描くたびに変わるデモを見分けるため。
// 比べ方が差を見つけられることは、値を1つ変えた変換後（--probe で指定したデモ）に差が出ることで確かめる。
//
// 先に npm run build で src/upstream を作っておく。変換後のファイルは元のデモの隣に一時的に置き、終わったら消して dist を組み立て直す。
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const REPO = path.resolve(ROOT, "..", "..");
const UPSTREAM = path.join(ROOT, "src", "upstream");
const DIST = path.join(ROOT, "dist");
const ORIGIN = "http://localhost:4173";
const SUFFIX = "ZzConverted";
const PROBE_SUFFIX = "ZzProbe";
const TSCONFIG = path.join(ROOT, "tsconfig.convert-check.json");
// 値を1つ変えて、差が出ることを確かめるデモ（[id, 変換後のコードの中の文字, 置き換える文字]）
const PROBE = ["components/cards/BasicCard", "marginLeft: '2px'", "marginLeft: '3px'"];
const STATES = [[], ["hover"], ["focus", "focus-visible", "focus-within"], ["active", "hover"]];
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json" };

const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".tsx")) out.push(p);
  }
  return out;
};
const temporary = () => (fs.existsSync(UPSTREAM) ? walk(UPSTREAM).filter((f) => f.endsWith(`${SUFFIX}.tsx`) || f.endsWith(`${PROBE_SUFFIX}.tsx`)) : []);
const clean = () => {
  for (const f of temporary()) fs.rmSync(f, { force: true });
  fs.rmSync(TSCONFIG, { force: true });
};

const args = process.argv.slice(2);
if (args.includes("--clean")) {
  const n = temporary().length;
  clean();
  console.log(`一時のファイルを${n}個消しました`);
  process.exit(0);
}
const prefix = args.find((a) => !a.startsWith("--")) ?? "";
if (!fs.existsSync(UPSTREAM)) {
  console.error("src/upstream がありません。先に npm run build を実行してください");
  process.exit(1);
}
clean();

// ---- 変換 ----------------------------------------------------------------
// engine は、リポジトリの直下の typescript（JavaScript の API を持つバージョン）で動かす
const requireFromRepo = createRequire(path.join(REPO, "engine", "engine.js"));
const engine = requireFromRepo("./engine.js")(requireFromRepo("typescript"));
const idOf = (file) => path.relative(UPSTREAM, file).replace(/\.tsx$/, "").split(path.sep).join("/");
const converted = [];
let sites = 0;
for (const file of walk(UPSTREAM)) {
  if (!idOf(file).startsWith(prefix)) continue;
  const source = fs.readFileSync(file, "utf8");
  if (!source.includes("sx=")) continue;
  sites += engine.analyze(source, { useVars: "fallback", typescript: true }).sites.length;
  const result = engine.migrate(source, { useVars: "fallback", placement: "bottom", scope: "all", dynamicProps: true, typescript: true });
  if (!result.changed) continue;
  if (engine.checkSyntax(result.code).length) throw new Error(`変換後の構文が正しくありません: ${idOf(file)}`);
  converted.push({ id: idOf(file), file, code: result.code });
}
if (!converted.length) {
  console.error("変換されるデモがありません");
  process.exit(1);
}
console.log(`変換: ${converted.length}ファイル（sx ${sites}か所）`);

const target = (file, suffix) => file.replace(/\.tsx$/, `${suffix}.tsx`);
const probe = converted.find((c) => c.id === PROBE[0]);
let report;
try {
  for (const c of converted) fs.writeFileSync(target(c.file, SUFFIX), c.code);
  if (probe) {
    const mutated = probe.code.replace(PROBE[1], PROBE[2]);
    if (mutated === probe.code) throw new Error(`${PROBE[0]} の変換後に ${PROBE[1]} がありません`);
    fs.writeFileSync(target(probe.file, PROBE_SUFFIX), mutated);
  }

  // ---- 型 ----------------------------------------------------------------
  // tsconfig.json の対象は src/main.tsx と src/book だけなので、対象を名指しした設定を作って検査する
  const tsc = (files) => {
    fs.writeFileSync(TSCONFIG, JSON.stringify({ extends: "./tsconfig.json", include: ["src/main.tsx", ...files.map((f) => path.relative(ROOT, f))] }));
    try {
      return execFileSync("npx", ["tsc", "--noEmit", "-p", TSCONFIG, "--pretty", "false"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
    } catch (error) {
      return String(error.stdout ?? "");
    }
  };
  const errorsOf = (output, suffix) => {
    const map = new Map();
    for (const line of output.split("\n")) {
      const m = line.match(/^(src\/upstream\/[^(]+)\(\d+,\d+\): error (TS\d+): (.*)$/);
      if (!m) continue;
      const key = m[1].replace(new RegExp(`${suffix}\\.tsx$`), ".tsx");
      map.set(key, [...(map.get(key) ?? []), `${m[2]} ${m[3]}`.split(suffix).join("")]);
    }
    return map;
  };
  const before = errorsOf(tsc(converted.map((c) => c.file)), "");
  const after = errorsOf(tsc(converted.map((c) => target(c.file, SUFFIX))), SUFFIX);
  const typeErrors = [];
  for (const [file, errors] of after) {
    const known = [...(before.get(file) ?? [])];
    for (const e of errors) {
      const i = known.indexOf(e);
      if (i >= 0) known.splice(i, 1);
      else typeErrors.push(`${file}: ${e.slice(0, 160)}`);
    }
  }
  fs.rmSync(TSCONFIG, { force: true });
  console.log(`型: 変換で増えた誤り ${typeErrors.length}件`);
  for (const e of typeErrors) console.log(`  ${e}`);

  // ---- 組み立て ------------------------------------------------------------
  // npm run build は extract.mjs が src/upstream を作り直して一時のファイルを消すので、vite build を直接使う
  execFileSync("npx", ["vite", "build"], { cwd: ROOT, stdio: "ignore" });

  // ---- 画面とスタイル --------------------------------------------------------
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 700, height: 700 }, deviceScaleFactor: 1, reducedMotion: "reduce", locale: "ja-JP" });
  // 乱数と時間で変わるデモを固定する。プログレスバーのデモは setInterval で値を進めるので、止めないと描くたびに位置が変わる
  await context.addInitScript(() => {
    window.setInterval = () => 0;
    let seed = 42;
    Math.random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    const file = path.join(DIST, url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname));
    if (url.origin === ORIGIN && fs.existsSync(file)) {
      return route.fulfill({ status: 200, contentType: MIME[path.extname(file)] ?? "application/octet-stream", body: fs.readFileSync(file) });
    }
    return route.abort();
  });
  const readStyles = () => {
    // 状態の切り替えで始まったトランジションは終わりまで進め、繰り返すアニメーションは最初の位置で止める
    for (const a of document.getAnimations()) {
      try {
        if (a.effect && a.effect.getComputedTiming().iterations === Infinity) {
          a.pause();
          a.currentTime = 0;
        } else a.finish();
      } catch {}
    }
    return [...document.querySelectorAll("#root *")].map((el) => {
      const computed = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const style = {};
      for (const p of computed) style[p] = computed.getPropertyValue(p);
      for (const pseudo of ["::before", "::after"]) {
        const ps = getComputedStyle(el, pseudo);
        if (ps.content !== "none") for (const p of ps) style[`${pseudo} ${p}`] = ps.getPropertyValue(p);
      }
      return { tag: el.tagName, rect: [rect.x, rect.y, rect.width, rect.height].map((v) => Math.round(v * 100) / 100).join(","), style };
    });
  };
  const draw = async (demo) => {
    const page = await context.newPage();
    try {
      await page.goto(`${ORIGIN}/index.html?demo=${encodeURIComponent(demo)}`, { waitUntil: "load" });
      await page.waitForFunction(() => window.__demo, null, { timeout: 15000 });
      const state = await page.evaluate(() => window.__demo);
      if (state.status !== "ok") return { status: state.status };
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      const cdp = await context.newCDPSession(page);
      await cdp.send("DOM.enable");
      await cdp.send("CSS.enable");
      const { root } = await cdp.send("DOM.getDocument", { depth: 0 });
      const { nodeIds } = await cdp.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: "#root *" });
      const dumps = [];
      let hash = null;
      for (const forced of STATES) {
        // 開発者ツールと同じ仕組みで、すべての要素に状態を付ける
        if (forced.length) for (const nodeId of nodeIds) await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: forced });
        if (forced.length) await page.waitForTimeout(60);
        dumps.push(await page.evaluate(readStyles));
        if (!forced.length) hash = crypto.createHash("sha1").update(await page.screenshot({ fullPage: true, animations: "disabled" })).digest("hex");
      }
      return { status: "ok", hash, dumps, elements: nodeIds.length };
    } catch (error) {
      return { status: `描けませんでした: ${String(error.message).slice(0, 100)}` };
    } finally {
      await page.close();
    }
  };
  const diffOf = (x, y) => {
    const out = [];
    for (let s = 0; s < STATES.length; s++) {
      const label = STATES[s][0] ?? "そのまま";
      const a = x.dumps[s];
      const b = y.dumps[s];
      if (a.length !== b.length) {
        out.push(`${label}: 要素の数 ${a.length} → ${b.length}`);
        continue;
      }
      for (let i = 0; i < a.length; i++) {
        if (a[i].rect !== b[i].rect) out.push(`${label}: ${i}番めの${a[i].tag} 位置 ${a[i].rect} → ${b[i].rect}`);
        for (const p of Object.keys({ ...a[i].style, ...b[i].style })) {
          // animation-name は Emotion が付けるキーフレームの名前で、定義の順番で変わる
          if (a[i].style[p] !== b[i].style[p] && !p.endsWith("animation-name")) out.push(`${label}: ${i}番めの${a[i].tag} ${p}: ${a[i].style[p]} → ${b[i].style[p]}`);
        }
      }
    }
    return out;
  };
  const results = [];
  let next = 0;
  const worker = async () => {
    while (next < converted.length) {
      const { id } = converted[next++];
      const first = await draw(id);
      if (first.status !== "ok") {
        results.push({ id, skipped: first.status });
        continue;
      }
      const second = await draw(id);
      const after = await draw(`${id}${SUFFIX}`);
      if (second.status !== "ok" || after.status !== "ok") {
        results.push({ id, failed: after.status !== "ok" ? after.status : second.status });
        continue;
      }
      const unstable = first.hash !== second.hash || diffOf(first, second).length > 0;
      const diff = diffOf(first, after);
      results.push({ id, elements: first.elements, unstable, samePixels: first.hash === after.hash, diff });
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  let probeDetected = null;
  if (probe) {
    const original = await draw(probe.id);
    const mutated = await draw(`${probe.id}${PROBE_SUFFIX}`);
    probeDetected = original.status === "ok" && mutated.status === "ok" && original.hash !== mutated.hash && diffOf(original, mutated).length > 0;
  }
  await browser.close();

  const compared = results.filter((r) => r.elements != null);
  const stable = compared.filter((r) => !r.unstable);
  report = {
    converted: converted.length,
    sites,
    typeErrors,
    skipped: results.filter((r) => r.skipped).map((r) => `${r.id}: ${r.skipped}`),
    failed: results.filter((r) => r.failed).map((r) => `${r.id}: ${r.failed}`),
    compared: compared.length,
    elements: compared.reduce((n, r) => n + r.elements, 0),
    unstable: compared.filter((r) => r.unstable).map((r) => r.id),
    differentPixels: stable.filter((r) => !r.samePixels).map((r) => r.id),
    differentStyles: stable.filter((r) => r.diff.length).map((r) => ({ id: r.id, count: r.diff.length, head: r.diff.slice(0, 5) })),
    probeDetected,
  };
} finally {
  clean();
  // 一時のファイルを入れて組み立てた dist を、元の中身に戻す
  execFileSync("npx", ["vite", "build"], { cwd: ROOT, stdio: "ignore" });
}

console.log(`画面とスタイル: ${report.compared}個のデモ（要素 ${report.elements}個）を比べました`);
console.log(`  元のデモが描けないもの ${report.skipped.length}個、描くたびに変わるもの ${report.unstable.length}個（${report.unstable.join(", ") || "なし"}）`);
console.log(`  変換後が描けないもの ${report.failed.length}個`);
for (const f of report.failed) console.log(`    ${f}`);
console.log(`  画像が元と違うもの ${report.differentPixels.length}個（${report.differentPixels.join(", ") || "なし"}）`);
console.log(`  計算後のスタイルが元と違うもの ${report.differentStyles.length}個`);
for (const d of report.differentStyles) console.log(`    ${d.id}（${d.count}件）\n      ${d.head.join("\n      ")}`);
if (report.probeDetected != null) console.log(`  値を1つ変えた変換後の差を見つけられたか: ${report.probeDetected ? "はい" : "いいえ"}`);
const out = args.find((a) => a.startsWith("--out="));
if (out) fs.writeFileSync(out.slice("--out=".length), `${JSON.stringify(report, null, 2)}\n`);

// 画像だけの差は、アニメーションの進み具合で1回ごとに出ることがある。止めるのは、動かない・スタイルが違う・差を見つけられない、のどれか
const broken = report.failed.length > 0 || report.differentStyles.length > 0 || report.probeDetected === false;
process.exit(broken ? 1 : 0);
