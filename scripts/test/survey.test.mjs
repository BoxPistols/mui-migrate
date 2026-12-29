// node --test scripts/test/survey.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { survey, RECIPES } from "../../skills/mui-reset/scripts/survey.mjs";

function project(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "mui-reset-"));
  for (const [name, text] of Object.entries({ "package.json": JSON.stringify({ dependencies: { "@mui/material": "^7.1.0" } }), ...files })) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), text);
  }
  return root;
}

const byId = (result, id) => result.recipes.find((r) => r.id === id);

test("レシピは9つで、labelを最初に、残りは寸法の変わらないものから並ぶ", () => {
  assert.deepEqual(RECIPES.map((r) => r.id), ["label", "ripple", "motion", "corners", "color", "flat", "text", "spacing", "compact"]);
  const order = { none: 0, small: 1, large: 2 };
  const ranks = RECIPES.slice(1).map((r) => order[r.layout]);
  assert.deepEqual(ranks, [...ranks].sort((a, b) => a - b));
  assert.equal(RECIPES.at(-1).layout, "large");
});

test("テーマを作るファイルの中で使っている部品も、使っている数に入る", () => {
  const root = project({
    "src/App.tsx": "import { createTheme, ThemeProvider } from '@mui/material/styles';\nimport { Button } from '@mui/material';\nconst theme = createTheme({});\nexport const App = () => <ThemeProvider theme={theme}><Button>Save</Button></ThemeProvider>;\n",
  });
  const ripple = byId(survey(root), "ripple");
  assert.equal(ripple.state, "default");
  assert.equal(ripple.usage.Button, 1);
});

test("テーマが何も決めていない部品は、既定のままと出る", () => {
  const root = project({
    "src/theme.ts": "import { createTheme } from '@mui/material/styles';\nexport const theme = createTheme({ palette: { primary: { main: '#00695c' } } });\n",
    "src/App.tsx": "import { Button, TextField } from '@mui/material';\nexport const App = () => (<><Button>Save</Button><TextField label=\"Name\" /></>);\n",
  });
  const result = survey(root);
  assert.deepEqual(result.themes, ["src/theme.ts"]);
  assert.equal(byId(result, "ripple").state, "default");
  assert.equal(byId(result, "label").state, "default");
  assert.equal(byId(result, "label").usage.TextField, 1);
  assert.equal(byId(result, "spacing").state, "unused");
});

test("テーマが決めていることは、行つきで出る", () => {
  const root = project({
    "src/theme/index.ts": "import { createTheme } from '@mui/material/styles';\nexport const theme = createTheme({\n  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },\n});\n",
    "src/theme/typography.ts": "export const typography = { button: { textTransform: 'none' } };\n",
    "src/App.tsx": "import { Button } from '@mui/material';\nexport const App = () => <Button>Save</Button>;\n",
  });
  const result = survey(root);
  const ripple = byId(result, "ripple");
  assert.equal(ripple.state, "partly");
  // 同じ行が2つの探し方に当たっても1件
  assert.deepEqual(ripple.decided.map((d) => `${d.file}:${d.line}`), ["src/theme/index.ts:3"]);
  // themeフォルダの中のファイルは、画面のコードとして数えない
  assert.equal(byId(result, "text").state, "partly");
  assert.equal(byId(result, "text").inCode.length, 0);
});

test("画面のコードに書いた値と、崩れやすい書き方を挙げる", () => {
  const root = project({
    "src/theme.ts": "import { createTheme } from '@mui/material/styles';\nexport const theme = createTheme({});\n",
    "src/Form.tsx": [
      "import { Paper, TextField, Button } from '@mui/material';",
      "export const Form = () => (",
      "  <Paper elevation={3} sx={{ '& .MuiInputLabel-root': { color: 'red' } }}>",
      "    <TextField slotProps={{ inputLabel: { shrink: false } }} label=\"Name\" />",
      "    <Button size=\"large\">Save</Button>",
      "  </Paper>",
      ");",
    ].join("\n"),
  });
  const result = survey(root);
  assert.deepEqual(byId(result, "flat").inCode.map((m) => m.line), [3]);
  assert.deepEqual(byId(result, "label").inCode.map((m) => m.line), [4]);
  assert.deepEqual(byId(result, "label").fragile.map((m) => m.line), [3]);
  assert.deepEqual(byId(result, "compact").inCode.map((m) => m.line), [5]);
});

