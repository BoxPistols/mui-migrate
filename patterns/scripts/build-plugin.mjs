// src/theme.ts と screens.json → figma-plugin/code.js（変数・文字・影と、45枚の画面をFigmaに作るローカルプラグイン）
import { build } from 'vite'; import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'; import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const load = async (n) => { await build({ logLevel: 'error', configFile: false, ssr: { noExternal: true }, resolve: { dedupe: ['@mui/material'] }, build: { ssr: `src/${n}.ts`, outDir: `.tmp/${n}`, rollupOptions: { output: { entryFileNames: `${n}.mjs` } } } }); return import(pathToFileURL(resolve(`.tmp/${n}/${n}.mjs`)).href); };
const { theme } = await load('theme'); const { specs } = await load('spec'); await rm('.tmp', { recursive: true });
const L = theme.colorSchemes.light.palette, D = theme.colorSchemes.dark.palette;
const color = (c) => { let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c); if (m) return (m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1]).toLowerCase(); m = /^rgba?\(([^)]+)\)$/.exec(c); if (!m) throw new Error('未対応の色の書式: ' + c); const p = m[1].split(',').map(Number), h = p.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join(''); return p[3] === undefined || p[3] === 1 ? h : `${h}/${p[3]}`; };
const keys = { text: ['primary', 'secondary', 'disabled'], background: ['default', 'paper'], action: ['active', 'hover', 'selected', 'disabled', 'disabledBackground', 'focus'] };
const names = [...['primary', 'secondary', 'error', 'warning', 'info', 'success'].flatMap((g) => ['main', 'light', 'dark', 'contrastText'].map((k) => [g, k])), ...Object.entries(keys).flatMap(([g, ks]) => ks.map((k) => [g, k]))];
const num = (v, b) => typeof v === 'number' ? v : /rem$/.test(v) ? parseFloat(v) * 16 : /em$/.test(v) ? parseFloat(v) * b : parseFloat(v), round = (v) => Math.round(v * 1000) / 1000;
const shadow = (s) => s === 'none' ? [] : s.split(/,(?![^(]*\))/).map((x) => { const c = color(/rgba?\([^)]+\)/.exec(x)[0]); const p = x.replace(/rgba?\([^)]+\)/, '').trim().split(/\s+/).map(parseFloat); return [p[0], p[1], p[2] ?? 0, p[3] ?? 0, c]; });
const T = { color: [...names.map(([g, k]) => [`${g}/${k}`, color(L[g][k]), color(D[g][k])]), ['divider', color(L.divider), color(D.divider)]],
  spacing: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8].map((n) => [n, n * 8]), radius: num(theme.shape.borderRadius, 16), font: theme.typography.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
  type: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'subtitle1', 'subtitle2', 'body1', 'body2', 'button', 'caption', 'overline'].map((k) => { const t = theme.typography[k], s = num(t.fontSize, 16); return [k, round(s), Number(t.fontWeight), round(t.lineHeight * 100), round(num(t.letterSpacing || 0, s) / s * 100), t.textTransform === 'uppercase' ? 1 : 0]; }),
  shadow: [1, 2, 4, 8, 24].map((n) => [n, shadow(theme.shadows[n])]) };
await mkdir('figma-plugin', { recursive: true });
await writeFile('figma-plugin/tokens.json', JSON.stringify(T));
await writeFile('figma-plugin/manifest.json', JSON.stringify({ name: 'UI Patterns Sync', id: 'ui-patterns-sync-local', api: '1.0.0', main: 'code.js', editorType: ['figma'], documentAccess: 'dynamic-page', networkAccess: { allowedDomains: ['none'] } }, null, 2));
await writeFile('figma-plugin/code.js', `${await readFile('scripts/figma-sync.js', 'utf8')}
${await readFile('scripts/figma-draw.js', 'utf8')}
${await readFile('scripts/figma-arrange.js', 'utf8')}
const TOKENS = ${JSON.stringify(T)};
const SPECS = ${JSON.stringify(Object.values(specs))};
const SCREENS = ${JSON.stringify(JSON.parse(await readFile('figma-plugin/screens.json', 'utf8')))};
async function main() {
  // 別のファイルを誤って変えないための確認
  if (!figma.root.name.startsWith('MUI Theme Catalog')) return '中止しました。名前が「MUI Theme Catalog」で始まるファイルでだけ動きます';
  const start = figma.currentPage;
  const s = await sync(figma, TOKENS);
  if (figma.currentPage.id !== start.id) await figma.setCurrentPageAsync(start);
  const d = await draw(figma, SCREENS, TOKENS.font);
  const a = d.note ? d : await arrange(figma, SPECS, TOKENS.font);
  console.log(s, d, a);
  return 'テーマ: 作成 ' + s.created.length + ' / 更新 ' + s.updated.length + ' / 変更なし ' + s.unchanged + (s.skipped.length ? ' / 飛ばした ' + s.skipped.length + '：' + s.skipped.join('、') : '') + '。画面: ' + (a.note || a.placed + '枚を並べ、色 ' + a.bound + 'か所を変数につなぎました' + (a.left ? '。同じ名前の古い画面 ' + a.left + '枚は元の場所に残しました' : '') + (d.moved ? '。前の画面 ' + d.moved + '枚は「旧い画面（消してよい）」ページへ移しました' : '') + (a.kept ? '。前回の途中の入れ物に手で足した物があるので、消さずに左に残しました' : ''));
}
main().then((m) => figma.closePlugin(m), (e) => figma.closePlugin('失敗: ' + e.message));
`);
console.log('OK');
