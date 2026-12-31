// リポジトリのStorybookを、そのままFigmaに表示する。原本はリポジトリだけ。
// 色・大きさ・文言・並びはここで決めない。ブランチ figma-mirror の mirror.json（mainが変わるたびにCIが作る）を取ってきて、毎回まるごと描き直す
const SOURCE = 'https://raw.githubusercontent.com/BoxPistols/mui-migrate/figma-mirror/mirror.json';
const PAGE = 'Storybook（自動生成・編集しない）', ASIDE = '手で足した物（退避）', GAP = 160;
const STYLES = { 100: ['Thin'], 200: ['ExtraLight', 'Extra Light'], 300: ['Light'], 400: ['Regular'], 500: ['Medium'], 600: ['SemiBold', 'Semi Bold'], 700: ['Bold'], 800: ['ExtraBold', 'Extra Bold'], 900: ['Black'] };

const near = (a, b) => Math.abs(a - b) < 0.002;
const rgba = (s) => { const [h, a] = s.split('/'), c = (i) => parseInt(h.slice(i, i + 2), 16) / 255; return { r: c(0), g: c(2), b: c(4), a: a ? Number(a) : 1 }; };
const sameColor = (a, b) => !!a && typeof a === 'object' && 'r' in a && ['r', 'g', 'b', 'a'].every((k) => near(a[k] === undefined ? 1 : a[k], b[k]));

// このプラグインが作った物の印。自分のidを書いておくと、人が複製した物（印ごと写るがidは違う）と見分けられる。
// 共有側に書くのは、プラグインの外（scripts/figma-run.js）から動かすと、プラグイン専用のデータに書けないため
const NS = 'uipatterns';
const mark = (n) => { n.setSharedPluginData(NS, 'mirror', n.id); return n; };
const mine = (n) => n.getSharedPluginData(NS, 'mirror') === n.id;