test("塗りのあるバーを前提にした白い文字は、バーを描いているファイルだけで探す", () => {
  const root = project({
    "src/theme.ts": "import { createTheme } from '@mui/material/styles';\nexport const theme = createTheme({});\n",
    "src/Header.tsx": "import { AppBar, Typography } from '@mui/material';\nexport const Header = () => (\n  <AppBar color=\"primary\">\n    <Typography sx={{ color: 'common.white' }}>Tasks</Typography>\n  </AppBar>\n);\n",
    "src/Badge.tsx": "import { Box, Chip } from '@mui/material';\nexport const Badge = () => <Box sx={{ color: 'white' }}><Chip label=\"Open\" /></Box>;\n",
  });
  const color = byId(survey(root), "color");
  assert.equal(color.state, "default");
  assert.deepEqual(color.inCode.map((m) => `${m.file}:${m.line}`), ["src/Header.tsx:3"]);
  assert.deepEqual(color.fragile.map((m) => `${m.file}:${m.line}`), ["src/Header.tsx:4"]);
});

test("確かめる手段を、package.jsonとフォルダから読む", () => {
  const root = project({
    "package.json": JSON.stringify({
      scripts: { typecheck: "tsc --noEmit", "build-storybook": "storybook build" },
      dependencies: { "@mui/material": "^7.1.0" },
      devDependencies: { vitest: "^3.0.0", "@playwright/test": "^1.50.0", typescript: "^5.0.0" },
    }),
    ".storybook/main.ts": "export default {};\n",
    "src/App.tsx": "export const App = () => null;\n",
  });
  const { checks } = survey(root);
  assert.equal(checks.storybook, "build-storybook");
  assert.deepEqual(checks.visualTest, ["@playwright/test"]);
  assert.deepEqual(checks.unitTest, ["vitest"]);
  assert.equal(checks.typecheck, "typecheck");
});

test("モノレポでは、リポジトリの直下にあるStorybookとテストの道具も、確かめる手段に数える", () => {
  const root = project({
    ".git/HEAD": "ref: refs/heads/main\n",
    "package.json": JSON.stringify({ scripts: { "build-storybook": "storybook build" }, devDependencies: { jest: "^29.0.0", typescript: "^5.0.0" } }),
    ".storybook/main.ts": "export default {};\n",
    "packages/ui/package.json": JSON.stringify({ scripts: { build: "tsc" }, dependencies: { "@mui/material": "^7.1.0" } }),
    "packages/ui/src/App.tsx": "export const App = () => null;\n",
  });
  const { checks } = survey(path.join(root, "packages/ui"));
  assert.equal(checks.storybook, "build-storybook");
  assert.deepEqual(checks.unitTest, ["jest"]);
  // 近いフォルダのscriptを優先する
  assert.equal(checks.typecheck, "build");
});

test(".gitが見つからないときは、渡されたフォルダのpackage.jsonだけを読む", () => {
  const root = project({
    "package.json": JSON.stringify({ devDependencies: { jest: "^29.0.0" } }),
    "packages/ui/package.json": JSON.stringify({ dependencies: { "@mui/material": "^7.1.0" } }),
    "packages/ui/src/App.tsx": "export const App = () => null;\n",
  });
  assert.deepEqual(survey(path.join(root, "packages/ui")).checks.unitTest, []);
});

