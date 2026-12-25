// ESLint のルールを RuleTester で確かめる。実行: node --test eslint-plugin/test/
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ESLint, Linter, RuleTester } from "eslint";
import tsParser from "@typescript-eslint/parser";
import plugin from "../index.js";

const tester = new RuleTester({
  languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
});

const LOOP_BEFORE = `import { Box } from '@mui/material';
const A = () => items.map((i) => <Box key={i} sx={{ p: 1 }} />);
`;
const LOOP_AFTER = `import { styled } from '@mui/material/styles';
const A = () => items.map((i) => <AItemContainer key={i} />);

const AItemContainer = styled('div')(({ theme }) => ({
  padding: theme.spacing(1),
}));
`;

test("no-loop-sx", () => {
  tester.run("no-loop-sx", plugin.rules["no-loop-sx"], {
    valid: [
      "const A = () => <Box sx={{ p: 1 }} />;",
      "const A = () => items.map((i) => <Row key={i} />);",
      "const A = () => items.filter((i) => i).map((i) => <Row key={i} />);",
    ],
    invalid: [
      { code: LOOP_BEFORE, output: LOOP_AFTER, errors: [{ messageId: "loopSx" }] },
      {
        code: "import { Box } from '@mui/material';\nconst A = () => items.flatMap(function (i) { return <Box key={i} sx={{ p: 1 }} />; });",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.flatMap(function (i) { return <AItemContainer key={i} />; });\n\nconst AItemContainer = styled('div')(({ theme }) => ({\n  padding: theme.spacing(1),\n}));\n",
        errors: [{ messageId: "loopSx" }],
      },
      // 1つのファイルに複数あっても、1回の修正でまとめて直す
      {
        code: "import { Box } from '@mui/material';\nconst A = () => items.map((i) => <Box key={i} sx={{ p: 1 }}><Typography sx={{ mt: 2 }}>{i}</Typography></Box>);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <AItemContainer key={i}><AItemText>{i}</AItemText></AItemContainer>);\n\nconst AItemContainer = styled('div')(({ theme }) => ({\n  padding: theme.spacing(1),\n}));\n\nconst AItemText = styled(Typography)(({ theme }) => ({\n  marginTop: theme.spacing(2),\n}));\n",
        errors: [{ messageId: "loopSx" }, { messageId: "loopSx" }],
      },
      // 中身が同じ定義は1つにまとめる
      {
        code: "const A = () => items.map((i) => <li key={i}><IconButton sx={{ mr: 1 }} /><IconButton sx={{ mr: 1 }} /><IconButton sx={{ mr: 2 }} /></li>);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <li key={i}><AItemIconButton /><AItemIconButton /><AItemWideIconButton /></li>);\n\nconst AItemIconButton = styled(IconButton)(({ theme }) => ({\n  marginRight: theme.spacing(1),\n}));\n\nconst AItemWideIconButton = styled(IconButton)(({ theme }) => ({\n  marginRight: theme.spacing(2),\n}));\n",
        errors: [{ messageId: "loopSx" }, { messageId: "loopSx" }, { messageId: "loopSx" }],
      },
      // 繰り返しの変数を参照する sx は機械的には直せないので、検知だけ
      { code: "import { Box } from '@mui/material';\nconst A = () => items.map((i) => <Box key={i} sx={{ width: i.width }} />);", output: null, errors: [{ messageId: "loopSx" }] },
      // dynamicProps: true は、条件で切り替わる値を props と variants に、文字列の値を CSS 変数に移す
      {
        code: "const A = () => items.map((i) => <Chip key={i.id} sx={{ opacity: i.done ? 0.5 : 1 }} />);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <AItemChip key={i.id} done={Boolean(i.done)} />);\n\nconst AItemChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'done' && prop !== 'sx' && prop !== 'as' })({\n  opacity: 1,\n  variants: [\n    {\n      props: { done: true },\n      style: {\n        opacity: 0.5,\n      },\n    },\n  ],\n});\n",
        options: [{ dynamicProps: true }],
        errors: [{ messageId: "loopSx" }],
      },
      {
        code: "import { Box } from '@mui/material';\nconst A = () => items.map((i) => <Box key={i.id} sx={{ width: `${i.progress}%` }} />);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <AItemContainer key={i.id} style={{ '--AItemContainer-width': `${i.progress}%` } as React.CSSProperties} />);\n\nconst AItemContainer = styled('div')({\n  width: 'var(--AItemContainer-width)',\n});\n",
        options: [{ dynamicProps: true }],
        filename: "A.tsx",
        errors: [{ messageId: "loopSx" }],
      },
      // dynamicProps: true でも、数値かもしれない値は直さない
      { code: "import { Box } from '@mui/material';\nconst A = () => items.map((i) => <Box key={i} sx={{ width: i.width }} />);", output: null, options: [{ dynamicProps: true }], errors: [{ messageId: "loopSx" }] },
      // 指定が無ければ、条件で切り替わる値も検知だけ
      { code: "const A = () => items.map((i) => <Chip key={i.id} sx={{ opacity: i.done ? 0.5 : 1 }} />);", output: null, errors: [{ messageId: "loopSx" }] },
      // fix: "off" は検知だけ
      { code: LOOP_BEFORE, output: null, options: [{ fix: "off" }], errors: [{ messageId: "loopSx" }] },
      // fix: "suggest" は --fix では直さず、エディタの候補にだけ出す
      {
        code: LOOP_BEFORE,
        output: null,
        options: [{ fix: "suggest" }],
        errors: [{ messageId: "loopSx", suggestions: [{ messageId: "convertFile", output: LOOP_AFTER }] }],
      },
      // useVars: true は theme.vars.palette（CSS 変数のテーマと型の設定がある前提の書き方）
      {
        code: "const A = () => items.map((i) => <Chip key={i} sx={{ color: 'text.secondary' }} />);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <AItemChip key={i} />);\n\nconst AItemChip = styled(Chip)(({ theme }) => ({\n  color: theme.vars.palette.text.secondary,\n}));\n",
        options: [{ useVars: true }],
        errors: [{ messageId: "loopSx" }],
      },
      // component を持つ要素は、元の部品の型を付ける（付けないと component が型の誤りになる）
      {
        code: "const A = () => items.map((i) => <Typography key={i} component='span' sx={{ fontWeight: 700 }}>{i}</Typography>);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <AItemText key={i} component='span'>{i}</AItemText>);\n\nconst AItemText = styled(Typography)({\n  fontWeight: 700,\n}) as typeof Typography;\n",
        filename: "A.tsx",
        errors: [{ messageId: "loopSx" }],
      },
      // .jsx には型の指定を書かない
      {
        code: "const A = () => items.map((i) => <Typography key={i} component='span' sx={{ fontWeight: 700 }}>{i}</Typography>);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <AItemText key={i} component='span'>{i}</AItemText>);\n\nconst AItemText = styled(Typography)({\n  fontWeight: 700,\n});\n",
        filename: "A.jsx",
        errors: [{ messageId: "loopSx" }],
      },
      // sx の中でだけ使っていた useTheme は、変換のあと使われなくなるので外す
      {
        code: "import { Chip, useTheme } from '@mui/material';\nconst A = () => {\n  const theme = useTheme();\n  return items.map((i) => <Chip key={i} sx={{ color: theme.palette.mode === 'dark' ? '#eee' : 'text.primary' }} />);\n};\n",
        output: "import { Chip } from '@mui/material';\nimport { styled } from '@mui/material/styles';\nconst A = () => {\n  return items.map((i) => <AItemChip key={i} />);\n};\n\nconst AItemChip = styled(Chip)(({ theme }) => ({\n  color: (theme.vars || theme).palette.text.primary,\n  ...theme.applyStyles('dark', { color: '#eee' }),\n}));\n",
        errors: [{ messageId: "loopSx" }],
      },
      // ほかでも theme を使っていれば残す
      {
        code: "import { Chip, useTheme } from '@mui/material';\nconst A = () => {\n  const theme = useTheme();\n  return items.map((i) => <Chip key={i} title={theme.palette.mode} sx={{ color: theme.palette.text.primary }} />);\n};\n",
        output: "import { Chip, useTheme } from '@mui/material';\nimport { styled } from '@mui/material/styles';\nconst A = () => {\n  const theme = useTheme();\n  return items.map((i) => <AItemChip key={i} title={theme.palette.mode} />);\n};\n\nconst AItemChip = styled(Chip)(({ theme }) => ({\n  color: theme.palette.text.primary,\n}));\n",
        errors: [{ messageId: "loopSx" }],
      },
      // tokens に書いた対応は、styled の中でもテーマの値になる
      {
        code: "const A = () => items.map((i) => <Chip key={i} sx={{ color: '#1976D2', mt: '16px' }} />);",
        output: "import { styled } from '@mui/material/styles';\nconst A = () => items.map((i) => <AItemChip key={i} />);\n\nconst AItemChip = styled(Chip)(({ theme }) => ({\n  color: (theme.vars || theme).palette.primary.main,\n  marginTop: theme.spacing(2),\n}));\n",
        options: [{ tokens: { colors: { "#1976d2": "primary.main" }, spacingUnit: 8 } }],
        errors: [{ messageId: "loopSx" }],
      },
    ],
  });
});

