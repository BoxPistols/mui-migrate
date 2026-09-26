// fixtures/*.input.tsx を変換し、*.expected.tsx と一致するか確かめる。
// 使い方: node test/run.mjs（--update で expected を書き直す）
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ts = require("typescript");
const engine = require("../engine.js")(ts);

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures");
const update = process.argv.includes("--update");
let failed = 0;
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".input.tsx"))) {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  const a = engine.analyze(src, { useVars: true });
  const out = engine.apply(src, a.sites.filter((s) => s.status !== "skip").map((s) => ({ site: s, name: s.defaultName })), { placement: "bottom" }).code;
  const expPath = path.join(dir, f.replace(".input.tsx", ".expected.tsx"));
  if (update || !fs.existsSync(expPath)) { fs.writeFileSync(expPath, out); console.log(`書き出し: ${expPath}`); continue; }
  if (fs.readFileSync(expPath, "utf8") !== out) { failed++; console.error(`不一致: ${f}`); } else console.log(`一致: ${f}`);
}
process.exit(failed ? 1 : 0);
