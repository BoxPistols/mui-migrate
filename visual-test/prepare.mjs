// sandboxの見本を、1か所ずつ変換していく途中の状態に分けて書き出す。見本やエンジンを変えたら実行し直す
import { readFileSync, writeFileSync, rmSync, mkdirSync, readdirSync, cpSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
// CLIは作業中のフォルダのtypescriptを使う。ここではmui-migrateのtypescript 5を使い、visual-testの依存に左右されないようにする
const rootRequire = createRequire(join(root, 'package.json'));
const ts = rootRequire('typescript');
const engine = rootRequire('./engine/engine.js')(ts);
// 見本のプロジェクトが決めた、直書きの値とテーマの値の対応（利用者のプロジェクトでは .claude/mui-migrate/config.json の tokens に書くもの）。
// 色は sandbox/src/theme.ts のライトの値と同じなので、置き換えてもライトの見た目は変わらず、ダークだけが直る
const tokens = {
  colors: { '#EEF1F4': 'background.default', '#14171C': 'text.primary', '#5B6470': 'text.secondary', '#D5DBE2': 'divider' },
  spacingUnit: 8,
};
const opts = { useVars: true, placement: 'bottom', scope: 'loop', tokens };
// 解説（rules/*.md）は画面でもCLIと同じものを出す
const { loadRules, ruleForChange, ruleForStep, ruleForSkipReason } = await import(join(root, 'rules/rules.mjs'));
const { highlightTsx } = await import(join(root, 'web/src/highlight.mjs'));
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// 解説のコードの例を、変換の過程の画面と同じ色分けで出す。シェルやJSONの囲みは色を付けない
const highlight = (code, lang) =>
  /^(tsx?|jsx?)$/.test(lang)
    ? highlightTsx(code).map((line) => line.map((g) => (g.cls ? `<span class="tk-${g.cls}">${escapeHtml(g.text)}</span>` : escapeHtml(g.text))).join('')).join('\n')
    : null;
const rules = loadRules(undefined, { highlight });
const unique = (ids) => [...new Set(ids.filter(Boolean))];
// styledにする手順でも、設定の対応で直書きをテーマの値に置き換えたら、その解説も付ける
const rulesOfAction = (a) => (a.kind === 'styled' ? unique([ruleForStep(a), ...a.changes.map(ruleForChange)]) : unique([...a.changes, ...a.notes].map(ruleForChange)));

const srcDir = join(root, 'sandbox/src/components');
const outDir = join(here, 'src/generated');
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'sandbox/src/theme.ts'), join(outDir, 'theme.ts'));
// ロゴの形はbrand/logo.mjsだけが持つ。vite の配信範囲の外にあるので、ここで写しを置く
const brand = await import(join(root, 'brand/logo.mjs'));
writeFileSync(join(outDir, 'favicon.svg'), brand.FAVICON_SVG);
writeFileSync(join(outDir, 'logo.json'), JSON.stringify({ path: brand.LOGO_PATH }));

// 「MUIリセット」の画面で見せるテーマの設定のコード（`mui-migrate modernize`が出すもののうち、そのレシピのぶん。CLIはlabelも必ず一緒に出す）。
// 設定の中の関数は、ビルドで縮めたあとの画面からは読める形で取り出せないので、ここで文字にしておく
const { RECIPE_IDS, toSource } = await import(join(root, 'modern/recipes.mjs'));
const resetSources = { all: toSource(), recipes: Object.fromEntries(RECIPE_IDS.map((id) => [id, toSource({ recipes: [id] })])) };
writeFileSync(join(outDir, 'reset-sources.json'), JSON.stringify(resetSources, null, 2));

const manifest = [];
for (const fileName of readdirSync(srcDir).filter((f) => f.endsWith('.tsx'))) {
  const component = basename(fileName, '.tsx');
  const src = readFileSync(join(srcDir, fileName), 'utf8');
  const full = engine.migrate(src, opts);
  const dir = join(outDir, component);
  mkdirSync(dir, { recursive: true });

  const steps = [];
  let prevCode = src;
  // 手順kは、行の順に並べた直しの先頭からk個だけを当てた状態。手順0は変換前そのもの
  for (let k = 0; k <= full.steps.length; k++) {
    const code = engine.migrate(src, opts, k).code;
    writeFileSync(join(dir, `step-${k}.tsx`), code);
    steps.push({
      step: k,
      code,
      diff: engine.lineDiff(prevCode.split('\n'), code.split('\n')),
      action: k === 0 ? null : { ...full.steps[k - 1], rules: rulesOfAction(full.steps[k - 1]) },
    });
    prevCode = code;
  }
  manifest.push({
    component,
    steps,
    notes: full.notes.map((text) => ({ text, rule: ruleForChange(text) })),
    skipped: full.skipped.map((s) => ({ line: s.line, tag: s.tag, reasons: s.reasons, rules: unique(s.reasons.map(ruleForSkipReason)) })),
  });
  const styledCount = full.steps.filter((s) => s.kind === 'styled').length;
  console.log(`${component}: styled ${styledCount} か所、sx のまま直す ${full.steps.length - styledCount} か所（残す箇所 ${full.skipped.length}）`);
}
writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
// ファイルの場所は手元の絶対パスなので、画面には出さない
writeFileSync(join(outDir, 'rules.json'), JSON.stringify(Object.values(rules).map(({ file, ...r }) => r), null, 2));
// 英語の表示に使う解説（rules/en/*.md）。idと節の並びは日本語と同じ
writeFileSync(join(outDir, 'rules.en.json'), JSON.stringify(Object.values(loadRules(join(root, 'rules/en'), { highlight })).map(({ file, ...r }) => r), null, 2));

// 解説の図。本の見本（zenn/embed/src/book/rule-*）を、本と同じ見出しの後ろに画面でも描く。
// zenn/embedの中から読み込むと、MUIとReactが向こうのnode_modulesから2つめとして読まれるので、ここへ写して画面の側の部品で描く。
// 英語の解説は節の並びが日本語と同じなので、見出しの名前でなく節の番号で結び付ける
const bookDir = join(root, 'zenn/embed/src/book');
const ruleDemos = JSON.parse(readFileSync(join(root, 'zenn/chapters/rule-demos.json'), 'utf8'));
const JAPANESE = /[\u3040-\u30ff\u4e00-\u9fff]/;
// 画面に出る文字が日本語の見本は、英語の画面では出さない（コメントの行とJSXのコメントは数えない）
const showsJapanese = (code) => code.split('\n').some((line) => JAPANESE.test(line.replace(/\{\/\*.*?\*\/\}/g, '').replace(/\/\/.*$/, '')));
const demoIndex = {};
for (const [id, byHeading] of Object.entries(ruleDemos)) {
  const sections = rules[id]?.sections ?? [];
  demoIndex[id] = Object.entries(byHeading).map(([heading, demos]) => ({
    index: sections.findIndex((section) => section.heading === heading),
    demos: demos.map((demo) => {
      const dir = demo.split('/')[0];
      cpSync(join(bookDir, dir), join(outDir, 'book', dir), { recursive: true });
      return { id: demo, japanese: showsJapanese(readFileSync(join(bookDir, `${demo}.tsx`), 'utf8')) };
    }),
  }));
  for (const entry of demoIndex[id]) if (entry.index < 0) throw new Error(`zenn/chapters/rule-demos.json: ${id}の見出しが解説にありません`);
}
writeFileSync(join(outDir, 'rule-demos.json'), JSON.stringify(demoIndex, null, 2));
