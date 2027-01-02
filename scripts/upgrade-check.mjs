#!/usr/bin/env node
// MUIをv9へ上げるときに書き換えが要る箇所を、種類ごとの件数で出す。書き換えない。
// 使い方: node scripts/upgrade-check.mjs [dir] [--files] [--json]
// 出力は件数とファイル数だけで、コードを含まない（--filesを付けたときだけファイルの場所も出す）
import path from "node:path";
import { projectDir } from "./lib/config.mjs";
import { loadTypescript } from "./lib/typescript.mjs";
import { countUpgrade } from "./lib/upgrade-check.mjs";
import { t, withoutLang } from "./lib/lang.mjs";

const args = withoutLang(process.argv.slice(2));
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

// 種類の名前はJSONとテストで日本語のまま使うので、英語は表示のときだけ置き換える
const KIND_EN = [
  [/^要素の数（(.+)）$/, "Elements ($1)"],
  [/^sxの数（(.+)）$/, "sx ($1)"],
  [/^System props（(.+)）$/, "System props ($1)"],
  [/^消えたprops（(.+)）$/, "Removed prop ($1)"],
  [/^消えたアイコン（(.+)）$/, "Removed icons ($1)"],
  [/^GridLegacy・Grid2のimport$/, "GridLegacy / Grid2 imports"],
  [/^GridLegacyの書き方（.+）$/, "GridLegacy props (item, xs to xl)"],
  [/^値が式で決まらないGridのdirection（.+）$/, "Grid direction set by an expression (rewrite it if it is column or column-reverse)"],
  [/^Gridのdirection（.+）$/, "Grid direction column (removed in v9)"],
  [/^値が式で決まらないcolor（.+）$/, "Typography color set by an expression (kept if it is a palette name, otherwise a system prop)"],
  [/^消えたクラス名・styleOverridesのキー（(.+)）$/, "Removed class name or styleOverrides key ($1)"],
];
const kindLabel = (kind) => t(kind, KIND_EN.reduce((s, [re, en]) => (re.test(s) ? s.replace(re, en) : s), kind));

function printReport() {
  console.log(
    t(
      `@mui/material: ${r.muiVersion ?? "package.jsonに無い"}  読んだファイル: ${r.fileCount}  MUIを使うファイル: ${r.muiFileCount}`,
      `@mui/material: ${r.muiVersion ?? "not in package.json"}  files read: ${r.fileCount}  files using MUI: ${r.muiFileCount}`,
    ),
  );
  const group = (pred, title) => {
    const rows = r.rows.filter((x) => pred(x.kind));
    if (!rows.length) return;
    console.log(`\n${title}`);
    for (const x of rows) {
      console.log(t(`  ${x.kind}: ${x.count}（${x.files.length}ファイル）`, `  ${kindLabel(x.kind)}: ${x.count} (${x.files.length} files)`));
      if (showFiles) for (const f of x.files) console.log(`    ${f}`);
    }
  };
  group((k) => k.startsWith("要素の数") || k.startsWith("sxの数"), t("部品とsxの数（書き方の傾向）", "Components and sx (how the code is written)"));
  group((k) => k.startsWith("System props"), t("v9で消えたSystem props（codemod: npx @mui/codemod@latest v9.0.0/system-props <path>）", "System props removed in v9 (codemod: npx @mui/codemod@latest v9.0.0/system-props <path>)"));
  group((k) => k.startsWith("消えたprops") || k.startsWith("消えたアイコン"), t("v9で消えたprops・アイコン（codemod: npx @mui/codemod@latest deprecations/all <path>）", "Props and icons removed in v9 (codemod: npx @mui/codemod@latest deprecations/all <path>)"));
  group((k) => k.startsWith("Grid") || k.includes("Gridのdirection"), t("Gridの書き換え", "Grid changes"));
  group((k) => k.startsWith("値が式で決まらないcolor"), t("値を見て判断が要るもの", "Needs a look at the value"));
  group((k) => k.startsWith("消えたクラス名"), t("テーマとCSSの書き換え（文字列で探した目安。部品のクラス以外にも当たることがある）", "Theme and CSS changes (found by text search, so other classes can match too)"));
  const systemProps = r.rows.filter((x) => x.kind.startsWith("System props")).reduce((n, x) => n + x.count, 0);
  if (systemProps) {
    console.log(t(`\nSystem propsのcodemodは、${systemProps}か所をsxへ書き換えます。codemodの後にmui-migrate auditで増えたsxを見て、繰り返しのものはmui-migrate convertでstyledへ移せます。`, `\nThe system props codemod rewrites ${systemProps} places to sx. After it, run mui-migrate audit to see the new sx, and move the ones rendered in loops to styled with mui-migrate convert.`));
  }
  console.log(t("上げる前と後の見た目は、mui-migrate compare-storybookで比べられます。", "Compare the look before and after the upgrade with mui-migrate compare-storybook."));
}

// 表の定義より後で呼ぶ。process.exitは標準出力を書き終える前に止めることがあるので、JSONを出したら自然に終わらせる
if (args.includes("--json")) console.log(JSON.stringify(showFiles ? r : { ...r, rows: r.rows.map(({ files, ...x }) => ({ ...x, fileCount: files.length })) }, null, 2));
else printReport();
