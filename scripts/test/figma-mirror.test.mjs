// Figmaに表示する写し（patterns/figma-plugin/mirror.json）が、いまのソースから作られたものかを確かめる。古いまま公開すると、FigmaだけStorybookと違って見える
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFile } from 'node:fs/promises'; import { sourceHash } from '../../patterns/scripts/source-hash.mjs';
test('patterns/figma-plugin/mirror.json は、いまのソースから作られている', async () => {
  const { source } = JSON.parse(await readFile(new URL('../../patterns/figma-plugin/mirror.json', import.meta.url), 'utf8'));
  assert.equal(source, await sourceHash(), '見た目に関わるファイルが変わっています。cd patterns && npm install && npm run mirror で写しを作り直し、mirror.json もコミットしてください');
});
