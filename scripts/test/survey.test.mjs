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

test("レシピは8つで、寸法の変わらないものから並ぶ", () => {
  assert.deepEqual(RECIPES.map((r) => r.id), ["ripple", "motion", "corners", "flat", "text", "spacing", "compact", "label"]);
  const order = { none: 0, small: 1, large: 2 };
  const ranks = RECIPES.map((r) => order[r.layout]);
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
      "    <TextField variant=\"filled\" label=\"Name\" />",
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
