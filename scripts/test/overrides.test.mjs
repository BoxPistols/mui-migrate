// テーマを打ち消す書き方の検出（scripts/lib/overrides.mjs）と、audit・変更行の検査へのつながりを確かめる。
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { findOverrides, isOverrideTarget } from "../lib/overrides.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const ts = createRequire(import.meta.url)("typescript");
const kinds = (src, file) => findOverrides(ts, src, file).map((o) => `${o.line}:${o.kind}${o.allowed ? ":allowed" : ""}`);

test("!importantを、sx・styledのオブジェクト・テンプレートのどれからも見つける", () => {
  const src = [
    "const A = styled('div')({ color: 'red !important' });",
    "const B = styled('div')`",
    "  margin: 0 ! important;",
    "`;",
    "const c = <Box sx={{ p: '4px!important' }} />;",
  ].join("\n");
  assert.deepEqual(kinds(src), ["1:important", "3:important", "5:important"]);
});

test("コメント・識別子・読み込み元の文字は数えない", () => {
  const src = [
    "// color: red !important",
    "import x from './a&&.MuiChip-root';",
    "const ok = a && b;",
    "const label = 'a && b';",
    "const v = 'v1.2.2';",
  ].join("\n");
  assert.deepEqual(kinds(src), []);
});

test("クラスの重ね書き（&& と同じクラスの連続）を見つける", () => {
  const src = [
    "const A = styled(Chip)({ '&&': { height: 20 } });",
    "const B = styled(Chip)({ '&&.Mui-selected': { color: 'inherit' } });",
    "const C = styled(Chip)({ '&.MuiChip-root.MuiChip-root': { height: 20 } });",
    "const D = styled(Chip)`",
    "  && { height: 20px; }",
    "`;",
    "const E = styled(Chip)({ '&.Mui-selected': { color: 'inherit' }, '&:hover': {} });",
    "const F = styled(Box)(({ theme }) => `",
    "  && { margin: ${theme.spacing(1)}; }",
    "`);",
    "const G = run(() => `cd web && ./build.sh`);",
  ].join("\n");
  assert.deepEqual(kinds(src), ["1:doubled", "2:doubled", "3:doubled", "5:doubled", "9:doubled"]);
});

test("セレクターを書く位置に無い && と同じ文字の連続は数えない（シェルの連結、演算子の文字、URL）", () => {
  const src = [
    'const a = steps.join(" && ");',
    'execSync("cd web && ./build.sh");',
    'if (op === "&&") {}',
    "run(`pnpm i && ${cmd}`);",
    'const e = "x > 1 && .5 < y";',
    'const u = "https://a.example.co.co/x";',
    "const s = ['&&', '& .MuiChip-label'];",
    "const t = cond ? '&&' : `&& .MuiChip-label`;",
    'const scripts = { "build && test": 1, "a.b.b": 2 };',
  ].join("\n");
  assert.deepEqual(kinds(src), []);
  assert.deepEqual(kinds(src, "a.mjs"), []);
});

test("ほかの部品のクラスへの指定を見つけ、自分の状態のクラスは数えない", () => {
  const src = [
    "const A = styled(TextField)({ '& .MuiOutlinedInput-notchedOutline': { borderWidth: 2 } });",
    "const B = styled(TextField)({ '&.Mui-focused': {}, '&.MuiTextField-root': {} });",
    "const C = styled(TextField)(() => ({ [`& .${outlinedInputClasses.notchedOutline}`]: { borderWidth: 2 } }));",
    "const D = <Box sx={{ '> .MuiButton-root': { m: 0 } }} />;",
  ].join("\n");
  assert.deepEqual(kinds(src), ["1:reach", "3:reach", "4:reach"]);
});

test("テーマのファイルでは、ほかの部品のクラスへの指定を数えず、!importantは数える", () => {
  const src = [
    "export const theme = createTheme({ components: { MuiTextField: { styleOverrides: { root: {",
    "  '& .MuiOutlinedInput-notchedOutline': { borderWidth: 2 },",
    "  color: 'red !important',",
    "} } } } });",
  ].join("\n");
  assert.deepEqual(kinds(src, "theme.ts"), ["3:important"]);
});

test("同じ行か前の行のコメントに理由を書いたものは、allowedになる", () => {
  const src = [
    "const A = styled('div')({",
    "  // mui-migrate-allow: 外のライブラリーがstyle属性で幅を書くため",
    "  width: '100% !important',",
    "  height: '100% !important', // mui-migrate-allow: 同じ理由",
    "  color: 'red !important',",
    "});",
  ].join("\n");
  assert.deepEqual(kinds(src), ["3:important:allowed", "4:important:allowed", "5:important"]);
});

test("後ろに要素の名前や&が続く && も、セレクターの位置なら数える", () => {
  const src = ["const A = styled(Box)({ '&& button': { color: 'inherit' }, '&& &': { margin: 0 }, '&& > button': {} });"].join("\n");
  assert.equal(findOverrides(ts, src).filter((o) => o.kind === "doubled").length, 3);
});

