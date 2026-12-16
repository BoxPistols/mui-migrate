// 実際のリポジトリでの通しで見つけた、変換後に型の検査が通らなくなる3つの書き方
// 1. ファイル直下の定数をスプレッドしたsx: 書き写したあと、元の定数が使われないまま残る（noUnusedLocalsで誤り）
// 2. pxとprのように、展開すると同じプロパティになる指定: 定義に同じキーが2つ並ぶ（TS1117）
// 3. refを渡すBox: styled('div')にすると、React 18の型ではRefObject<T | null>を受け取らない（TS2322）
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const engine = require("../engine.js")(ts);

const convert = (src) => engine.migrate(src, { scope: "all", typescript: true, useVars: "fallback" });

const twoTitles = (decl, use) => `import Typography from '@mui/material/Typography';
${decl}
export function TaskList() {
  return (
    <>
      <Typography sx={{ ...${use}, mt: 1 }}>a</Typography>
      <Typography sx={{ ...${use}, mt: 2 }}>b</Typography>
    </>
  );
}
`;

test("スプレッドで使っていた定数は、書き写して参照が0になったら消す", () => {
  const out = convert(twoTitles("// 題の下の説明\nconst LEAD_SX = { fontSize: 14, mb: 2 } as const;", "LEAD_SX")).code;
  assert.doesNotMatch(out, /LEAD_SX/);
  assert.doesNotMatch(out, /題の下の説明/, "定数の上のコメントも一緒に消す");
  assert.match(out, /fontSize: 14/);
});

test("exportしている定数と、初期値に関数の呼び出しを含む定数は残す", () => {
  const exported = convert(twoTitles("export const LEAD_SX = { fontSize: 14 } as const;", "LEAD_SX")).code;
  assert.match(exported, /export const LEAD_SX/);
  const called = convert(twoTitles("const LEAD_SX = { fontSize: 14, color: pick('a') } as const;\nfunction pick(v: string) { return v; }", "LEAD_SX")).code;
  assert.match(called, /const LEAD_SX/);
});

test("ほかでも使っている定数と、元から使っていない定数は残す", () => {
  const src = twoTitles("const LEAD_SX = { fontSize: 14 } as const;\nconst UNUSED_SX = { fontSize: 12 } as const;\nexport const keys = Object.keys(LEAD_SX);", "LEAD_SX");
  const out = convert(src).code;
  assert.match(out, /const LEAD_SX/);
  assert.match(out, /const UNUSED_SX/);
});

test("展開すると同じになるプロパティは、定義に1つだけ書く", () => {
  const src = "import Box from '@mui/material/Box';\nexport function TaskList() {\n  return <Box sx={{ px: 0.5, pr: 6 }}>a</Box>;\n}\n";
  const out = convert(src).code;
  assert.equal(out.match(/paddingRight:/g).length, 1);
  assert.match(out, /paddingRight: theme\.spacing\(6\)/);
});

// 変換の前と後のコードを実際のMUIで描き、要素に当たるCSSの宣言の並びを比べる。MUIが無ければ飛ばす
const base = fileURLToPath(new URL("../../visual-test/", import.meta.url));
const installed = fs.existsSync(`${base}node_modules/@mui/material`);
const muiRequire = createRequire(`${base}package.json`);
function renderedCss(code) {
  const js = ts.transpileModule(code, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true, target: ts.ScriptTarget.ES2020 } }).outputText;
  const React = muiRequire("react");
  const mod = { exports: {} };
  new Function("require", "module", "exports", "React", js)(muiRequire, mod, mod.exports, React);
  const html = muiRequire("react-dom/server").renderToString(React.createElement(mod.exports.TaskList));
  const classes = html.match(/<div class="([^"]*)"/)[1].split(" ").filter((c) => c.startsWith("css-"));
  return classes.map((c) => [...html.matchAll(new RegExp(`\\.${c}\\{([^}]*)\\}`, "g"))].map((m) => m[1]).join("")).join("");
}

for (const sx of ["{ px: 0.5, pr: 6 }", "{ px: 1, p: 2, pr: 6 }", "{ pr: 6, px: 1 }", "{ mx: 1, ml: 3, m: 0, mr: 2 }"]) {
  test(`まとめた値が、sxで勝つ値と同じになる: ${sx}`, { skip: !installed && "visual-test/node_modulesがありません" }, () => {
    const src = `import Box from '@mui/material/Box';\nexport function TaskList() {\n  return <Box sx={${sx}}>a</Box>;\n}\n`;
    const out = convert(src);
    assert.equal(out.changed, true);
    const before = renderedCss(src);
    assert.match(before, /(padding|margin)/, "比べる宣言を取り出せている");
    assert.equal(renderedCss(out.code), before);
  });
}

test("TypeScriptのファイルでrefを渡す要素は、理由を出して残す", () => {
  const src = `import Box from '@mui/material/Box';
import { useRef } from 'react';
export function TaskList() {
  const listRef = useRef<HTMLDivElement | null>(null);
  return <Box ref={listRef} sx={{ p: 1 }}>a</Box>;
}
`;
  const site = engine.analyze(src, { typescript: true }).sites[0];
  assert.equal(site.status, "skip");
  assert.match(site.reasons.join(), /^refを渡しています/);
  assert.match(convert(src).code, /<Box ref=\{listRef\} sx=/);
});

test("JavaScriptのファイルでは、refを渡す要素もこれまでどおり移す", () => {
  const src = "import Box from '@mui/material/Box';\nimport { useRef } from 'react';\nexport function TaskList() {\n  const listRef = useRef(null);\n  return <Box ref={listRef} sx={{ p: 1 }}>a</Box>;\n}\n";
  assert.notEqual(engine.analyze(src, { typescript: false }).sites[0].status, "skip");
});
