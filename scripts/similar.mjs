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
if (outIndex >= 0 && (!out || out.startsWith("--"))) {
  console.error("--outには書き出すファイルの場所を指定してください");
  process.exit(2);
}
const root = args.find((a, i) => !a.startsWith("--") && (outIndex < 0 || i !== outIndex + 1)) ?? cfg.srcDir;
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
  // process.exitは標準出力を書き終える前に止めることがあるので、出し終えたら自然に終わらせる
  if (asJson) console.log(JSON.stringify(r, null, 2));
  else if (!r.items.length) console.log("共通の部品にできるsxの組は見つかりませんでした");
  else printProposal(r);
} else if (asJson) {
  console.log(JSON.stringify(groups, null, 2));
} else {
  printGroups();
}

function printProposal(r) {
  if (out) {
    fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
    try {
      // wx: 既にあるファイルには書かない（確かめてから書くまでの間に作られた場合も）
      fs.writeFileSync(out, r.code, { flag: "wx" });
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
      console.error(`${out}は既にあります。別の名前を指定してください（既にあるファイルには書きません）`);
      process.exitCode = 1;
      return;
    }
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
}

function printGroups() {
  if (!groups.length) {
    console.log("2つ以上のファイルに同じ指定がある要素は見つかりませんでした");
    return;
  }
  console.log(`2つ以上のファイルに同じ指定がある要素: ${groups.length}組`);
  console.log("名前を付けた部品（styled）にして共通の場所に置くと、1か所で直せます。値が同じでも役目が違うなら、まとめなくてかまいません。\n");
  for (const g of groups.slice(0, 20)) {
    console.log(`<${g.element}> ${g.style}  ${g.places.length}か所`);
    for (const p of g.places) console.log(`  ${p.file}:${p.line}（${p.how}）`);
    console.log("");
  }
  if (groups.length > 20) console.log(`ほかに${groups.length - 20}組あります。全部は--jsonで出ます。`);
  console.log("--proposeを付けると、sxの組を名前の付いたstyledの部品にしたコードの案を出します。");
}