test("no-raw-sx-values", () => {
  const tokens = { colors: { "#1976d2": "primary.main", "#DDD": "divider", "rgba(0, 0, 0, 0.6)": "text.secondary" }, spacingUnit: 8 };
  tester.run("no-raw-sx-values", plugin.rules["no-raw-sx-values"], {
    valid: [
      "const A = () => <Box sx={{ color: 'text.primary', p: 2, mt: 'auto' }} />;",
      "const A = () => <Box sx={{ '&:hover': { bgcolor: 'action.hover' } }} />;",
    ],
    invalid: [
      // 置き換え先が決まらない値は検知だけ
      { code: "const A = () => <Box sx={{ color: '#333' }} />;", output: null, errors: [{ messageId: "rawColor" }] },
      { code: "const A = () => <Box sx={{ '&:hover': { bgcolor: 'rgba(0,0,0,.1)' } }} />;", output: null, errors: [{ messageId: "rawColor" }] },
      { code: "const A = () => <Box sx={{ mt: '13px' }} />;", output: null, errors: [{ messageId: "rawLength" }] },
      { code: "const A = () => <Box sx={[{ mt: '1rem' }, active && { p: 1 }]} />;", output: null, errors: [{ messageId: "rawLength" }] },
      // #fff / #000 は、テーマで palette.common を変えていると common.white / common.black と違う色になるので、既定では直さない
      { code: "const A = () => <Box sx={(t) => ({ color: '#fff' })} />;", output: null, errors: [{ messageId: "rawColor" }] },
      // tokens.common: true で直す
      { code: "const A = () => <Box sx={(t) => ({ color: '#fff' })} />;", output: "const A = () => <Box sx={(t) => ({ color: 'common.white' })} />;", options: [{ tokens: { common: true } }], errors: [{ messageId: "rawColor" }] },
      { code: 'const A = () => <Box sx={{ bgcolor: "#000000" }} />;', output: 'const A = () => <Box sx={{ bgcolor: "common.black" }} />;', options: [{ tokens: { common: true } }], errors: [{ messageId: "rawColor" }] },
      { code: "const A = () => <Box sx={{ color: '#fff' }} />;", output: null, options: [{ fix: false, tokens: { common: true } }], errors: [{ messageId: "rawColor" }] },
      // tokens に書いた対応を使う。色は大文字小文字・3桁と6桁・空白の違いを同じ値として扱う
      {
        code: "const A = () => <Box sx={{ color: '#1976D2', borderColor: '#dddddd', '&:hover': { color: 'rgba(0,0,0,0.6)' } }} />;",
        output: "const A = () => <Box sx={{ color: 'primary.main', borderColor: 'divider', '&:hover': { color: 'text.secondary' } }} />;",
        options: [{ tokens }],
        errors: [{ messageId: "rawColor" }, { messageId: "rawColor" }, { messageId: "rawColor" }],
      },
      // 長さは余白のキーだけ、0.5 刻みに収まる値だけを直す
      {
        code: "const A = () => <Box sx={{ mt: '16px', px: '4px', gap: '-8px', mb: '13px', width: '16px', fontSize: '16px' }} />;",
        output: "const A = () => <Box sx={{ mt: 2, px: 0.5, gap: -1, mb: '13px', width: '16px', fontSize: '16px' }} />;",
        options: [{ tokens }],
        errors: Array(6).fill({ messageId: "rawLength" }),
      },
      // 色のキーでない場所の色（border の中など）は置き換えない
      { code: "const A = () => <Box sx={{ border: '1px solid #1976d2' }} />;", output: null, options: [{ tokens }], errors: [{ messageId: "rawColor" }] },
    ],
  });
});

