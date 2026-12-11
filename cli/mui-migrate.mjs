#!/usr/bin/env node
// mui-migrate: sx の監査と変換。書き込みは --write を付けたときだけ行う（既定はドライラン）。
//   mui-migrate audit [dir]                       sx の箇所を優先度付きで一覧にする
//   mui-migrate convert <file...> [--write]       変換結果を差分で表示する。--write でファイルを書き換える
//   mui-migrate check [--staged | --range <ref>]  変更した行だけを検査する（pre-commit / CI 用）
//   mui-migrate init                              対象のプロジェクトに設定を作り、残りの手順を表示する
//   mui-migrate modernize [--out <file>]          影・リップル・大きさなどを今の画面向けに寄せるテーマの設定を作る（scripts/modernize.mjs）
//   オプション: --vars（theme.vars.palette を使う） --no-vars（theme.palette を使う）
//               どちらも付けなければ設定の useVars（既定は (theme.vars || theme).palette。どのテーマでも動く）
//               --after-imports（定義を import の直後に置く）
//               --no-format（--write のあと、プロジェクトの prettier があっても掛けない）
//               --all（繰り返し描画されないsxもstyledにする。既定は繰り返し描画のsxだけをstyledにし、
//                      ほかはsxのまま値を直す） --json（auditをJSONで出す）
//               --props（ループの変数などで変わる値も styled に移す。条件で切り替わる値は props と variants、
//                        文字列の値は CSS 変数にする。設定の dynamicProps: true でも同じ）
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { loadRules, ruleForChange, ruleForStep, ruleForSkipReason, ruleLine } from "../rules/rules.mjs";
import { loadTypescript } from "../scripts/lib/typescript.mjs";
import { loadConfig, configPaths } from "../scripts/lib/config.mjs";

const rules = loadRules();

// typescript は対象プロジェクトのものを使う（プラグインとして配布されたとき、この場所には node_modules が無い）
// audit と check は別のプロセスに任せ、そちらで読むので、ここでは convert のときだけ読む（知らせが2回出ないように）
const localRequire = createRequire(import.meta.url);
let engineCache;
function engineOf() {
  if (engineCache) return engineCache;
  try {
    engineCache = localRequire("../engine/engine.js")(loadTypescript(process.cwd()));
  } catch (e) {
    console.error(e.message);
    return process.exit(2);
  }
  return engineCache;
}
const HERE = path.dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
const cmd = args[0];
const flags = new Set(args.filter((a) => a.startsWith("--")));
const positional = args.slice(1).filter((a) => !a.startsWith("--"));
const config = loadConfig();
const opts = {
  useVars: flags.has("--no-vars") ? false : flags.has("--vars") ? true : config.useVars,
  placement: flags.has("--after-imports") ? "afterImports" : "bottom",
  scope: flags.has("--all") ? "all" : "loop",
  tokens: config.tokens,
  dedupe: true,
  dynamicProps: flags.has("--props") || config.dynamicProps === true,
};

// engine の文言のうち、--props で移した値の知らせと、--props で移せるかもしれない「残した理由」
const DYNAMIC_NOTE = /props（.*）と variants に移しました|CSS 変数（.*）に移しました|props の名前を決められない/;
const DYNAMIC_REASON = /変数 .* を参照しています|配列の sx|三項演算子で切り替える sx/;

function printDiff(file, before, after) {
  const ops = engineOf().lineDiff(before.split("\n"), after.split("\n"));
  console.log(`--- ${file}\n+++ ${file}（変換後）`);
  let ctx = [];
  let shown = 0;
  ops.forEach((o, idx) => {
    const sign = o.type === "add" ? "+" : o.type === "del" ? "-" : " ";
    if (sign === " ") {
      ctx.push(`  ${o.text}`);
      if (ctx.length > 3) ctx.shift();
      return;
    }
    const near = ops.slice(Math.max(0, idx - 3), idx).every((x) => x.type === "same");
    if (near && shown > 0) console.log("  …");
    ctx.forEach((l) => console.log(l));
    ctx = [];
    console.log(`${sign} ${o.text}`);
    shown++;
  });
  console.log("");
}

