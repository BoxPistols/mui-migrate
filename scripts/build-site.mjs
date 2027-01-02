// 公開するサイトをdist/siteに組み立てる。/に検査の画面、/converter/に変換ページを置く。
// 検査と測定の結果（visual-test/public/report）はgitの外にあるので、手元で作ってからこれを実行し、
// 出来たフォルダをそのままNetlifyへ上げる。使い方: npm run site:build
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const site = join(root, 'dist/site');
const visualTest = join(root, 'visual-test');
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'inherit' });

// 結果の無いまま上げると、閲覧者に開発用の案内（nr compare / nr bench）が出るため止める
for (const name of ['result.json', 'bench.json']) {
  if (!existsSync(join(visualTest, 'public/report', name))) {
    console.error(`visual-test/public/report/${name}がありません。visual-testでnr compareとnr benchを実行してください`);
    process.exit(1);
  }
}

rmSync(site, { recursive: true, force: true });
run('node', ['prepare.mjs'], visualTest);
run(join(visualTest, 'node_modules/.bin/vite'), ['build', '--outDir', site, '--emptyOutDir'], visualTest);
run('node', ['web/build.mjs'], root);
mkdirSync(join(site, 'converter'), { recursive: true });
cpSync(join(root, 'web/sx-to-styled-converter.html'), join(site, 'converter/index.html'));

// 上げる前に中身を目で確かめられるよう、置いたファイルを並べる
const list = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? list(join(dir, n)) : [join(dir, n)]));
const files = list(site);
const assets = files.filter((f) => relative(site, f).startsWith('assets/')).length;
for (const f of files.filter((f) => !relative(site, f).startsWith('assets/'))) console.log(relative(site, f));
console.log(`assets/ に${assets}件。合計${files.length}件をdist/siteに置きました`);
