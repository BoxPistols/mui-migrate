// upgrade-checkの数え方の検査。見本はscripts/test/fixtures/upgrade/Sample.tsx
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { countUpgrade } from "../lib/upgrade-check.mjs";

const ts = createRequire(import.meta.url)("typescript");
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures", "upgrade");
const count = Object.fromEntries(countUpgrade(ts, DIR).rows.map((r) => [r.kind, r.count]));

test("namespace importの部品、式の中の文字、CSSのクラス名も数える", () => {
  // Extra.tsx: <Mui.Box mt>と<Typography color={"text.secondary"}>。color={"textSecondary"}は色になるので数えない
  assert.equal(count["System props（Box）"], 2);
  assert.equal(count["System props（Typography）"], 2);
  assert.equal(count["値が式で決まらないcolor（Typography。色の名前なら残り、それ以外はSystem props）"], 1);
  assert.equal(count["Gridのdirection（columnは消えた）"], 1); // rowは数えない
  assert.equal(count["値が式で決まらないGridのdirection（columnとcolumn-reverseなら書き換える）"], 1);
  assert.equal(count["消えたクラス名・styleOverridesのキー（containedPrimary）"], 2); // Sample.tsxとstyles.css
});

test("System propsを、部品自身のpropと色として受け付ける値を除いて数える", () => {
  assert.equal(count["System props（Stack）"], 1); // alignItems。directionはStack自身のprop
  assert.equal(count["System props（Link）"], undefined); // Linkのcolorはv9でも当たる
});

test("v9で消えたprops・アイコン・Gridの書き方・テーマのキーを数える", () => {
  for (const k of ["Dialog.PaperProps", "Dialog.disableEscapeKeyDown", "Divider.light", "TextField.InputProps", "Typography.paragraph"]) assert.equal(count[`消えたprops（${k}）`], 1, k);
  assert.equal(count["消えたアイコン（…Outline）"], 1);
  assert.equal(count["GridLegacyの書き方（item・xs〜xl）"], 2);
});

test("importの別名を元の部品の名前に引き直す", () => {
  assert.equal(count["要素の数（Typography）"], 5); // Sample.tsxのTypography as Tが2つと、Extra.tsxの3つ
});

test("srcのようにpackage.jsonの下のフォルダを渡しても、上の階層のpackage.jsonからMUIのバージョンを読む", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "mui-upgrade-"));
  fs.mkdirSync(path.join(root, "src/components"), { recursive: true });
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ dependencies: { "@mui/material": "7.1.1" } }));
  fs.writeFileSync(path.join(root, "src/components/A.tsx"), "import Box from '@mui/material/Box';\nexport const A = () => <Box mt={1} />;\n");
  assert.equal(countUpgrade(ts, path.join(root, "src")).muiVersion, "7.1.1");
  assert.equal(countUpgrade(ts, path.join(root, "src/components")).muiVersion, "7.1.1");
  assert.equal(countUpgrade(ts, root).muiVersion, "7.1.1");
});