test("見本とテストのファイルは、createThemeを呼んでいてもテーマのファイルに数えない", () => {
  const theme = "import { createTheme } from '@mui/material/styles';\nexport const theme = createTheme({ shape: { borderRadius: 4 } });\n";
  const root = project({
    "src/theme.ts": theme,
    "src/Button.stories.tsx": theme,
    "src/Button.spec.tsx": theme,
    "src/Button.test.tsx": theme,
    "src/__tests__/setup.tsx": theme,
  });
  assert.deepEqual(survey(root).themes, ["src/theme.ts"]);
});

test("画面の幅での切り替えは、sxやGridの幅ごとの値でも見つける", () => {
  const theme = "import { createTheme } from '@mui/material/styles';\nexport const theme = createTheme({});\n";
  const touch = (files) => survey(project({ "src/theme/index.ts": theme, ...files })).touch;
  // 拾うもの
  assert.equal(touch({ "src/Nav.tsx": "import Box from '@mui/material/Box';\nexport const Nav = () => <Box sx={{ display: { xs: 'none', lg: 'flex' } }} />;\n" }), true);
  assert.equal(touch({ "src/Page.tsx": "import Grid from '@mui/material/Grid';\nexport const Page = () => <Grid size={{ md: 6, xs: 12 }} />;\n" }), true);
  assert.equal(touch({ "src/Nav.tsx": "import { useMediaQuery } from '@mui/material';\nexport const useWide = () => useMediaQuery('(min-width:600px)');\n" }), true);
  assert.equal(touch({ "src/Nav.tsx": "import { styled } from '@mui/material/styles';\nexport const Nav = styled('nav')(({ theme }) => ({ [theme.breakpoints.up('md')]: { width: 240 } }));\n" }), true);
  // 拾わないもの: 幅の名前を値に書いただけ、MUIを使わないファイルの同じ名前のキー
  assert.equal(touch({ "src/Page.tsx": "import Container from '@mui/material/Container';\nexport const Page = () => <Container maxWidth=\"xs\" sx={{ maxWidth: 'md' }} />;\n" }), false);
  assert.equal(touch({ "src/sizes.ts": "export const sizes = { xs: 1, lg: 4 };\n" }), false);
  // テーマの幅の定義だけでは、切り替えがあるとは言えない
  assert.equal(touch({ "src/theme/breakpoints.ts": "import { createTheme } from '@mui/material/styles';\nexport const t = createTheme({ breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } } });\n" }), false);
});

test("テーマが決めていることに、importの行・satisfiesの行・名前を並べただけの行を数えない", () => {
  const root = project({
    "src/theme/index.ts": "import { createTheme } from '@mui/material/styles';\nimport { MuiCard } from './card';\nexport const theme = createTheme({\n  components: {\n    MuiCard,\n  },\n  typography: { overline: { textTransform: 'uppercase' } },\n});\n",
    "src/theme/card.ts": "import type { Components, Theme } from '@mui/material/styles';\nexport const MuiCard = {\n  styleOverrides: { root: { boxShadow: 'none' } },\n} satisfies Components<Theme>['MuiCard'];\n",
    "src/App.tsx": "import { Button, Card } from '@mui/material';\nexport const App = () => <Card><Button>Save</Button></Card>;\n",
  });
  const result = survey(root);
  assert.deepEqual(byId(result, "flat").decided.map((d) => `${d.file}:${d.line}`), ["src/theme/card.ts:2"]);
  // overlineの大文字は、ボタンの大文字のレシピが決めることではない
  assert.equal(byId(result, "text").state, "default");
  assert.equal(byId(result, "text").decided.length, 0);
  // importと設定を同じ行に書いたものは、設定として数える
  const oneLine = survey(project({
    "src/theme/index.ts": "import { createTheme } from '@mui/material/styles'; export const theme = createTheme({ components: { MuiCard: { styleOverrides: { root: { boxShadow: 'none' } } } } });\n",
    "src/App.tsx": "import { Card } from '@mui/material';\nexport const App = () => <Card />;\n",
  }));
  assert.equal(byId(oneLine, "flat").state, "partly");
});
