// 配布する中身（package.jsonのfiles）だけでCLIが動くことを確かめる。
// リポジトリの中では動いても、配布に入れ忘れたファイルがあると、入れた先でだけ止まるため
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { pluginFiles } from "../build-plugin.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

const packed = (() => {
  const r = spawnSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { cwd: ROOT, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout)[0].files.map((f) => f.path);
})();

// 配布する中身を、プロジェクトのnode_modulesに入れた形で並べる
function install() {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-pkg-")));
  const dest = path.join(dir, "node_modules", "mui-migrate");
  for (const file of packed) {
    fs.mkdirSync(path.dirname(path.join(dest, file)), { recursive: true });
    fs.copyFileSync(path.join(ROOT, file), path.join(dest, file));
  }
  fs.symlinkSync(path.join(ROOT, "node_modules", "typescript"), path.join(dir, "node_modules", "typescript"));
  fs.mkdirSync(path.join(dir, "src"));
  fs.writeFileSync(path.join(dir, "package.json"), "{}");
  fs.writeFileSync(
    path.join(dir, "src", "List.tsx"),
    "import Box from '@mui/material/Box';\nexport const List = ({ items }: { items: string[] }) => <Box>{items.map((t) => <Box key={t} sx={{ p: 2 }}>{t}</Box>)}</Box>;\n",
  );
  const run = (...args) => spawnSync(process.execPath, [path.join(dest, PKG.bin["mui-migrate"]), ...args], { cwd: dir, encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: dir } });
  return { dir, run };
}

