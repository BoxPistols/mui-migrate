// Storybookのページを開き、見えているものをそのまま figma-plugin/mirror.json に写す。
// 見た目を決めるのはStorybook（src/）だけ。ここでも、Figmaのプラグインでも、値を直したり足したりしない
import { serve, launch, open, floatingLabels, tooLarge } from './serve.mjs'; import { sourceHash } from './source-hash.mjs'; import { readTokens } from './tokens.mjs';
import { mkdir, writeFile } from 'node:fs/promises'; import { pathToFileURL } from 'node:url';

export const VIEW = { viewport: { width: 1760, height: 1000 }, deviceScaleFactor: 2 };

// ページの中で動かす。{ n:名前, x,y,w,h, f:面の色, s:線, r:角丸, e:影, o:はみ出しを隠す, a:全体の濃さ, c:子 } / { t:1行の文字 … } / { g:svg … } の入れ子にする
export const readPage = () => {
  const root = document.body, cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const hex = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const [r, g, b, a] = cv.getImageData(0, 0, 1, 1).data; const h = [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join(''); return a === 0 ? null : a === 255 ? h : `${h}/${Math.round(a / 2.55) / 100}`; };
  const px = (v) => parseFloat(v) || 0, n2 = (v) => Math.round(v * 100) / 100, snap = Math.round; // 箱の端は、ブラウザが描くときと同じ整数の位置にそろえる
  const name = (e) => { const m = /Mui(\w+)-(root|notchedOutline)/.exec((e.getAttribute('class') || '').replace('MuiButtonBase-root', '').replace('MuiPaper-root MuiAlert-root', 'MuiAlert-root')); return e.dataset.frame || (m ? (m[2] === 'root' ? m[1] : '枠') : e.tagName.toLowerCase()); };
  const measure = (c, s) => { cv.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; cv.letterSpacing = c.letterSpacing === 'normal' ? '0px' : c.letterSpacing; return cv.measureText(s).width; };
  // 1行の文字。top は画面での文字の箱の上端、ox・oy は親の左上。y は文字の基準線、b は行の上端から基準線まで、i は基準線の左端から見た字の形の左・上・右・下（描画エンジンが違っても同じ場所に置くための物差し）
  const text = (c, s, x, top, w, ox, oy, color) => {
    const size = px(c.fontSize), Z = 32; measure(c, s); const m = cv.measureText(s), l = c.lineHeight === 'normal' ? m.fontBoundingBoxAscent + m.fontBoundingBoxDescent : px(c.lineHeight);
    const o = { t: s, x: n2(x - ox), y: n2(top + Math.round(m.fontBoundingBoxAscent) - oy), w: n2(w), l: n2(l), z: n2(size), k: Number(c.fontWeight), q: c.fontFamily.split(',')[0].replace(/["']/g, '').trim(), f: hex(color || c.webkitTextFillColor || c.color) };
    if (px(c.letterSpacing)) o.p = n2(px(c.letterSpacing));
    // 大きく書いて測ってから割ると、画素の丸めが入らない
    cv.font = `${c.fontWeight} ${size * Z}px ${c.fontFamily}`; cv.letterSpacing = `${px(c.letterSpacing) * Z}px`; const g = cv.measureText(s), A = g.fontBoundingBoxAscent / Z, D = g.fontBoundingBoxDescent / Z;
    o.b = n2(l / 2 + (A - D) / 2); o.i = [-g.actualBoundingBoxLeft, -g.actualBoundingBoxAscent, g.actualBoundingBoxRight, g.actualBoundingBoxDescent].map((v) => n2(v / Z)); return o;
  };
  // 文字の並びを、画面で折り返した行に分ける。行の前後の空白は位置に含めない
  const linesOf = (node) => {
    const out = [], r = document.createRange(), upper = getComputedStyle(node.parentElement).textTransform === 'uppercase'; let p = 0;
    for (const ch of node.data) {
      r.setStart(node, p); r.setEnd(node, p + ch.length); p += ch.length; const q = r.getClientRects()[0]; if (!q || !q.height || ch === '\u200b') continue;
      let last = out.at(-1); if (!last || Math.abs(last.y - q.y) > 3) { if (!ch.trim()) continue; out.push(last = { s: '', x: q.x, y: q.y, h: q.height, right: q.right, chars: [] }); }
      last.s += upper ? ch.toUpperCase() : ch; if (ch.trim()) { last.right = q.right; last.end = last.s.length; } last.chars.push([ch, q.right]);
    }
    return out.map((l) => ({ ...l, s: l.s.slice(0, l.end) }));
  };
  // 下線は文字と別の色にできるので、線として写す
  const underline = (e, c, t, ox, out) => { if (!/underline/.test(c.textDecorationLine)) return; let p = e; while (p !== root && getComputedStyle(p).overflowX === 'visible') p = p.parentElement; const b = p.getBoundingClientRect(), cut = p !== root, x = cut ? Math.max(t.x, snap(b.x) - ox) : t.x; out.push({ n: '下線', x: n2(x), y: Math.round(t.y) + 1, w: n2((cut ? Math.min(t.x + t.w, snap(b.right) - ox) : t.x + t.w) - x), h: 1, f: hex(c.textDecorationColor) }); };
  // 隣と線を共有する表（border-collapse）の罫線は、セルの端をまたいで引かれ、セルの面より上に乗る。表ごとに集めて最後に置く
  const rules = [], ruled = (c, b, side) => {
    const at = [[b.x, b.y, b.right, b.y], [b.right, b.y, b.right, b.bottom], [b.x, b.bottom, b.right, b.bottom], [b.x, b.y, b.x, b.bottom]];
    side.forEach((v, i) => { if (!v) return; const [x1, y1, x2, y2] = at[i], f = hex(c[`border${['Top', 'Right', 'Bottom', 'Left'][i]}Color`]), flat = i % 2 === 0; if (f) rules.at(-1).push({ n: '罫線', x: snap(flat ? x1 : x1 - v / 2), y: snap(flat ? y1 - v / 2 : y1), w: flat ? snap(x2) - snap(x1) : v, h: flat ? v : snap(y2) - snap(y1), f }); });
  };
  const walk = (e, ox, oy, out) => {
    const c = getComputedStyle(e), b = e.getBoundingClientRect();
    if (c.display === 'none' || c.visibility === 'hidden' || c.opacity === '0' || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName) || (c.display !== 'contents' && c.display !== 'inline' && e !== root && (b.width < 2 || b.height < 0.5))) return;
    const op = Number(c.opacity);
    // 縮めて描く要素（読み込み中の仮の線など）は、端が整数にそろわないまま描かれる
    const fit = c.transform.startsWith('matrix(') && !c.transform.startsWith('matrix(1, 0, 0, 1,') ? n2 : snap, L = fit(b.x), T = fit(b.y), W = n2(fit(b.right) - L), H = n2(fit(b.bottom) - T);
    if (e.tagName === 'svg') {
      if (W < 2) return; const s = e.cloneNode(true); s.setAttribute('width', n2(b.width)); s.setAttribute('height', n2(b.height)); s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); ['class', 'style', 'aria-hidden', 'focusable', 'data-testid'].forEach((a) => s.removeAttribute(a));
      out.push({ g: s.outerHTML, n: 'アイコン', x: n2(b.x - ox), y: n2(b.y - oy), w: n2(b.width), h: n2(b.height), f: hex(c.color) }); return;
    }
    const f = hex(c.backgroundColor); let side = ['Top', 'Right', 'Bottom', 'Left'].map((k) => c[`border${k}Style`] === 'none' ? 0 : px(c[`border${k}Width`]));
    if (c.display === 'table-cell' && c.borderCollapse === 'collapse') { ruled(c, b, side); side = [0, 0, 0, 0]; }
    const i = side.findIndex((v) => v > 0), sc = i < 0 ? null : hex(c[`border${['Top', 'Right', 'Bottom', 'Left'][i]}Color`]);
    const shadow = c.boxShadow === 'none' ? [] : c.boxShadow.split(/,(?![^(]*\))/).map((x) => { const col = /(rgba?|color)\([^)]+\)/.exec(x)[0]; return [...x.replace(col, '').trim().split(/\s+/).slice(0, 4).map(parseFloat), hex(col)]; }).filter((x) => x[4]);
    const ellipsis = c.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth, hides = e === root || (c.overflowX !== 'visible' && !ellipsis);
    let list = out, nx = ox, ny = oy;
    if (e === root || op < 1 || f || sc || shadow.length || (hides && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1))) {
      const o = { n: name(e), x: n2(L - ox), y: n2(T - oy), w: W, h: H, c: [] }; if (f) o.f = f; if (sc) o.s = [sc, ...(side.every((v) => v === side[0]) ? [side[0]] : side)];
      const r = Math.min(px(c.borderTopLeftRadius), H / 2, W / 2); if (r) o.r = n2(r); if (shadow.length) o.e = shadow; if (op < 1) o.a = n2(op);
      out.push(o); list = o.c; nx = L; ny = T;
      // はみ出しは線の内側で切れる。線があるときは、内側に切り抜き用の枠を1つ足す
      if (hides && o.s) { const [t, rt, bt, lt] = side, q = { n: '切り抜き', x: lt, y: t, w: W - lt - rt, h: H - t - bt, o: 1, c: [] }; if (r > t) q.r = n2(r - t); o.c.push(q); list = q.c; nx += lt; ny += t; } else if (hides) o.o = 1;
    }
    if (e.tagName === 'INPUT' || e.tagName === 'TEXTAREA') {
      // 欄の中の文字の位置は直接読めないので、同じ幅と文字の写しを置いて読む
      const v = e.value || e.placeholder; if (!v) return; const one = e.tagName === 'INPUT', pc = e.value ? null : getComputedStyle(e, '::placeholder').color, d = document.createElement('div');
      for (const k of ['font', 'letterSpacing', 'lineHeight', 'wordBreak', 'overflowWrap']) d.style[k] = c[k];
      const inner = e.clientHeight - px(c.paddingTop) - px(c.paddingBottom); Object.assign(d.style, { position: 'absolute', left: `${b.x + px(c.paddingLeft) + px(c.borderLeftWidth)}px`, top: '0px', width: one ? 'max-content' : `${e.clientWidth - px(c.paddingLeft) - px(c.paddingRight)}px`, whiteSpace: one ? 'pre' : 'pre-wrap' });
      d.textContent = v; document.body.append(d); const dy = b.y + px(c.paddingTop) + px(c.borderTopWidth) + (one ? (inner - d.offsetHeight) / 2 : 0); d.style.top = `${dy}px`;
      // 欄より長い文字は、文字の置き場の端で切れて見える
      let box = list, cx = nx, cy = ny; if (d.getBoundingClientRect().width > e.clientWidth - px(c.paddingLeft) - px(c.paddingRight) + 0.5 || d.offsetHeight > e.clientHeight) { cx = snap(b.x + px(c.paddingLeft)); cy = snap(b.y); const o = { n: '文字の置き場', x: cx - nx, y: cy - ny, w: snap(b.right - px(c.paddingRight)) - cx, h: snap(b.bottom) - cy, o: 1, c: [] }; list.push(o); box = o.c; }
      for (const l of linesOf(d.firstChild)) box.push(text(c, l.s, l.x, l.y, l.right - l.x, cx, cy, pc)); d.remove(); return;
    }
    if (c.display === 'list-item' && c.listStyleType !== 'none') {
      const r = document.createRange(); r.selectNodeContents(e); const q = r.getClientRects()[0];
      if (c.listStyleType === 'decimal') { const s = `${[...e.parentElement.children].indexOf(e) + 1}.`; list.push(text(c, s, b.x - measure(c, `${s} `), q.y, measure(c, s), nx, ny)); }
      else { cv.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; const a = Math.round(cv.measureText('x').fontBoundingBoxAscent), d = Math.floor((Math.floor(a * 2 / 3) + 1) / 2), x = b.x - Math.floor(a * 2 / 3) - 7, y = q.y + Math.floor(3 * (a - Math.floor(a * 2 / 3)) / 2); list.push({ n: '点', x: snap(x) - nx, y: snap(y) - ny, w: d, h: d, r: d / 2, f: hex(c.color) }); }
    }
    if (ellipsis) {
      const tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), nodes = []; while (tw.nextNode()) if (tw.currentNode.data.trim()) nodes.push(tw.currentNode);
      if (nodes.length !== 1) throw new Error(`「…」で省略した欄の中に、文字が${nodes.length}つあります: ${e.textContent}`);
      const tc = getComputedStyle(nodes[0].parentElement), l = linesOf(nodes[0])[0], end = b.right - px(c.paddingRight) - px(c.borderRightWidth), dots = measure(c, '...'); // 点は、文字ではなく欄の書式と色で付く。 欧文フォントに「…」の字が無いので、ブラウザは点を3つ並べる
      let s = '', right = l.x; for (const [ch, q] of l.chars) { if (q + dots > end + 0.02) break; s += ch; right = q; } const t = text(tc, s, l.x, l.y, right - l.x, nx, ny), dot = text(c, '...', right, l.y, dots, nx, ny); dot.y = t.y; underline(e, tc, t, nx, list); list.push(t, dot); return;
    }
    if (e.tagName === 'TABLE') rules.push([]);
    for (const k of e.childNodes) { if (k.nodeType === 1) walk(k, nx, ny, list); else if (k.nodeType === 3) for (const l of linesOf(k)) { const t = text(c, l.s, l.x, l.y, l.right - l.x, nx, ny); underline(e, c, t, nx, list); list.push(t); } }
    if (e.tagName === 'TABLE') for (const l of rules.pop()) list.push({ ...l, x: l.x - nx, y: l.y - ny });
  };
  root.normalize(); // 「1–4 / 12,480人」のように分かれた文字を1つにまとめる
  const out = []; walk(root, 0, 0, out); const tidy = (o) => { if (o.c) { if (o.c.length) o.c.forEach(tidy); else delete o.c; } return o; }; return tidy(out[0]);
};

