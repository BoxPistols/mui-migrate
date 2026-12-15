// 変換の書き出しの形（issue #88）。Prettierの無いプロジェクトでも、元のファイルの書き方に近い形で残す
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const engine = require("../engine.js")(require("typescript"));

const convert = (src, opts = {}) => engine.migrate(src, { scope: "all", ...opts }).code;

test("sxがただ1つの属性だった複数行の要素は、外したあとに行だけの>を残さない", () => {
  const src = [
    "import Box from '@mui/material/Box';",
    "export function TaskList() {",
    "  return (",
    "    <Box",
    "      sx={{",
    "        p: 1,",
    "      }}",
    "    >",
    "      x",
    "    </Box>",
    "  );",
    "}",
    "",
  ].join("\n");
  const out = convert(src);
  assert.match(out, /\n {4}<TaskList\w+>\n {6}x\n/);
  assert.doesNotMatch(out, /^\s*>\s*$/m);
});

test("閉じた形の要素は、名前の後ろに空白1つと/>を置く", () => {
  const src = "import Box from '@mui/material/Box';\nexport function TaskList() {\n  return (\n    <Box\n      sx={{ p: 1 }}\n    />\n  );\n}\n";
  assert.match(convert(src), /\n {4}<TaskList\w+ \/>\n/);
});

test("ほかの属性が残る要素は、属性の並びをそのままにする", () => {
  const src = "import Box from '@mui/material/Box';\nexport function TaskList() {\n  return (\n    <Box\n      id=\"a\"\n      sx={{ p: 1 }}\n    >\n      x\n    </Box>\n  );\n}\n";
  assert.match(convert(src), /<TaskList\w+\n {6}id="a"\n {4}>/);
});

test("足す定義の字下げは、ファイルの字下げの幅に合わせる", () => {
  const four = "import Box from '@mui/material/Box';\nexport function TaskList({ items }) {\n    return items.map((i) => <Box key={i} sx={{ p: 1, '&:hover': { color: 'red' } }} />);\n}\n";
  const out = convert(four);
  assert.match(out, /\n {4}padding: theme\.spacing\(1\),\n/);
  assert.match(out, /\n {4}'&:hover': \{\n {8}color: 'red',\n {4}\},\n/);
  const tab = four.replace("    return", "\treturn");
  assert.match(convert(tab), /\n\tpadding: theme\.spacing\(1\),\n/);
});

test("字下げが2文字のファイルと、字下げの無いファイルは、これまでどおり2文字", () => {
  const two = "import Box from '@mui/material/Box';\nexport function TaskList({ items }) {\n  return items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n}\n";
  assert.match(convert(two), /\n {2}padding: theme\.spacing\(1\),\n/);
  const flat = "import Box from '@mui/material/Box';\nexport const TaskList = ({ items }) => items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n";
  assert.match(convert(flat), /\n {2}padding: theme\.spacing\(1\),\n/);
});

test("コメントの「 * 」の行は、字下げの幅に数えない", () => {
  const src = "import Box from '@mui/material/Box';\n/**\n * タスクの一覧\n */\nexport function TaskList({ items }) {\n    return items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n}\n";
  assert.match(convert(src), /\n {4}padding: theme\.spacing\(1\),\n/);
});

test("variantsも、ファイルの字下げの幅で書く", () => {
  const src = "import Box from '@mui/material/Box';\nexport function TaskList({ items }) {\n    return items.map((i) => <Box key={i.id} sx={{ p: 1, color: i.done ? 'text.secondary' : 'text.primary' }} />);\n}\n";
  const out = engine.migrate(src, { scope: "all", dynamicProps: true }).code;
  assert.match(out, /\n {4}variants: \[\n {8}\{\n {12}props: /);
});
