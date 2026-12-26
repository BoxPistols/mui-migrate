// checkが、変更した行と同じ時点の本文を調べること（作業ツリー、--stagedはインデックス、--rangeはHEAD）と、
// Gitの比較に失敗したときに成功で終わらないことを確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const FAKE = `node ${path.join(ROOT, "scripts/test/fake-eslint.mjs")}`;
const run = (cmd, args, cwd, env = {}) => spawnSync(cmd, args, { cwd, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: cwd, ...env } });
const git = (dir, ...args) => {
  const r = run("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", ...args], dir);
  assert.equal(r.status, 0, r.stderr);
  return r.stdout;
};
const check = (dir, ...args) => run(process.execPath, [path.join(ROOT, "scripts/check-changes.mjs"), ...args], dir);
const write = (dir, name, text) => {
  fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
  fs.writeFileSync(path.join(dir, name), text);
};

// 使えないリンターを指定すると、組み込みの検査だけになる
function repo(files = {}, { lintCommand = "node -e 0", config = {}, sub = "" } = {}) {
  const top = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-check-"));
  const dir = path.join(top, sub);
  fs.mkdirSync(dir, { recursive: true });
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"));
  for (const [name, text] of Object.entries({ "package.json": "{}", ".gitignore": "node_modules\n", ".claude/mui-migrate/config.json": JSON.stringify({ mode: "new", lintCommand, ...config }), ...files })) write(dir, name, text);
  git(top, "init", "-q", "-b", "main");
  git(top, "add", "-A");
  git(top, "commit", "-qm", "base");
  return dir;
}

const IMP = "import { Box, Paper } from '@mui/material';\n";
const card = (sx) => `${IMP}export const Card = () => (\n  <Paper sx={{ ${sx} }} />\n);\n`;
const GOOD = card("color: 'primary.main'");
const F = "src/Card.tsx";

// 種類ごとの、違反のある本文と無い本文
const CASES = {
  直書き: [card("color: '#123456'"), GOOD, "raw-value"],
  ループの中のsx: [`${IMP}export const Card = ({ xs }) => (\n  <>{xs.map((x) => <Box key={x} sx={{ p: 1 }} />)}</>\n);\n`, GOOD, "loop-sx"],
  テーマの打ち消し: [card("color: 'red !important'"), GOOD, "theme-override"],
};

for (const [label, [bad, good, kind]] of Object.entries(CASES)) {
  for (const isNew of [true, false]) {
    test(`--stagedは、ステージの本文を調べる（${label}、${isNew ? "新規" : "既存"}のファイル）`, () => {
      const setup = (staged, work) => {
        const dir = repo(isNew ? {} : { [F]: `${IMP}export const Card = () => (\n  <Paper />\n);\n` });
        write(dir, F, staged);
        git(dir, "add", F);
        write(dir, F, work);
        const index = git(dir, "ls-files", "-s");
        const r = check(dir, "--staged");
        assert.equal(git(dir, "ls-files", "-s"), index, "ステージの内容を変えない");
        assert.equal(fs.readFileSync(path.join(dir, F), "utf8"), work, "作業側を変えない");
        return r;
      };
      const only = setup(bad, good);
      assert.equal(only.status, 1, only.stderr);
      assert.ok(only.stderr.includes(`[${kind}]`), only.stderr);
      assert.equal(setup(good, bad).status, 0);
      assert.equal(setup(bad, bad).status, 1);
      assert.equal(setup(good, good).status, 0);
    });
  }
}

test("作業側だけで消したファイルも、ステージとHEADの本文で調べる", () => {
  const dir = repo();
  const base = git(dir, "rev-parse", "HEAD").trim();
  write(dir, F, CASES.直書き[0]);
  git(dir, "add", F);
  fs.rmSync(path.join(dir, F));
  assert.equal(check(dir, "--staged").status, 1);
  git(dir, "commit", "-qm", "card");
  assert.equal(check(dir, "--range", base).status, 1);
  assert.equal(check(dir).status, 0, "作業ツリーでは、消したファイルを調べない");
});

test("--rangeは、作業側ではなくHEADの本文を調べる", () => {
  for (const [head, work, want] of [[CASES.直書き[0], GOOD, 1], [GOOD, CASES.直書き[0], 0]]) {
    const dir = repo({ [F]: card("mt: 1") });
    const base = git(dir, "rev-parse", "HEAD").trim();
    write(dir, F, head);
    git(dir, "commit", "-qam", "color");
    write(dir, F, work);
    assert.equal(check(dir, "--range", base).status, want);
  }
});

