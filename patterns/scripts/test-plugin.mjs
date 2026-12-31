// Figmaの簡単な模型の上でプラグインを動かし、「mirror.json と同じ物だけが表示される」ことを確かめる。実際の描画は確かめられない
import { readFile } from 'node:fs/promises'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import test from 'node:test';
const code = await readFile('figma-plugin/code.js', 'utf8'), MIRROR = JSON.parse(await readFile('figma-plugin/mirror.json', 'utf8')), json = (x) => JSON.parse(JSON.stringify(x));
const PAGE = 'Storybook（自動生成・編集しない）', ASIDE = '手で足した物（退避）', FONTS = [['IBM Plex Sans JP', ['Light', 'Regular', 'Medium', 'SemiBold', 'Bold']], ['IBM Plex Mono', ['Regular']]];
const inks = {}; { const go = (o) => { if (o.t !== undefined) inks[[o.t, o.z, o.k].join('|')] = o; (o.c || []).forEach(go); }; MIRROR.pages.forEach((p) => go(p.root)); }

const make = (fileName, { mirror = MIRROR, status = 200, fonts = FONTS } = {}) => {
  let uid = 0; const data = () => { const d = {}; return { setSharedPluginData: (ns, k, v) => { d[k] = v; }, getSharedPluginData: (ns, k) => d[k] ?? '', copyData: () => ({ ...d }) }; };
  class Node {
    constructor(type, name = '') { Object.assign(this, { id: `n${uid++}`, type, name, children: [], parent: null, fills: [], strokes: [], effects: [], x: 0, y: 0, width: 10, height: 10, visible: true, opacity: 1, characters: '' }, data()); }
    detach() { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); this.parent = null; }
    appendChild(c) { this.insertChild(this.children.length, c); } insertChild(i, c) { c.detach(); this.children.splice(i, 0, c); c.parent = this; } remove() { this.detach(); this.removed = true; }
    findAll(f) { return this.children.flatMap((c) => [...(f(c) ? [c] : []), ...c.findAll(f)]); } resize(w, h) { this.width = w; this.height = h; } setRangeFontName(a, b, font) { assert.ok(font); (this.ranges ??= []).push([a, font.family]); }
    get absoluteTransform() { let x = 0, y = 0; for (let n = this; n && n.type !== 'PAGE'; n = n.parent) { x += n.x; y += n.y; } return [[1, 0, x], [0, 1, y]]; }
    // 模型のFigmaは、ブラウザより字送りが1%広く、0.3px右・0.7px下に字を描く
    get absoluteRenderBounds() { const o = inks[[this.characters, this.fontSize, g.weight(this.fontName)].join('|')], [[, , x], [, , y]] = this.absoluteTransform, n = [...this.characters].length; return { x: x + o.i[0] + 0.3, y: y + o.b + o.i[1] + 0.7, width: (o.i[2] - o.i[0]) * 1.01 + (this.letterSpacing.value - (o.p || 0)) * (n - 1), height: o.i[3] - o.i[1] }; }
  }
  const root = new Node('DOCUMENT', fileName), cols = [], vars = [], ts = [], es = [], drop = (list, x) => () => list.splice(list.indexOf(x), 1), at = (list, x) => { list.push(x); x.remove = drop(list, x); return x; };
  const page = (name = '') => { const p = new Node('PAGE', name); root.appendChild(p); return p; }; const first = page('MUI Theme Catalog');
  const free = (type) => () => { const n = new Node(type); g.currentPage.appendChild(n); return n; };
  const g = { root, currentPage: first, vars, ts, es, asked: [], weight: (f) => ({ Light: 300, Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 })[f.style],
    variables: { getLocalVariableCollectionsAsync: async () => [...cols], getLocalVariablesAsync: async () => [...vars], createVariableCollection: (name) => { const c = { id: `c${uid++}`, name, modes: [{ modeId: 'm' }] }; cols.push(c); return c; }, createVariable: (name, c) => at(vars, { id: `v${uid++}`, name, variableCollectionId: c.id, valuesByMode: {}, setValueForMode(m, x) { this.valuesByMode[m] = x; }, setVariableCodeSyntax() {}, ...data() }), setBoundVariableForPaint: (p, k, v) => ({ ...p, boundVariables: { color: { id: v.id } } }) },
    listAvailableFontsAsync: async () => fonts.flatMap(([family, styles]) => styles.map((style) => ({ fontName: { family, style } }))), loadFontAsync: async (f) => assert.ok(f), loadAllPagesAsync: async () => {}, notify() {},
    getLocalTextStylesAsync: async () => [...ts], createTextStyle: () => at(ts, { id: `t${uid++}`, fontName: {}, ...data() }), getLocalEffectStylesAsync: async () => [...es], createEffectStyle: () => at(es, { id: `e${uid++}`, effects: [], ...data() }),
    createPage: () => page(), createFrame: free('FRAME'), createText: free('TEXT'), createNodeFromSvg: (x) => { assert.match(x, /^<svg [^>]*xmlns/); const n = free('FRAME')(), v = new Node('VECTOR'); v.fills = [{ type: 'SOLID' }]; n.appendChild(v); return n; }, setCurrentPageAsync: async (p) => { g.currentPage = p; }, viewport: { scrollAndZoomIntoView() {} } };
  const run = () => new Promise((ok) => { g.closePlugin = ok; vm.runInNewContext(code, { figma: g, console: { log() {} }, setTimeout, fetch: async (url) => { g.asked.push(url); if (status === 0) throw new Error('offline'); return { ok: status === 200, status, json: async () => json(mirror) }; } }); });
  return { g, first, run, node: (type, name) => new Node(type, name), page: (name) => root.children.find((p) => p.name === name) };
};
// 見た目に関わる値だけを取り出す。idは毎回変わるので、色の変数は名前にする
const look = (h, n) => ({ n: n.name, x: n.x, y: n.y, w: n.width, h: n.height, r: n.cornerRadius, clip: n.clipsContent, o: n.opacity, v: n.visible, t: n.characters, ls: n.letterSpacing, z: n.fontSize, f: n.fills.map((p) => ({ ...p, boundVariables: p.boundVariables && h.g.vars.find((v) => v.id === p.boundVariables.color.id)?.name })), s: n.strokes.length, e: n.effects, c: n.children.map((c) => look(h, c)) });
const shown = (h) => JSON.stringify(h.page(PAGE).children.map((n) => look(h, n)));
const count = (o) => 1 + (o.g ? 1 : 0) + (o.c || []).reduce((t, c) => t + count(c), 0);

