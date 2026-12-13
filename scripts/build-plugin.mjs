#!/usr/bin/env node
// Claude Codeのプラグインとして配る中身だけを、1つのフォルダに書き出す。
// marketplaceはリポジトリのブランチ`plugin`を指す。リポジトリの直下を指すと、本の画像なども含めて約83MBを写すため
// 使い方: node scripts/build-plugin.mjs <書き出し先>
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// CLIとESLintプラグインの中身（package.jsonのfiles）に、プラグインだけが使うものを足す
export function pluginFiles() {
  const r = spawnSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { cwd: ROOT, encoding: "utf8" });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(r.stderr || r.stdout);
  const files = JSON.parse(r.stdout)[0].files.map((f) => f.path);
  const walk = (dir) =>
    fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  const extra = [...walk("skills"), ...walk("agents"), ...walk("hooks"), ".claude-plugin/plugin.json", ".claude-plugin/icon.png", "docs/CLAUDE.md.append", "LICENSE", "README.ja.md"];
  return [...new Set([...files, ...extra])].sort();
}

function main() {
  const out = process.argv[2];
  if (!out) {
    console.error("使い方: node scripts/build-plugin.mjs <書き出し先>");
    process.exit(2);
  }
  const dest = path.resolve(out);
  if (fs.existsSync(dest) && fs.readdirSync(dest).some((f) => f !== ".git")) {
    console.error(`${out}は空ではありません。空のフォルダを指定してください`);
    process.exit(2);
  }
  const files = pluginFiles();
  for (const file of files) {
    fs.mkdirSync(path.dirname(path.join(dest, file)), { recursive: true });
    fs.copyFileSync(path.join(ROOT, file), path.join(dest, file));
  }
  // このブランチだけでmarketplaceとして足せるようにする（/plugin marketplace add BoxPistols/mui-migrate@plugin）。
  // mainのmarketplaceを足すと、リポジトリ全体（本の画像を含む）を取得するため
  const market = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude-plugin", "marketplace.json"), "utf8"));
  market.plugins = market.plugins.map((p) => ({ ...p, source: "./" }));
  fs.writeFileSync(path.join(dest, ".claude-plugin", "marketplace.json"), JSON.stringify(market, null, 2) + "\n");
  // Claude Codeは、ロックファイルがあるとプラグインの依存を入れる。開発用の道具まで入らないように、
  // 実行に要るもの（typescript）だけのpackage.jsonとロックファイルにする
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  delete pkg.devDependencies;
  delete pkg.scripts;
  fs.writeFileSync(path.join(dest, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
  const lock = spawnSync("npm", ["install", "--package-lock-only", "--ignore-scripts", "--no-audit", "--no-fund"], { cwd: dest, encoding: "utf8" });
  if (lock.error) throw lock.error;
  if (lock.status !== 0) throw new Error(lock.stderr || lock.stdout);
  console.log(`${files.length}ファイルを書き出しました: ${dest}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