function prettierBin() {
  const p = path.join(process.cwd(), "node_modules", ".bin", "prettier");
  return fs.existsSync(p) ? p : null;
}

function convert(files) {
  if (flags.has("--json")) { console.error("--json は audit だけで使えます"); process.exit(1); }
  if (!files.length) { console.error("変換するファイルを指定してください"); process.exit(1); }
  const write = flags.has("--write");
  const prettier = write && !flags.has("--no-format") ? prettierBin() : null;
  let changed = 0;
  for (const file of files) {
    const src = fs.readFileSync(file, "utf8");
    // .jsx / .js には型の指定（as typeof ...）を書けない
    const r = engineOf().migrate(src, { ...opts, typescript: /\.[cm]?tsx?$/.test(file) });
    if (!r.changed) { console.log(`${file}: 変換する箇所がありません`); continue; }
    changed++;
    const styledCount = r.steps.filter((s) => s.kind === "styled").length;
    const refineCount = r.steps.filter((s) => s.kind === "refine").length;
    const summary = [styledCount && `styledにした${styledCount}か所`, refineCount && `sxのまま直した${refineCount}か所`].filter(Boolean).join("、");
    if (write) {
      fs.writeFileSync(file, r.code);
      let formatted = "";
      if (prettier) {
        const p = spawnSync(prettier, ["--write", file], { encoding: "utf8" });
        formatted = p.status === 0 ? "、prettier で整形しました" : "（prettier の整形に失敗）";
      }
      console.log(`${file}: ${summary}を書き換えました${formatted}${r.syntaxErrors ? `（構文エラー${r.syntaxErrors}件。確認してください）` : ""}`);
    } else {
      printDiff(file, src, r.code);
      console.log(`${file}: ${summary}（ドライラン。書き込むには --write）`);
    }
    if (r.notice) console.log(`  ${r.notice}`);
    // 直した理由を、当たる解説とMUI公式のページで示す（同じ解説は1回だけ）
    const ruleIds = new Set();
    for (const s of r.steps) {
      if (s.kind === "refine") {
        console.log(`  sxのまま${s.line}行目 <${s.tag}>: ${s.changes.join(" / ")}`);
        s.changes.forEach((c) => ruleIds.add(ruleForChange(c)));
      } else {
        ruleIds.add(ruleForStep(s));
        // styledに移すときにテーマの値へ置き換えた直書き（設定のtokens）も、何を何にしたかを出す
        if (s.changes.length) console.log(`  styledにした${s.line}行目 <${s.tag}>: ${s.changes.join(" / ")}`);
        s.changes.forEach((c) => ruleIds.add(ruleForChange(c)));
        // props と CSS 変数に移した値は、名前を機械的に決めている。確かめられるように、何を足したかを出す
        const moved = s.warnings.filter((w) => DYNAMIC_NOTE.test(w));
        if (moved.length) console.log(`  styledにした${s.line}行目 <${s.tag}>: ${moved.join(" / ")}`);
        if (moved.length) ruleIds.add("dynamic-sx-in-loop");
      }
    }
    for (const n of r.notes) {
      console.log(`  注意${n}`);
      ruleIds.add(ruleForChange(n));
    }
    for (const s of r.skipped) {
      console.log(`  残した${s.line}行目 <${s.tag}>: ${s.reasons.join(" / ") || "対象外"}`);
      s.reasons.forEach((reason) => ruleIds.add(ruleForSkipReason(reason)));
    }
    if (!opts.dynamicProps && r.skipped.some((s) => s.reasons.some((reason) => DYNAMIC_REASON.test(reason)))) {
      console.log("  変数で変わる値は、--props を付けると styled に移せます（条件で切り替わる値は props と variants、文字列の値は CSS 変数）");
    }
    for (const id of ruleIds) if (id) console.log(`  ${ruleLine(rules, id)}`);
    console.log("");
  }
  if (!write && changed) console.log("ファイルは変更していません。内容を確認したら --write を付けて実行してください。");
}

