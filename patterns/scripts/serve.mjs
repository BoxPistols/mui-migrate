import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, normalize } from 'node:path';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff' };
export async function serve(dir = 'storybook-static') {
  const s = createServer(async (q, r) => { try { if (q.url === '/favicon.ico') { r.writeHead(204); return r.end(); } const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); const f = join(dir, p === '/' ? 'index.html' : p); const b = await readFile(f); r.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok)); return { url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() };
}
// Linuxは字形を画素の格子に寄せるので、MacやFigmaと字の形と幅が変わる。寄せないように指定する
export const launch = async () => { const { chromium } = await import('playwright'); return chromium.launch({ args: ['--font-render-hinting=none', '--disable-lcd-text'], ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) }); };
export const open = async (page, url, id, scheme = 'light') => { await page.goto(`${url}/iframe.html?id=${id}&viewMode=story&globals=scheme:${scheme}`); await page.waitForSelector('#storybook-root > *, .MuiDialog-container'); await page.evaluate(() => document.fonts.ready);
  // 色が変わる途中を測らないよう、動きが終わるのを待つ
  await page.evaluate(() => Promise.all(document.getAnimations().map((x) => x.finished.catch(() => {}))));
  // 配色が切り替わらないまま検査や撮影をしないよう、背景の明るさで確かめる
  const lum = await page.evaluate(() => { const c = getComputedStyle(document.body).backgroundColor.match(/\d+/g).map(Number); return (c[0] + c[1] + c[2]) / 3; });
  if ((lum < 128) !== (scheme === 'dark')) throw new Error(`${id}: ${scheme}に切り替わっていません`); };
// ページの中で動かす。業務画面には大きすぎる部品（高さ36px超のボタンや1行の欄、丸み6px超の角）を返す
export const tooLarge = () => [...document.querySelectorAll('.MuiInputBase-root, .MuiButton-root, .MuiIconButton-root, .MuiChip-root, .MuiPaper-root')].flatMap((e) => {
  const h = e.getBoundingClientRect().height, r = parseFloat(getComputedStyle(e).borderTopLeftRadius), out = [], name = e.className.toString().replace('MuiButtonBase-root', '').match(/Mui(\w+)-root/)[1];
  if (name !== 'Paper' && !e.matches('.MuiInputBase-multiline') && h > 36) out.push(`${name} 高さ${Math.round(h)}px`);
  if (name !== 'IconButton' && r > 6) out.push(`${name} 角丸${r}px`);
  return out;
});
// ページの中で動かす。枠の外の上に固定されていないラベル（枠に重なる、縮む、動く、枠に切れ目がある）の文字を返す
export const floatingLabels = () => [...document.querySelectorAll('.MuiInputLabel-root')].filter((l) => {
  const s = getComputedStyle(l), box = l.parentElement.querySelector('.MuiInputBase-root'), legend = box?.querySelector('legend');
  return s.transform !== 'none' || s.position === 'absolute' || parseFloat(s.transitionDuration) > 0 || (box && l.getBoundingClientRect().bottom > box.getBoundingClientRect().top + 0.5) || (legend && getComputedStyle(legend).display !== 'none');
}).map((l) => l.textContent);
