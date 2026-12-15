// similar --proposeの案の作り方の検査（importの扱い、名前の付け替え、変換できない組）
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { proposeShared, refOf } from "../lib/similar.mjs";

const require = createRequire(import.meta.url);
const engine = require("../../engine/engine.js")(require("typescript"));
const group = (element, style, source, file = "/p/src/A.tsx") => ({ element, how: "sx", style, source, places: [{ file, line: 1 }] });

test("同じ名前でも別の場所の部品は別のものとして扱い、MUIのdefaultとnamedのimportは同じものとして扱う", () => {
  assert.equal(refOf("/p/src/A.tsx", { from: "@mui/material/Button", imported: "default" }), refOf("/p/src/B.tsx", { from: "@mui/material", imported: "Button" }));
  assert.notEqual(refOf("/p/src/A.tsx", { from: "@mui/material", imported: "Button" }), refOf("/p/src/B.tsx", { from: "@acme/design", imported: "Button" }));
  // 相対の場所は、ファイルの場所から解いて比べる
  assert.equal(refOf("/p/src/a/A.tsx", { from: "../ui/Box", imported: "Box" }), refOf("/p/src/b/B.tsx", { from: "../ui/Box", imported: "Box" }));
  assert.notEqual(refOf("/p/src/a/A.tsx", { from: "./Box", imported: "Box" }), refOf("/p/src/b/B.tsx", { from: "./Box", imported: "Box" }));
});

test("自作のBoxは、HTMLの要素の変換に使うMUIのBoxと名前を分ける", () => {
  const r = proposeShared(engine, [
    group("li", '{ display: "flex", gap: 1 }', null),
    group("Box", "{ m: 1, p: 2 }", { from: "../ui/Box", imported: "Box" }),
  ], { styledTargets: ["Box"] });
  assert.match(r.code, /import \{ Box as UiBox \} from "\.\.\/ui\/Box";/);
  assert.match(r.code, /styled\(UiBox\)/);
  assert.doesNotMatch(r.code, /import Box from "@mui\/material\/Box"/); // HTMLの要素はstyled('li')になり、MUIのBoxは使わない
});

test("MUI以外の部品の組は、設定のstyledTargetsに名前が無ければ案にしない", () => {
  const groups = [group("Box", "{ m: 1, p: 2 }", { from: "../ui/Box", imported: "Box" })];
  const r = proposeShared(engine, groups);
  assert.deepEqual([r.code, r.items, r.skipped.length], ["", [], 1]);
});

test("名前を変えるのは定義だけで、CSSの値の文字は変えない。$で始まる名前も扱える", () => {
  const r = proposeShared(engine, [group("$Typo", "{ fontFamily: \"SharedText\", fontSize: 12 }", { from: "@mui/material/Typography", imported: "default" })]);
  assert.match(r.code, /fontFamily: 'SharedText'/);
  assert.match(r.code, /^import \$Typo from "@mui\/material\/Typography";/m);
});

test("変換できる組が無ければ、コードを出さない", () => {
  const r = proposeShared(engine, [group("Box", "{ m: 1, p: { mobile: 2 } }", { from: "@mui/material", imported: "Box" })]);
  assert.deepEqual([r.code, r.items], ["", []]);
});
