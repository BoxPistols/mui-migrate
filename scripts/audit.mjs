#!/usr/bin/env node
// リポジトリ全体の sx を調べる。使い方: node scripts/audit.mjs [対象ディレクトリ] [--json]
import fs from "node:fs";
import path from "node:path";
import { loadConfig, projectDir } from "./lib/config.mjs";
import { auditDir } from "./lib/audit.mjs";

const cfg = loadConfig();
const asJson = process.argv.includes("--json");
const root = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? cfg.srcDir;
process.chdir(projectDir());
const result = auditDir(root);
const outPath = path.join(".claude", "tmp", "sx-audit.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(result, null, 2));

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}
const count = (p) => result.sites.filter((s) => s.priority === p).length;
console.log(`sx: ${result.sites.length} か所（${new Set(result.sites.map((s) => s.file)).size} ファイル） HIGH ${count("HIGH")} / MEDIUM ${count("MEDIUM")} / LOW ${count("LOW")}`);
console.log(`直書きの色 ${result.rawColors.length} / 直書きの長さ ${result.rawLengths.length}`);
console.log(`詳細: ${outPath}\n`);
console.log("| 優先度 | 場所 | 要素 | ループ | キー数 | 直書き |\n|---|---|---|---|---|---|");
for (const s of result.sites.slice(0, 30)) {
  console.log(`| ${s.priority} | ${s.file}:${s.line} | ${s.element} | ${s.loopDepth} | ${s.keyCount} | ${s.rawCount} |`);
}
