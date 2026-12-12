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

test("元の名前にある数字は残し、変換する", () => {
  const sites = engine.analyze("import Grid2 from '@mui/material/Grid2';\nexport function TaskList() { return <><Grid2 sx={{ p: 1 }} /><Grid2 sx={{ p: 1, color: 'text.secondary' }} /></>; }", {}).sites;
  assert.deepEqual(sites.map((s) => [s.defaultName, s.status === "skip"]), [["TaskListGrid2", false], ["TaskListMutedGrid2", false]]);
});

test("部品の名前の末尾の、何を描くかを伝えない語は外す", () => {
  assert.deepEqual(names("export function TaskSummaryContent() { return <Typography variant=\"h6\" sx={{ mb: 1 }} />; }"), ["TaskSummaryHeading"]);
  // 1語だけなら残す
  assert.deepEqual(names("export function Content() { return <Typography sx={{ mb: 1 }} />; }"), ["ContentText"]);
});

test("項目の名前から、頭の名前にある語を除く", () => {
  assert.deepEqual(names("export function TaskGroupsShowcase({ taskGroups }) { return taskGroups.map((g) => <Box key={g.id} sx={{ p: 1 }} />); }"), ["TaskGroupsItemContainer"]);
  assert.deepEqual(names("export function TaskBoard({ taskCards }) { return taskCards.map((c) => <Box key={c.id} sx={{ p: 1 }} />); }"), ["TaskBoardCardContainer"]);
});

test("アイコンの書体の違いは名前に入れない", () => {
  assert.deepEqual(names("import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';\nexport function TaskList() { return <CheckCircleOutlineIcon sx={{ mr: 1 }} />; }"), ["TaskListCheckCircleIcon"]);
});

test("子の部品の名前で呼び分けるときも、アイコンの書体を入れない", () => {
  const src = "import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';\nexport function Panel() { return <><Box sx={{ p: 1 }} /><Box sx={{ display: 'block' }}><CheckCircleOutlinedIcon /></Box></>; }";
  assert.deepEqual(names(src), ["PanelContainer", "PanelCheckCircleIconContainer"]);
});

test("ファイルの直下の let を読む定義は、まとめない", () => {
  const n = names("let opacity = 0.5;\nconst first = <Box sx={{ opacity }} />;\nopacity = 1;\nconst second = <Box sx={{ opacity }} />;\nexport function A() { return <>{first}{second}</>; }");
  assert.notEqual(n[0], n[1]);
  // const なら値は変わらないので、まとめる
  const c = names("const opacity = 0.5;\nconst first = <Box sx={{ opacity }} />;\nconst second = <Box sx={{ opacity }} />;\nexport function A() { return <>{first}{second}</>; }");
  assert.equal(c[0], c[1]);
});

test("名前だけ同じで中身が違う定義は、片方を捨てない", () => {
  const src = "import Box from '@mui/material/Box';\nexport function Panel() { return <><Box sx={{ p: 1 }} /><Box sx={{ p: 2 }} /></>; }";
  const out = engine.apply(src, engine.analyze(src, {}).sites.map((site) => ({ site, name: "PanelContainer" })), {});
  assert.equal(out.code.match(/const PanelContainer\b/g).length, 2);
});