test('mirror.json のページだけを、同じ名前・大きさ・部品数で表示する', async () => {
  const h = make('MUI Theme Catalog（試作）'), m = await h.run(); assert.ok(m.startsWith(`Storybookの${MIRROR.pages.length}ページを表示しました（原本 ${MIRROR.source}）`), m); assert.match(h.g.asked[0], /^https:\/\/raw\.githubusercontent\.com\/BoxPistols\/mui-migrate\/figma-mirror\//);
  const frames = h.page(PAGE).children; assert.equal(frames.length, MIRROR.pages.length); assert.ok(!m.includes('合わせられなかった'), m);
  frames.forEach((f, i) => { const p = MIRROR.pages[i]; assert.ok(f.name.startsWith(p.name)); assert.deepEqual([f.width, f.height, f.locked], [p.root.w, p.root.h, true]); assert.equal(1 + f.findAll(() => true).length, count(p.root)); });
  assert.equal(h.first.name, '旧）MUI Theme Catalog');
});
test('字の形の位置と幅は、描画のくせが違ってもブラウザの実測に合う', async () => {
  const h = make('MUI Theme Catalog'); await h.run(); let n = 0;
  const go = (o, f) => { if (o.t !== undefined) { const b = f.absoluteRenderBounds, t = f.absoluteTransform; assert.ok(Math.abs(f.x + b.x - t[0][2] - o.x - o.i[0]) < 0.011, o.t); assert.ok(Math.abs(f.y + b.y - t[1][2] - o.y - o.i[1]) < 0.011, o.t); assert.ok(Math.abs(b.width - (o.i[2] - o.i[0])) < ([...o.t].length > 1 ? 0.05 : 0.2), o.t); n++; } (o.c || []).forEach((c, i) => go(c, f.children[i])); };
  MIRROR.pages.forEach((p, i) => go(p.root, h.page(PAGE).children[i])); assert.ok(n > 1000);
});
test('Figmaで変えた物は、次の実行で原本どおりに戻る。枠は同じ物を使い続ける', async () => {
  const h = make('MUI Theme Catalog'); await h.run(); const before = shown(h), ids = h.page(PAGE).children.map((n) => n.id), f = h.page(PAGE).children[0], deep = f.findAll((n) => n.type === 'TEXT')[3];
  f.x = 999; f.fills = []; f.cornerRadius = 40; f.name = '変えた名前'; f.children[0].remove(); deep.characters = '書き換えた'; deep.x += 30; h.page(PAGE).children[2].remove(); h.g.vars[0].valuesByMode.m = { r: 1, g: 0, b: 0, a: 1 }; h.g.ts[0].fontSize = 99; h.g.es[0].effects = [];
  const m = await h.run(); assert.ok(shown(h) === before, '表示が原本と違う'); assert.ok(m.includes('追加 0・更新 3・削除 0'), m); assert.equal(h.page(PAGE).children.filter((n) => ids.includes(n.id)).length, MIRROR.pages.length - 1);
  assert.ok((await h.run()).includes('追加 0・更新 0・削除 0')); assert.ok(shown(h) === before, '表示が原本と違う');
});
test('印の無い同じ名前のページは、消さずに名前を変えて残す', async () => {
  const h = make('MUI Theme Catalog'), old = h.node('PAGE', PAGE); old.appendChild(h.node('FRAME', '前の写し')); h.g.root.appendChild(old); await h.run();
  assert.equal(old.name, `旧）${PAGE}`); assert.equal(old.children.length, 1); assert.equal(h.page(PAGE).children.length, MIRROR.pages.length);
});
test('原本から消えたページと値は消える。人が足した物は消さない', async () => {
  const less = json(MIRROR); less.pages.pop(); less.tokens.color.pop(); const h = make('MUI Theme Catalog'); await h.run();
  const note = h.node('FRAME', '人のメモ'), beside = h.node('FRAME', '横のメモ'), [f] = h.page(PAGE).children; f.children[0].appendChild(note); h.page(PAGE).appendChild(beside); const own = h.g.variables.createVariable('my/color', { id: h.g.vars[0].variableCollectionId });
  const fetchLess = MIRROR.pages.pop(), color = MIRROR.tokens.color.pop(); let m; try { m = await h.run(); } finally { MIRROR.pages.push(fetchLess); MIRROR.tokens.color.push(color); }
  assert.equal(h.page(PAGE).children.length, less.pages.length + 1); assert.ok(m.includes('削除 2') && m.includes('1件は「手で足した物') && m.includes('変数・スタイルが 1件'), m);
  assert.deepEqual(h.page(ASIDE).children, [note]); assert.ok(!beside.removed); assert.ok(h.g.vars.includes(own));
});
test('途中で止まっても、次の実行で同じ結果になる', async () => {
  const ok = make('MUI Theme Catalog'); await ok.run(); const h = make('MUI Theme Catalog'), text = h.g.createText; let left = 700; h.g.createText = () => { if (!left--) throw new Error('停止'); return text(); };
  assert.ok((await h.run()).startsWith('失敗')); h.g.createText = text; await h.run(); assert.ok(shown(h) === shown(ok), '表示が原本と違う');
});
test('取得できない・書体が無い・別のファイルのときは、何も変えない', async () => {
  for (const [name, opt, say] of [['MUI Theme Catalog', { status: 0 }, '取得できません'], ['MUI Theme Catalog', { status: 404 }, 'HTTP 404'], ['MUI Theme Catalog', { mirror: {} }, '取得できません'], ['MUI Theme Catalog', { fonts: FONTS.slice(0, 1) }, '書体が足りません（IBM Plex Mono 400'], ['仕事のファイル', {}, '中止']]) {
    const h = make(name, opt), m = await h.run(); assert.ok(m.includes(say), m); assert.deepEqual([h.g.root.children.length, h.first.name, h.g.vars.length, h.g.ts.length, h.g.es.length], [1, 'MUI Theme Catalog', 0, 0, 0]);
  }
});
test('プラグインに、見た目を決める値を持たせない', () => { assert.doesNotMatch(code, /#[0-9a-f]{6}\b|cornerRadius = [1-9]|fontSize = \d|layoutMode = '(HORIZONTAL|VERTICAL)'/i); });
