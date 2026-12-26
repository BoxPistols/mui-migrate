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
  // *.expected.tsx は --all（すべての sx を styled にする）、*.default.expected.tsx は既定の移行の結果、
  // *.props.expected.tsx は、変わる値を props と CSS 変数に移す指定（dynamicProps）を付けた移行の結果
  const a = engine.analyze(src, { useVars: true });
  const outputs = {
    ".expected.tsx": engine.apply(src, a.sites.filter((s) => s.status !== "skip").map((s) => ({ site: s, name: s.defaultName })), { placement: "bottom" }).code,
    ".default.expected.tsx": engine.migrate(src, { useVars: true, placement: "bottom" }).code,
    ".props.expected.tsx": engine.migrate(src, { useVars: true, placement: "bottom", dynamicProps: true }).code,
  };
  for (const [suffix, out] of Object.entries(outputs)) {
    const expPath = path.join(dir, f.replace(".input.tsx", suffix));
    const label = f.replace(".input.tsx", suffix);
    if (!update && !fs.existsSync(expPath)) { failed++; console.error(`期待するファイルがありません: ${label}（作るときは --update）`); continue; }
    if (update) { fs.writeFileSync(expPath, out); console.log(`書き出し: ${label}`); continue; }
    if (fs.readFileSync(expPath, "utf8") !== out) { failed++; console.error(`不一致: ${label}`); } else console.log(`一致: ${label}`);
  }
}
process.exit(failed ? 1 : 0);
