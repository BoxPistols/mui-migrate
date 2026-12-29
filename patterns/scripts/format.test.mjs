import test from 'node:test'; import assert from 'node:assert/strict'; import { compact, topItems } from '../src/patterns/format.ts';
test('数の丸めは単位の境目で桁があふれない', () => {
  for (const [v, s] of [[0, '0'], [999999, '999,999'], [1000000, '100万'], [98230000, '9,823万'], [99999999, '1.0億'], [128400000, '1.3億'], [999999999999, '1.0兆'], [1234567890123, '1.2兆'], [-128400000, '−1.3億']]) assert.equal(compact(v), s);
});
test('6件目からまとめ、合計は変わらない', () => {
  const items = [7, 1, 5, 3, 2, 6, 4].map((value) => ({ label: `部署${value}`, value })); const r = topItems(items);
  assert.equal(r.length, 6); assert.deepEqual(r.at(-1), { label: 'その他 2件', value: 3, rest: true }); assert.equal(r.reduce((t, x) => t + x.value, 0), 28); assert.equal(topItems(items.slice(0, 5)).length, 5);
});
test('「その他」という名前の部署は、まとめた行として扱わない', () => assert.equal(topItems([{ label: 'その他部門', value: 1 }])[0].rest, false));
