// 自動修正で使う変換エンジンを用意する。CLI・Hook・変換ページと同じ engine を使い、直し方を揃える。
// 配布の tarball では同じフォルダの engine.cjs（npm pack のときに写す）、リポジトリの中では ../../engine/engine.js を読む
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const localRequire = createRequire(import.meta.url);
const SUPPORTED_MAJORS = [5, 6];

function engineFactory() {
  try {
    return localRequire("./engine.cjs");
  } catch (e) {
    if (e.code !== "MODULE_NOT_FOUND") throw e;
    return localRequire("../../engine/engine.js");
  }
}

// typescript 7 は engine が使う JavaScript の API を持たないので、5系と6系だけを使う
const isSupported = (ts) =>
  SUPPORTED_MAJORS.includes(Number(String(ts?.version ?? "").split(".")[0])) && typeof ts.createSourceFile === "function";

function tryTypescript(from) {
  try {
    const ts = createRequire(from)("typescript");
    return isSupported(ts) ? ts : null;
  } catch {
    return null;
  }
}

const engines = new Map();

// 使える typescript が無いときは null。ルールは検知だけを続け、自動修正を出さない
export function engineFor(cwd) {
  if (!engines.has(cwd)) {
    let engine = null;
    try {
      const ts = tryTypescript(path.join(cwd, "package.json")) ?? tryTypescript(import.meta.url);
      if (ts) engine = engineFactory()(ts);
    } catch {
      engine = null;
    }
    engines.set(cwd, engine);
  }
  return engines.get(cwd);
}

const sharedConfigs = new Map();

// CLI と Hook が読む .claude/mui-migrate/config.json。ルールのオプションに無い項目はここから補う
// （tokens や useVars を2か所に書かなくて済むように）
function sharedConfig(cwd) {
  if (!sharedConfigs.has(cwd)) {
    let config = {};
    for (const name of ["config.json", "config.local.json"]) {
      try {
        config = { ...config, ...JSON.parse(fs.readFileSync(path.join(cwd, ".claude", "mui-migrate", name), "utf8")) };
      } catch {
        // 設定が無い、または読めないときは既定のまま
      }
    }
    sharedConfigs.set(cwd, config);
  }
  return sharedConfigs.get(cwd);
}

// 指摘の文を英語にするか。環境変数 MUI_MIGRATE_LANG が設定の lang より優先する（CLIと同じ）
export const englishFor = (cwd) => (process.env.MUI_MIGRATE_LANG ?? sharedConfig(cwd).lang) === "en";

// common（#fff / #000 を common.white / common.black にする）は、テーマで palette.common を変えていると色が変わるので、
// 明示されたときだけ有効にする
export const tokensFor = (cwd, option) => ({ common: false, ...(option ?? sharedConfig(cwd).tokens) });

// 既定の "fallback" は (theme.vars || theme).palette。CSS 変数を使わないテーマでも実行時に落ちない
export const useVarsFor = (cwd, option) => option ?? sharedConfig(cwd).useVars ?? "fallback";

// 変数で変わる値を props と variants、CSS 変数に移すか。props の名前を機械的に決めるので、明示されたときだけ有効にする
export const dynamicPropsFor = (cwd, option) => (option ?? sharedConfig(cwd).dynamicProps) === true;

// MUI以外の部品のうち、classNameを受け取ると確かめたものの名前。ここに無いMUI以外の部品のsxは移さない
export const styledTargetsFor = (cwd, option) => {
  const value = option ?? sharedConfig(cwd).styledTargets;
  return Array.isArray(value) ? value : [];
};

// サーバーコンポーネントでは styled() を呼べないので、'use client' の無いファイルを styled に移さない。
// 設定に書かなければ、Next.js の App Router（package.json に next があり、app か src/app のフォルダがある）のときだけ有効にする
// file を渡すと、そのファイルから上へたどって最初に見つかった package.json の場所で判定する（モノレポの子のアプリ）
export function serverComponentsFor(cwd, option, file) {
  const value = option ?? sharedConfig(cwd).serverComponents;
  if (typeof value === "boolean") return value;
  const root = path.resolve(cwd);
  let at = file ? path.dirname(path.resolve(root, file)) : root;
  while (!fs.existsSync(path.join(at, "package.json")) && at !== root && path.dirname(at) !== at) at = path.dirname(at);
  let pkg = {};
  try {
    pkg = JSON.parse(fs.readFileSync(path.join(at, "package.json"), "utf8"));
  } catch {
    // package.json が無い、または読めないときは使わないものとして扱う
  }
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  return Boolean(deps.next) && (fs.existsSync(path.join(at, "app")) || fs.existsSync(path.join(at, "src", "app")));
}

export const TOKENS_SCHEMA = {
  type: "object",
  properties: {
    common: { type: "boolean" },
    colors: { type: "object", additionalProperties: { type: "string" } },
    spacingUnit: { type: "number", minimum: 0 },
  },
  additionalProperties: false,
};
