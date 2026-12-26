// 変換した後も、正しいTSXのままで、部品と関数の参照先が変わらないことを確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const engine = require("../engine.js")(ts);

const OPTS = { useVars: "fallback", typescript: true };
const migrate = (src, opts = {}) => engine.migrate(src, { ...OPTS, ...opts });
const loop = (head, tag = "Box", sx = "{ p: 1 }") => `${head}\nexport const TaskList = ({ items }) => items.map((i) => <${tag} key={i} sx={${sx}} />);\n`;
const TYPO = "import Typography from '@mui/material/Typography';\n";

// 変換した結果に構文の誤りが無く、もう一度かけても変わらない
function converted(src, opts) {
  const r = migrate(src, opts);
  assert.deepEqual(engine.checkSyntax(r.code), [], r.code);
  assert.equal(r.syntaxErrors, 0);
  assert.equal(migrate(r.code, opts).code, r.code, "2回目で差分が増えない");
  return r.code;
}

test("唯一の指定を外すとき、末尾のカンマも外してsxごと取り除く", () => {
  const out = converted(`${TYPO}export const A = () => <Typography sx={{ typography: "body2", }} />;\n`);
  assert.equal(out, `${TYPO}export const A = () => <Typography variant="body2" component="p" />;\n`);
  const lines = converted(`${TYPO}export const A = () => (\n  <Typography\n    sx={{\n      typography: "body2",\n    }}\n  />\n);\n`);
  assert.doesNotMatch(lines, /sx=/);
});

test("ほかの指定は、カンマの有無と順番によらず残る", () => {
  for (const [sx, want] of [
    ['{ typography: "body2", mt: 1 }', "{ mt: 1 }"],
    ['{ mt: 1, typography: "body2" }', "{ mt: 1 }"],
    ['{ mt: 1, typography: "body2", }', "{ mt: 1, }"],
    ['{ mt: 1, typography: "body2", mb: 2, }', "{ mt: 1, mb: 2, }"],
  ]) {
    const out = converted(`${TYPO}export const A = () => <Typography sx={${sx}} />;\n`);
    assert.ok(out.includes(`sx={${want}}`), `${sx} → ${out}`);
  }
});

test("外す指定のまわりのコメントを残す", () => {
  const bodies = [
    '{ typography: "body2", // 小さめ\n }',
    '{ typography: "body2" /* 小さめ */, }',
    '{ /* 小さめ */ typography: "body2", }',
    '{ mt: 1, // 小さめ\n typography: "body2" }',
    '{\n  mt: 1, // 小さめ\n  typography: "body2",\n}',
    '{ typography: "body2", // 小さめ\n mt: 1 }',
    '{ typography: "body2" /* 小さめ */, mt: 1 }',
    '{ mt: 1, /* 小さめ */ typography: "body2", mb: 2 }',
  ];
  for (const sx of bodies) {
    const out = converted(`${TYPO}export const A = () => <Typography sx={${sx}} />;\n`);
    assert.match(out, /小さめ/, sx);
    assert.doesNotMatch(out, /typography:/, sx);
    if (/mt/.test(sx)) assert.match(out, /mt: 1/, sx);
    else assert.doesNotMatch(out, /sx=/, "指定が無くなったsxは残さない");
  }
});

test("ループの外だけを直したときも、構文の誤りの数を返す", () => {
  const r = migrate(`${TYPO}export const A = () => <Typography sx={{ typography: "body2" }} />;\nconst broken = ;\n`);
  assert.equal(r.changed, true);
  assert.ok(r.syntaxErrors > 0);
});

test("別名でBoxと呼んでいるほかの部品を、divに置き換えない", () => {
  for (const head of ['import { Paper as Box } from "@mui/material";', 'import Box from "@mui/material/Paper";']) {
    const out = converted(loop(head));
    assert.doesNotMatch(out, /styled\('div'\)/);
    assert.match(out, /styled\(Box\)/);
    assert.ok(out.includes(head), "importが残る");
  }
});

test("MUIのBoxは、これまでどおりdivにする", () => {
  for (const head of ['import { Box } from "@mui/material";', 'import Box from "@mui/material/Box";', 'import { Box } from "@mui/system";']) {
    assert.match(converted(loop(head)), /styled\('div'\)/, head);
  }
});

test("どこから来たか分からないBoxは、divにせずに元の部品のまま包む", () => {
  assert.match(migrate(loop("")).code, /styled\(Box\)/);
});

