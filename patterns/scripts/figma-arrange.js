// 取り込んだ画面（名前が「型/状態/pc か sp」の枠）を「画面の型 × 状態」ページへ移し、取り決めの注記を添えて並べる
async function arrange(figma, SPECS, FONT) {
  // 並べ終わるまでは名前に「（作成中）」を付ける。途中で止まったときは、次の実行で残りも集めて並べ直す
  const PAGE = '画面の型 × 状態', WIP = PAGE + '（作成中）', LIGHT = 'palette / light';
  let src = figma.currentPage; const r = { placed: 0, bound: 0, left: 0, kept: 0, note: '' };
  const re = new RegExp('^(' + SPECS.map((s) => s.id).join('|') + '|guide)/[^/]+/(pc|sp)$');
  const isScreen = (n) => n.type === 'FRAME' && re.test(n.name);
  const wip = figma.root.children.find((p) => p.name === WIP);
  let moved = [];
  if (wip) {
    // どのページを開いて再実行しても、前回と同じ取り込み元から続ける
    const from = figma.root.children.find((p) => p.id === wip.getPluginData('src'));
    if (!from) { r.note = '「' + WIP + '」の取り込み元のページが見つからないので並べませんでした'; return r; }
    await figma.setCurrentPageAsync(wip); moved = wip.findAll(isScreen);
    src = from; await figma.setCurrentPageAsync(src);
  }
  // 移し終えた画面を後ろに置き、同じ名前があれば移した方を使う
  const found = [...src.children.filter(isScreen), ...moved];
  if (!found.length) { r.note = '並べる画面はありません'; return r; }
  if (figma.root.children.some((p) => p.name === PAGE)) { r.note = '「' + PAGE + '」ページがすでにあるので並べませんでした'; return r; }
  // 同じ名前の画面が複数あれば、後から取り込んだものだけを使い、残りには触らない
  const frames = {}; for (const f of found) frames[f.name] = f;
  const used = Object.values(frames); r.left = found.length - used.length;
  await figma.loadFontAsync({ family: FONT, style: 'Regular' }); await figma.loadFontAsync({ family: FONT, style: 'SemiBold' });
  const coll = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === LIGHT);
  const vars = (await figma.variables.getLocalVariablesAsync()).filter((v) => coll && v.variableCollectionId === coll.id);
  const V = (n) => vars.find((v) => v.name === n);
  const bind = (paint, v) => figma.variables.setBoundVariableForPaint(paint, 'color', v);
  const P = (n) => [bind({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, V(n))];

  // 不透明な色がテーマの値と一致するものを変数につなぐ。白は、文字なら contrastText、面なら paper とみなす
  const hex = (c) => ['r', 'g', 'b'].map((k) => Math.round(c[k] * 255).toString(16).padStart(2, '0')).join('');
  const order = ['text/primary', 'text/secondary', 'primary/main', 'error/main', 'background/default', 'background/paper', 'divider'], map = {};
  for (const n of order) { const v = V(n); if (v) map[hex(v.valuesByMode[coll.modes[0].modeId])] = v; }
  const link = (node, key) => {
    const paints = node[key]; if (!Array.isArray(paints)) return;
    let hit = false;
    const next = paints.map((p) => {
      if (p.type !== 'SOLID' || (p.opacity !== undefined && p.opacity < 1) || (p.boundVariables && p.boundVariables.color)) return p;
      const h = hex(p.color), v = h === 'ffffff' && node.type === 'TEXT' ? V('primary/contrastText') : map[h];
      if (!v) return p; hit = true; r.bound++; return bind(p, v);
    });
    if (hit) node[key] = next;
  };
  for (const f of used) for (const n of [f, ...f.findAll(() => true)]) { if ('fills' in n) link(n, 'fills'); if ('strokes' in n) link(n, 'strokes'); }

  const page = wip || figma.createPage(); page.name = WIP; page.setPluginData('src', src.id);
  const old = [...page.children].filter((n) => !isScreen(n));
  const box = (dir, name, gap) => { const f = figma.createFrame(); f.name = name; f.setPluginData('made', '1'); f.layoutMode = dir; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; f.itemSpacing = gap; f.fills = []; f.clipsContent = false; return f; };
  const text = (p, s, size, color, bold, width) => { const t = figma.createText(); t.setPluginData('made', '1'); t.fontName = { family: FONT, style: bold ? 'SemiBold' : 'Regular' }; t.fontSize = size; t.lineHeight = { unit: 'PERCENT', value: 155 }; t.characters = s; t.fills = P(color); p.appendChild(t); if (width) { t.textAutoResize = 'HEIGHT'; t.resize(width, t.height); } return t; };
  const root = box('VERTICAL', PAGE, 80); page.appendChild(root); root.fills = P('background/paper');
  root.paddingLeft = root.paddingRight = root.paddingTop = root.paddingBottom = 64;
  const head = box('VERTICAL', 'はじめに', 8); root.appendChild(head);
  text(head, PAGE, 32, 'text/primary', true);
  text(head, '正本はStorybook（patterns）。「出る条件」はコードの条件と同じ。状態の追加や文言はここで提案し、決まったらコードを直して書き出し直す。', 14, 'text/secondary');
  if (frames['guide/surface/pc']) { root.appendChild(frames['guide/surface/pc']); r.placed++; }
  const cols = box('HORIZONTAL', '型', 96); root.appendChild(cols);
  for (const s of SPECS) {
    const sec = box('VERTICAL', s.title, 56); cols.appendChild(sec);
    const hd = box('VERTICAL', '見出し', 4); sec.appendChild(hd);
    text(hd, s.title, 24, 'text/primary', true); text(hd, '使う場面：' + s.use, 14, 'text/secondary');
    for (const st of s.states) {
      const row = box('HORIZONTAL', st.label, 32); sec.appendChild(row);
      const note = box('VERTICAL', '取り決め', 12); row.appendChild(note);
      text(note, st.label, 17, 'text/primary', true, 240);
      for (const [k, v] of [['出る条件', st.when], ['見せるもの', st.show], ['次の操作', st.next]]) { const g = box('VERTICAL', k, 2); note.appendChild(g); text(g, k, 12, 'text/secondary'); text(g, v, 14, 'text/primary', false, 240); }
      for (const w of ['pc', 'sp']) { const f = frames[s.id + '/' + st.key + '/' + w]; if (f) { row.appendChild(f); r.placed++; } }
    }
  }
  // 前回の途中で作った入れ物だけを消す。人が足した物が中にあれば消さず、新しい一覧をその右に置く
  const made = (n) => n.getPluginData('made') === '1';
  for (const n of old) {
    if (made(n) && n.findAll((c) => !made(c)).length === 0) n.remove();
    else { if (made(n)) r.kept++; root.x = Math.max(root.x, n.x + n.width + 80); }
  }
  page.name = PAGE;
  await figma.setCurrentPageAsync(page); figma.viewport.scrollAndZoomIntoView([root]);
  return r;
}
