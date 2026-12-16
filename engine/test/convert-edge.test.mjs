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

test("空行をはさんだ上のコメントは残し、すぐ上のコメントだけを定数と一緒に消す", () => {
  const decl = "// タスク一覧の部品\n\n// ---- 画面の部品 ----\n\n// 題の余白\nconst LEAD_SX = { mb: 2 } as const;\nconst KEEP = 1; // 前の行の注\n// 説明の余白\nconst NOTE_SX = { mt: 1 } as const;\nexport const keep = KEEP;";
  const src = twoTitles(decl, "LEAD_SX").replace("<Typography sx={{ ...LEAD_SX, mt: 2 }}>b</Typography>", "<Typography sx={{ ...NOTE_SX, mt: 2 }}>b</Typography>");
  const out = convert(src).code;
  assert.match(out, /\/\/ タスク一覧の部品\n\n\/\/ ---- 画面の部品 ----\n\nconst KEEP = 1; \/\/ 前の行の注\nexport const keep/);
  assert.doesNotMatch(out, /題の余白|説明の余白|LEAD_SX|NOTE_SX/);
});

test("消した定数だけが使っていた定数も、続けて消す", () => {
  const out = convert(twoTitles("const BASE_SX = { fontSize: 14 } as const;\nconst LEAD_SX = { ...BASE_SX, mb: 2 } as const;", "LEAD_SX")).code;
  assert.doesNotMatch(out, /BASE_SX|LEAD_SX/);
  assert.match(out, /fontSize: 14/);
});

test("展開できないスプレッドの前と後に同じキーがあるsxは、理由を出して残す", () => {
  // 移す側のスプレッド（theme.typographyの部品）をはさむ形
  const src = "import Box from '@mui/material/Box';\nexport function TaskList() {\n  return <Box sx={(theme) => ({ px: 0.5, ...theme.typography.h6, pr: 6 })}>a</Box>;\n}\n";
  const site = engine.analyze(src, { typescript: true }).sites[0];
  assert.equal(site.status, "skip");
  assert.match(site.reasons.join(), /paddingRight/);
});

const gutters = (sx) => `import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
const gutterTheme = createTheme({ mixins: { gutters: { paddingLeft: '40px', paddingRight: '40px' } } } as any);
export function TaskList() {
  return <ThemeProvider theme={gutterTheme}><Box sx={${sx}}>a</Box></ThemeProvider>;
}
`;
// mixinsの値は文字で書く。数で書くと、sxは余白の段（×8）として読み、styledはpxとして読むので、スプレッドの扱いとは別の差が出る
for (const sx of ["(theme: any) => ({ px: 0.5, ...theme.mixins.gutters, pr: 6 })", "(theme: any) => ({ px: 0.5, ...theme.mixins.gutters, mt: 6 })"]) {
  test(`paddingRightを持つmixinsをはさんでも、描いた結果が変わらない: ${sx}`, { skip: !installed && "visual-test/node_modulesがありません" }, () => {
    const src = gutters(sx);
    const before = renderedCss(src);
    assert.match(before, /padding/);
    assert.equal(renderedCss(convert(src).code), before);
  });
}

test("refで残した要素も、raw[]とkeyCountはrefの無いときと同じに集める", () => {
  const el = (ref) => `import Box from '@mui/material/Box';\nexport function TaskList({ r }: any) {\n  return <Box${ref} sx={{ width: '13px', color: '#123456' }} />;\n}\n`;
  const withRef = engine.analyze(el(" ref={r}"), { typescript: true }).sites[0];
  const without = engine.analyze(el(""), { typescript: true }).sites[0];
  assert.equal(withRef.status, "skip");
  assert.equal(without.raw.length, 2);
  for (const k of ["line", "endLine", "tag", "loopDepth", "keyCount", "raw"]) assert.deepEqual(withRef[k], without[k], k);
});

test("プロパティ名やJSXの属性名と同じ名前の、元から使っていない定数は残す", () => {
  const src = "import Box from '@mui/material/Box';\nconst px = 123;\nconst p = 4;\nexport function TaskList({ t }: any) {\n  return <Box sx={{ px: 1 }} p={t.p}>a</Box>;\n}\n";
  const out = convert(src).code;
  assert.match(out, /const px = 123;/);
  assert.match(out, /const p = 4;/);
});

