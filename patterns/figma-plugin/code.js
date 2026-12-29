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

const TOKENS = {"color":[["primary/main","3346d3","8e9bff"],["primary/light","5b6bdb","a4afff"],["primary/dark","233193","636cb2"],["primary/contrastText","ffffff","000000/0.87"],["secondary/main","9c27b0","ce93d8"],["secondary/light","ba68c8","f3e5f5"],["secondary/dark","7b1fa2","ab47bc"],["secondary/contrastText","ffffff","000000/0.87"],["error/main","a82d24","f2756a"],["error/light","c2372d","b8382e"],["error/dark","7e1f18","d4544a"],["error/contrastText","ffffff","000000/0.87"],["warning/main","a76a12","e0a54b"],["warning/light","b88741","e6b76f"],["warning/dark","744a0c","9c7334"],["warning/contrastText","ffffff","000000/0.87"],["info/main","0288d1","29b6f6"],["info/light","03a9f4","4fc3f7"],["info/dark","01579b","0288d1"],["info/contrastText","ffffff","000000/0.87"],["success/main","1b7a50","4cc38a"],["success/light","23875a","1f7a52"],["success/dark","135c3c","2e9e6b"],["success/contrastText","ffffff","000000/0.87"],["text/primary","14171c","e6e9ee"],["text/secondary","5b6470","9aa3af"],["text/disabled","000000/0.38","ffffff/0.5"],["background/default","eef1f4","0f1216"],["background/paper","ffffff","171b21"],["action/active","000000/0.54","ffffff"],["action/hover","3346d3/0.06","8e9bff/0.08"],["action/selected","000000/0.08","ffffff/0.16"],["action/disabled","000000/0.26","ffffff/0.3"],["action/disabledBackground","000000/0.12","ffffff/0.12"],["action/focus","000000/0.12","ffffff/0.12"],["divider","d5dbe2","2a3039"]],"spacing":[[0.5,4],[1,8],[1.5,12],[2,16],[3,24],[4,32],[5,40],[6,48],[8,64]],"radius":6,"font":"IBM Plex Sans JP","type":[["h1",96,300,116.7,0,0],["h2",60,300,120,0,0],["h3",48,400,116.7,0,0],["h4",34,400,123.5,0,0],["h5",24,600,133.4,-1,0],["h6",17,600,160,-0.5,0],["subtitle1",16,600,175,0,0],["subtitle2",14,500,157,0,0],["body1",16,400,150,0,0],["body2",14,400,143,0,0],["button",14,600,175,0,0],["caption",12,400,166,0,0],["overline",12,400,266,0,1]],"shadow":[[1,[[0,0,0,1,"14171c/0.08"],[0,1,2,0,"14171c/0.04"]]],[2,[[0,0,0,1,"14171c/0.08"],[0,1,3,0,"14171c/0.044"]]],[4,[[0,0,0,1,"14171c/0.08"],[0,2,5,0,"14171c/0.052000000000000005"]]],[8,[[0,0,0,1,"14171c/0.08"],[0,3,9,0,"14171c/0.068"]]],[24,[[0,0,0,1,"14171c/0.08"],[0,8,25,0,"14171c/0.132"]]]]};
const SPECS = [{"id":"user-list","title":"ユーザー一覧（表）","use":"多数の同じ種類のものを探し、比べ、1件を選ぶ","states":[{"key":"default","label":"通常","when":"status === 'success' && users.length > 0","show":"幅900px以上は表、未満はカード。値がnullの欄は「未設定」と書く","next":"行を選んで詳細ページへ"},{"key":"loading","label":"読み込み中","when":"status === 'loading'","show":"表と同じ高さの仮の行。見出しと検索欄は先に出す","next":"待つ。検索は入力できる"},{"key":"empty","label":"0件（まだ無い）","when":"status === 'success' && total === 0 && query === ''","show":"何が並ぶ場所かと、最初の1件の作り方","next":"ユーザーを追加"},{"key":"noResults","label":"0件（検索結果なし）","when":"status === 'success' && users.length === 0 && query !== ''","show":"検索した言葉をそのまま出す。追加ボタンは勧めない","next":"検索条件を消す"},{"key":"error","label":"エラー","when":"status === 'error'","show":"何が起きたかと、入力が消えていないこと","next":"再読み込み"},{"key":"overflow","label":"過剰","when":"total > 1000 または1項目が長い","show":"長い文字は1行で省略し、全文は詳細で見せる。役割は2つまで出し、残りは「+3」のように数で出す","next":"絞り込み、ページ送り"}]},{"id":"edit-form","title":"編集フォーム（専用ページ）","use":"4項目以上を入力する。URLを共有する、途中で中断することがある","states":[{"key":"default","label":"通常","when":"status === 'idle'","show":"幅720px以上は2列、未満は1列。必須だけに印を付ける","next":"保存する、キャンセル"},{"key":"loading","label":"保存中","when":"status === 'submitting'","show":"入力値は残したまま変更だけ止める。ボタンは「保存しています」","next":"待つ。二重に送信できない"},{"key":"empty","label":"選択肢が0件","when":"departments.length === 0","show":"選べない理由と、選択肢を作る場所","next":"部署を登録する"},{"key":"error","label":"入力エラー","when":"Object.keys(errors).length > 0","show":"上部に件数と一覧、各項目の下に直し方","next":"一覧から該当の項目へ移動"},{"key":"failed","label":"保存失敗","when":"status === 'failed'","show":"保存できなかったことと、入力が残っていること","next":"もう一度保存する"},{"key":"overflow","label":"過剰","when":"memo.length > 200","show":"上限と超えた文字数。入力は途中で切らない。長い氏名は欄の中で横に送って読む（保存はできる）","next":"メモを200文字まで減らす。それまで保存できない"}]},{"id":"delete-dialog","title":"確認ダイアログ","use":"取り消せない操作の直前に、1つだけ判断してもらう。入力や閲覧には使わない","states":[{"key":"default","label":"通常","when":"targets.length === 1","show":"対象の名前と、消えるもの。ボタンは「はい」でなく動作を書く","next":"削除する、キャンセル"},{"key":"loading","label":"処理中","when":"status === 'submitting'","show":"ボタンを「削除しています」にし、閉じられなくする","next":"待つ"},{"key":"empty","label":"対象が無い","when":"targets.length === 0","show":"ほかの人が先に削除したこと。削除ボタンは出さない","next":"一覧に戻る"},{"key":"error","label":"エラー","when":"status === 'failed'","show":"ダイアログを閉じずに理由を出す","next":"もう一度削除する、キャンセル"},{"key":"overflow","label":"過剰（まとめて）","when":"targets.length > 5","show":"件数を題名に入れ、名前は5人まで。残りは人数だけ","next":"人数を確かめて削除する"}]},{"id":"dashboard","title":"ダッシュボード","use":"今の状況を短時間でつかみ、気になる所から詳細へ進む","states":[{"key":"default","label":"通常","when":"全カードがsuccess","show":"指標は4つまで。前の期間との差を必ず添える","next":"カードの見出しから一覧へ"},{"key":"loading","label":"読み込み中","when":"card.status === 'loading'","show":"カードごとに仮の表示。届いた物から出す","next":"待つ"},{"key":"empty","label":"データなし（null）","when":"value === null","show":"0と区別して「—」と書き、出ない理由を添える","next":"集計の対象を設定する"},{"key":"error","label":"一部エラー","when":"一部のcard.status === 'error'","show":"失敗したカードだけを差し替え、ほかは見せ続ける","next":"そのカードだけ再読み込み"},{"key":"overflow","label":"過剰","when":"値が100万以上、または系列が5を超える","show":"「1.2兆円」のように丸め、正確な値は一覧で見せる。6件目以降は「その他」","next":"一覧で全件を見る"}]}];
async function main() {
  // 別のファイルを誤って変えないための確認
  if (!figma.root.name.startsWith('MUI Theme Catalog')) return '中止しました。名前が「MUI Theme Catalog」で始まるファイルでだけ動きます';
  const start = figma.currentPage;
  const s = await sync(figma, TOKENS);
  if (figma.currentPage.id !== start.id) await figma.setCurrentPageAsync(start);
  const a = await arrange(figma, SPECS, TOKENS.font);
  console.log(s, a);
  return 'テーマ: 作成 ' + s.created.length + ' / 更新 ' + s.updated.length + ' / 変更なし ' + s.unchanged + (s.skipped.length ? ' / 飛ばした ' + s.skipped.length + '：' + s.skipped.join('、') : '') + '。画面: ' + (a.note || a.placed + '枚を並べ、色 ' + a.bound + 'か所を変数につなぎました' + (a.left ? '。同じ名前の古い画面 ' + a.left + '枚は元の場所に残しました' : '') + (a.kept ? '。前回の途中の入れ物に手で足した物があるので、消さずに左に残しました' : ''));
}
main().then((m) => figma.closePlugin(m), (e) => figma.closePlugin('失敗: ' + e.message));
