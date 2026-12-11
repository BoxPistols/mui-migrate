#!/usr/bin/env node
// 同じ見た目の指定が複数のファイルにあるものを、共通の部品にまとめる候補として出す。使い方: node scripts/similar.mjs [対象ディレクトリ] [--json]
import { loadConfig, projectDir } from "./lib/config.mjs";
import { loadTypescript } from "./lib/typescript.mjs";
import { findSimilar } from "./lib/similar.mjs";

const cfg = loadConfig();
const asJson = process.argv.includes("--json");
const root = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? cfg.srcDir;
process.chdir(projectDir());
let ts;
try {
  ts = loadTypescript(projectDir());
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
const groups = findSimilar(ts, root);
if (asJson) {
  console.log(JSON.stringify(groups, null, 2));
  process.exit(0);
}
if (!groups.length) {
  console.log("2つ以上のファイルに同じ指定がある要素は見つかりませんでした");
  process.exit(0);
}
console.log(`2つ以上のファイルに同じ指定がある要素: ${groups.length}組`);
console.log("名前を付けた部品（styled）にして共通の場所に置くと、1か所で直せます。値が同じでも役目が違うなら、まとめなくてかまいません。\n");
for (const g of groups.slice(0, 20)) {
  console.log(`<${g.element}> ${g.style}  ${g.places.length}か所`);
  for (const p of g.places) console.log(`  ${p.file}:${p.line}（${p.how}）`);
  console.log("");
}
if (groups.length > 20) console.log(`ほかに${groups.length - 20}組あります。全部は --json で出ます。`);