// テーマの値を変数とスタイルに写す。返り値の bind は「light の primary/main」などから変数を引く
async function syncTokens(T, fontOf) {
  const r = { created: 0, updated: 0, removed: 0, foreign: 0 }, cols = await figma.variables.getLocalVariableCollectionsAsync(), vars = await figma.variables.getLocalVariablesAsync();
  const wanted = new Set(), byName = {};
  const collection = (name) => cols.find((c) => c.name === name) || figma.variables.createVariableCollection(name);
  const put = (c, name, type, value, scopes, code) => {
    const mode = c.modes[0].modeId; let v = vars.find((x) => x.variableCollectionId === c.id && x.name === name);
    if (!v) { v = figma.variables.createVariable(name, c, type); r.created++; v.setValueForMode(mode, value); }
    else if (!(type === 'COLOR' ? sameColor(v.valuesByMode[mode], value) : near(v.valuesByMode[mode], value))) { r.updated++; v.setValueForMode(mode, value); }
    v.scopes = scopes; v.setVariableCodeSyntax('WEB', code); mark(v); wanted.add(v.id); byName[`${c.name}|${name}`] = v;
  };
  const scope = (n) => /^text\/|contrastText$/.test(n) ? ['TEXT_FILL', 'SHAPE_FILL'] : n.startsWith('background') ? ['FRAME_FILL', 'SHAPE_FILL'] : n === 'divider' ? ['STROKE_COLOR'] : ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL', 'STROKE_COLOR'];
  const cl = collection('palette / light'), cd = collection('palette / dark'), cs = collection('spacing / shape');
  for (const [n, l, d] of T.color) for (const [c, x] of [[cl, l], [cd, d]]) put(c, n, 'COLOR', rgba(x), scope(n), `var(--mui-palette-${n.replace('/', '-')})`);
  for (const [k, px] of T.spacing) put(cs, 'spacing/' + String(k).replace('.', '_'), 'FLOAT', px, ['GAP'], `theme.spacing(${k})`);
  put(cs, 'shape/borderRadius', 'FLOAT', T.radius, ['CORNER_RADIUS'], 'var(--mui-shape-borderRadius)');
  // テーマから消えた値は消す。人が足した値は消さずに数だけ知らせる
  const stale = (list) => { for (const x of list) { if (wanted.has(x.id)) continue; if (mine(x)) { x.remove(); r.removed++; } else r.foreign++; } };
  stale(vars.filter((v) => [cl.id, cd.id, cs.id].includes(v.variableCollectionId)));

  const texts = await figma.getLocalTextStylesAsync(), effects = await figma.getLocalEffectStylesAsync();
  for (const [k, size, weight, lh, ls, up] of T.type) {
    let s = texts.find((x) => x.name === 'typography/' + k); const font = fontOf(T.font, weight), textCase = up ? 'UPPER' : 'ORIGINAL';
    if (!(s && near(s.fontSize, size) && s.fontName.family === font.family && s.fontName.style === font.style && s.lineHeight.unit === 'PERCENT' && Math.abs(s.lineHeight.value - lh) < 0.05 && s.letterSpacing.unit === 'PERCENT' && Math.abs(s.letterSpacing.value - ls) < 0.01 && s.textCase === textCase)) {
      if (s) { r.updated++; await figma.loadFontAsync(s.fontName); } else { s = figma.createTextStyle(); s.name = 'typography/' + k; r.created++; }
      s.fontName = font; s.fontSize = size; s.lineHeight = { unit: 'PERCENT', value: lh }; s.letterSpacing = { unit: 'PERCENT', value: ls }; s.textCase = textCase;
    }
    mark(s); wanted.add(s.id);
  }
  for (const [n, list] of T.shadow) {
    let s = effects.find((x) => x.name === 'shadows/' + n);
    const ok = s && s.effects.length === list.length && toEffects(list).every((e, i) => { const x = s.effects[i]; return x.type === e.type && x.visible && x.blendMode === e.blendMode && near(x.offset.x, e.offset.x) && near(x.offset.y, e.offset.y) && near(x.radius, e.radius) && near(x.spread || 0, e.spread) && sameColor(x.color, e.color); });
    if (!ok) { if (s) r.updated++; else { s = figma.createEffectStyle(); s.name = 'shadows/' + n; r.created++; } s.effects = toEffects(list); }
    mark(s); wanted.add(s.id);
  }
  stale(texts.filter((s) => s.name.startsWith('typography/'))); stale(effects.filter((s) => s.name.startsWith('shadows/')));
  r.bind = (scheme, name) => byName[`palette / ${scheme}|${name}`]; return r;
}
// CSSは先に書いた影が手前、Figmaは後ろの影が手前
const toEffects = (list) => list.map(([x, y, b, sp, c]) => ({ type: 'DROP_SHADOW', color: rgba(c), offset: { x, y }, radius: b, spread: sp, visible: true, blendMode: 'NORMAL' })).reverse();

