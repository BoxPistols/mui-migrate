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

const DEFAULTS = {
  mode: "new",
  srcDir: "src",
  // ESLint の JSON 出力を返すコマンド。対象ファイルは末尾に付けて渡す
  lintCommand: "npx eslint --no-warn-ignored --format json",
  // 違反として扱うルール ID（部分一致）。空配列ならすべてのルールを対象にする
  lintRules: ["mui-migrate/", "no-raw-values", "no-restyle"],
  // 見た目の差分テストのコマンド。未設定なら「変換済み・未確認」で止まる
  vrtCommand: "",
};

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

export function configPaths(root = projectDir()) {
  const dir = path.join(root, ".claude", "mui-migrate");
  return { shared: path.join(dir, "config.json"), local: path.join(dir, "config.local.json") };
}

export function loadConfig(root = projectDir()) {
  const { shared, local } = configPaths(root);
  const cfg = { ...DEFAULTS, ...readJson(shared), ...readJson(local) };
  const envMode = process.env.SX_MIGRATION_MODE;
  if (envMode) cfg.mode = envMode;
  if (!MODES.includes(cfg.mode)) cfg.mode = DEFAULTS.mode;
  return cfg;
}
