// convertが、構文の誤りのある結果を書き込まないことと、戻せないファイルへ書かないことを確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const run = (cmd, args, cwd, env = {}) => spawnSync(cmd, args, { cwd, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: cwd, ...env } });
const cli = (dir, args, env) => run(process.execPath, [path.join(ROOT, "cli/mui-migrate.mjs"), ...args], dir, env);
const git = (dir, ...args) => run("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", ...args], dir);

function project(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-safe-"));
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"));
  for (const [name, text] of Object.entries({ "package.json": "{}", ".gitignore": "node_modules\n", ...files })) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  return dir;
}
const LOOP = "import Box from '@mui/material/Box';\nexport const TaskList = ({ items }) => items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n";
const TYPO = "import Typography from '@mui/material/Typography';\nexport const A = () => <Typography sx={{ typography: 'body2', }} />;\n";

test("末尾のカンマのある指定を、正しいTSXのまま書き込む", () => {
  const dir = project({ "a.tsx": TYPO });
  const r = cli(dir, ["convert", "--write", "--no-format", "a.tsx"]);
  assert.equal(r.status, 0, r.stderr);
  const out = fs.readFileSync(path.join(dir, "a.tsx"), "utf8");
  assert.match(out, /<Typography variant="body2" component="p" \/>/);
  const again = cli(dir, ["convert", "--write", "--no-format", "a.tsx"]);
  assert.equal(again.status, 0);
  assert.equal(fs.readFileSync(path.join(dir, "a.tsx"), "utf8"), out);
});

for (const [label, src] of [["ループの中", LOOP], ["ループの外", TYPO]]) {
  test(`構文の誤りのある結果は書き込まず、理由を出して1で終わる（${label}）`, () => {
    const broken = `${src}const broken = ;\n`;
    const dir = project({ "broken.tsx": broken, "ok.tsx": LOOP });
    const r = cli(dir, ["convert", "--write", "--no-format", "broken.tsx", "ok.tsx"]);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /broken\.tsx.*構文/);
    assert.equal(fs.readFileSync(path.join(dir, "broken.tsx"), "utf8"), broken);
    assert.match(fs.readFileSync(path.join(dir, "ok.tsx"), "utf8"), /styled/, "ほかのファイルは変換する");
    assert.equal(cli(dir, ["convert", "broken.tsx"]).status, 1, "ドライランでも1で終わる");
  });
}

test("フォルダの変換で、シンボリックリンクの先の管理外のファイルを書き換えない", () => {
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-outside-"));
  const real = path.join(outside, "Shared.tsx");
  fs.writeFileSync(real, LOOP);
  const dir = project({ "src/A.tsx": LOOP });
  fs.symlinkSync(real, path.join(dir, "src/Shared.tsx"));
  git(dir, "init", "-q", "-b", "main");
  git(dir, "add", "-A");
  git(dir, "commit", "-qm", "base");
  const r = cli(dir, ["convert", "--write", "--no-format", "src"]);
  assert.equal(fs.readFileSync(real, "utf8"), LOOP);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /シンボリックリンク.*Shared\.tsx/);
  assert.match(fs.readFileSync(path.join(dir, "src/A.tsx"), "utf8"), /styled/);
  // フォルダと一緒に、リンクを名前で渡したとき
  git(dir, "commit", "-qam", "converted");
  const named = cli(dir, ["convert", "--write", "--no-format", "src", "src/Shared.tsx"]);
  assert.equal(named.status, 1);
  assert.equal(fs.readFileSync(real, "utf8"), LOOP);
});

test("Gitの状態を取得できないときは、フォルダの変換で1つも書き込まない", () => {
  const real = run("sh", ["-c", "command -v git"], ROOT).stdout.trim();
  for (const failing of ["status", "ls-files"]) {
    const dir = project({ "src/A.tsx": LOOP });
    git(dir, "init", "-q", "-b", "main");
    git(dir, "add", "-A");
    git(dir, "commit", "-qm", "base");
    const bin = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-git-"));
    fs.writeFileSync(path.join(bin, "git"), `#!/bin/sh\nfor a in "$@"; do [ "$a" = "${failing}" ] && { echo "fatal: ${failing} failed" >&2; exit 128; }; done\nexec "${real}" "$@"\n`, { mode: 0o755 });
    const r = cli(dir, ["convert", "--write", "--no-format", "src"], { PATH: `${bin}${path.delimiter}${process.env.PATH}` });
    assert.equal(r.status, 1, failing);
    assert.match(r.stderr, new RegExp(`${failing} failed`));
    assert.equal(fs.readFileSync(path.join(dir, "src/A.tsx"), "utf8"), LOOP);
  }
});
