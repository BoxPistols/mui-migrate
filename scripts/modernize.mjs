#!/usr/bin/env node
// mui-migrate modernize: MUIの既定の見た目を、情報の多い画面に合う形へ寄せるテーマの設定を作る。
//   mui-migrate modernize                       設定のファイルの中身を表示する（書き込まない）
//   mui-migrate modernize --out src/theme/modern.ts   ファイルに書く（あるときは --force で上書き）
//   mui-migrate modernize --list                レシピの一覧を表示する
//   オプション: --recipes flat,ripple,compact,corners,text,spacing,motion,color（入れるレシピ。既定は全部。labelは書かなくても必ず入る）
//               --density props|enhance（enhance は v9.6 以降の unstable_enhanceDensity を使う）
//               --touch-target 32（enhance のときの、標準の大きさの操作部品の高さ）
//               --radius 4（角の丸み。既定は4。theme にすると、元のテーマの値のまま）
//               --focus-ring theme|css（付けなければ、入っているMUIのバージョンから決める）
//   MUI X の日付の欄（@mui/x-date-pickers v8以降）が入っていれば、その設定も自動で足す
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { RECIPES, DEFAULTS, DATE_PICKERS, toSource } from "../modern/recipes.mjs";
import { t } from "./lib/lang.mjs";

const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
const value = (flag) => (has(flag) ? args[args.indexOf(flag) + 1] : undefined);

// 対象のプロジェクトに入っているパッケージ（既定は @mui/material）のバージョン。見つからなければ null
export function muiVersion(root = process.cwd(), name = "@mui/material") {
  try {
    const pkg = createRequire(path.join(root, "package.json")).resolve(`${name}/package.json`);
    const [major, minor] = JSON.parse(fs.readFileSync(pkg, "utf8")).version.split(".").map(Number);
    return { major, minor };
  } catch {
    return null;
  }
}

// 日付の欄の設定を足すパッケージ。v7までの欄はTextFieldで描かれ、ほかの欄の設定がそのまま効くので、足さない
export const datePickers = (root) => DATE_PICKERS.find((name) => muiVersion(root, name)?.major >= 8) ?? false;

// 動くラベルを止めることがこのリセットの前提なので、選んだレシピにlabelを必ず足す
export function withLabel(list) {
  const picked = list?.split(",").map((s) => s.trim()).filter(Boolean);
  return picked && ["label", ...picked.filter((id) => id !== "label")];
}

const atLeast = (v, major, minor) => v && (v.major > major || (v.major === major && v.minor >= minor));

function main() {
  if (has("--list")) {
    for (const r of RECIPES) console.log(`${r.id.padEnd(8)} ${t(r.title, r.titleEn)}\n         ${t(r.complaint, r.complaintEn)}`);
    return;
  }
  const version = muiVersion();
  const density = value("--density") ?? DEFAULTS.density;
  // テーマの focusVisible は v9.4 から。バージョンが分からないときは、どのバージョンでも動く書き方にする
  const focusRing = value("--focus-ring") ?? (atLeast(version, 9, 4) ? "theme" : "css");
  // テーマの motion.reducedMotion は v9.1 から。バージョンが分からないときは書かない
  const reducedMotion = Boolean(atLeast(version, 9, 1));
  if (density === "enhance" && version && !atLeast(version, 9, 6)) {
    console.error(t(`--density enhance は @mui/material 9.6 以降で使えます（入っているのは ${version.major}.${version.minor}）。--density props を使ってください`, `--density enhance needs @mui/material 9.6 or later (installed: ${version.major}.${version.minor}). Use --density props`));
    process.exit(1);
  }
  let source;
  try {
    source = toSource({
      recipes: withLabel(value("--recipes")),
      density,
      focusRing,
      reducedMotion,
      datePickers: datePickers(),
      touchTarget: value("--touch-target") === undefined ? undefined : Number(value("--touch-target")),
      radius: value("--radius") === undefined || value("--radius") === "theme" ? value("--radius") : Number(value("--radius")),
    });
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
  const out = value("--out");
  if (!out) return void process.stdout.write(source);
  const file = path.resolve(out);
  if (fs.existsSync(file) && !has("--force")) {
    console.error(t(`${out} はすでにあります。上書きするときは --force を付けてください`, `${out} already exists. Pass --force to overwrite it`));
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, source);
  console.log(`${t(`テーマの設定を書きました: ${out}`, `Wrote the theme file: ${out}`)}
${t("使い方: 自分のテーマの設定を渡して、テーマを作る", "Usage: pass your own theme options to create the theme")}

  import { createModernTheme } from './${path.basename(out).replace(/\.tsx?$/, "")}';
  const theme = createModernTheme({ palette: { primary: { main: '#3346D3' } } });

${t("画面のコードに elevation や size を直接書いている箇所は、テーマより優先されます。次のように探せます", "Places that set elevation or size directly in the JSX take priority over the theme. Find them with")}

  grep -rnE 'elevation=\\{|size="(medium|large)"|disableElevation=\\{false\\}|disableRipple=\\{false\\}|shrink' src`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) main();