// eslint --fix と同じ経路（ESLint クラス）で、2つのルールの修正が1回の実行で両方当たることを確かめる。
// tokens は .claude/mui-migrate/config.json（CLI と Hook が読む設定）から読む
test("eslint --fix で、styled への変換と値の置き換えが1回で終わる", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-eslint-"));
  try {
    fs.mkdirSync(path.join(dir, ".claude", "mui-migrate"), { recursive: true });
    fs.writeFileSync(path.join(dir, ".claude", "mui-migrate", "config.json"), JSON.stringify({ tokens: { common: true, colors: { "#1976d2": "primary.main" }, spacingUnit: 8 } }));
    const file = path.join(dir, "TaskList.tsx");
    fs.writeFileSync(file, [
      "import { Box, Typography } from '@mui/material';",
      "export const TaskList = ({ tasks }: { tasks: string[] }) => (",
      "  <Box sx={{ bgcolor: '#fff', p: '16px' }}>",
      "    <Typography sx={{ color: '#1976d2' }}>Tasks</Typography>",
      "    {tasks.map((t) => (",
      "      <Box key={t} sx={{ py: 1, color: '#1976d2' }}>{t}</Box>",
      "    ))}",
      "  </Box>",
      ");",
      "",
    ].join("\n"));
    const eslint = new ESLint({
      cwd: dir,
      fix: true,
      overrideConfigFile: true,
      overrideConfig: [{ files: ["**/*.tsx"], languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } }, ...plugin.configs.recommended }],
    });
    const [result] = await eslint.lintFiles([file]);
    assert.equal(result.messages.length, 0, JSON.stringify(result.messages));
    assert.equal(result.output, [
      "import { Box, Typography } from '@mui/material';",
      "import { styled } from '@mui/material/styles';",
      "export const TaskList = ({ tasks }: { tasks: string[] }) => (",
      "  <Box sx={{ bgcolor: 'common.white', p: 2 }}>",
      "    <Typography sx={{ color: 'primary.main' }}>Tasks</Typography>",
      "    {tasks.map((t) => (",
      "      <TaskListItemContainer key={t}>{t}</TaskListItemContainer>",
      "    ))}",
      "  </Box>",
      ");",
      "",
      "const TaskListItemContainer = styled('div')(({ theme }) => ({",
      "  paddingTop: theme.spacing(1),",
      "  paddingBottom: theme.spacing(1),",
      "  color: (theme.vars || theme).palette.primary.main,",
      "}));",
      "",
    ].join("\n"));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// 配布の tarball に engine が入ることを確かめる（入らないと、導入した先で自動修正が黙って効かなくなる）
