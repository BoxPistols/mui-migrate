// tokens を Figma の変数とスタイルへ反映する。触るのは下の名前のコレクションとスタイルだけで、削除はしない
async function sync(figma, T) {
  const r = { created: [], updated: [], unchanged: 0, skipped: [] };
  const near = (a, b) => Math.abs(a - b) < 0.002;
  const rgba = (s) => { const [h, a] = s.split('/'); const c = (i) => parseInt(h.slice(i, i + 2), 16) / 255; return { r: c(0), g: c(2), b: c(4), a: a ? Number(a) : 1 }; };
  const same = (a, b) => typeof b === 'number' ? near(a, b) : !!a && 'r' in a && ['r', 'g', 'b', 'a'].every((k) => near(a[k] === undefined ? 1 : a[k], b[k]));
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  const vars = await figma.variables.getLocalVariablesAsync();
  const col = (name) => cols.find((c) => c.name === name) || figma.variables.createVariableCollection(name);
  const put = (c, name, type, value, scopes, code) => {
    let v = vars.find((x) => x.variableCollectionId === c.id && x.name === name);
    const mode = c.modes[0].modeId, label = c.name + ' > ' + name;
    if (!v) { v = figma.variables.createVariable(name, c, type); v.scopes = scopes; v.setVariableCodeSyntax('WEB', code); r.created.push(label); }
    else if (same(v.valuesByMode[mode], value)) { r.unchanged++; return; }
    else r.updated.push(label);
    v.setValueForMode(mode, value);
  };
  const scope = (n) => /^text\/|contrastText$/.test(n) ? ['TEXT_FILL', 'SHAPE_FILL'] : n.startsWith('background') ? ['FRAME_FILL', 'SHAPE_FILL'] : n === 'divider' ? ['STROKE_COLOR'] : ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL', 'STROKE_COLOR'];
  const cl = col('palette / light'), cd = col('palette / dark'), cs = col('spacing / shape');
  for (const [n, l, d] of T.color) [[cl, l], [cd, d]].forEach(([c, x]) => put(c, n, 'COLOR', rgba(x), scope(n), `var(--mui-palette-${n.replace('/', '-')})`));
  for (const [k, px] of T.spacing) put(cs, 'spacing/' + String(k).replace('.', '_'), 'FLOAT', px, ['GAP'], `theme.spacing(${k})`);
  put(cs, 'shape/borderRadius', 'FLOAT', T.radius, ['CORNER_RADIUS'], 'var(--mui-shape-borderRadius)');

  const fonts = (await figma.listAvailableFontsAsync()).map((f) => f.fontName);
  const names = { 100: ['Thin'], 200: ['ExtraLight', 'Extra Light'], 300: ['Light'], 400: ['Regular'], 500: ['Medium'], 600: ['SemiBold', 'Semi Bold'], 700: ['Bold'], 800: ['ExtraBold', 'Extra Bold'], 900: ['Black'] };
  const texts = await figma.getLocalTextStylesAsync();
  for (const [k, size, weight, lh, ls, up] of T.type) {
    const font = fonts.find((f) => f.family === T.font && (names[weight] || []).includes(f.style));
    if (!font) { r.skipped.push(`typography/${k}（${T.font} ${weight} が無い）`); continue; }
    let s = texts.find((x) => x.name === 'typography/' + k);
    const ok = s && near(s.fontSize, size) && s.fontName.family === font.family && s.fontName.style === font.style && s.lineHeight.unit === 'PERCENT' && Math.abs(s.lineHeight.value - lh) < 0.05 && s.letterSpacing.unit === 'PERCENT' && Math.abs(s.letterSpacing.value - ls) < 0.01 && s.textCase === (up ? 'UPPER' : 'ORIGINAL');
    if (ok) { r.unchanged++; continue; }
    if (s) { r.updated.push(s.name); await figma.loadFontAsync(s.fontName); } else { s = figma.createTextStyle(); s.name = 'typography/' + k; r.created.push(s.name); }
    await figma.loadFontAsync(font);
    s.fontName = font; s.fontSize = size; s.lineHeight = { unit: 'PERCENT', value: lh }; s.letterSpacing = { unit: 'PERCENT', value: ls }; s.textCase = up ? 'UPPER' : 'ORIGINAL';
  }
  const effects = await figma.getLocalEffectStylesAsync();
  for (const [n, list] of T.shadow) {
    let s = effects.find((x) => x.name === 'shadows/' + n);
    const ok = s && s.effects.length === list.length && list.every(([x, y, b, sp, c], i) => { const e = s.effects[i]; return e.type === 'DROP_SHADOW' && e.visible && e.blendMode === 'NORMAL' && near(e.offset.x, x) && near(e.offset.y, y) && near(e.radius, b) && near(e.spread || 0, sp) && same(e.color, rgba(c)); });
    if (ok) { r.unchanged++; continue; }
    if (s) r.updated.push(s.name); else { s = figma.createEffectStyle(); s.name = 'shadows/' + n; r.created.push(s.name); }
    s.effects = list.map(([x, y, b, sp, c]) => ({ type: 'DROP_SHADOW', color: rgba(c), offset: { x, y }, radius: b, spread: sp, visible: true, blendMode: 'NORMAL' }));
  }
  // 一覧に書いた色番号と大きさも、変数の値に合わせる
  for (const page of figma.root.children.filter((p) => p.name === 'MUI Theme Catalog')) {
    if (figma.currentPage.id !== page.id) await figma.setCurrentPageAsync(page);
    const label = async (t, s) => { if (t && t.characters !== s) { await figma.loadFontAsync(t.fontName); t.characters = s; r.updated.push('文字 > ' + s); } };
    const hex = (x) => { const [h, a] = x.split('/'); return '#' + h + (a ? ' ' + Math.round(a * 100) + '%' : ''); };
    for (const [panel, i] of [['Color / Light', 1], ['Color / Dark', 2]]) {
      const p = page.findOne((n) => n.name === panel);
      if (p) for (const c of T.color) { const cell = p.findOne((n) => n.type === 'FRAME' && n.name === c[0] && n.children.some((x) => x.name === 'swatch')); if (cell) await label(cell.children[2], hex(c[i])); }
    }
    const ty = page.findOne((n) => n.name === 'Typography');
    if (ty) for (const t of T.type) { const row = ty.children.find((n) => n.name === t[0]); if (row) await label(row.children[0], t[0] + '  ' + t[1] + 'px'); }
    const rad = page.findOne((n) => n.type === 'FRAME' && n.name === 'shape/borderRadius');
    if (rad) await label(rad.children[2], T.radius + 'px');
  }
  return r;
}
