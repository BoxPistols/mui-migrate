// 見た目を決めるファイルの中身から作る値。mirror.json がいまのソースから作られたかを、ブラウザ無しで確かめるのに使う
import { createHash } from 'node:crypto'; import { readdir, readFile } from 'node:fs/promises'; import { fileURLToPath } from 'node:url'; import { join, relative, sep } from 'node:path';
const here = fileURLToPath(new URL('..', import.meta.url));
export async function sourceHash() {
  const files = [...(await readdir(join(here, 'src'), { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name)), ...['.storybook/preview.tsx', 'package-lock.json', 'scripts/mirror.mjs', 'scripts/tokens.mjs', '../sandbox/src/theme.ts', '../modern/recipes.mjs'].map((f) => join(here, f))];
  const h = createHash('sha256'); for (const f of files.map((x) => relative(here, x).split(sep).join('/')).sort()) h.update(f).update('\0').update((await readFile(join(here, f), 'utf8')).replace(/\r\n/g, '\n')).update('\0'); return h.digest('hex').slice(0, 16);
}