test("ESLintにも、同じ時点の本文を渡す", () => {
  // fake-eslintは、#で始まる色のある行を指摘する。styledの中の色は組み込みの検査では見つからない
  const styled = (color) => `import { styled } from '@mui/material/styles';\nexport const Card = styled('div')({ color: '${color}' });\n`;
  const setup = (staged, work) => {
    const dir = repo({}, { lintCommand: FAKE });
    write(dir, F, staged);
    git(dir, "add", F);
    write(dir, F, work);
    return check(dir, "--staged");
  };
  const r = setup(styled("#123456"), styled("inherit"));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /mui-migrate\/no-raw-sx-values/);
  assert.equal(setup(styled("inherit"), styled("#123456")).status, 0);
});

test("ESLint本体にも、ステージの本文をファイル名つきで渡せる", () => {
  const eslint = path.join(ROOT, "node_modules/eslint/bin/eslint.js");
  const dir = repo({ "eslint.config.mjs": `import plugin from ${JSON.stringify(path.join(ROOT, "eslint-plugin/index.js"))};\nexport default [{ files: ["src/**/*.jsx"], languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } }, plugins: { "mui-migrate": plugin }, rules: { "mui-migrate/no-raw-sx-values": "error" } }];\n` }, { lintCommand: `node ${eslint} --no-warn-ignored --format json` });
  write(dir, "src/Card.jsx", CASES.直書き[0]);
  git(dir, "add", "src/Card.jsx");
  write(dir, "src/Card.jsx", GOOD);
  const r = check(dir, "--staged");
  assert.equal(r.status, 1, r.stderr);
  assert.match(r.stderr, /mui-migrate\/no-raw-sx-values/);
});

test("本文を渡せないリンターのときは、作業側の結果を使わず、そのことを知らせる", () => {
  const dir = repo({}, { lintCommand: `node ${path.join(os.tmpdir(), "no-such-linter.mjs")}` });
  write(dir, F, GOOD);
  git(dir, "add", F);
  write(dir, F, CASES.直書き[0]);
  const r = check(dir, "--staged");
  assert.equal(r.status, 0);
  assert.match(r.stderr, /lintCommand/);
});

test("'use client'の有無も、同じ時点の本文で見る", () => {
  const loop = CASES.ループの中のsx[0];
  const dir = repo({}, { config: { serverComponents: true } });
  write(dir, F, loop);
  git(dir, "add", F);
  write(dir, F, `'use client';\n${loop}`);
  assert.match(check(dir, "--staged").stderr, /サーバーコンポーネント/);
});

test("前からあったループの中のsxは、作業側が違っていても新しいものと数えない", () => {
  const loop = (p) => `${IMP}export const Card = ({ xs }) => (\n  <>{xs.map((x) => <Box key={x} sx={{ p: ${p} }} />)}</>\n);\n`;
  const dir = repo({ [F]: loop(1) });
  write(dir, F, loop(2));
  git(dir, "add", F);
  write(dir, F, GOOD);
  assert.equal(check(dir, "--staged").status, 0);
});

test("Gitの比較に失敗したら、理由を出して成功以外で終わる", () => {
  const dir = repo({ [F]: GOOD });
  for (const args of [["--range", "no-such-ref"], ["--range"], ["--range", "--json"]]) {
    const r = check(dir, ...args);
    assert.notEqual(r.status, 0, args.join(" "));
    assert.ok(r.stderr.trim(), "理由を出す");
    assert.doesNotMatch(r.stderr, /\n\s+at /);
  }
  assert.match(check(dir, "--range", "no-such-ref").stderr, /no-such-ref/);
  const json = check(dir, "--range", "no-such-ref", "--json");
  assert.notEqual(json.status, 0);
  assert.ok(JSON.parse(json.stdout).error, "JSONにも理由を入れる");
  fs.writeFileSync(path.join(dir, ".git/index"), "broken");
  for (const args of [[], ["--staged"]]) assert.notEqual(check(dir, ...args).status, 0, `壊れたインデックス ${args}`);
});

test("差分が無ければ0で終わり、--jsonの形も変わらない", () => {
  const dir = repo({ [F]: GOOD });
  for (const args of [[], ["--staged"], ["--range", "HEAD"]]) {
    const r = check(dir, ...args);
    assert.equal(r.status, 0);
    assert.equal(r.stdout + r.stderr, "");
  }
  assert.deepEqual(JSON.parse(check(dir, "--json").stdout), { mode: "new", staged: false, results: [] });
  write(dir, F, CASES.直書き[0]);
  const json = check(dir, "--json");
  assert.equal(json.status, 0, "違反があっても、--jsonは0で終わる");
  assert.equal(JSON.parse(json.stdout).results[0].violations[0].kind, "raw-value");
});

