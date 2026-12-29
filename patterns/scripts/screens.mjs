// 状態の一覧を開き、枠ごとに「四角・文字・アイコン」の位置と見た目を読み取って figma-plugin/screens.json に書く。
// プラグインはこれをもとに画面を描くので、外部の変換サービスも呼び出し回数の枠もいらない
import { serve, launch, open, floatingLabels, tooLarge } from './serve.mjs'; import { writeFile } from 'node:fs/promises'; import { pathToFileURL } from 'node:url';

// ページの中で動かす。1つの枠を { n:名前, x,y,w,h, f:面の色, s:線, r:角丸, e:影, c:子 } / { t:文字 … } / { g:svg … } の入れ子にする
export const readFrame = (root) => {
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const hex = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const [r, g, b, a] = cv.getImageData(0, 0, 1, 1).data; const h = [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join(''); return a === 0 ? null : a === 255 ? h : `${h}/${Math.round(a / 2.55) / 100}`; };
  const n1 = (v) => Math.round(v * 10) / 10, px = (v) => parseFloat(v) || 0;
  const name = (e) => { const m = /Mui(\w+)-(root|notchedOutline)/.exec((e.getAttribute('class') || '').replace('MuiButtonBase-root', '').replace('MuiPaper-root MuiAlert-root', 'MuiAlert-root')); return e.dataset.frame || (m ? (m[2] === 'root' ? m[1] : '枠') : e.tagName.toLowerCase()); };
  const text = (e, str, rect, extra) => {
    const c = getComputedStyle(e), size = px(c.fontSize), lh = c.lineHeight === 'normal' ? size * 1.5 : px(c.lineHeight), lines = extra && extra.d ? 1 : Math.max(1, Math.round(rect.height / lh));
    // 行の中央をそろえて置く（文字の箱の高さは行の高さと違うため）
    const h = lh * lines, o = { t: str, x: rect.x, y: rect.y + (rect.height - h) / 2, w: rect.width, h, z: size, l: n1(lh), k: Number(c.fontWeight), f: hex(c.webkitTextFillColor || c.color), ...extra };
    if (px(c.letterSpacing)) o.p = n1(px(c.letterSpacing)); if (/underline/.test(c.textDecorationLine)) o.u = 1; return o;
  };
  const walk = (e, ox, oy, out) => {
    const c = getComputedStyle(e), b = e.getBoundingClientRect();
    if (c.display === 'none' || c.visibility === 'hidden' || c.opacity === '0' || (c.display !== 'contents' && c.display !== 'inline' && (b.width < 2 || b.height < 0.5))) return;
    const at = (r) => ({ x: r.x - ox, y: r.y - oy, width: r.width, height: r.height });
    if (e.tagName === 'svg') {
      const s = e.cloneNode(true); s.setAttribute('width', b.width); s.setAttribute('height', b.height); s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); ['class', 'style', 'aria-hidden', 'focusable', 'data-testid'].forEach((a) => s.removeAttribute(a));
      const [col, al] = hex(c.color).split('/'); s.setAttribute('fill', `#${col}`); if (al) s.setAttribute('fill-opacity', al);
      if (b.width >= 2) out.push({ g: s.outerHTML, n: 'アイコン', x: b.x - ox, y: b.y - oy, w: b.width, h: b.height }); return;
    }
    const f = hex(c.backgroundColor), side = ['Top', 'Right', 'Bottom', 'Left'].map((k) => c[`border${k}Style`] === 'none' ? 0 : px(c[`border${k}Width`]));
    const i = side.findIndex((v) => v > 0), sc = i < 0 ? null : hex(c[`border${['Top', 'Right', 'Bottom', 'Left'][i]}Color`]);
    const shadow = c.boxShadow === 'none' ? [] : c.boxShadow.split(/,(?![^(]*\))/).map((x) => { const col = /(rgba?|color)\([^)]+\)/.exec(x)[0]; return [...x.replace(col, '').trim().split(/\s+/).slice(0, 4).map(parseFloat), hex(col)]; }).filter((x) => x[4]);
    let list = out, nx = ox, ny = oy;
    if (e === root || f || sc || shadow.length) {
      const o = { n: name(e), x: b.x - ox, y: b.y - oy, w: b.width, h: b.height, c: [] }; if (f) o.f = f; if (sc) o.s = [sc, ...(side.every((v) => v === side[0]) ? [side[0]] : side)];
      const r = Math.min(px(c.borderTopLeftRadius), b.height / 2); if (r) o.r = n1(r); if (shadow.length) o.e = shadow; if (e === root) o.o = 1;
      out.push(o); list = o.c; nx = b.x; ny = b.y;
    }
    const pos = (r) => ({ x: r.x - nx, y: r.y - ny, width: r.width, height: r.height });
    if (e.tagName === 'INPUT' || e.tagName === 'TEXTAREA') {
      const v = e.value || e.placeholder; if (!v) return;
      const l = px(c.paddingLeft), t = px(c.paddingTop), h = b.height - t - px(c.paddingBottom);
      const one = e.tagName === 'INPUT'; list.push(text(e, v, pos({ x: b.x + l, y: b.y + t, width: b.width - l - px(c.paddingRight), height: one ? h : Math.max(px(c.lineHeight), h) }), one ? { d: 1 } : { m: 1 })); return;
    }
    if (c.display === 'list-item' && c.listStyleType !== 'none') { const no = c.listStyleType === 'decimal' ? `${[...e.parentElement.children].indexOf(e) + 1}.` : '•'; const r = document.createRange(); r.selectNodeContents(e); const q = r.getClientRects()[0]; if (q) list.push(text(e, no, pos({ x: q.x - (no === '•' ? 16 : 20), y: q.y, width: 14, height: q.height }))); }
    // はみ出しを「…」で省略する文字は、箱の幅のまま1行で置く
    if (c.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1 && !e.querySelector('div,p,button')) { const only = e.children.length === 1 && e.firstElementChild.textContent === e.textContent ? e.firstElementChild : e; list.push(text(only, e.textContent, pos({ x: b.x + px(c.paddingLeft), y: b.y + px(c.paddingTop), width: b.width - px(c.paddingLeft) - px(c.paddingRight), height: b.height - px(c.paddingTop) - px(c.paddingBottom) }), { d: 1 })); return; }
    for (const k of e.childNodes) {
      if (k.nodeType === 1) { walk(k, nx, ny, list); continue; }
      if (k.nodeType !== 3 || !k.data.trim() || k.data === '\u200b') continue;
      // 折り返した行ごとに分ける。Figmaで折り返しの位置が変わらないよう、行の切れ目もここで決める
      const lines = []; const r = document.createRange(); let p = 0;
      for (const ch of k.data) { r.setStart(k, p); r.setEnd(k, p + ch.length); p += ch.length; const q = r.getClientRects()[0]; if (!q || !q.height) continue; const last = lines.at(-1); if (last && Math.abs(last.y - q.y) < 3) { last.s += ch; last.r = q.right; } else lines.push({ s: ch, x: q.x, y: q.y, r: q.right, h: q.height }); }
      const align = c.textAlign === 'center' && lines.length > 1 ? { a: 1 } : {};
      const same = lines.length > 1 && lines.every((l) => align.a || Math.abs(l.x - lines[0].x) < 1);
      if (same) { const x = Math.min(...lines.map((l) => l.x)), rr = Math.max(...lines.map((l) => l.r)), y = lines[0].y; list.push(text(e, lines.map((l) => l.s.trim()).join('\u2028'), pos({ x, y, width: rr - x, height: lines.at(-1).y + lines.at(-1).h - y }), align)); }
      else for (const l of lines) list.push(text(e, l.s.trimEnd(), pos({ x: l.x, y: l.y, width: l.r - l.x, height: l.h })));
    }
  };
  root.normalize(); // 「1–4 / 12,480人」のように分かれた文字を1つにまとめる
  const out = [], b = root.getBoundingClientRect(); walk(root, b.x, b.y, out);
  const tidy = (o) => { for (const k of 'xywhz') if (typeof o[k] === 'number') o[k] = n1(o[k]); if (o.c) { if (o.c.length) o.c.forEach(tidy); else delete o.c; } return o; };
  return tidy(out[0]);
};

export async function readScreens(page, url) {
  const all = [];
  for (const id of ['guide-surface--surface', 'pattern-user-list--matrix', 'pattern-edit-form--matrix', 'pattern-delete-dialog--matrix', 'pattern-dashboard--matrix']) {
    await open(page, url, id);
    const bad = [...await page.evaluate(floatingLabels), ...await page.evaluate(tooLarge)]; if (bad.length) throw new Error(`${id}: 枠に重なるラベルか、大きすぎる部品があります: ${[...new Set(bad)].join('、')}`);
    for (const f of await page.locator('.frame').all()) all.push(await f.evaluate(readFrame));
  }
  return all;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const srv = await serve(), b = await launch(), page = await b.newPage({ viewport: { width: 1760, height: 1000 } });
  const all = await readScreens(page, srv.url); await b.close(); srv.close();
  await writeFile('figma-plugin/screens.json', `[\n${all.map((s) => JSON.stringify(s)).join(',\n')}\n]\n`); console.log(`${all.length}枚の画面を読み取りました`);
}
