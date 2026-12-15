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

test("@mui/material/stylesからのimportが既にあれば、styledを同じ行に足し、行を増やさない", () => {
  const body = "\nexport const List = ({ items }) => items.map((i) => <Box key={i} sx={{ display: 'flex', gap: 2 }} />);\n";
  const count = (code) => code.match(/from '@mui\/material\/styles'/g).length;
  for (const placement of ["bottom", "afterImports"]) {
    // 値のimportがある: その波かっこへ足す
    const a = engine.migrate(`import Box from '@mui/material/Box';\nimport { alpha, useTheme } from '@mui/material/styles';\nimport type { SxProps } from '@mui/material/styles';${body}`, { placement });
    assert.match(a.code, /import \{ alpha, useTheme, styled \} from '@mui\/material\/styles';/, placement);
    assert.equal(count(a.code), 2, placement);
    // 型だけのimportしか無い: 型のimportには足さず、行を足す
    const b = engine.migrate(`import Box from '@mui/material/Box';\nimport type { SxProps } from '@mui/material/styles';${body}`, { placement });
    assert.match(b.code, /import type \{ SxProps \} from '@mui\/material\/styles';/, placement);
    assert.match(b.code, /import \{ styled \} from '@mui\/material\/styles';/, placement);
    // styledが既にある: 何も足さない
    const c = engine.migrate(`import Box from '@mui/material/Box';\nimport { styled } from '@mui/material/styles';${body}`, { placement });
    assert.equal(count(c.code), 1, placement);
    assert.doesNotMatch(c.code, /styled, styled/, placement);
  }
});