test("省略記法で使っている定数は、参照として数えて残す", () => {
  const out = convert(twoTitles("const fontSize = 14;\nconst LEAD_SX = { fontSize: 13, mb: 2 } as const;\nexport const keep = { fontSize };", "LEAD_SX")).code;
  assert.match(out, /const fontSize = 14;/);
  assert.doesNotMatch(out, /LEAD_SX/);
});

test("評価の回数で値が変わる初期値（n++）の定数をスプレッドしたsxは、理由を出して残す", () => {
  const src = twoTitles("let n = 0;\nconst LEAD_SX = { opacity: n++ } as const;\nexport const after = n;", "LEAD_SX");
  const sites = engine.analyze(src, { typescript: true }).sites;
  assert.ok(sites.every((s) => s.status === "skip"));
  assert.match(sites[0].reasons.join(), /LEAD_SX/);
  assert.equal(convert(src).code, src);
});

// 呼び出しや.・[]の参照を含む定数は、mainと同じく書き写す。定数は消さない
const withHelpers = (init) => `import Box from '@mui/material/Box';
function pick(v: string) { return v; }
const fonts = { main: 'serif' } as const;
const S = ${init} as const;
export function TaskList() {
  return <Box sx={{ ...S, mt: 1 }}>a</Box>;
}
`;
// colorは、パレットの色名かを決められない値だとmainでも残すので、パレットと関係の無いfontFamilyで確かめる
for (const init of ["{ mb: 2, fontFamily: pick('serif') }", "{ mb: 2, fontFamily: fonts.main }", "{ mb: 2, fontFamily: fonts['main'] }"]) {
  test(`呼び出しや参照を含む定数も書き写し、定数は残す: ${init}`, () => {
    const out = convert(withHelpers(init)).code;
    assert.match(out, /marginBottom: theme\.spacing\(2\)/);
    assert.doesNotMatch(out, /\.\.\.S\b/);
    assert.match(out, /const S = /);
  });
  test(`呼び出しや参照を含む定数を書き写しても、描いた結果が変わらない: ${init}`, { skip: !installed && "visual-test/node_modulesがありません" }, () => {
    const src = withHelpers(init);
    const before = renderedCss(src);
    assert.match(before, /margin-bottom:16px/);
    assert.equal(renderedCss(convert(src).code), before);
  });
}

test("文字・数・真偽値・null・配列・constの参照とスプレッド・satisfiesだけの定数は消す", () => {
  const out = convert(twoTitles("const EDGE_SX = { mt: 1 } as const;\nconst BASE_SX = { ...EDGE_SX, fontFamily: 'serif', zIndex: -1, mx: [1, 2], fontStyle: null } satisfies object;\nconst LEAD_SX = { ...BASE_SX, mb: 2 } as const;", "LEAD_SX")).code;
  assert.doesNotMatch(out, /EDGE_SX|BASE_SX|LEAD_SX/);
  assert.match(out, /fontFamily: 'serif'/);
});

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

// 展開できないスプレッド。sxはスプレッドした値もsxの書き方として読む（mixinsのpaddingLeft: 40は余白の段で320px）。
// styledはCSSとして読む（40px）。中身が分からないものは残し、MUIの標準で余白の段の数を持たないものだけ移す
const spreadSrc = (sx, decl = "") => `import Box from '@mui/material/Box';
${decl}
export function TaskList() {
  return <Box sx={${sx}}>a</Box>;
}
`;
for (const [name, sx, decl] of [
  ["importした定数", "{ ...ROW_SX, mt: 1 }", "import { ROW_SX } from './styles';"],
  ["テーマのmixinsの独自の値", "(theme: any) => ({ ...theme.mixins.gutters, mt: 1 })", ""],
  ["テーマに足した値", "(theme: any) => ({ ...theme.custom.row })", ""],
]) {
  test(`展開できないスプレッドを含むsxは、理由を出して残す: ${name}`, () => {
    const src = spreadSrc(sx, decl);
    const site = engine.analyze(src, { typescript: true }).sites[0];
    assert.equal(site.status, "skip");
    assert.match(site.reasons.join(), /スプレッド/);
    assert.equal(convert(src).code, src);
  });
}