test("tarball に engine.cjs を含める指定がある", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "package.json"), "utf8"));
  assert.ok(pkg.files.includes("lib"));
  assert.match(pkg.scripts.prepack, /engine\.cjs/);
});

// dynamicProps も、ルールのオプションに無ければ .claude/mui-migrate/config.json から読む
test("eslint --fix で、設定の dynamicProps が true なら、変数で変わる値も直る", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-eslint-"));
  try {
    fs.mkdirSync(path.join(dir, ".claude", "mui-migrate"), { recursive: true });
    fs.writeFileSync(path.join(dir, ".claude", "mui-migrate", "config.json"), JSON.stringify({ dynamicProps: true }));
    const file = path.join(dir, "TaskList.tsx");
    fs.writeFileSync(file, [
      "import { Box, Chip } from '@mui/material';",
      "type Task = { id: string; done: boolean; progress: number };",
      "export const TaskList = ({ tasks }: { tasks: Task[] }) => (",
      "  <Box>",
      "    {tasks.map((t) => (",
      "      <Chip key={t.id} label={t.id} sx={{ opacity: t.done ? 0.5 : 1, width: `${t.progress}%` }} />",
      "    ))}",
      "  </Box>",
      ");",
      "",
    ].join("\n"));
    const eslint = new ESLint({
      cwd: dir,
      fix: true,
      overrideConfigFile: true,
      overrideConfig: [{ files: ["**/*.tsx"], languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } }, ...plugin.configs.recommended }],
    });
    const [result] = await eslint.lintFiles([file]);
    assert.equal(result.messages.length, 0, JSON.stringify(result.messages));
    assert.equal(result.output, [
      "import { Box, Chip } from '@mui/material';",
      "import { styled } from '@mui/material/styles';",
      "type Task = { id: string; done: boolean; progress: number };",
      "export const TaskList = ({ tasks }: { tasks: Task[] }) => (",
      "  <Box>",
      "    {tasks.map((t) => (",
      "      <TaskListItemChip key={t.id} label={t.id} done={Boolean(t.done)} style={{ '--TaskListItemChip-width': `${t.progress}%` } as React.CSSProperties} />",
      "    ))}",
      "  </Box>",
      ");",
      "",
      "const TaskListItemChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'done' && prop !== 'sx' && prop !== 'as' })<{ done: boolean }>({",
      "  opacity: 1,",
      "  width: 'var(--TaskListItemChip-width)',",
      "  variants: [",
      "    {",
      "      props: { done: true },",
      "      style: {",
      "        opacity: 0.5,",
      "      },",
      "    },",
      "  ],",
      "});",
      "",
    ].join("\n"));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("no-loop-sxの自動修正は、同じ名前の別の部品と関数を取り違えない", () => {
  const list = (tag) => `export const TaskList = ({ items }) => items.map((i) => <${tag} key={i} sx={{ p: 1 }} />);\n`;
  const fix = (code) => {
    const linter = new Linter();
    return linter.verifyAndFix(code, [{ files: ["**/*.tsx"], plugins: { m: plugin }, languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } }, rules: { "m/no-loop-sx": "error" } }], "a.tsx");
  };
  const alias = fix(`import { Paper as Box } from "@mui/material";\n${list("Box")}`);
  assert.match(alias.output, /styled\(Box\)/);
  assert.doesNotMatch(alias.output, /styled\('div'\)/);

  const shadowed = `import { Box } from "@mui/material";\nexport const TaskList = ({ items, Box }) => items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n`;
  const kept = fix(shadowed);
  assert.equal(kept.output, shadowed);
  assert.equal(kept.messages.length, 1, "直せない箇所の指摘は残る");

  const named = fix(`import { Paper } from "@mui/material";\nconst styled = 1;\n${list("Paper")}`);
  assert.match(named.output, /= muiStyled\(Paper\)/);
});
