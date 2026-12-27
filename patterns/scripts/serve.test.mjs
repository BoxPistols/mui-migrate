// 配信が指定フォルダの外のファイルを返さないことを確かめる
import http from 'node:http'; import { mkdtemp, mkdir, writeFile } from 'node:fs/promises'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import test from 'node:test'; import assert from 'node:assert/strict'; import { serve } from './serve.mjs';
test('配信範囲の外は404', async () => {
  const root = await mkdtemp(join(tmpdir(), 'serve-')); await mkdir(join(root, 'pub')); await writeFile(join(root, 'pub/a.json'), '{}'); await writeFile(join(root, 'secret.json'), '{}');
  const s = await serve(join(root, 'pub')); const get = (path) => new Promise((ok, ng) => http.get({ port: new URL(s.url).port, path, agent: false }, (r) => { r.resume(); ok(r.statusCode); }).on('error', ng));
  try { assert.equal(await get('/a.json'), 200); for (const p of ['/../secret.json', '/..%2fsecret.json', '/%2e%2e/secret.json', '/x/..%2f..%2fsecret.json', '/..%5csecret.json', '//..%2fsecret.json', '../secret.json']) assert.notEqual(await get(p), 200, p); } finally { s.close(); }
});
