// 全ストーリーを4つの幅 × ライト/ダークで開き、はみ出し・枠の外の上に固定されていないラベル・大きすぎる部品・12px未満の文字・コンソールのエラー・アクセシビリティの違反（axe）を探す
import { serve, launch, open, floatingLabels, tooLarge } from './serve.mjs'; import { readFile } from 'node:fs/promises'; import { createRequire } from 'node:module';
const { entries } = JSON.parse(await readFile('storybook-static/index.json', 'utf8'));
const ids = Object.values(entries).filter((e) => e.type === 'story' && !e.id.endsWith('matrix')).map((e) => e.id);
if (!ids.length) { console.error('検査するストーリーがありません。先に npm run build を実行してください'); process.exit(1); }
const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const srv = await serve(), b = await launch(); const bad = []; let n = 0;
const checkAll = async (w, scheme) => {
  const page = await b.newPage({ viewport: { width: w, height: 800 } }); let cur = '';
  page.on('console', (m) => m.type() === 'error' && bad.push([cur, w, scheme, 'console', m.text().slice(0, 160)])); page.on('pageerror', (e) => bad.push([cur, w, scheme, 'error', e.message.slice(0, 160)]));
  for (const id of ids) { cur = id; await open(page, srv.url, id, scheme); n++;
    for (const x of await page.evaluate(() => { const o = []; const W = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > W + 1) o.push(['横はみ出し', document.documentElement.scrollWidth]);
      for (const e of document.querySelectorAll('body *')) { const t = [...e.childNodes].some((c) => c.nodeType === 3 && c.data.trim()); if (!t) continue; const r = e.getBoundingClientRect(); if (!r.width || e.closest('[aria-hidden=true],.sb-wrapper,.sb-preparing-story,.sb-preparing-docs,.sb-nopreview,.sb-errordisplay,script,style')) continue; const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 11.99) o.push(['小さい文字', fs, e.textContent.slice(0, 20)]); const s = e.closest('[style*=overflow],.MuiTableContainer-root,.MuiPaper-root'); if (r.right > W + 1 && getComputedStyle(e.parentElement).textOverflow !== 'ellipsis' && !(s && getComputedStyle(s).overflowX !== 'visible')) o.push(['右にはみ出し', Math.round(r.right), e.textContent.slice(0, 20)]); }
      for (const e of document.querySelectorAll('.MuiChip-root,button,a,input')) { const p = e.closest('td,.MuiPaper-root'); if (!p || (e.tagName === 'A' && getComputedStyle(e.parentElement).textOverflow === 'ellipsis')) continue; const r = e.getBoundingClientRect(), q = p.getBoundingClientRect(); if (r.width && r.right > q.right + 1) o.push(['枠で切れている', e.textContent.slice(0, 20)]); }
      return o; })) bad.push([id, w, scheme, ...x]);
    for (const x of await page.evaluate(floatingLabels)) bad.push([id, w, scheme, '動くラベル', x]);
    for (const x of new Set(await page.evaluate(tooLarge))) bad.push([id, w, scheme, '大きすぎる部品', x]);
    // 操作できない欄の薄い文字は、WCAGの対象外なので除く
    await page.addScriptTag({ path: axePath });
    for (const x of await page.evaluate(async () => (await axe.run({ include: [document.querySelector('.MuiDialog-root') ? '.MuiDialog-root' : '#storybook-root'], exclude: ['.Mui-disabled'] }, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'], rules: { region: { enabled: false } } })).violations.map((v) => [v.id, v.nodes[0].html.slice(0, 80)]))) bad.push([id, w, scheme, ...x]); }
  await page.close();
};
// 幅ごとに並べて動かし、待ち時間を縮める
await Promise.all([320, 375, 768, 1280].map(async (w) => { for (const scheme of ['light', 'dark']) await checkAll(w, scheme); }));
// 状態の一覧で、開いたダイアログがほかの状態を読み上げから隠していないか
const page = await b.newPage();
for (const { id } of Object.values(entries).filter((e) => e.id.endsWith('matrix'))) { await open(page, srv.url, id); const hidden = await page.evaluate(() => [...document.querySelectorAll('h1, h2')].filter((h) => h.closest('[aria-hidden=true]')).length); if (hidden) bad.push([id, '読み上げから隠れた見出し', hidden]); }
await b.close(); srv.close(); const u = [...new Set(bad.map((x) => JSON.stringify(x)))]; console.log(`${n}通りを確認、問題 ${u.length}件`); u.slice(0, 40).forEach((x) => console.log(x)); process.exitCode = u.length ? 1 : 0;