test("スタイルを書く場所に無い!importantは数えない（文言、配列、関数の引数）", () => {
  const src = [
    "export const message = 'Do not use !important';",
    "warn('avoid !important here');",
    "const list = ['!important'];",
    "const ok = { color: on ? 'red !important' : 'blue' };",
  ].join("\n");
  assert.deepEqual(kinds(src, "a.ts"), ["4:important"]);
});

test("CSSのテンプレートでは、宣言の値・引用符の中・コメントの中を数えない", () => {
  const src = [
    "const A = styled(Box)`",
    "  /* && は使わない。!important も使わない */",
    "  &::before { content: '&&'; }",
    "  &::after { content: \"!important\"; }",
    "  & .MuiChip-label { padding: 0; }",
    "  && { margin: 0 !important; }",
    "`;",
  ].join("\n");
  assert.deepEqual(kinds(src), ["5:reach", "6:doubled", "6:important"]);
});

test("テーマのファイルかは、コードの名前で決める。コメントの中の語では決めない", () => {
  const src = ["// TODO: move to styleOverrides (createTheme)", "const A = styled(TextField)({ '& .MuiOutlinedInput-notchedOutline': { borderWidth: 2 } });"].join("\n");
  assert.deepEqual(kinds(src), ["2:reach"]);
});

test("残す印は、コメントの中に理由つきで書いたものだけを受け取る", () => {
  const src = [
    "const note = 'mui-migrate-allow: x'; const a = { color: 'red !important' };",
    "const b = { color: 'red !important' }; // mui-migrate-allow",
    "const c = { color: 'red !important' }; // mui-migrate-allow: 外の部品のstyle属性に勝つため",
    "const d = { color: 'red !important' }; /* mui-migrate-allow: 同じ理由 */",
  ].join("\n");
  assert.deepEqual(kinds(src), ["1:important", "2:important", "3:important:allowed", "4:important:allowed"]);
});

test("対象は.ts・.tsx・.js・.jsxと見本。テストと型の宣言は見ない", () => {
  for (const f of ["a.ts", "a.tsx", "a.jsx", "a.js", "A.stories.tsx"]) assert.ok(isOverrideTarget(f), f);
  for (const f of ["a.test.tsx", "a.spec.ts", "a.d.ts", "a.css", "a.md"]) assert.ok(!isOverrideTarget(f), f);
});

// ここから下は、一時的なgitリポジトリでコマンドを通す
function run(cmd, args, cwd, env = {}) {
  return spawnSync(cmd, args, { cwd, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: cwd, ...env } });
}
const LOOP_STORY = "import { Box } from '@mui/material';\nexport const Rows = () => <>{[1, 2].map((n) => <Box key={n} sx={{ p: 1 }}>{n}</Box>)}</>;\n";
function makeRepo(config = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-ov-"));
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  fs.mkdirSync(path.join(dir, ".claude/mui-migrate"), { recursive: true });
  fs.writeFileSync(path.join(dir, "package.json"), "{}");
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"));
  fs.writeFileSync(path.join(dir, "src/Tag.ts"), "import { styled } from '@mui/material/styles';\nimport Chip from '@mui/material/Chip';\nexport const Tag = styled(Chip)({\n  height: 20,\n});\n");
  fs.writeFileSync(path.join(dir, "src/Old.tsx"), "export const Old = () => <div style={{}} className=\"x\" />;\nexport const css = { '&&': { color: 'red !important' } };\n");
  fs.writeFileSync(path.join(dir, ".claude/mui-migrate/config.json"), JSON.stringify({ mode: "new", lintCommand: `node ${path.join(ROOT, "scripts/test/fake-eslint.mjs")}`, lintRules: ["mui-migrate/"], ...config }));
  run("git", ["init", "-q", "-b", "main"], dir);
  run("git", ["-c", "user.name=t", "-c", "user.email=t@t", "add", "-A"], dir);
  run("git", ["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "init"], dir);
  return dir;
}
const check = (dir, ...args) => run(process.execPath, [path.join(ROOT, "scripts/check-changes.mjs"), ...args], dir);
const audit = (dir, ...args) => run(process.execPath, [path.join(ROOT, "scripts/audit.mjs"), "src", ...args], dir);

test("変更行の検査は、足した!importantと重ね書きを.tsでも止め、既存のものと理由を書いたものは止めない", () => {
  const dir = makeRepo();
  assert.equal(check(dir).status, 0); // 既存のOld.tsxは変更していないので出ない
  const f = path.join(dir, "src/Tag.ts");
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("  height: 20,", "  height: '20px !important',\n  '&&': { margin: 0 },\n  '& .MuiChip-label': { padding: 0 },"));
  const r = check(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Tag\.ts:4 \[theme-override\] !important/);
  assert.match(r.stderr, /Tag\.ts:5 \[theme-override\] 同じクラスを重ねて/);
  assert.match(r.stderr, /解説: テーマを強さで打ち消さず、テーマの側を直す（.*theme-override\.md）  公式: https:\/\/mui\.com\/material-ui\/customization\/how-to-customize\//);
  assert.doesNotMatch(r.stderr, /Tag\.ts:6 /); // ほかの部品のクラスへの指定は止めない
  assert.doesNotMatch(r.stderr, /Old\.tsx/);
  assert.match(run(process.execPath, [path.join(ROOT, "scripts/check-changes.mjs")], dir, { MUI_MIGRATE_LANG: "en" }).stderr, /\[theme-override\] !important overrides the theme/);

  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("  height: '20px !important',", "  height: '20px !important', // mui-migrate-allow: 外の部品のstyle属性に勝つため").replace("  '&&': { margin: 0 },\n", ""));
  assert.equal(check(dir).status, 0);
});

test("auditは、打ち消す書き方を種類ごとに数え、JSONにも入れる", () => {
  const dir = makeRepo();
  const r = audit(dir);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /テーマを打ち消す書き方: !important 1 \/ クラスの重ね書き 1 \/ ほかの部品のクラスへの指定 0/);
  assert.match(r.stdout, /\| !important \| src\/Old\.tsx:2 \|/);
  const json = JSON.parse(audit(dir, "--json").stdout);
  assert.deepEqual(json.overrides.map((o) => `${o.file}:${o.line}:${o.kind}`), ["src/Old.tsx:2:doubled", "src/Old.tsx:2:important"]);
  assert.match(run(process.execPath, [path.join(ROOT, "scripts/audit.mjs"), "src"], dir, { MUI_MIGRATE_LANG: "en" }).stdout, /Styles that override the theme by force: !important 1/);
});

