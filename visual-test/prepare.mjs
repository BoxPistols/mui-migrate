// sandboxの見本を写し、変換後のほうだけCLIで書き換える。見本を変えたら実行し直す
import { cpSync, rmSync, mkdirSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const srcDir = join(root, 'sandbox/src/components');

for (const side of ['before', 'after']) {
  const dest = join(here, 'src', side);
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  cpSync(srcDir, dest, { recursive: true });
}
cpSync(join(root, 'sandbox/src/theme.ts'), join(here, 'src/theme.ts'));

const afterDir = join(here, 'src/after');
const files = readdirSync(afterDir).filter((f) => f.endsWith('.tsx')).map((f) => join(afterDir, f));
const out = execFileSync('node', [join(root, 'cli/mui-migrate.mjs'), 'convert', ...files, '--write'], { encoding: 'utf8' });
process.stdout.write(out);
