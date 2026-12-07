// sx と styled の速さを測る。本番ビルドしたページをヘッドレスの Chromium で開き、
// 初回の描画と再描画にかかる時間（React の処理 + スタイルの計算 + レイアウト）を測る。
// ビルドにかかる時間と、出力した JS の大きさも測る。結果は public/report/bench.json に書く
import { mkdirSync, rmSync, writeFileSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import os from 'node:os';
import { build, preview } from 'vite';
import react from '@vitejs/plugin-react';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const work = join(here, '.build');
const reportDir = join(root, 'public/report');
const quick = process.argv.includes('--quick');

const RENDER_CASES = ['sx-inline', 'sx-hoisted', 'styled', 'sx-dynamic', 'styled-dynamic', 'box-sx', 'div-styled', 'parent-sx', 'tasklist-before', 'tasklist-after'];
const SIZES = quick ? [100, 1000] : [100, 1000, 3000];
const ITERATIONS = quick ? 5 : 12;
const WARMUP = 2;
const UPDATES = 10;
const BUILD_RUNS = quick ? 2 : 5;

const quantile = (values, q) => {
  const s = [...values].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
};
const summary = (values) => ({
  median: quantile(values, 0.5),
  p25: quantile(values, 0.25),
  p75: quantile(values, 0.75),
  min: Math.min(...values),
  max: Math.max(...values),
  runs: values.length,
});
const ms = (v) => `${v.toFixed(1)}ms`;

rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });
mkdirSync(reportDir, { recursive: true });

// ---- 描画の速さ ------------------------------------------------------------
const outDir = join(work, 'dist');
await build({
  root,
  configFile: false,
  logLevel: 'error',
  plugins: [react()],
  build: { outDir, emptyOutDir: true, rollupOptions: { input: join(root, 'bench.html') } },
});
const server = await preview({ root, configFile: false, logLevel: 'error', build: { outDir }, preview: { port: 5182, strictPort: true } });
const base = 'http://localhost:5182/bench.html';
const browser = await chromium.launch();
const chromiumVersion = browser.version();

async function openCase(name, n, width = 1280) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`${base}?case=${name}&n=${n}`);
  await page.waitForFunction(() => typeof window.runBench === 'function');
  return { context, page, errors };
}

// 測る前に、比べる書き方どうしの見た目が同じであることを確かめる（違えば測っても意味が無い）
async function screenshotOf(name) {
  const { context, page, errors } = await openCase(name, 20);
  await page.evaluate(() => window.runBench(0));
  await page.mouse.move(0, 0);
  const png = PNG.sync.read(await page.screenshot({ fullPage: true }));
  await context.close();
  if (errors.length) throw new Error(`${name}: ${errors.join(' / ')}`);
  return png;
}
function samePixels(a, b, name) {
  if (a.width !== b.width || a.height !== b.height) return Infinity;
  const diff = new PNG({ width: a.width, height: a.height });
  const count = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0 });
  // 差があったときは、どこが違うかを見られるように画像を残す
  if (count) writeFileSync(join(reportDir, `bench-diff-${name}.png`), PNG.sync.write(diff));
  return count;
}
const equivalence = [];
for (const [x, y] of [['sx-inline', 'styled'], ['sx-hoisted', 'styled'], ['sx-dynamic', 'styled-dynamic'], ['box-sx', 'div-styled'], ['box-sx', 'parent-sx'], ['tasklist-before', 'tasklist-after']]) {
  const shotX = await screenshotOf(x);
  const diff = samePixels(shotX, await screenshotOf(y), `${x}-${y}`);
  // 差が出たら同じものをもう1回撮り、同じもの同士の揺らぎより大きいかを見る
  const noise = diff === 0 ? 0 : samePixels(shotX, await screenshotOf(x), `${x}-${x}`);
  const ok = diff === 0 || (Number.isFinite(diff) && diff <= noise);
  equivalence.push({ a: x, b: y, diffPixels: diff, noisePixels: noise, ok });
  console.log(`見た目の確認 ${x} と ${y}: ${diff === 0 ? '一致' : ok ? `差 ${diff}画素（同じもの同士の揺らぎ ${noise}画素の範囲）` : `差 ${diff}画素`}`);
}
if (equivalence.some((e) => !e.ok)) {
  console.error('見た目が違う組があるため、測定を止めます');
  process.exit(1);
}