test("配布する中身に、実行の入口と、そこから読むファイルがすべて入っている", () => {
  const set = new Set(packed);
  assert.ok(set.has(PKG.bin["mui-migrate"]), "binのファイルが配布に入っていません");
  const missing = [];
  for (const file of packed.filter((f) => /\.(mjs|js)$/.test(f))) {
    const src = fs.readFileSync(path.join(ROOT, file), "utf8");
    for (const m of src.matchAll(/^\s*(?:import|export)\b[^;]*?\bfrom\s*["'](\.\.?\/[^"']+)["']|\bimport\(\s*["'](\.\.?\/[^"']+)["']\s*\)/gm)) {
      const target = path.posix.normalize(path.posix.join(path.posix.dirname(file), m[1] || m[2]));
      // 書き出すコードの見本の中のimport（${…}を含む）は、このツールが読むファイルではない
      if (target.includes("${")) continue;
      if (!set.has(target)) missing.push(`${file} → ${target}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("配布する中身だけで、audit・convert・modernize・upgrade-check・similarが動く", () => {
  const { dir, run } = install();
  // checkは、Gitで比べられないと0で終わらない
  spawnSync("git", ["init", "-q"], { cwd: dir });
  for (const args of [["audit", "src"], ["convert", "src/List.tsx"], ["modernize", "--list"], ["upgrade-check", "src"], ["similar", "src"], ["check", "--staged"]]) {
    const r = run(...args);
    assert.equal(r.status, 0, `${args.join(" ")}: ${r.stderr}`);
  }
  assert.match(run("convert", "src/List.tsx").stdout, /styled\('div'\)/);
});

test("プロジェクトに入れてあるとき、initはどのマシンでも同じに書ける形で案内する", () => {
  const { dir, run } = install();
  const r = run("init");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /from "mui-migrate\/eslint-plugin"/);
  assert.match(r.stdout, /npx --no mui-migrate check --staged/);
  assert.ok(!r.stdout.includes(dir), "案内にこのマシンの絶対パスが出ています");
  assert.equal(PKG.exports["./eslint-plugin"], "./eslint-plugin/index.js");
});

test("--versionはpackage.jsonのバージョンを出し、プラグインとESLintプラグインのバージョンもそろっている", () => {
  const r = spawnSync(process.execPath, [path.join(ROOT, "cli/mui-migrate.mjs"), "--version"], { encoding: "utf8" });
  assert.equal(r.stdout.trim(), PKG.version);
  const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));
  assert.equal(read(".claude-plugin/plugin.json").version, PKG.version);
  assert.equal(read(".claude-plugin/marketplace.json").metadata.version, PKG.version);
  assert.equal(read("eslint-plugin/package.json").version, PKG.version);
});

test("--helpは終了コード0で使い方を出し、知らないコマンドは終了コード1で止まる", () => {
  const cli = (...args) => spawnSync(process.execPath, [path.join(ROOT, "cli/mui-migrate.mjs"), ...args], { encoding: "utf8" });
  const help = cli("--help");
  assert.equal(help.status, 0);
  for (const name of ["init", "modernize", "audit", "convert", "check", "similar", "upgrade-check", "compare-storybook"]) assert.match(help.stdout, new RegExp(`^  ${name}\\b`, "m"));
  assert.match(cli("--help", "--lang", "en").stdout, /^Usage: /);
  const unknown = cli("nope");
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /知らないコマンドです: nope/);
});

test("プラグインの中身に、フックとスキルが${CLAUDE_PLUGIN_ROOT}から呼ぶファイルがすべて入っている", () => {
  const set = new Set(pluginFiles());
  for (const f of [".claude-plugin/plugin.json", "hooks/hooks.json", "package.json"]) assert.ok(set.has(f), f);
  const missing = [];
  for (const file of [...set].filter((f) => /^(skills|agents|hooks)\//.test(f) && /\.(md|json)$/.test(f))) {
    for (const m of fs.readFileSync(path.join(ROOT, file), "utf8").matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([\w./-]+\.m?js)/g)) {
      if (!set.has(m[1])) missing.push(`${file} → ${m[1]}`);
    }
  }
  assert.deepEqual(missing, []);
  // 本・Storybook・検証の画面は配らない
  assert.ok(![...set].some((f) => /^(zenn|storybook|visual-test|sandbox)\//.test(f)));
});

test("marketplaceは、プラグインの中身だけを置いたブランチを指す", () => {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude-plugin/marketplace.json"), "utf8"));
  assert.deepEqual(m.plugins[0].source, { source: "github", repo: "BoxPistols/mui-migrate", ref: "plugin" });
});

test("書き出したプラグインは、それだけでmarketplaceとして足せる", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-plugin-"));
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts/build-plugin.mjs"), path.join(dir, "out")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const market = JSON.parse(fs.readFileSync(path.join(dir, "out/.claude-plugin/marketplace.json"), "utf8"));
  assert.equal(market.plugins[0].source, "./");
  const lock = JSON.parse(fs.readFileSync(path.join(dir, "out/package-lock.json"), "utf8"));
  assert.deepEqual(Object.keys(lock.packages).filter(Boolean), ["node_modules/typescript"]);
  for (const f of ["README.md", "README.ja.md"]) assert.match(fs.readFileSync(path.join(ROOT, f), "utf8"), /\/plugin marketplace add BoxPistols\/mui-migrate@plugin\n/);
});

// バージョンを上げたときに、READMEと解説の中のリリースのURLが古いまま残らないようにする
test("READMEと解説のリリースのURLは、package.jsonのバージョンを指す", () => {
  const { version } = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const files = ["README.md", "README.ja.md", ...["rules", "rules/en"].flatMap((dir) => fs.readdirSync(path.join(ROOT, dir)).filter((name) => name.endsWith(".md")).map((name) => `${dir}/${name}`))];
  const stale = [];
  for (const file of files) {
    for (const match of fs.readFileSync(path.join(ROOT, file), "utf8").matchAll(/releases\/download\/v([0-9.]+)\/[a-z-]+-([0-9.]+)\.tgz/g)) {
      if (match[1] !== version || match[2] !== version) stale.push(`${file}: ${match[0]}`);
    }
  }
  assert.deepEqual(stale, []);
});