// 1ページ分を描く。o の形は scripts/mirror.mjs の説明を参照
function painter(scheme, bind, fontOf, home, cache, stats) {
  const paint = (c, name) => {
    const { r, g, b, a } = rgba(c), v = name && bind(scheme, name);
    return v ? figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r, g, b } }, 'color', v) : { type: 'SOLID', color: { r, g, b }, opacity: a };
  };
  const ink = (n) => { const b = n.absoluteRenderBounds, t = n.absoluteTransform; return b && { l: b.x - t[0][2], t: b.y - t[1][2], r: b.x + b.width - t[0][2], b: b.y + b.height - t[1][2] }; };
  const text = (o, parent) => {
    const n = mark(figma.createText()); home.appendChild(n); n.x = 0; n.y = 0;
    n.fontName = fontOf(o.q, o.k); n.fontSize = o.z; n.lineHeight = { unit: 'PIXELS', value: o.l }; n.textAutoResize = 'WIDTH_AND_HEIGHT'; n.characters = o.t;
    // 等幅フォントに無い字（日本語や矢印）は、ブラウザと同じく日本語フォントで出す
    if (o.q !== 'IBM Plex Sans JP') for (let i = 0; i < o.t.length; i++) if (/[^\u0020-\u024f\u2000-\u206f]/.test(o.t[i])) n.setRangeFontName(i, i + 1, fontOf('IBM Plex Sans JP', o.k));
    // 字の形の左端・上端・幅がブラウザの実測と合うように、字間と位置を合わせる
    const key = [o.t, o.q, o.k, o.z, o.l, o.p || 0].join('|'), space = (v) => { n.letterSpacing = { unit: 'PIXELS', value: v }; }; let fit = cache[key];
    if (!fit) {
      const count = Array.from(o.t).length, want = { l: o.i[0], t: o.i[1], r: o.i[2], b: o.i[3] }; let ls = o.p || 0; space(ls); let got = ink(n);
      const step = got && count > 1 ? (want.r - want.l - got.r + got.l) / (count - 1) : 0;
      if (Math.abs(step) > 0.005 && Math.abs(step) < o.z * 0.05) { ls += step; space(ls); got = ink(n); }
      const ok = got && Math.abs(got.b - got.t - want.b + want.t) < o.z * 0.15 && Math.abs(got.l - want.l) < o.z * 0.3 && Math.abs(got.t - o.b - want.t) < o.z * 0.3;
      fit = cache[key] = { ls, dx: ok ? want.l - got.l : 0, dy: ok ? want.t - got.t + o.b : 0 };
      if (ok) stats.off = Math.max(stats.off, Math.abs(got.r - got.l - want.r + want.l), Math.abs(got.b - got.t - want.b + want.t)); else stats.unmeasured.push(o.t);
    } else space(fit.ls);
    n.fills = [paint(o.f, o.v)]; parent.appendChild(n); n.x = o.x + fit.dx; n.y = o.y - o.b + fit.dy;
  };
  const draw = (o, parent) => {
    if (o.t !== undefined) return text(o, parent);
    if (o.g) {
      const n = mark(figma.createNodeFromSvg(o.g)); n.name = o.n; const p = paint(o.f, o.v);
      for (const v of n.findAll((x) => 'fills' in x)) if (Array.isArray(v.fills) && v.fills.length) v.fills = [p]; // 絵の色はCSSの currentColor
      parent.appendChild(n); n.x = o.x; n.y = o.y; n.setSharedPluginData(NS, 'icon', '1'); return n;
    }
    const n = mark(figma.createFrame()); // 途中で止まっても次の実行で片付けられるよう、先に印を付ける
    n.name = o.n; n.resize(Math.max(o.w, 0.01), Math.max(o.h, 0.01)); n.clipsContent = !!o.o; n.fills = o.f ? [paint(o.f, o.v)] : [];
    if (o.s) { n.strokes = [paint(o.s[0], o.b)]; n.strokeAlign = 'INSIDE'; if (o.s.length > 2) [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight] = o.s.slice(1); else n.strokeWeight = o.s[1]; }
    if (o.r) n.cornerRadius = o.r;
    if (o.a) n.opacity = o.a;
    if (o.e) n.effects = toEffects(o.e);
    parent.appendChild(n); n.x = o.x; n.y = o.y; for (const c of o.c || []) draw(c, n); return n;
  };
  return draw;
}

