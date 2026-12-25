// 変換例の検査が、期待するファイルの無いときに通らないことを確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("期待するファイルが無ければ失敗し、作るのは--updateのときだけ", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-run-"));
  fs.symlinkSync(path.join(ENGINE, "..", "node_modules"), path.join(dir, "node_modules"));
  fs.cpSync(ENGINE, path.join(dir, "engine"), { recursive: true });
  const missing = path.join(dir, "engine/test/fixtures/task-list.expected.tsx");
  const want = fs.readFileSync(missing, "utf8");
  fs.rmSync(missing);
  const run = (...args) => spawnSync(process.execPath, [path.join(dir, "engine/test/run.mjs"), ...args], { encoding: "utf8" });
  const r = run();
  assert.equal(r.status, 1);
  assert.match(r.stderr, /task-list\.expected\.tsx/);
  assert.equal(fs.existsSync(missing), false);
  assert.equal(run("--update").status, 0);
  assert.equal(fs.readFileSync(missing, "utf8"), want);
  assert.equal(run().status, 0);
});
