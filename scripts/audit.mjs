#!/usr/bin/env node
// リポジトリ全体のsxと、テーマを打ち消す書き方と、styledの部品がテーマから変えられるかを調べる。使い方: node scripts/audit.mjs [対象ディレクトリ] [--json] [--stories]
import fs from "node:fs";
import path from "node:path";
import { loadConfig, projectDir } from "./lib/config.mjs";
import { auditDir } from "./lib/audit.mjs";
import { t } from "./lib/lang.mjs";
import { finish } from "./lib/output.mjs";

const cfg = loadConfig();
const asJson = process.argv.includes("--json");
const root = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? cfg.srcDir;
process.chdir(projectDir());
const stories = process.argv.includes("--stories") || cfg.stories === true;
const result = auditDir(root, { stories });
const outPath = path.join(".claude", "tmp", "sx-audit.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(result, null, 2));

if (asJson) await finish(0, JSON.stringify(result, null, 2));
const count = (p) => result.sites.filter((s) => s.priority === p).length;
const files = new Set(result.sites.map((s) => s.file)).size;
const levels = `HIGH ${count("HIGH")} / MEDIUM ${count("MEDIUM")} / LOW ${count("LOW")}`;
console.log(t(`sx: ${result.sites.length} か所（${files} ファイル） ${levels}`, `sx: ${result.sites.length} places (${files} files) ${levels}`));
console.log(t(`直書きの色 ${result.rawColors.length} / 直書きの長さ ${result.rawLengths.length}`, `Hard-coded colours ${result.rawColors.length} / hard-coded lengths ${result.rawLengths.length}`));
console.log(t(`詳細: ${outPath}\n`, `Details: ${outPath}\n`));
console.log(t("| 優先度 | 場所 | 要素 | ループ | キー数 | 直書き |", "| Priority | Place | Element | Loop depth | Keys | Hard-coded |") + "\n|---|---|---|---|---|---|");
for (const s of result.sites.slice(0, 30)) {
  console.log(`| ${s.priority} | ${s.file}:${s.line} | ${s.element} | ${s.loopDepth} | ${s.keyCount} | ${s.rawCount} |`);
}
if (result.sites.length > 30) console.log(t(`ほか${result.sites.length - 30}件は${outPath}にあります`, `${result.sites.length - 30} more in ${outPath}`));

// テーマを打ち消す書き方。sx・styled・CSSの文字のどこに書いてあっても数える（見本と.tsも対象）
const KINDS = {
  important: ["!important", "!important"],
  doubled: ["クラスの重ね書き", "doubled class"],
  reach: ["ほかの部品のクラスへの指定", "another component's class"],
};
const active = result.overrides.filter((o) => !o.allowed);
const kindCount = (k) => active.filter((o) => o.kind === k).length;
const allowed = result.overrides.length - active.length;
console.log(
  t(
    `\nテーマを打ち消す書き方: !important ${kindCount("important")} / クラスの重ね書き ${kindCount("doubled")} / ほかの部品のクラスへの指定 ${kindCount("reach")}${allowed ? `（理由を書いて残したもの ${allowed}）` : ""}`,
    `\nStyles that override the theme by force: !important ${kindCount("important")} / doubled classes ${kindCount("doubled")} / another component's class ${kindCount("reach")}${allowed ? ` (kept with a reason: ${allowed})` : ""}`,
  ),
);
const strong = active.filter((o) => o.kind !== "reach");
if (strong.length) {
  console.log(t("\n| 種類 | 場所 | 書いてある文字 |", "\n| Kind | Place | Text |") + "\n|---|---|---|");
  for (const o of strong.slice(0, 30)) console.log(`| ${t(...KINDS[o.kind])} | ${o.file}:${o.line} | \`${o.text}\` |`);
  if (strong.length > 30) console.log(t(`ほか${strong.length - 30}件は${outPath}にあります`, `${strong.length - 30} more in ${outPath}`));
}

// styledの部品が、テーマのcomponentsから変えられるか（scripts/lib/theme-reach.mjs）。候補を示すだけで、検査では止めない
if (result.styled.length) {
  const of = (kind) => result.styled.filter((s) => s.kind === kind);
  const shared = of("element").filter((s) => s.exported);
  const local = of("element").length - shared.length;
  const unknown = of("unknown").length;
  console.log(
    t(
      `\nstyledの部品: ${result.styled.length}（テーマから変えられる ${of("named").length} / 変えられずexportしている ${shared.length} / 変えられないがファイルの中だけで使う ${local} / 部品を包んだもの ${of("component").length}${unknown ? ` / 判定できない ${unknown}` : ""}）`,
      `\nstyled components: ${result.styled.length} (the theme can restyle ${of("named").length} / not restylable and exported ${shared.length} / not restylable but used in one file ${local} / wrapping a component ${of("component").length}${unknown ? ` / unclear ${unknown}` : ""})`,
    ),
  );
  if (shared.length) {
    console.log(t("変えられずexportしているものは、nameとslotの組がそろっていません。複数の画面で使う部品なら、styledの2つめの引数に両方を付けます。", "Exported components below lack the name and slot pair, so the theme cannot restyle them. If several screens use one, pass both in the second argument of styled."));
    console.log(t("\n| 部品 | 場所 | 要素 |", "\n| Component | Place | Element |") + "\n|---|---|---|");
    for (const s of shared.slice(0, 30)) console.log(`| ${s.component ?? "default"} | ${s.file}:${s.line} | ${s.target} |`);
    if (shared.length > 30) console.log(t(`ほか${shared.length - 30}件は${outPath}にあります`, `${shared.length - 30} more in ${outPath}`));
  }
}