test("関数の引数や分割代入がimportを隠すときは、変換しない", () => {
  const imp = 'import { Box } from "@mui/material";\n';
  for (const src of [
    `${imp}export const A = ({ items, Box }) => items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n`,
    `${imp}export const A = (items) => items.map((Box) => <Box sx={{ p: 1 }} />);\n`,
    `${imp}export function A({ items, on }) { if (on) { var Box = "p"; } return items.map((i) => <Box key={i} sx={{ p: 1 }} />); }\n`,
    `const { Box } = ui;\nexport const A = ({ items }) => items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n`,
  ]) {
    const r = migrate(src);
    assert.equal(r.code, src);
    assert.ok(r.skipped[0].reasons.length, "残した理由を返す");
  }
});

test("自作のTypographyとローカルのTypographyに、variantとcomponentを足さない", () => {
  const use = 'export const A = () => <Typography sx={{ typography: "body2", mt: 1 }} />;\n';
  for (const head of [
    'import Typography from "./Typography";\n',
    'import { Typography } from "../ui";\n',
    'import { Paper as Typography } from "@mui/material";\n',
    'import { Typography } from "@mui/joy";\n',
    "const Typography = (props) => <p {...props} />;\n",
    "",
  ]) assert.equal(migrate(head + use).code, head + use, head);
  const shadowed = `${TYPO}export const A = ({ Typography }) => <Typography sx={{ typography: "body2" }} />;\n`;
  assert.equal(migrate(shadowed).code, shadowed);
});

test("MUIのTypographyは、名前つきのimportでもvariantに移す", () => {
  assert.match(converted('import { Typography } from "@mui/material";\nexport const A = () => <Typography sx={{ typography: "body2" }} />;\n'), /variant="body2"/);
});

test("styledという名前がほかの値のときは、別名でimportする", () => {
  const box = 'import { Paper } from "@mui/material";\n';
  for (const decl of ["const styled = 1;", 'import styled from "styled-components";', "function styled() {}", "const { styled } = kit;", 'import { styled } from "./kit";', 'import type { styled } from "@mui/material/styles";']) {
    for (const placement of ["bottom", "afterImports"]) {
      const out = converted(loop(box + decl, "Paper"), { placement });
      assert.match(out, /import \{ styled as muiStyled \} from '@mui\/material\/styles'/, decl);
      assert.match(out, /= muiStyled\(Paper\)/, decl);
      assert.ok(out.includes(decl), decl);
    }
  }
});

test("MUIのstyledが別名でも既にあれば、それを使う", () => {
  const kept = converted(loop('import { Paper } from "@mui/material";\nimport { styled } from "@mui/material/styles";', "Paper"));
  assert.equal(kept.match(/import \{ styled \}/g).length, 1);
  const alias = converted(loop('import { Paper, styled as s } from "@mui/material";\nconst styled = 1;', "Paper"));
  assert.match(alias, /= s\(Paper\)/);
  assert.doesNotMatch(alias, /material\/styles/);
});

test("別名の候補も使われていれば、ぶつからない名前にする", () => {
  const out = converted(loop('import { Paper } from "@mui/material";\nconst styled = 1;\nconst muiStyled = 2;', "Paper"));
  assert.match(out, /styled as muiStyled2/);
  assert.match(out, /= muiStyled2\(Paper\)/);
});

test("AIの提案の定義も、別名のstyledで書く", () => {
  const src = loop('import { Paper } from "@mui/material";\nconst styled = 1;', "Paper");
  const site = engine.analyze(src, OPTS).sites[0];
  const out = engine.apply(src, [], OPTS, [{ site, name: "TaskRow", definition: "const TaskRow = styled(Paper)({ padding: 8 });", opening: "<TaskRow key={i} />" }]).code;
  assert.match(out, /const TaskRow = muiStyled\(Paper\)/);
});

test("ファイルの直下の定数と同じ名前の引数を、定数として移さない", () => {
  const src = `import { Paper } from "@mui/material";\nconst size = "10px";\nexport const A = ({ sizes }) => sizes.map((size) => <Paper key={size} sx={{ fontSize: size }} />);\n`;
  assert.equal(migrate(src).code, src);
});

test("ループの外のsxに変数を使った計算したキーがあっても止まらず、ほかの指定を直す", () => {
  const src = `import Typography from "@mui/material/Typography";
import { dividerClasses } from "@mui/material/Divider";
const cls = "x";
export const A = ({ on }) => <Typography sx={{ [\`& .\${dividerClasses.root}\`]: { mx: 1 }, [on]: "a", [cls]: { mt: 1 }, typography: "body2" }} />;
`;
  const out = converted(src);
  assert.match(out, /variant="body2"/);
  assert.ok(out.includes("[`& .${dividerClasses.root}`]: { mx: 1 }, [on]: \"a\", [cls]: { mt: 1 }"), out);
});

