#!/usr/bin/env node
// モードを切り替える。
//   node .claude/mui-migrate/bin/set-mode.mjs <off|warn|new|touched>            自分だけ（config.local.json）
//   node .claude/mui-migrate/bin/set-mode.mjs <off|warn|new|touched> --shared   リポジトリ共通（config.json）
//   node .claude/mui-migrate/bin/set-mode.mjs                                    今のモードを表示
import fs from "node:fs";
import { loadConfig, configPaths, MODES, MODE_LABELS } from "./lib/config.mjs";

const mode = process.argv[2];
const shared = process.argv.includes("--shared");

if (!mode) {
  const cfg = loadConfig();
  console.log(`今のモード: ${cfg.mode}（${MODE_LABELS[cfg.mode]}）`);
  if (process.env.SX_MIGRATION_MODE) console.log("環境変数 SX_MIGRATION_MODE で指定されています");
  process.exit(0);
}
if (!MODES.includes(mode)) {
  console.error(`モードは ${MODES.join(" / ")} のどれかです`);
  process.exit(1);
}
const target = shared ? configPaths().shared : configPaths().local;
let current = {};
try {
  current = JSON.parse(fs.readFileSync(target, "utf8"));
} catch {}
fs.writeFileSync(target, JSON.stringify({ ...current, mode }, null, 2) + "\n");
console.log(`${shared ? "リポジトリ共通" : "自分"}のモードを ${mode}（${MODE_LABELS[mode]}）にしました`);
if (!shared && fs.existsSync(configPaths().local) && process.env.SX_MIGRATION_MODE) {
  console.log("ただし環境変数 SX_MIGRATION_MODE が優先されます");
}
