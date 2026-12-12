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

// 引数の --lang <値> と --lang=<値> を取り除いた残り。値を対象のフォルダとして読まないように、各コマンドはこれを使う
export const withoutLang = (list) => list.filter((a, i) => a !== "--lang" && !a.startsWith("--lang=") && list[i - 1] !== "--lang");

const argv = process.argv.slice(2);
const at = argv.indexOf("--lang");
const flag = at >= 0 ? argv[at + 1] : argv.find((a) => a.startsWith("--lang="))?.slice("--lang=".length);
// 優先の順: 引数 > 環境変数 > 設定
export const EN = (flag ?? process.env.MUI_MIGRATE_LANG ?? configLang()) === "en";
export const t = (ja, en) => (EN ? en : ja);