// どの色がテーマのどの変数から来ているかを、推測せずに確かめる。全部の変数を互いに違う色に差し替えて読み直し、出てきた色から変数を特定する
export async function readWithTokens(page, names) {
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
  const real = await page.evaluate(readPage), mark = Object.fromEntries(names.map((n, i) => [`${(0x10203 + i * 0x1f35).toString(16).padStart(6, '0')}`, n]));
  await page.addStyleTag({ content: `:root, :root[data-light], :root[data-dark], [data-light], [data-dark] { ${Object.entries(mark).map(([h, n]) => `--mui-palette-${n.replace('/', '-')}: #${h} !important;`).join(' ')} }` });
  const probe = await page.evaluate(readPage);
  const pair = (a, b) => { if (mark[b.f]) a.v = mark[b.f]; if (a.s && mark[b.s[0]]) a.b = mark[b.s[0]]; (a.c || []).forEach((x, i) => pair(x, b.c[i])); }; pair(real, probe); return real;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const tokens = await readTokens(), names = tokens.color.map((c) => c[0]), srv = await serve(), b = await launch(), page = await b.newPage(VIEW), pages = [];
  const { entries } = await (await fetch(`${srv.url}/index.json`)).json();
  // 1つずつの状態は「状態の一覧」に全部入っているので、一覧とはじめにのページを写す
  for (const e of Object.values(entries).filter((x) => x.type === 'story' && (x.id.endsWith('--matrix') || x.title.startsWith('はじめに/')))) for (const scheme of ['light', 'dark']) {
    await open(page, srv.url, e.id, scheme);
    const bad = [...await page.evaluate(floatingLabels), ...await page.evaluate(tooLarge)]; if (bad.length) throw new Error(`${e.id}: 枠に重なるラベルか、大きすぎる部品があります: ${[...new Set(bad)].join('、')}`);
    pages.push({ id: e.id, name: `${e.title}/${e.name}`, scheme, root: await readWithTokens(page, names) });
  }
  await b.close(); srv.close(); await mkdir('figma-plugin', { recursive: true });
  await writeFile('figma-plugin/mirror.json', `{"source":"${await sourceHash()}",\n"tokens":${JSON.stringify(tokens)},\n"pages":[\n${pages.map((p) => JSON.stringify(p)).join(',\n')}\n]}\n`); console.log(`${pages.length}ページを写しました`);
}