// 対象のプロジェクトで最初に1回実行する。設定を作り、手で行う残りの手順を、そのまま貼れる形で表示する。
// すでにある設定は書き換えない
function init() {
  const root = process.cwd();
  const { shared } = configPaths(root);
  const rel = (p) => path.relative(root, p) || ".";
  if (fs.existsSync(shared)) {
    console.log(`設定はすでにあります: ${rel(shared)}（書き換えていません）`);
  } else {
    fs.mkdirSync(path.dirname(shared), { recursive: true });
    const initial = {
      mode: "new",
      srcDir: fs.existsSync(path.join(root, "src")) ? "src" : ".",
      useVars: "fallback",
      tokens: { common: false, colors: {}, spacingUnit: 0 },
    };
    fs.writeFileSync(shared, JSON.stringify(initial, null, 2) + "\n");
    console.log(`設定を作りました: ${rel(shared)}`);
  }
  const ignore = path.join(root, ".gitignore");
  const wanted = [".claude/mui-migrate/config.local.json", ".claude/tmp/"];
  const current = fs.existsSync(ignore) ? fs.readFileSync(ignore, "utf8") : "";
  const missing = wanted.filter((line) => !current.split(/\r?\n/).includes(line));
  if (missing.length) {
    fs.writeFileSync(ignore, current + (current && !current.endsWith("\n") ? "\n" : "") + missing.join("\n") + "\n");
    console.log(`.gitignore に足しました: ${missing.join("、")}`);
  }
  const cli = path.join(HERE, "mui-migrate.mjs");
  const plugin = path.join(HERE, "..", "eslint-plugin", "index.js");
  console.log(`
残りの手順（必要なものだけ）

1. ESLint で検知と自動修正（eslint --fix）を使う。eslint.config.js に足す:

   import muiMigrate from "${plugin}";
   // 配列に足す
   { files: ["${fs.existsSync(path.join(root, "src")) ? "src/" : ""}**/*.{tsx,jsx}"], ...muiMigrate.configs.recommended },

2. コミット前に、変更した行だけを検査する（.husky/pre-commit など）:

   node "${cli}" check --staged

3. いまある sx を調べて、機械的に直せる分を直す:

   node "${cli}" audit
   node "${cli}" convert <ファイル>          差分を表示するだけ
   node "${cli}" convert <ファイル> --write  書き込む

4. 直書きの色と余白も自動で置き換えるには、${rel(shared)} の tokens に、テーマと照らした対応を書く:

   "tokens": { "common": false, "colors": { "#1976d2": "primary.main" }, "spacingUnit": 8 }

   common は、テーマが palette.common を変えていないときだけ true にする（#fff / #000 を common.white / common.black にする）。
   spacingUnit は theme.spacing(1) のpx。

5. styled の色は (theme.vars || theme).palette の形で出る（どのテーマでも動く）。
   CSS 変数のテーマで themeCssVarsAugmentation の型を入れているなら、useVars を true にすると theme.vars.palette になる。`);
}

const delegate = (script) => {
  const r = spawnSync(process.execPath, [path.join(HERE, "..", "scripts", script), ...args.slice(1)], { stdio: "inherit" });
  process.exit(r.status ?? 1);
};

if (cmd === "audit") delegate("audit.mjs");
else if (cmd === "convert") convert(positional);
else if (cmd === "check") delegate("check-changes.mjs");
else if (cmd === "init") init();
else if (cmd === "modernize") delegate("modernize.mjs");
else {
  console.log("使い方: mui-migrate init | modernize [--out <file>] [--list] | audit [dir] | convert <file...> [--write] [--all] [--props] [--vars | --no-vars] [--after-imports] | check [--staged | --range <ref>]");
  process.exit(cmd ? 1 : 0);
}
