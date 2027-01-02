// 設定の読み込み。優先順: 環境変数 SX_MIGRATION_MODE（CI 用）> config.local.json（各自）> config.json（リポジトリ共通）> 既定値
import fs from "node:fs";
import path from "node:path";

export const MODES = ["off", "warn", "new", "touched"];

export const MODE_LABELS = {
  off: "停止（何もしない）",
  warn: "検知のみ（知らせるが直さない）",
  new: "新しく書く分だけ（変更した行の違反を直させる）",
  touched: "触ったファイルも少し直す（変更行に加え、同じファイルのループ内 sx を別コミットで直す提案をする）",
};

export const MODE_LABELS_EN = {
  off: "off (nothing is checked)",
  warn: "warn (reported, not fixed)",
  new: "new (problems in changed lines must be fixed)",
  touched: "touched (as new, and suggests converting loop sx in the same file as a separate commit)",
};

const DEFAULTS = {
  mode: "new",
  srcDir: "src",
  // ESLint の JSON 出力を返すコマンド。対象ファイルは末尾に付けて渡す。--no は、ESLintが無いときの自動ダウンロードを止める
  // （後ろの -- が無いと、npmがESLintのオプションを自分のものとして読む）
  lintCommand: "npx --no -- eslint --no-warn-ignored --format json",
  // 違反として扱うルール ID（部分一致）。空配列ならすべてのルールを対象にする
  lintRules: ["mui-migrate/", "no-raw-values", "no-restyle"],
  // 見た目の差分テストのコマンド。未設定なら「変換済み・未確認」で止まる
  vrtCommand: "",
  // styled に移した色の書き方。"fallback" は (theme.vars || theme).palette（どのテーマでも動く）、
  // true は theme.vars.palette（CSS 変数のテーマと themeCssVarsAugmentation の型がある前提）、false は theme.palette
  useVars: "fallback",
  // 直書きの値とテーマの値の対応。プロジェクトのテーマに合わせて書いたものだけを自動で置き換える
  //   colors: { "#1976d2": "primary.main" }（色は palette のパス）
  //   spacingUnit: 8（theme.spacing(1) のpx。0 なら長さは置き換えない）
  //   common: true（#fff / #000 を common.white / common.black にする。テーマで palette.common を変えていないときだけ有効にする）
  tokens: { common: false, colors: {}, spacingUnit: 0 },
  // true にすると、ループの変数などで変わる値も styled に移す（条件で切り替わる値は真偽値の props と variants、
  // 文字列の値は CSS 変数）。props の名前は条件から機械的に決めるので、既定では移さず、変換しない理由として知らせる
  dynamicProps: false,
  // trueにすると、Storybookの見本（*.stories.*）のsxもauditと検査の対象にする。
  // 見本は「こう書く」の手本として写されるので、手本にしたいプロジェクトで有効にする
  stories: false,
  // true にすると、'use client' の無いファイルを styled に移さない（サーバーコンポーネントでは styled を呼べないため）。
  // 書かなければ、Next.js の App Router（package.json に next があり、app か src/app のフォルダがある）のときだけ true になる
  serverComponents: null,
  // MUI以外の部品（ライブラリの部品、自作の部品）のうち、classNameを受け取ると確かめたものの名前（例: ["TextField", "DataTable.Col"]）。
  // styled(部品)は指定をclassNameで渡すので、既定ではMUI以外の部品のsxを移さず、ここに書いた名前だけ移す
  styledTargets: [],
};

/**
 * サーバーコンポーネントを使うプロジェクトか。設定の serverComponents が true / false ならそれに従う。
 * file を渡すと、そのファイルから上へたどって最初に見つかった package.json の場所で判定する（モノレポの子のアプリ）
 */
export function serverComponentsFor(dir, config, file) {
  if (typeof config.serverComponents === "boolean") return config.serverComponents;
  const root = path.resolve(dir);
  let at = file ? path.dirname(path.resolve(root, file)) : root;
  while (!fs.existsSync(path.join(at, "package.json")) && at !== root && path.dirname(at) !== at) at = path.dirname(at);
  const pkg = readJson(path.join(at, "package.json"));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  return Boolean(deps.next) && (fs.existsSync(path.join(at, "app")) || fs.existsSync(path.join(at, "src", "app")));
}

/** ファイルの先頭の指示の並び（コメントは飛ばす）に 'use client' があるか。正規表現の後戻りを避けて1回だけ読む */
export function hasUseClient(src) {
  let i = 0;
  while (i < src.length) {
    if (/\s/.test(src[i]) || src[i] === ";") { i++; continue; }
    if (src.startsWith("//", i)) { const end = src.indexOf("\n", i); if (end < 0) return false; i = end + 1; continue; }
    if (src.startsWith("/*", i)) { const end = src.indexOf("*/", i + 2); if (end < 0) return false; i = end + 2; continue; }
    const q = src[i];
    if (q !== "'" && q !== '"') return false;
    const end = src.indexOf(q, i + 1);
    if (end < 0) return false;
    if (src.slice(i + 1, end) === "use client") return true;
    i = end + 1;
  }
  return false;
}

export function projectDir() {
  return process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
}

function readJson(p) {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return {};
  }
}

/**
 * 書き直す前に読むJSON。無ければnull、読めない・オブジェクトでないときは、上書きして消さないように理由をつけて止める
 */
export function readJsonToUpdate(p) {
  let text;
  try {
    text = fs.readFileSync(p, "utf8");
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw new Error(`${p} を読めません（${e.code ?? e.message}）。書き換えずに終わります`);
  }
  let value;
  try {
    value = JSON.parse(text);
  } catch (e) {
    throw new Error(`${p} をJSONとして読めません（${e.message}）。書き換えずに終わります。内容を直してから、もう一度実行してください`);
  }
  if (!isRecord(value)) throw new Error(`${p} の内容がオブジェクト（{ ... }）ではありません。書き換えずに終わります。内容を直してから、もう一度実行してください`);
  return value;
}

export const isRecord = (v) => typeof v === "object" && v !== null && !Array.isArray(v);

export function configPaths(root = projectDir()) {
  const dir = path.join(root, ".claude", "mui-migrate");
  return { shared: path.join(dir, "config.json"), local: path.join(dir, "config.local.json") };
}

export function loadConfig(root = projectDir()) {
  const { shared, local } = configPaths(root);
  const cfg = { ...DEFAULTS, ...readJson(shared), ...readJson(local) };
  // tokens は一部だけ書かれることがあるので、書かれていない項目を既定で補う
  cfg.tokens = { ...DEFAULTS.tokens, ...cfg.tokens };
  const envMode = process.env.SX_MIGRATION_MODE;
  if (envMode) cfg.mode = envMode;
  if (!MODES.includes(cfg.mode)) cfg.mode = DEFAULTS.mode;
  return cfg;
}