const render = [];
for (const n of SIZES) {
  for (const name of RENDER_CASES) {
    const mounts = [];
    const updates = [];
    for (let i = 0; i < WARMUP + ITERATIONS; i++) {
      const { context, page, errors } = await openCase(name, n);
      const r = await page.evaluate((u) => window.runBench(u), UPDATES);
      await context.close();
      if (errors.length) throw new Error(`${name} n=${n}: ${errors.join(' / ')}`);
      if (r.rows < n) throw new Error(`${name} n=${n}: 行が ${r.rows} 件しか描画されていません`);
      if (i < WARMUP) continue;
      mounts.push(r.mount);
      updates.push(quantile(r.updates, 0.5));
    }
    const entry = { case: name, n, mount: summary(mounts), update: summary(updates) };
    render.push(entry);
    console.log(`${name.padEnd(16)} n=${String(n).padEnd(5)} 初回 ${ms(entry.mount.median)}（${ms(entry.mount.p25)}〜${ms(entry.mount.p75)}）  再描画 ${ms(entry.update.median)}（${ms(entry.update.p25)}〜${ms(entry.update.p75)}）`);
  }
}
await browser.close();
await new Promise((resolve) => server.httpServer.close(resolve));

// ---- ビルドの時間と大きさ ----------------------------------------------------
// 書き方ごとに、その書き方の行だけを描く入口を作ってビルドする
const BUILD_CASES = { 'sx-inline': 'RowsSxInline', 'sx-hoisted': 'RowsSxHoisted', styled: 'RowsStyled', 'sx-dynamic': 'RowsSxDynamic', 'styled-dynamic': 'RowsStyledDynamic' };
const buildResults = [];
for (const [name, component] of Object.entries(BUILD_CASES)) {
  const entry = join(work, `entry-${name}.tsx`);
  writeFileSync(
    entry,
    `import { createRoot } from 'react-dom/client';\nimport { ${component} } from '../rows';\ncreateRoot(document.getElementById('root')!).render(<${component} rows={[]} />);\n`,
  );
  const times = [];
  let sizes = null;
  for (let i = 0; i < BUILD_RUNS + 1; i++) {
    const dir = join(work, `build-${name}`);
    const t0 = performance.now();
    await build({
      root,
      configFile: false,
      logLevel: 'error',
      plugins: [react()],
      build: { outDir: dir, emptyOutDir: true, rollupOptions: { input: entry } },
    });
    const elapsed = performance.now() - t0;
    if (i > 0) times.push(elapsed); // 1回目は温める回として数えない
    const js = readdirSync(join(dir, 'assets')).filter((f) => f.endsWith('.js'));
    const bytes = js.reduce((sum, f) => sum + statSync(join(dir, 'assets', f)).size, 0);
    const gzip = js.reduce((sum, f) => sum + gzipSync(readFileSync(join(dir, 'assets', f))).length, 0);
    sizes = { bytes, gzip };
  }
  const result = { case: name, time: summary(times), ...sizes };
  buildResults.push(result);
  console.log(`ビルド ${name.padEnd(11)} ${ms(result.time.median)}（${ms(result.time.p25)}〜${ms(result.time.p75)}）  JS ${result.bytes}バイト（gzip ${result.gzip}バイト）`);
}

const environment = {
  date: new Date().toISOString(),
  cpu: os.cpus()[0]?.model,
  cores: os.cpus().length,
  platform: `${os.platform()} ${os.release()}`,
  node: process.version,
  chromium: chromiumVersion,
  iterations: ITERATIONS,
  warmup: WARMUP,
  updates: UPDATES,
  buildRuns: BUILD_RUNS,
};
writeFileSync(join(reportDir, 'bench.json'), JSON.stringify({ environment, equivalence, render, build: buildResults }, null, 2));
console.log(`\n結果: ${join(reportDir, 'bench.json')}`);
rmSync(work, { recursive: true, force: true });
