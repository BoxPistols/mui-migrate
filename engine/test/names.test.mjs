// 変換で作る styled の名前の検査。番号を使わず、役目と見た目の違いで呼び分け、短く保つ
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const engine = require("../engine.js")(require("typescript"));

const names = (body) => engine.analyze(`import Box from '@mui/material/Box';\nimport Typography from '@mui/material/Typography';\n${body}`, {}).sites.map((s) => s.defaultName);

test("中身が同じ定義は同じ名前、値だけ違う定義は大小で呼び分ける", () => {
  assert.deepEqual(names("export function TaskList() { return <><Box sx={{ p: 1 }} /><Box sx={{ p: 1 }} /><Box sx={{ p: 2 }} /></>; }"), ["TaskListContainer", "TaskListContainer", "TaskListWideContainer"]);
});

test("名前に番号を付けない", () => {
  const src = "export function TaskList() { return <>" + ["p: 1", "m: 1", "color: 'text.secondary'", "fontWeight: 700"].map((s) => `<Typography sx={{ ${s} }} />`).join("") + "</>; }";
  for (const n of names(src)) assert.doesNotMatch(n, /\d/);
});
