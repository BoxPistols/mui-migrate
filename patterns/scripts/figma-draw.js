// screens.json の部品データから画面を描く。同じ名前の画面がすでにあれば、消さずに「旧い画面」ページへ移す
async function draw(figma, SCREENS, FONT) {
  const PAGE = '画面の型 × 状態', OLD = '旧い画面（消してよい）', r = { drawn: 0, moved: 0, note: '' };
  if (figma.root.children.some((p) => p.name === PAGE)) { r.note = '「' + PAGE + '」ページがすでにあります。描き直すときは、そのページの名前を変えるか消してから実行してください'; return r; }
  if (figma.root.children.some((p) => p.name === PAGE + '（作成中）')) return r; // 描き終えて並べている途中で止まった。続きは arrange がする
  const src = figma.currentPage, names = SCREENS.map((s) => s.n), old = src.children.filter((n) => n.type === 'FRAME' && names.includes(n.name));
  const STYLE = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }, has = (await figma.listAvailableFontsAsync()).filter((f) => f.fontName.family === FONT).map((f) => f.fontName.style);
  const style = (k) => (has.includes(STYLE[k]) ? STYLE[k] : k > 500 && has.includes('SemiBold') ? 'SemiBold' : 'Regular');
  for (const s of new Set([400, 500, 600, 700].map(style))) await figma.loadFontAsync({ family: FONT, style: s });
  const rgb = (h) => ({ r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 });
  const paint = (c) => { const [h, a] = c.split('/'); return a ? { type: 'SOLID', color: rgb(h), opacity: Number(a) } : { type: 'SOLID', color: rgb(h) }; };
  const make = (o, parent) => {
    let n;
    if (o.t !== undefined) {
      n = figma.createText(); n.fontName = { family: FONT, style: style(o.k) }; n.fontSize = o.z; n.lineHeight = { unit: 'PIXELS', value: o.l };
      if (o.p) n.letterSpacing = { unit: 'PIXELS', value: o.p };
      n.characters = o.t; if (o.f) n.fills = [paint(o.f)]; if (o.u) n.textDecoration = 'UNDERLINE'; if (o.a) n.textAlignHorizontal = 'CENTER';
      parent.appendChild(n);
      if (o.d) { n.textAutoResize = 'NONE'; n.resize(o.w, o.h); n.textTruncation = 'ENDING'; n.maxLines = 1; }
      else if (o.m) { n.textAutoResize = 'HEIGHT'; n.resize(o.w, o.h); }
      else n.textAutoResize = 'WIDTH_AND_HEIGHT';
      if (o.a) n.x = o.x + (o.w - n.width) / 2; else n.x = o.x;
      n.y = o.y; return;
    }
    if (o.g) { n = figma.createNodeFromSvg(o.g); n.name = o.n; parent.appendChild(n); n.x = o.x; n.y = o.y; return; }
    n = figma.createFrame(); n.name = o.n; n.resize(Math.max(o.w, 0.1), Math.max(o.h, 0.1)); n.clipsContent = !!o.o; n.fills = o.f ? [paint(o.f)] : [];
    if (o.s) { n.strokes = [paint(o.s[0])]; n.strokeAlign = 'INSIDE'; if (o.s.length > 2) [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight] = o.s.slice(1); else n.strokeWeight = o.s[1]; }
    if (o.r) n.cornerRadius = o.r;
    if (o.e) n.effects = o.e.map((e) => { const [h, a] = e[4].split('/'); return { type: 'DROP_SHADOW', visible: true, blendMode: 'NORMAL', offset: { x: e[0], y: e[1] }, radius: e[2], spread: e[3], color: { ...rgb(h), a: a ? Number(a) : 1 } }; }).reverse();
    parent.appendChild(n); n.x = o.x; n.y = o.y; for (const c of o.c || []) make(c, n);
  };
  if (old.length) {
    let page = figma.root.children.find((p) => p.name === OLD); if (!page) { page = figma.createPage(); page.name = OLD; }
    await figma.setCurrentPageAsync(page); await figma.setCurrentPageAsync(src);
    for (const n of old) { page.appendChild(n); r.moved++; }
  }
  let x = Math.max(0, ...src.children.map((n) => n.x + n.width)) + 80;
  for (const s of SCREENS) { make({ ...s, x, y: 0 }, src); x += s.w + 40; r.drawn++; }
  return r;
}
