#!/usr/bin/env node
// MUIをv9へ上げるときに書き換えが要る箇所を、種類ごとの件数で出す。書き換えない。
// 使い方: node scripts/upgrade-check.mjs [dir] [--files] [--json]
// 出力は件数とファイル数だけで、コードを含まない（--filesを付けたときだけファイルの場所も出す）
import path from "node:path";
import { projectDir } from "./lib/config.mjs";
import { loadTypescript } from "./lib/typescript.mjs";
import { countUpgrade } from "./lib/upgrade-check.mjs";

const args = process.argv.slice(2);
const showFiles = args.includes("--files");
const root = path.resolve(projectDir(), args.find((a) => !a.startsWith("--")) ?? ".");
let ts;
try {
  ts = loadTypescript(projectDir());
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
const r = countUpgrade(ts, root);
// process.exitは標準出力を書き終える前に止めることがあるので、JSONを出したら自然に終わらせる
if (args.includes("--json")) console.log(JSON.stringify(showFiles ? r : { ...r, rows: r.rows.map(({ files, ...x }) => ({ ...x, fileCount: files.length })) }, null, 2));
else printReport();

function printReport() {
  console.log(`@mui/material: ${r.muiVersion ?? "package.jsonに無い"}  読んだファイル: ${r.fileCount}  MUIを使うファイル: ${r.muiFileCount}`);
  const group = (pred, title) => {
    const rows = r.rows.filter((x) => pred(x.kind));
    if (!rows.length) return;
    console.log(`\n${title}`);
    for (const x of rows) {
      console.log(`  ${x.kind}: ${x.count}（${x.files.length}ファイル）`);
      if (showFiles) for (const f of x.files) console.log(`    ${f}`);
    }
  };
  group((k) => k.startsWith("要素の数") || k.startsWith("sxの数"), "部品とsxの数（書き方の傾向）");
  group((k) => k.startsWith("System props"), "v9で消えたSystem props（codemod: npx @mui/codemod@latest v9.0.0/system-props <path>）");
  group((k) => k.startsWith("消えたprops") || k.startsWith("消えたアイコン"), "v9で消えたprops・アイコン（codemod: npx @mui/codemod@latest deprecations/all <path>）");
  group((k) => k.startsWith("Grid") || k.includes("Gridのdirection"), "Gridの書き換え");
  group((k) => k.startsWith("値が式で決まらないcolor"), "値を見て判断が要るもの");
  group((k) => k.startsWith("消えたクラス名"), "テーマとCSSの書き換え（文字列で探した目安。部品のクラス以外にも当たることがある）");
  const systemProps = r.rows.filter((x) => x.kind.startsWith("System props")).reduce((n, x) => n + x.count, 0);
  if (systemProps) {
    console.log(`\nSystem propsのcodemodは、${systemProps}か所をsxへ書き換えます。codemodの後にmui-migrate auditで増えたsxを見て、繰り返しのものはmui-migrate convertでstyledへ移せます。`);
  }
  console.log("上げる前と後の見た目は、mui-migrate compare-storybookで比べられます。");
}