for (const sx of ["(theme) => ({ ...theme.typography.h6, mt: 1 })", "(t) => ({ ...t.mixins.toolbar, mt: 1 })"]) {
  test(`theme.typographyの部品とtheme.mixins.toolbarのスプレッドは移す: ${sx}`, () => {
    const out = convert(spreadSrc(sx));
    assert.equal(out.changed, true);
    assert.match(out.code, /\.\.\.theme\.(typography\.h6|mixins\.toolbar),/);
  });
  test(`theme.typographyの部品とtheme.mixins.toolbarを移しても、描いた結果が変わらない: ${sx}`, { skip: !installed && "visual-test/node_modulesがありません" }, () => {
    const src = spreadSrc(sx);
    const before = renderedCss(src);
    assert.match(before, /(font-size|min-height)/);
    assert.equal(renderedCss(convert(src).code), before);
  });
}

// 省略記法の{ mb }は、mb: mbと同じにsxの書き方として読む
for (const [name, sx, decl] of [
  ["sxに直接書く", "{ mb, mt: 1 }", "const mb = 2;"],
  ["定数の中に書く", "{ ...ROW_SX, mt: 1 }", "const mb = 2;\nconst ROW_SX = { mb } as const;"],
]) {
  test(`省略記法の値も、sxの書き方として読む: ${name}`, () => {
    const out = convert(spreadSrc(sx, decl)).code;
    assert.match(out, /marginBottom: theme\.spacing\(mb\)/);
    assert.doesNotMatch(out, /\bmb: mb\b/);
  });
  test(`省略記法の値を移しても、描いた結果が変わらない: ${name}`, { skip: !installed && "visual-test/node_modulesがありません" }, () => {
    const src = spreadSrc(sx, decl);
    const before = renderedCss(src);
    assert.match(before, /margin-bottom:16px/);
    assert.equal(renderedCss(convert(src).code), before);
  });
}

// theme.applyStyles('dark', { ... })のスプレッドは、中身をsxの書き方として変換してから移す
const darkSx = "(t) => ({ p: 1, bgcolor: 'grey.100', ...t.applyStyles('dark', { bgcolor: 'grey.900', mt: 2, color: '#fff' }) })";
test("applyStylesのスプレッドは、中身をsxの書き方として変換して移す", () => {
  const out = convert(spreadSrc(darkSx)).code;
  assert.match(out, /\.\.\.theme\.applyStyles\('dark', \{\n    backgroundColor: \(theme\.vars \|\| theme\)\.palette\.grey\[900\],\n    marginTop: theme\.spacing\(2\),\n    color: \(theme\.vars \|\| theme\)\.palette\.common\.white,\n  \}\),/);
});
test("applyStylesのスプレッドを移しても、描いた結果が変わらない（ライトとダーク）", { skip: !installed && "visual-test/node_modulesがありません" }, () => {
  for (const mode of ["light", "dark"]) {
    const src = spreadSrc(darkSx).replace("import Box from '@mui/material/Box';", `import Box from '@mui/material/Box';\nimport { ThemeProvider, createTheme } from '@mui/material/styles';\nconst modeTheme = createTheme({ palette: { mode: '${mode}' } });`).replace(/return <Box (.*)<\/Box>;/, "return <ThemeProvider theme={modeTheme}><Box $1</Box></ThemeProvider>;");
    const before = renderedCss(src);
    assert.match(before, /background-color/);
    const out = convert(src);
    assert.match(out.code, /theme\.applyStyles/);
    assert.equal(renderedCss(out.code), before, mode);
  }
});
test("applyStylesの中身が変換できない形なら、理由を出して残す", () => {
  const src = spreadSrc("(t: any) => ({ ...t.applyStyles('dark', t.custom.dark) })");
  assert.equal(engine.analyze(src, { typescript: true }).sites[0].status, "skip");
});

test("applyStylesの中でも、展開すると同じになるキーは1つにまとめる", () => {
  const out = convert(spreadSrc("(t) => ({ p: 1, ...t.applyStyles('dark', { px: 1, pr: 2 }) })")).code;
  const dark = out.slice(out.indexOf("applyStyles"));
  assert.equal(dark.match(/paddingRight:/g).length, 1);
  assert.match(dark, /paddingRight: theme\.spacing\(2\)/);
});

test("applyStylesの中のコメントも残す", () => {
  const sx = "(t) => ({\n    p: 1,\n    ...t.applyStyles('dark', {\n      // 夜は影が見えないので線で区切る\n      border: 1,\n      mt: 2, // 余白\n    }),\n  })";
  const out = convert(spreadSrc(sx)).code;
  assert.match(out, /\/\/ 夜は影が見えないので線で区切る\n\s+border: '1px solid',/);
  assert.match(out, /marginTop: theme\.spacing\(2\), \/\/ 余白/);
});
