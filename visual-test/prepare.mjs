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
const opts = { useVars: true, placement: 'bottom' };

const srcDir = join(root, 'sandbox/src/components');
const outDir = join(here, 'src/generated');
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'sandbox/src/theme.ts'), join(outDir, 'theme.ts'));

const manifest = [];
for (const fileName of readdirSync(srcDir).filter((f) => f.endsWith('.tsx'))) {
  const component = basename(fileName, '.tsx');
  const src = readFileSync(join(srcDir, fileName), 'utf8');
  const analysis = engine.analyze(src, opts);
  const targets = analysis.sites.filter((s) => s.status !== 'skip');
  const skipped = analysis.sites.filter((s) => s.status === 'skip');
  const dir = join(outDir, component);
  mkdirSync(dir, { recursive: true });

  const steps = [];
  let prevCode = src;
  // 手順kは、先頭からk個の箇所だけを変換した状態。手順0は変換前そのもの
  for (let k = 0; k <= targets.length; k++) {
    const code = k === 0 ? src : engine.apply(src, targets.slice(0, k).map((s) => ({ site: s, name: s.defaultName })), opts).code;
    writeFileSync(join(dir, `step-${k}.tsx`), code);
    const site = k === 0 ? null : targets[k - 1];
    steps.push({
      step: k,
      code,
      diff: engine.lineDiff(prevCode.split('\n'), code.split('\n')),
      site: site && { line: site.line, tag: site.tag, name: site.defaultName, loopDepth: site.loopDepth },
    });
    prevCode = code;
  }
  manifest.push({
    component,
    steps,
    skipped: skipped.map((s) => ({ line: s.line, tag: s.tag, reasons: s.reasons })),
  });
  console.log(`${component}: ${targets.length} か所を手順に分けました（残した箇所 ${skipped.length}）`);
}
writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
