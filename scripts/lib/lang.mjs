// 出力の言語。--lang en、環境変数 MUI_MIGRATE_LANG=en、設定の lang: "en" のどれかで英語にする（既定は日本語）。
// 環境変数は設定より優先する（MUI_MIGRATE_LANG=ja で、設定が英語でも日本語に戻せる）
import { loadConfig } from "./config.mjs";

function configLang() {
  try {
    return loadConfig().lang;
  } catch {
    return undefined;
  }
}

const argv = process.argv.slice(2);
const flag = argv.includes("--lang=en") || argv.some((a, i) => a === "en" && argv[i - 1] === "--lang");
export const EN = flag || (process.env.MUI_MIGRATE_LANG ?? configLang()) === "en";
export const t = (ja, en) => (EN ? en : ja);