async function main() {
  // 別のファイルを誤って変えないための確認
  if (!figma.root.name.startsWith('MUI Theme Catalog')) return '中止しました。名前が「MUI Theme Catalog」で始まるファイルでだけ動きます';
  // 取ってくるものと書体がそろうまで、ファイルには何も書かない
  figma.notify('リポジトリから取得しています');
  let M; try { const res = await fetch(`${SOURCE}?t=${Date.now()}`); if (!res.ok) throw new Error(`HTTP ${res.status}`); M = await res.json(); if (!M.tokens || !M.pages || !M.pages.length) throw new Error('中身が足りません'); } catch (e) { return `リポジトリから取得できませんでした（${e.message}）。ファイルは変えていません`; }
  const fonts = (await figma.listAvailableFontsAsync()).map((f) => f.fontName), need = {}, missing = [];
  const see = (q, k) => { const id = `${q} ${k}`; if (id in need) return; need[id] = fonts.find((f) => f.family === q && (STYLES[k] || []).includes(f.style)); if (!need[id]) missing.push(id); };
  const scan = (o) => { if (o.t !== undefined) { see(o.q, o.k); see('IBM Plex Sans JP', o.k); } for (const c of o.c || []) scan(c); };
  for (const p of M.pages) scan(p.root); for (const t of M.tokens.type) see(M.tokens.font, t[2]);
  if (missing.length) return `書体が足りません（${missing.join('、')}）。似た書体で代用せず中止しました。ファイルは変えていません`;
  for (const f of Object.values(need)) await figma.loadFontAsync(f);
  const fontOf = (q, k) => need[`${q} ${k}`];

  const T = await syncTokens(M.tokens, fontOf);
  await figma.loadAllPagesAsync();
  // 以前のプラグインが作ったページは、原本のない古い写し。消さずに名前だけ変える。
  // 印の無い PAGE も同じ。前は印をプラグイン専用のデータに書いていて、ここからは読めない
  for (const p of figma.root.children) if (['MUI Theme Catalog', '画面の型 × 状態'].includes(p.name) || (p.name === PAGE && !mine(p))) p.name = `旧）${p.name}`;
  let home = figma.root.children.find(mine); if (!home) { home = mark(figma.createPage()); figma.root.insertChild(0, home); } home.name = PAGE;
  await figma.setCurrentPageAsync(home);
  for (const n of [...home.children]) if (mine(n) && !n.getSharedPluginData(NS, 'page')) n.remove(); // 前回の途中で止まった残り

  const stats = { off: 0, unmeasured: [] }, cache = {}, done = new Set(); let x = 0, kept = 0;
  // 写しの中に人が置いた物は、消さずに別のページへ移す
  const rescue = (n) => { for (const c of [...(n.children || [])]) { if (mine(c)) { if (!c.getSharedPluginData(NS, 'icon')) rescue(c); continue; } let page = figma.root.children.find((p) => p.name === ASIDE); if (!page) { page = figma.createPage(); page.name = ASIDE; } const t = c.absoluteTransform; page.appendChild(c); c.x = t[0][2]; c.y = t[1][2]; kept++; } };
  for (const p of M.pages) {
    const id = `${p.id}:${p.scheme}`, fresh = painter(p.scheme, T.bind, fontOf, home, cache, stats)(p.root, home);
    // 枠そのものは使い回す。Figmaの共有リンクやコメントが切れないようにするため
    const had = home.children.find((n) => mine(n) && n.getSharedPluginData(NS, 'page') === id); let frame = fresh;
    if (had) { had.locked = false; rescue(had); for (const c of [...had.children]) c.remove(); had.layoutMode = 'NONE'; had.rotation = 0; had.resize(fresh.width, fresh.height); had.fills = fresh.fills; for (const c of [...fresh.children]) { const cx = c.x, cy = c.y; had.appendChild(c); c.x = cx; c.y = cy; } fresh.remove(); frame = had; }
    Object.assign(frame, { name: `${p.name}（${p.scheme === 'dark' ? 'ダーク' : 'ライト'}）`, x, y: 0, clipsContent: true, visible: true, opacity: 1, effects: [], strokes: [], cornerRadius: 0 });
    home.appendChild(frame); frame.setSharedPluginData(NS, 'page', id); frame.locked = true; x += p.root.w + GAP; done.add(id);
    figma.notify(`${done.size} / ${M.pages.length} ページ`, { timeout: 800 }); await new Promise((ok) => setTimeout(ok, 0));
  }
  for (const n of [...home.children]) if (mine(n) && !done.has(n.getSharedPluginData(NS, 'page'))) { rescue(n); n.remove(); } // Storybookから消えたページ
  figma.viewport.scrollAndZoomIntoView(home.children.filter((n) => mine(n)).slice(0, 2));
  console.log('字の形の大きさの最大のずれ(px)', stats.off, '測れなかった文字', stats.unmeasured);
  return [`Storybookの${M.pages.length}ページを表示しました（原本 ${M.source}）`, `テーマの値: 追加 ${T.created}・更新 ${T.updated}・削除 ${T.removed}`, `文字の大きさのずれは最大 ${stats.off.toFixed(2)}px`,
    stats.unmeasured.length && `位置を実測で合わせられなかった文字 ${stats.unmeasured.length}種類`, kept && `写しの中に手で置かれていた物 ${kept}件は「${ASIDE}」へ移しました`, T.foreign && `リポジトリに無い変数・スタイルが ${T.foreign}件あります（消していません）`].filter(Boolean).join('。');
}
main().then((m) => figma.closePlugin(m), (e) => figma.closePlugin('失敗: ' + e.message));