test("見本（*.stories.*）のsxは、既定では対象外。--storiesか設定のstoriesで対象になる", () => {
  const dir = makeRepo();
  fs.writeFileSync(path.join(dir, "src/Rows.stories.tsx"), LOOP_STORY);
  assert.match(audit(dir).stdout, /^sx: 0 か所/m);
  assert.match(audit(dir, "--stories").stdout, /^sx: 1 か所（1 ファイル） HIGH 1/m);
  assert.equal(check(dir, "--staged").status, 0);
  run("git", ["add", "-A"], dir);
  assert.equal(check(dir, "--staged").status, 0);

  const on = makeRepo({ stories: true });
  fs.writeFileSync(path.join(on, "src/Rows.stories.tsx"), LOOP_STORY);
  run("git", ["add", "-A"], on);
  assert.match(audit(on).stdout, /^sx: 1 か所/m);
  const r = check(on, "--staged");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Rows\.stories\.tsx:2 \[loop-sx\]/);
});

test("このファイルで定義したクラスの一覧への指定は、ほかの部品への指定に数えない", () => {
  const own = [
    "const classes = { content: 'TaskPanel-content' };",
    "const Root = styled('div')({ [`& .${classes.content}`]: { width: '100%' } });",
    "export const TaskPanelClasses = { title: 'TaskPanel-title' };",
    "const Other = styled('div')({ [`& .${TaskPanelClasses.title}`]: { fontWeight: 700 } });",
  ].join("\n");
  assert.deepEqual(kinds(own), []);
  // 読み込んだクラスの一覧（MUIの部品、ほかのファイルの部品）への指定は数える
  const imported = [
    "import { outlinedInputClasses } from '@mui/material/OutlinedInput';",
    "import { TaskPanelClasses } from './TaskPanel';",
    "const A = styled(TextField)(() => ({ [`& .${outlinedInputClasses.notchedOutline}`]: { borderWidth: 2 } }));",
    "const B = styled('div')({ [`& .${TaskPanelClasses.title}`]: { fontWeight: 700 } });",
  ].join("\n");
  assert.deepEqual(kinds(imported), ["3:reach", "4:reach"]);
});

test("テストの入力と出力の見本のフォルダ（__testfixtures__など）は、auditの対象にしない", async () => {
  const { IGNORE_DIRS } = await import("../lib/ignore.mjs");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-ignore-"));
  const body = "import Box from '@mui/material/Box';\nexport const A = () => <Box sx={{ p: 1 }} />;\n";
  for (const name of ["src/A.tsx", ...[...IGNORE_DIRS].map((d) => `src/${d}/B.tsx`)]) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), body);
  }
  const json = JSON.parse(run(process.execPath, [path.join(ROOT, "scripts/audit.mjs"), "src", "--json"], dir).stdout);
  assert.deepEqual([...new Set(json.sites.map((s) => s.file))], ["src/A.tsx"]);
});

for (const script of ["skills/mui-reset/scripts/survey.mjs", "skills/mui-icons/scripts/icons.mjs"]) {
  test(`${script}は、同じフォルダを外す`, async () => {
    const { IGNORE_DIRS } = await import("../lib/ignore.mjs");
    const text = fs.readFileSync(path.join(ROOT, script), "utf8");
    const m = text.match(/const SKIP_DIRS = new Set\((\[[^\]]*\])\)/);
    assert.ok(m, `${script}のSKIP_DIRSの書き方が変わりました。このテストの読み方も合わせてください`);
    assert.deepEqual(JSON.parse(m[1]), [...IGNORE_DIRS]);
  });
}
