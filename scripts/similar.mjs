#!/usr/bin/env node
// 同じ見た目の指定が複数のファイルにあるものを、共通の部品にまとめる候補として出す。
// 使い方: node scripts/similar.mjs [対象ディレクトリ] [--json] [--propose [--out <file>]]
// --proposeは、候補を名前の付いたstyledの部品にしたコードの案を出す。--outを付けるとそのファイルに書く（既にあるファイルには書かない）。
// 元のファイルは書き換えない
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { loadConfig, projectDir } from "./lib/config.mjs";
import { loadTypescript } from "./lib/typescript.mjs";
import { findSimilar, proposeShared } from "./lib/similar.mjs";

const cfg = loadConfig();
const args = process.argv.slice(2);
const asJson = args.includes("--json");
const propose = args.includes("--propose");
const outIndex = args.indexOf("--out");
const out = outIndex >= 0 ? args[outIndex + 1] : null;
const root = args.find((a, i) => !a.startsWith("--") && i !== outIndex + 1) ?? cfg.srcDir;
process.chdir(projectDir());
let ts;
try {
  ts = loadTypescript(projectDir());
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
const groups = findSimilar(ts, root);
if (propose) {
  const engine = createRequire(import.meta.url)("../engine/engine.js")(ts);
  const r = proposeShared(engine, groups);
  if (asJson) {
    console.log(JSON.stringify(r, null, 2));
    process.exit(0);
  }
  if (!r.items.length) {
    console.log("共通の部品にできるsxの組は見つかりませんでした");
    process.exit(0);
  }
  if (out) {
    if (fs.existsSync(out)) {
      console.error(`${out}は既にあります。別の名前を指定してください（既にあるファイルには書きません）`);
      process.exit(1);
    }
    fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
    fs.writeFileSync(out, r.code);
    console.log(`共通の部品の案を${out}に書きました（${r.items.length}個）。元のファイルは書き換えていません。\n`);
  } else {
    console.log(`共通の部品の案（${r.items.length}個）。共通の場所のファイルに置き、下の場所のsxを部品に置き換えます。--out <file>で書き出せます。\n`);
    console.log(r.code);
  }
  for (const it of r.items) {
    console.log(`<${it.element} sx={${it.style}}> → <${it.name}>`);
    for (const p of it.places) console.log(`  ${p.file}:${p.line}`);
  }
  const styledGroups = groups.filter((g) => g.how === "styled").length;
  if (styledGroups) console.log(`\nstyledで同じ定義をしている組が${styledGroups}組あります。1つを共通の場所へ移して、ほかはそれをimportしてください（mui-migrate similarで場所が出ます）。`);
  console.log("\nimportの場所は、元のファイルから見た場所のままです。置いたファイルに合わせて直してください。値が同じでも役目が違うなら、まとめなくてかまいません。");
  process.exit(0);
}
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
console.log("--proposeを付けると、sxの組を名前の付いたstyledの部品にしたコードの案を出します。");
