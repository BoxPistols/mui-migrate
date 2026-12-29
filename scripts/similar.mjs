#!/usr/bin/env node
// 同じ見た目の指定が複数のファイルにあるものを、共通の部品にまとめる候補として出す。
// 使い方: node scripts/similar.mjs [対象ディレクトリ] [--json] [--propose [--out <file>] [--theme-prefix <名前>]]
// --proposeは、候補を名前の付いたstyledの部品にしたコードの案を出す。--outを付けるとそのファイルに書く（既にあるファイルには書かない）。
// --theme-prefixは、HTMLの要素から作る部品にnameとslotを付け、テーマのcomponentsから変えられる形にする。
// 元のファイルは書き換えない
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { loadConfig, projectDir } from "./lib/config.mjs";
import { loadTypescript } from "./lib/typescript.mjs";
import { findSimilar, proposeShared } from "./lib/similar.mjs";
import { t, withoutLang } from "./lib/lang.mjs";

const cfg = loadConfig();
const args = withoutLang(process.argv.slice(2));
const asJson = args.includes("--json");
const propose = args.includes("--propose");
const outIndex = args.indexOf("--out");
const out = outIndex >= 0 ? args[outIndex + 1] : null;
if (outIndex >= 0 && (!out || out.startsWith("--"))) {
  console.error(t("--outには書き出すファイルの場所を指定してください", "--out needs the path of the file to write"));
  process.exit(2);
}
const prefixIndex = args.indexOf("--theme-prefix");
const themePrefix = prefixIndex >= 0 ? args[prefixIndex + 1] : null;
// MuiChipのようなMUIの部品のキーと重なるので、Muiで始まる名前は受け取らない
if (prefixIndex >= 0 && (!/^[A-Z][A-Za-z0-9]*$/.test(themePrefix ?? "") || themePrefix.startsWith("Mui"))) {
  console.error(t("--theme-prefixには、大文字で始まる英数字の名前を指定してください（例: App）。Muiで始まる名前は、MUIの部品と重なるので使えません", "--theme-prefix needs a name of letters and digits that starts with a capital letter, for example App. Names starting with Mui are reserved for MUI components"));
  process.exit(2);
}
if (prefixIndex >= 0 && !propose) {
  console.error(t("--theme-prefixは--proposeと一緒に使ってください", "Use --theme-prefix together with --propose"));
  process.exit(2);
}
const isValue = (i) => (outIndex >= 0 && i === outIndex + 1) || (prefixIndex >= 0 && i === prefixIndex + 1);
const root = args.find((a, i) => !a.startsWith("--") && !isValue(i)) ?? cfg.srcDir;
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
  const r = proposeShared(engine, groups, { styledTargets: Array.isArray(cfg.styledTargets) ? cfg.styledTargets : [], themePrefix });
  // process.exitは標準出力を書き終える前に止めることがあるので、出し終えたら自然に終わらせる
  if (asJson) console.log(JSON.stringify(r, null, 2));
  else if (!r.items.length) console.log(t("共通の部品にできるsxの組は見つかりませんでした", "No sx groups were found that can become shared components"));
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
      console.error(t(`${out}は既にあります。別の名前を指定してください（既にあるファイルには書きません）`, `${out} already exists. Choose another name (existing files are never overwritten)`));
      process.exitCode = 1;
      return;
    }
    console.log(t(`共通の部品の案を${out}に書きました（${r.items.length}個）。元のファイルは書き換えていません。\n`, `Wrote ${r.items.length} proposed shared components to ${out}. Your files were not changed.\n`));
  } else {
    console.log(t(`共通の部品の案（${r.items.length}個）。共通の場所のファイルに置き、下の場所のsxを部品に置き換えます。--out <file>で書き出せます。\n`, `${r.items.length} proposed shared components. Put them in a shared file and replace the sx at the places below. --out <file> writes them to a file.\n`));
    console.log(r.code);
  }
  for (const it of r.items) {
    console.log(`<${it.element} sx={${it.style}}> → <${it.name}>${it.themeName ? t(`（テーマのキー: ${it.themeName}）`, ` (theme key: ${it.themeName})`) : ""}`);
    for (const p of it.places) console.log(`  ${p.file}:${p.line}`);
  }
  if (themePrefix && r.items.some((it) => !it.themeName)) console.log(t("\nテーマのキーの無いものは、部品を包んでいます。包んだ指定はテーマより後に当たるので、MUIの部品なら、テーマのstyleOverridesかvariantsへ移せないかを先に見てください。", "\nItems without a theme key wrap another component. Wrapped styles apply after the theme, so for MUI components check first whether the styles can move to styleOverrides or variants in the theme."));
  const styledGroups = groups.filter((g) => g.how === "styled").length;
  if (styledGroups) console.log(t(`\nstyledで同じ定義をしている組が${styledGroups}組あります。1つを共通の場所へ移して、ほかはそれをimportしてください（mui-migrate similarで場所が出ます）。`, `\n${styledGroups} group(s) repeat the same styled definition. Move one to a shared place and import it from the others (mui-migrate similar shows where).`));
  console.log(t("\nimportの場所は、元のファイルから見た場所のままです。置いたファイルに合わせて直してください。値が同じでも役目が違うなら、まとめなくてかまいません。", "\nImport paths are relative to the original files; adjust them for the file you put the code in. If the same values serve different roles, there is no need to merge them."));
}

function printGroups() {
  if (!groups.length) {
    console.log(t("2つ以上のファイルに同じ指定がある要素は見つかりませんでした", "No element gets the same styles in two or more files"));
    return;
  }
  console.log(t(`2つ以上のファイルに同じ指定がある要素: ${groups.length}組`, `Elements that get the same styles in two or more files: ${groups.length} group(s)`));
  console.log(t("名前を付けた部品（styled）にして共通の場所に置くと、1か所で直せます。値が同じでも役目が違うなら、まとめなくてかまいません。\n", "Make each a named styled component in a shared place so it can be changed in one place. If the same values serve different roles, there is no need to merge them.\n"));
  for (const g of groups.slice(0, 20)) {
    console.log(t(`<${g.element}> ${g.style}  ${g.places.length}か所`, `<${g.element}> ${g.style}  ${g.places.length} places`));
    for (const p of g.places) console.log(t(`  ${p.file}:${p.line}（${p.how}）`, `  ${p.file}:${p.line} (${p.how})`));
    console.log("");
  }
  if (groups.length > 20) console.log(t(`ほかに${groups.length - 20}組あります。全部は--jsonで出ます。`, `${groups.length - 20} more group(s). --json prints them all.`));
  console.log(t("--proposeを付けると、sxの組を名前の付いたstyledの部品にしたコードの案を出します。", "--propose prints code that turns the sx groups into named styled components."));
}
