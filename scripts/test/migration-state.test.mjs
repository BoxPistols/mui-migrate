// 移行の記録と設定を、読めないときに上書きしないことと、調べていないファイルの状態を進めないことを確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const LOOP = "import Box from '@mui/material/Box';\nexport const TaskList = ({ items }) => items.map((i) => <Box key={i} sx={{ p: 1 }} />);\n";
const CLEAN = "export const TaskList = () => null;\n";
const STATE = ".claude/mui-migrate/migration.json";

function project(files = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-state-"));
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(dir, "node_modules"));
  for (const [name, text] of Object.entries({ "package.json": "{}", "src/TaskList.tsx": LOOP, ...files })) write(dir, name, text);
  return dir;
}
const write = (dir, name, text) => {
  fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
  fs.writeFileSync(path.join(dir, name), text);
};
const read = (dir, name) => fs.readFileSync(path.join(dir, name), "utf8");
const script = (name) => (dir, ...args) => spawnSync(process.execPath, [path.join(ROOT, "scripts", name), ...args], { cwd: dir, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: dir } });
const migration = script("migration.mjs");
const setMode = script("set-mode.mjs");
const statusOf = (dir, file = "src/TaskList.tsx") => JSON.parse(read(dir, STATE)).files[file].status;

test("初期設定の前でも、syncとモードの変更が保存先を作る", () => {
  const dir = project();
  const r = migration(dir, "sync");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(statusOf(dir), "detected");
  const other = project();
  assert.equal(setMode(other, "warn").status, 0);
  assert.equal(JSON.parse(read(other, ".claude/mui-migrate/config.local.json")).mode, "warn");
  const shared = project();
  assert.equal(setMode(shared, "warn", "--shared").status, 0);
  assert.equal(JSON.parse(read(shared, ".claude/mui-migrate/config.json")).mode, "warn");
});

test("読めない移行の記録は、理由を出して止まり、上書きしない", () => {
  for (const bad of ['{ "files": { "src/TaskList.tsx": { "status": "ver', "", "[]", "null", '{ "files": [] }', "{}", '{ "files": { "src/TaskList.tsx": { "status": "done" } } }', '{ "files": { "src/TaskList.tsx": null } }']) {
    const dir = project({ [STATE]: bad });
    for (const args of [["sync"], ["set", "src/TaskList.tsx", "converted"], ["summary"], ["next"]]) {
      const r = migration(dir, ...args);
      assert.equal(r.status, 1, `${bad} ${args}`);
      assert.match(r.stderr, /migration\.json/);
      assert.doesNotMatch(r.stderr, /\n\s+at /);
      assert.equal(read(dir, STATE), bad);
    }
  }
});

test("読めない設定は、モードを変えるときに上書きしない", () => {
  for (const bad of ['{ "mode": "new", "lintC', "[]", '"new"']) {
    for (const [file, ...flag] of [["config.local.json"], ["config.json", "--shared"]]) {
      const name = `.claude/mui-migrate/${file}`;
      const dir = project({ [name]: bad });
      const r = setMode(dir, "warn", ...flag);
      assert.equal(r.status, 1);
      assert.ok(r.stderr.includes(file));
      assert.equal(read(dir, name), bad);
    }
  }
  const kept = project({ ".claude/mui-migrate/config.local.json": '{ "useVars": true }' });
  assert.equal(setMode(kept, "warn").status, 0);
  assert.deepEqual(JSON.parse(read(kept, ".claude/mui-migrate/config.local.json")), { useVars: true, mode: "warn" });
});

test("対象のフォルダが無いときは、同期せずに止まる", () => {
  const dir = project();
  migration(dir, "sync");
  const before = read(dir, STATE);
  fs.renameSync(path.join(dir, "src"), path.join(dir, "app"));
  const r = migration(dir, "sync");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /src/);
  assert.equal(read(dir, STATE), before);
});

test("移動したファイルや、対象から外れたファイルを、変換済みに進めない", () => {
  const dir = project();
  migration(dir, "sync");
  fs.mkdirSync(path.join(dir, "src/tasks"));
  fs.renameSync(path.join(dir, "src/TaskList.tsx"), path.join(dir, "src/tasks/TaskList.tsx"));
  const r = migration(dir, "sync");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(statusOf(dir), "detected");
  assert.equal(statusOf(dir, "src/tasks/TaskList.tsx"), "detected");
  assert.match(r.stdout, /見つからない.*src\/TaskList\.tsx/);

  const moved = project({ "lib/Other.tsx": CLEAN });
  migration(moved, "sync");
  write(moved, ".claude/mui-migrate/config.json", '{ "srcDir": "lib" }');
  assert.equal(migration(moved, "sync").status, 0);
  assert.equal(statusOf(moved), "detected", "srcDirの外は調べていないので進めない");
});

test("実在するファイルから最後のsxを取り除いたときは、変換済みにする", () => {
  for (const srcDir of ["src", "./src", "src/"]) {
    const dir = project({ ".claude/mui-migrate/config.json": JSON.stringify({ srcDir }) });
    migration(dir, "sync");
    write(dir, "src/TaskList.tsx", CLEAN);
    const r = migration(dir, "sync");
    assert.match(r.stdout, /変換済みにした/, srcDir);
    assert.equal(statusOf(dir), "converted");
    assert.equal(migration(dir, "set", "src/TaskList.tsx", "verified").status, 0);
    assert.equal(statusOf(dir), "verified");
  }
});

test("存在しないファイルは、変換済みや確認済みにできない", () => {
  const dir = project();
  migration(dir, "sync");
  fs.rmSync(path.join(dir, "src/TaskList.tsx"));
  const before = read(dir, STATE);
  for (const status of ["verified", "converted"]) {
    const r = migration(dir, "set", "src/TaskList.tsx", status);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /src\/TaskList\.tsx/);
    assert.equal(read(dir, STATE), before);
  }
  assert.equal(migration(dir, "set", "src/TaskList.tsx", "excluded", "削除した").status, 0, "除外にはできる");
});

test("srcDirを絶対パスに変えても、同じファイルとして記録を進める", () => {
  const dir = project();
  assert.equal(migration(dir, "sync").status, 0);
  write(dir, ".claude/mui-migrate/config.json", JSON.stringify({ srcDir: path.join(fs.realpathSync(dir), "src") }));
  write(dir, "src/TaskList.tsx", CLEAN);
  const r = migration(dir, "sync");
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(Object.keys(JSON.parse(read(dir, STATE)).files), ["src/TaskList.tsx"]);
  assert.equal(statusOf(dir), "converted");
});

test("無くなったファイルは次の候補に出さず、知らない状態の名前は記録しない", () => {
  const dir = project();
  migration(dir, "sync");
  const before = read(dir, STATE);
  assert.equal(migration(dir, "set", "src/TaskList.tsx", "toString").status, 1);
  assert.equal(read(dir, STATE), before);
  fs.renameSync(path.join(dir, "src/TaskList.tsx"), path.join(dir, "src/Moved.tsx"));
  migration(dir, "sync");
  const out = migration(dir, "next").stdout;
  assert.match(out, /Moved\.tsx/);
  assert.doesNotMatch(out, /TaskList\.tsx/);
});
