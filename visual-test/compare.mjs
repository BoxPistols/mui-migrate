// 手順ごとのスクリーンショットを1つ前の手順と画素単位で比べ、public/report に結果を書く。
// 1つ前と比べるので、ある手順で出た差が後の手順の結果に紛れ込まない
import { mkdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(join(here, 'src/generated/manifest.json'), 'utf8'));
const reportDir = join(here, 'public/report');
const SCHEMES = ['light', 'dark'];
const WIDTHS = [375, 1280];
const STATES = ['normal', 'hover'];

rmSync(reportDir, { recursive: true, force: true });
mkdirSync(reportDir, { recursive: true });

const server = await createServer({ root: here, server: { port: 5181, strictPort: true }, logLevel: 'error' });
await server.listen();
const base = 'http://localhost:5181';
const browser = await chromium.launch();

async function shoot(page, component, step, scheme, state) {
  await page.goto(`${base}/?view=render&component=${component}&step=${step}&scheme=${scheme}`);
  await page.waitForSelector('[data-ready="true"]');
  await page.evaluate(() => document.fonts.ready);
  if (state === 'hover') {
    // 一覧なら最初の行、無ければ最初のカード、どちらも無い見本は見本そのものに重ねる
    const rows = page.locator('li, .MuiPaper-root');
    const target = (await rows.count()) ? rows.first() : page.locator('[data-ready="true"] > *').first();
    await target.hover();
  } else {
    await page.mouse.move(0, 0);
  }
  await page.waitForTimeout(250);
  return PNG.sync.read(await page.screenshot({ fullPage: true, animations: 'disabled' }));
}

// 大きさが違うときは大きいほうに合わせて余白を足し、はみ出した部分も差として数える
function pad(png, width, height) {
  if (png.width === width && png.height === height) return png;
  const out = new PNG({ width, height });
  out.data.fill(0);
  PNG.bitblt(png, out, 0, 0, png.width, png.height, 0, 0);
  return out;
}

const results = {};
const consoleErrors = {};
let failedCases = 0;
let totalCases = 0;

for (const entry of manifest) {
  results[entry.component] = {};
  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    const page = await context.newPage();
    let currentStep = '0';
    page.on('console', (msg) => {
      if (msg.type() !== 'error' && msg.type() !== 'warning') return;
      const key = `${entry.component}/step-${currentStep}`;
      (consoleErrors[key] ??= new Set()).add(msg.text().split('\n')[0]);
    });
    for (const scheme of SCHEMES) {
      for (const state of STATES) {
        currentStep = '0';
        let baseline = await shoot(page, entry.component, 0, scheme, state);
        for (const step of entry.steps) {
          if (step.step === 0) continue;
          currentStep = String(step.step);
          const shot = await shoot(page, entry.component, step.step, scheme, state);
          const w = Math.max(baseline.width, shot.width);
          const h = Math.max(baseline.height, shot.height);
          const a = pad(baseline, w, h);
          const b = pad(shot, w, h);
          const diff = new PNG({ width: w, height: h });
          const diffPixels = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0 });
          const name = `${entry.component}-step${step.step}-${scheme}-${width}-${state}`;
          // palette.mode の分岐を applyStyles に直した手順と、直書きの色をテーマの色に置き換えた手順は、ダークの見た目が正しくなる（変わる）ことを意図している。
          // common.white と common.black は配色で変わらないので、意図した差に数えない
          const fixesDark = (c) => c.includes('applyStyles') || (/→ '(?:divider|[a-z]+\.[\w.]+)'$/.test(c) && !/→ 'common\./.test(c));
          const expected = scheme === 'dark' && (step.action?.changes ?? []).some(fixesDark);
          let diffImage = '';
          if (diffPixels > 0) {
            diffImage = `/report/${name}.png`;
            writeFileSync(join(reportDir, `${name}.png`), PNG.sync.write(diff));
            if (!expected) failedCases++;
          }
          totalCases++;
          (results[entry.component][String(step.step)] ??= []).push({ scheme, width, state, diffPixels, diffImage, expected: diffPixels > 0 && expected });
          console.log(`${diffPixels === 0 ? '一致' : expected ? `意図した差 ${diffPixels}画素` : `差 ${diffPixels}画素`}  ${name}`);
          baseline = shot;
        }
      }
    }
    await context.close();
  }
}

const consoleReport = Object.fromEntries(Object.entries(consoleErrors).map(([k, v]) => [k, [...v]]));
writeFileSync(
  join(reportDir, 'result.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), results, console: consoleReport }, null, 2),
);

await browser.close();
await server.close();
console.log(`\n${totalCases}件のうち、意図しない差があったのは${failedCases}件`);
if (Object.keys(consoleReport).length) console.log('ブラウザのエラーと警告:', JSON.stringify(consoleReport, null, 2));
process.exit(failedCases ? 1 : 0);
