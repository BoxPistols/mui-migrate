// src/theme.ts の値を、Figmaの変数とスタイルに渡す形で読む。値はテーマのまま
import { build } from 'vite'; import { rm } from 'node:fs/promises'; import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const load = async (n) => { await build({ logLevel: 'error', configFile: false, ssr: { noExternal: true }, resolve: { dedupe: ['@mui/material'] }, build: { ssr: `src/${n}.ts`, outDir: `.tmp/${n}`, rollupOptions: { output: { entryFileNames: `${n}.mjs` } } } }); return import(pathToFileURL(resolve(`.tmp/${n}/${n}.mjs`)).href); };
const color = (c) => { let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c); if (m) return (m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1]).toLowerCase(); m = /^rgba?\(([^)]+)\)$/.exec(c); if (!m) throw new Error('未対応の色の書式: ' + c); const p = m[1].split(',').map(Number), h = p.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join(''); return p[3] === undefined || p[3] === 1 ? h : `${h}/${p[3]}`; };
const num = (v, b) => typeof v === 'number' ? v : /rem$/.test(v) ? parseFloat(v) * 16 : /em$/.test(v) ? parseFloat(v) * b : parseFloat(v), round = (v) => Math.round(v * 1000) / 1000;
const shadow = (s) => s === 'none' ? [] : s.split(/,(?![^(]*\))/).map((x) => { const c = color(/rgba?\([^)]+\)/.exec(x)[0]); const p = x.replace(/rgba?\([^)]+\)/, '').trim().split(/\s+/).map(parseFloat); return [p[0], p[1], p[2] ?? 0, p[3] ?? 0, c]; });
export async function readTokens() {
  const { theme } = await load('theme'), { colorNames, TYPES, SPACING, SHADOWS } = await load('token-list'); await rm('.tmp', { recursive: true });
  const at = (p, n) => n.split('/').reduce((o, k) => o[k], p), L = theme.colorSchemes.light.palette, D = theme.colorSchemes.dark.palette;
  return { color: colorNames.map((n) => [n, color(at(L, n)), color(at(D, n))]), spacing: SPACING.map((n) => [n, n * 8]), radius: num(theme.shape.borderRadius, 16), font: theme.typography.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
    type: TYPES.map((k) => { const t = theme.typography[k], s = num(t.fontSize, 16); return [k, round(s), Number(t.fontWeight), round(t.lineHeight * 100), round(num(t.letterSpacing || 0, s) / s * 100), t.textTransform === 'uppercase' ? 1 : 0]; }), shadow: SHADOWS.map((n) => [n, shadow(theme.shadows[n])]) };
}
