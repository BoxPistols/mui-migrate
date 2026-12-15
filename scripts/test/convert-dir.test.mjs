// convertにフォルダを渡したときの動き（issue #85）。
// 書き込むときは、gitで戻せる状態のファイルだけを対象にし、1つでも戻せないファイルがあれば1つも書かない
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const LOOP = "import Box from '@mui/material/Box';\nexport const TaskList = ({ items }) => items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n";
const PLAIN = "export const Empty = () => null;\n";

const run = (cmd, args, cwd, env = {}) => spawnSync(cmd, args, { cwd, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: cwd, ...env } });
const cli = (dir, ...args) => run(process.execPath, [path.join(ROOT, "cli/mui-migrate.mjs"), ...args], dir);

function project(files, { git = true } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-dir-"));
  fs.writeFileSync(path.join(dir, "package.json"), "{}");
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"));
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  if (git) {
    fs.writeFileSync(path.join(dir, ".gitignore"), "node_modules\ndist\n");
    run("git", ["init", "-q", "-b", "main"], dir);
    run("git", ["add", "-A"], dir);
    run("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "-qm", "base"], dir);
  }
  return dir;
}

const read = (dir, name) => fs.readFileSync(path.join(dir, name), "utf8");

test("フォルダを渡すと、sxのあるファイルだけを集め、件数を先に出して差分を表示する（書き込まない）", () => {
  const dir = project({
    "src/A.tsx": LOOP,
    "src/sub/B.tsx": LOOP,
    "src/Empty.tsx": PLAIN,
    "src/A.stories.tsx": LOOP,
    "src/__testfixtures__/C.tsx": LOOP,
  });
  const r = cli(dir, "convert", "src");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /sxのあるファイル2個を変換します/);
  assert.match(r.stdout, /src\/A\.tsx: styledにした1か所/);
  assert.match(r.stdout, /src\/sub\/B\.tsx: styledにした1か所/);
  assert.doesNotMatch(r.stdout, /Empty\.tsx|stories|__testfixtures__/);
  assert.equal(read(dir, "src/A.tsx"), LOOP);
  assert.match(cli(dir, "convert", "src", "--lang", "en").stdout, /Converting 2 files that have sx/);
});

test("sxのあるファイルが無いフォルダでは、その旨を出して終わる", () => {
  const dir = project({ "src/Empty.tsx": PLAIN });
  const r = cli(dir, "convert", "src");
  assert.equal(r.status, 0);
  assert.match(r.stdout, /sxのあるファイルは見つかりませんでした: src/);
});

test("無いファイルやフォルダを渡すと、スタックではなく名前を出して止まる。ほかのファイルも変換しない", () => {
  const dir = project({ "src/A.tsx": LOOP });
  const r = cli(dir, "convert", "src/A.tsx", "src/NoSuch.tsx", "--write");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /見つかりません: src\/NoSuch\.tsx/);
  assert.doesNotMatch(r.stderr, /\n\s+at /);
  assert.equal(read(dir, "src/A.tsx"), LOOP);
});

test("フォルダと--writeで、すべてgitに追跡されていて変更が無ければ書き込む", () => {
  const dir = project({ "src/A.tsx": LOOP, "src/sub/B.tsx": LOOP });
  const r = cli(dir, "convert", "src", "--write", "--no-format");
  assert.equal(r.status, 0, r.stderr);
  assert.match(read(dir, "src/A.tsx"), /styled/);
  assert.match(read(dir, "src/sub/B.tsx"), /styled/);
});

for (const [name, setup] of [
  ["変更してコミットしていない", (dir) => fs.appendFileSync(path.join(dir, "src/sub/B.tsx"), "// 作業中\n")],
  ["ステージしてコミットしていない", (dir) => { fs.appendFileSync(path.join(dir, "src/sub/B.tsx"), "// 作業中\n"); run("git", ["add", "src/sub/B.tsx"], dir); }],
  ["gitに追跡されていない", (dir) => fs.copyFileSync(path.join(dir, "src/A.tsx"), path.join(dir, "src/sub/New.tsx"))],
]) {
  test(`フォルダと--writeで、${name}ファイルが1つでもあれば、1つも書かずに名前を出して止まる`, () => {
    const dir = project({ "src/A.tsx": LOOP, "src/sub/B.tsx": LOOP });
    setup(dir);
    const before = read(dir, "src/A.tsx");
    const r = cli(dir, "convert", "src", "--write", "--no-format");
    assert.equal(r.status, 1);
    assert.match(r.stderr, /src\/sub\/(B|New)\.tsx/);
    assert.match(r.stderr, /1つも書き込んでいません/);
    assert.equal(read(dir, "src/A.tsx"), before);
  });
}

test("gitの外でフォルダと--writeを使うと、戻せないので書かない", () => {
  const dir = project({ "src/A.tsx": LOOP }, { git: false });
  const r = cli(dir, "convert", "src", "--write", "--no-format");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /gitの管理下/);
  assert.equal(read(dir, "src/A.tsx"), LOOP);
});

test("外すフォルダ（dist）を直接渡すと、auditと同じく中を読む。gitに追跡されていないので--writeでは書かない", () => {
  const dir = project({ "src/A.tsx": LOOP });
  fs.mkdirSync(path.join(dir, "dist"));
  fs.writeFileSync(path.join(dir, "dist/A.tsx"), LOOP);
  assert.match(cli(dir, "convert", "dist").stdout, /sxのあるファイル1個を変換します/);
  const r = cli(dir, "convert", "dist", "--write", "--no-format");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /dist\/A\.tsx/);
  assert.equal(read(dir, "dist/A.tsx"), LOOP);
});

test("ファイルを1つずつ渡したときは、これまでどおりgitの状態を見ずに書き込む", () => {
  const dir = project({ "src/A.tsx": LOOP });
  fs.appendFileSync(path.join(dir, "src/A.tsx"), "// 作業中\n");
  const r = cli(dir, "convert", "src/A.tsx", "--write", "--no-format");
  assert.equal(r.status, 0, r.stderr);
  assert.match(read(dir, "src/A.tsx"), /styled/);
});

test("読めないファイルがあっても、ほかのファイルは変換し、読めなかったファイルの名前を出して終了コードを1にする", { skip: process.getuid?.() === 0 && "rootでは読み取りの権限を外せません" }, () => {
  const dir = project({ "src/A.tsx": LOOP, "src/B.tsx": LOOP });
  fs.chmodSync(path.join(dir, "src/B.tsx"), 0o000);
  try {
    const r = cli(dir, "convert", "src/A.tsx", "src/B.tsx");
    assert.equal(r.status, 1);
    assert.match(r.stdout, /src\/A\.tsx: styledにした1か所/);
    assert.match(r.stderr, /変換できなかったファイル: src\/B\.tsx/);
  } finally {
    fs.chmodSync(path.join(dir, "src/B.tsx"), 0o644);
  }
});