test("themeという名前でも、MUIのテーマと確かめられない値は、理由を出して残す", () => {
  const box = "import Box from '@mui/material/Box';\n";
  for (const src of [
    `${box}export const A = ({ themes }) => themes.map((theme) => <Box key={theme.id} sx={{ color: theme.color }} />);\n`,
    `${box}export const A = ({ items, theme }) => items.map((i) => <Box key={i} sx={{ color: theme.accent }} />);\n`,
    `${box}const theme = { accent: 'red', palette: { mode: 'dark' } };\nexport const A = ({ items }) => items.map((i) => <Box key={i} sx={{ color: theme.palette.mode === 'dark' ? 'red' : 'blue' }} />);\n`,
    `${box}import { theme } from './brand';\nexport const A = ({ items }) => items.map((i) => <Box key={i} sx={{ color: theme.accent }} />);\n`,
  ]) {
    for (const dynamicProps of [false, true]) {
      const r = migrate(src, { dynamicProps });
      assert.equal(r.code, src);
      assert.match(JSON.stringify(engine.analyze(src, { ...OPTS, dynamicProps }).sites), /変数 theme を参照しています/);
    }
  }
});

test("useTheme()の値と、sxの関数の引数は、これまでどおりテーマとして移す", () => {
  const box = "import Box from '@mui/material/Box';\nimport { useTheme } from '@mui/material/styles';\n";
  for (const src of [
    `${box}export const A = ({ items }) => { const theme = useTheme(); return items.map((i) => <Box key={i} sx={{ color: theme.palette.primary.main }} />); };\n`,
    `${box}export const A = ({ items }) => { const theme = useTheme<Theme>(); return items.map((i) => <Box key={i} sx={{ color: theme.palette.primary.main }} />); };\n`,
    `${box}export const A = ({ items }) => items.map((i) => <Box key={i} sx={(theme) => ({ color: theme.palette.primary.main })} />);\n`,
    `${box}export const A = ({ items }) => items.map((i) => <Box key={i} sx={{ color: (theme) => theme.palette.primary.main }} />);\n`,
  ]) assert.match(converted(src), /styled\('div'\)\(\(\{ theme \}\) => \(\{\n  color: theme\.palette\.primary\.main/);
});

test("@mui/materialを使うファイルでは、既定のテーマの違う@mui/systemのstyledを使い回さない", () => {
  const loop = "export const A = ({ items }) => items.map((i) => <Paper key={i} sx={{ fontWeight: 'fontWeightBold' }} />);\n";
  const paper = "import Paper from '@mui/material/Paper';\n";
  assert.match(converted(`${paper}import { styled as s } from '@mui/system';\nexport const X = s('p')({});\n${loop}`), /import \{ styled \} from '@mui\/material\/styles';[^]*= styled\(Paper\)/);
  assert.match(converted(`${paper}import { styled } from '@mui/system';\nexport const X = styled('p')({});\n${loop}`), /styled as muiStyled \} from '@mui\/material\/styles';[^]*= muiStyled\(Paper\)/);
});

test("関係の無い分割代入があっても、後ろで宣言したstyledの部品を変換する", () => {
  const out = converted("import { styled } from '@mui/material/styles';\nconst { x } = settings;\nconst Row = styled('div')({});\nexport const A = ({ items }) => items.map((i) => <Row key={i} sx={{ mt: 1 }} />);\n");
  assert.match(out, /styled\(Row\)/);
});

test("AIの定義の内側のstyledも、ファイルで使う名前に替える", () => {
  const src = "import { styled as s } from '@mui/material/styles';\nimport Paper from '@mui/material/Paper';\nexport const X = s('p')({});\nexport const A = ({ style }) => <Paper sx={style} />;\n";
  const site = engine.analyze(src, OPTS).sites[0];
  const r = engine.apply(src, [], { ...OPTS }, [{ site, name: "TaskRow", definition: "const TaskRow = styled(styled(Paper)({ margin: 0 }))({ padding: 8 });", opening: "<TaskRow />" }]);
  assert.match(r.code, /const TaskRow = s\(s\(Paper\)\(\{ margin: 0 \}\)\)/);
  const definition = "const TaskRow = styled(Paper)<{ styled: boolean }>(({ styled: active }) => ({ opacity: active ? 1 : 0.5 }));";
  const props = engine.apply(src, [], { ...OPTS }, [{ site, name: "TaskRow", definition, opening: "<TaskRow styled />" }]);
  assert.ok(props.code.includes(definition.replace("styled(Paper)", "s(Paper)")), props.code);
});