test("core.quotePathがtrueでも、日本語や空白や角かっこのあるファイル名を調べる", () => {
  for (const name of ["src/タスク.tsx", "src/task card.tsx", "src/[id].tsx", 'src/a"b.tsx']) {
    const dir = repo();
    git(dir, "config", "core.quotePath", "true");
    write(dir, name, CASES.直書き[0]);
    assert.equal(check(dir).status, 1, `未追跡 ${name}`);
    git(dir, "add", "-A");
    assert.equal(check(dir, "--staged").status, 1, `ステージ ${name}`);
    git(dir, "commit", "-qm", "card");
    assert.equal(check(dir, "--range", "HEAD~1").status, 1, `範囲 ${name}`);
  }
});

test("リポジトリの下のフォルダにあるプロジェクトでも、変更したファイルを調べる", () => {
  const dir = repo({ [F]: GOOD, "src/Old.tsx": CASES.直書き[0] }, { sub: "packages/app" });
  write(dir, F, CASES.直書き[0]);
  assert.equal(check(dir).status, 1);
  git(dir, "add", "-A");
  assert.equal(check(dir, "--staged").status, 1);
  git(dir, "commit", "-qm", "card");
  const r = check(dir, "--range", "HEAD~1");
  assert.equal(r.status, 1);
  assert.doesNotMatch(r.stderr, /Old\.tsx/);
});

test("差分の表示を変えるGitの設定があっても、変更した行を読める", () => {
  const dir = repo({ [F]: GOOD });
  git(dir, "config", "diff.external", "true");
  git(dir, "config", "color.ui", "always");
  write(dir, F, CASES.直書き[0]);
  assert.equal(check(dir).status, 1);
});

test("既定のlintCommandは、ESLintが無くても自動で取得しない", () => {
  const dir = repo({ [F]: GOOD });
  const bin = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-npx-"));
  const log = path.join(bin, "log");
  fs.writeFileSync(path.join(bin, "npx"), `#!/bin/sh\necho "$@" >> "${log}"\nexit 1\n`, { mode: 0o755 });
  const env = { PATH: `${bin}${path.delimiter}${process.env.PATH}` };
  const script = path.join(ROOT, "scripts/check-changes.mjs");
  write(dir, F, CASES.直書き[0]);
  write(dir, ".claude/mui-migrate/config.json", '{ "mode": "new" }');
  const r = run(process.execPath, [script], dir, env);
  assert.equal(r.status, 1, "リンターが無くても、組み込みの検査で見つける");
  assert.match(fs.readFileSync(log, "utf8"), /^--no -- eslint /);
  fs.rmSync(log);
  write(dir, ".claude/mui-migrate/config.json", '{ "mode": "new", "lintCommand": "npx eslint -f json" }');
  run(process.execPath, [script], dir, env);
  assert.match(fs.readFileSync(log, "utf8"), /^eslint -f json /, "利用者の指定は変えない");
});

test("シェルで特別な意味を持つ文字のあるファイル名も、そのままESLintに渡す", { skip: process.platform === "win32" && "名前に使えない文字がある" }, async () => {
  const { lintFile } = await import("../lib/lint.mjs");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-names-"));
  const eslint = `"${process.execPath}" "${path.join(ROOT, "scripts/test/fake-eslint.mjs")}"`;
  for (const name of ["$id.tsx", "a`b.tsx", "it's.tsx", "a b.tsx", 'q"q.tsx', "$(x).tsx"]) {
    const file = path.join(dir, name);
    fs.writeFileSync(file, 'const c = "#1976d2";\n');
    const r = lintFile(file, { lintCommand: eslint, lintRules: [] }, 'const c = "#1976d2";\n');
    assert.equal(r.messages.length, 1, `${name}: ${r.error}`);
  }
});

test("npm runで動かすリンターにも、ステージした本文を渡す", () => {
  const files = { "package.json": JSON.stringify({ scripts: { eslint: `node "${path.join(ROOT, "scripts/test/fake-eslint.mjs")}"` } }), [F]: GOOD };
  const dir = repo(files, { lintCommand: "npm run eslint --silent", config: { lintRules: [] } });
  write(dir, F, `${GOOD}export const a = "#123456";\n`);
  git(dir, "add", "-A");
  write(dir, F, `${GOOD}export const a = "#123456";\n// 作業中\n`);
  const r = check(dir, "--staged", "--json");
  assert.match(r.stdout, /no-raw-sx-values/, r.stderr);
});

test("リンターに本文を渡せなかったファイルを、JSONにも出す", () => {
  const dir = repo({ [F]: GOOD }, { lintCommand: "node -e 0" });
  write(dir, F, `${GOOD}export const a = 1;\n`);
  git(dir, "add", "-A");
  write(dir, F, GOOD);
  assert.deepEqual(JSON.parse(check(dir, "--staged", "--json").stdout).lintSkipped, [F]);
});
