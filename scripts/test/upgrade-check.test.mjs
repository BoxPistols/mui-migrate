// upgrade-checkの数え方の検査。見本はscripts/test/fixtures/upgrade/Sample.tsx
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { countUpgrade } from "../lib/upgrade-check.mjs";

const ts = createRequire(import.meta.url)("typescript");
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures", "upgrade");
const count = Object.fromEntries(countUpgrade(ts, DIR).rows.map((r) => [r.kind, r.count]));

test("System propsを、部品自身のpropと色として受け付ける値を除いて数える", () => {
  assert.equal(count["System props（Box）"], 1); // mt
  assert.equal(count["System props（Stack）"], 1); // alignItems。directionはStack自身のprop
  assert.equal(count["System props（Typography）"], 1); // color="text.secondary"。textSecondaryは色になる
  assert.equal(count["System props（Link）"], undefined); // Linkのcolorはv9でも当たる
});

test("v9で消えたprops・アイコン・Gridの書き方・テーマのキーを数える", () => {
  for (const k of ["Dialog.PaperProps", "Dialog.disableEscapeKeyDown", "Divider.light", "TextField.InputProps", "Typography.paragraph"]) assert.equal(count[`消えたprops（${k}）`], 1, k);
  assert.equal(count["消えたアイコン（…Outline）"], 1);
  assert.equal(count["GridLegacyの書き方（item・xs〜xl）"], 2);
  assert.equal(count["消えたクラス名・styleOverridesのキー（containedPrimary）"], 1);
});

test("importの別名を元の部品の名前に引き直す", () => {
  assert.equal(count["要素の数（Typography）"], 2); // Typography as T
});
