// mirror.json だけから描いた絵を、Storybookの画面と画素で比べる。写しに抜けやずれがあれば失敗させる
import { serve, launch, open } from './serve.mjs'; import { VIEW } from './mirror.mjs'; import { readFile, writeFile } from 'node:fs/promises';
const { pages } = JSON.parse(await readFile('figma-plugin/mirror.json', 'utf8')), srv = await serve(), b = await launch(), p = await b.newPage(VIEW), q = await b.newPage(); let ng = 0;
const LIMIT = Number(process.env.LIMIT || 12); // 薄い罫線のずれも見つけられるよう、小さな色の差から数える
const draw = (root) => {
  const col = (c) => { if (!c) return 'transparent'; const [h, a] = c.split('/'); return `#${h}${a ? Math.round(a * 255).toString(16).padStart(2, '0') : ''}`; };
  const make = (o) => {
    const d = document.createElement('div'); Object.assign(d.style, { position: 'absolute', left: `${o.x}px`, top: `${o.y}px`, boxSizing: 'border-box', margin: 0 });
    if (o.t !== undefined) { Object.assign(d.style, { whiteSpace: 'pre', fontFamily: `"${o.q}", "IBM Plex Sans JP"`, fontSize: `${o.z}px`, lineHeight: `${o.l}px`, fontWeight: o.k, color: col(o.f), letterSpacing: `${o.p || 0}px` }); d.textContent = o.t; d.dataset.base = o.y; return d; }
    if (o.g) { d.innerHTML = o.g; d.style.lineHeight = 0; d.firstChild.style.fill = col(o.f); return d; }
    Object.assign(d.style, { width: `${o.w}px`, height: `${o.h}px`, background: col(o.f), borderRadius: `${o.r || 0}px`, overflow: o.o ? 'hidden' : 'visible', opacity: o.a ?? 1 }); if (o.e) d.style.boxShadow = o.e.map((e) => `${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px ${col(e[4])}`).join(',');
    if (o.s) { const w = o.s.length > 2 ? o.s.slice(1) : Array(4).fill(o.s[1]), l = document.createElement('div'); Object.assign(l.style, { position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 'inherit', borderStyle: 'solid', borderColor: col(o.s[0]), borderWidth: w.map((x) => `${x}px`).join(' ') }); d.append(l); }
    // 端数のある箱は、整数の大きさで置いてから縮める（そのまま置くとブラウザが端を丸める）
    if ([o.x, o.y, o.w, o.h].some((v) => v % 1)) { const H = Math.ceil(o.h), W = Math.ceil(o.w); Object.assign(d.style, { left: 0, top: 0, width: `${W}px`, height: `${H}px`, borderRadius: `${(o.r || 0) * W / o.w}px / ${(o.r || 0) * H / o.h}px`, transformOrigin: '0 0', transform: `translate(${o.x}px, ${o.y}px) scale(${o.w / W}, ${o.h / H})` }); }
    for (const c of o.c || []) d.append(make(c)); return d;
  };
  document.body.innerHTML = ''; document.body.append(make(root)); document.body.style.height = `${root.h}px`;
  // 行の中で文字がどこに座るかは丸め方で1px変わる。基準線の位置を mirror.json の値に合わせる
  const cv = document.createElement('canvas').getContext('2d');
  for (const d of document.querySelectorAll('[data-base]')) { const r = document.createRange(); r.selectNodeContents(d); const c = getComputedStyle(d); cv.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; const base = r.getClientRects()[0].y + Math.round(cv.measureText('x').fontBoundingBoxAscent) - d.offsetParent.getBoundingClientRect().y; d.style.top = `${parseFloat(d.style.top) + Number(d.dataset.base) - base}px`; }
};
for (const m of pages) {
  await open(p, srv.url, m.id, m.scheme); await p.addStyleTag({ content: '* { caret-color: transparent !important }' }); const a = await p.screenshot({ fullPage: true }); await p.evaluate(draw, m.root); await p.evaluate(() => document.fonts.ready); const c = await p.screenshot({ fullPage: true });
  const r = await q.evaluate(async ([a, c, LIMIT]) => { const px = async (s) => { const i = await createImageBitmap(await (await fetch(`data:image/png;base64,${s}`)).blob()), v = new OffscreenCanvas(i.width, i.height).getContext('2d'); v.drawImage(i, 0, 0); return v.getImageData(0, 0, i.width, i.height); }; const x = await px(a), y = await px(c); if (x.width !== y.width || x.height !== y.height) return { size: [x.width, x.height, y.width, y.height] }; let n = 0, big = 0, at = null; for (let i = 0; i < x.data.length; i += 4) { const m = Math.max(...[0, 1, 2].map((k) => Math.abs(x.data[i + k] - y.data[i + k]))); if (m <= LIMIT) continue; n++; if (m <= big) continue; big = m; at = [(i / 4 % x.width) / 2, Math.floor(i / 4 / x.width) / 2]; } return { n, big, rate: n / (x.data.length / 4) * 100, at }; }, [a.toString('base64'), c.toString('base64'), LIMIT]);
  const bad = r.size || r.big > 100 || r.rate > 0.05; // 文字や角の輪郭のわずかな濃淡の差は許す。抜け・ずれ・色違いは big に大きく出る
  if (bad) ng++; console.log(`${bad ? 'NG' : 'OK'} ${m.name}（${m.scheme}） ${r.size ? `大きさが違う ${r.size}` : `違う画素 ${r.n}（${r.rate.toFixed(4)}%）${r.at ? ` 最大の差 ${r.big}/255 場所 ${r.at}` : ''}`}`);
  if (process.env.OUT) { const n = `${process.env.OUT}/${m.id}-${m.scheme}`; await writeFile(`${n}.a.png`, a); await writeFile(`${n}.b.png`, c); }
}
await b.close(); srv.close(); process.exit(ng ? 1 : 0);
