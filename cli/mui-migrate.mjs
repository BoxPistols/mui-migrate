#!/usr/bin/env node
// mui-migrate: sx の監査と変換。書き込みは --write を付けたときだけ行う（既定はドライラン）。
//   mui-migrate audit [dir]                       sx の箇所を優先度付きで一覧にする
//   mui-migrate convert <file|dir...> [--write]   変換結果を差分で表示する。--write でファイルを書き換える
//   mui-migrate check [--staged | --range <ref>]  変更した行だけを検査する（pre-commit / CI 用）
//   mui-migrate init                              対象のプロジェクトに設定を作り、残りの手順を表示する
//   mui-migrate upgrade-check [dir]               MUIをv9へ上げるときに書き換えが要る箇所を種類ごとに数える（scripts/upgrade-check.mjs）
//   mui-migrate compare-storybook <前> <後>       変換の前と後に組み立てたStorybookを全ストーリーで撮って比べる（scripts/compare-storybook.mjs）
//   mui-migrate icons [dir] [--out <file>]       使っているアイコンを集め、1枚のHTMLで探せるようにする（skills/mui-icons/scripts/icons.mjs）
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
import { translateEngineMessage } from "../web/src/engine-messages.mjs";
import { loadConfig, configPaths, projectDir, serverComponentsFor } from "../scripts/lib/config.mjs";
import { EN, t, withoutLang } from "../scripts/lib/lang.mjs";

// --lang en（または環境変数 MUI_MIGRATE_LANG=en、設定の lang: "en"）で、表示を英語にする（scripts/lib/lang.mjs）。
// engine の文言は日本語のまま返るので、変換ページと同じ表（web/src/engine-messages.mjs）で置き換える
const msg = (text) => (EN ? translateEngineMessage(text) : text);
const rules = loadRules(EN ? path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "rules", "en") : undefined);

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
const positional = withoutLang(args.slice(1)).filter((a) => !a.startsWith("--"));
const config = loadConfig();
const opts = {
  useVars: flags.has("--no-vars") ? false : flags.has("--vars") ? true : config.useVars,
  placement: flags.has("--after-imports") ? "afterImports" : "bottom",
  scope: flags.has("--all") ? "all" : "loop",
  tokens: config.tokens,
  dedupe: true,
  dynamicProps: flags.has("--props") || config.dynamicProps === true,
  styledTargets: Array.isArray(config.styledTargets) ? config.styledTargets : [],
};

// engine の文言のうち、--props で移した値の知らせと、--props で移せるかもしれない「残した理由」
const DYNAMIC_NOTE = /props（.*）と variants に移しました|CSS 変数（.*）に移しました|props の名前を決められない/;
const DYNAMIC_REASON = /変数 .* を参照しています|配列の sx|三項演算子で切り替える sx/;

function printDiff(file, before, after) {
  const ops = engineOf().lineDiff(before.split("\n"), after.split("\n"));
  console.log(`--- ${file}\n+++ ${file}${t("（変換後）", " (converted)")}`);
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

const isLink = (f) => fs.lstatSync(f).isSymbolicLink();

// gitで戻せないファイル（追跡されていない、変更やステージがコミットされていない、リンクなので書き込み先が別のファイル）を返す。
// gitの管理下でなければnull。gitの状態を取得できないときは、戻せるとは言えないので止める
function unrevertable(files) {
  const top = spawnSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" });
  if (top.status !== 0) return null;
  const git = (args) => {
    const r = spawnSync("git", ["--literal-pathspecs", ...args, "--", ...files], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    if (r.status === 0 && !r.error) return r.stdout;
    console.error(t(`gitの状態を取得できないので、1つも書き込んでいません: ${(r.stderr || r.error?.message || "").trim()}`, `Nothing was written because the git status could not be read: ${(r.stderr || r.error?.message || "").trim()}`));
    return process.exit(1);
  };
  const tracked = new Set(git(["ls-files", "-z"]).split("\0").filter(Boolean).map((f) => path.resolve(f)));
  const changed = new Set(git(["status", "--porcelain=v1", "-z", "--untracked-files=all"]).split("\0").filter(Boolean).map((e) => path.resolve(top.stdout.trim(), e.slice(3))));
  return files.filter((f) => isLink(f) || !tracked.has(path.resolve(f)) || changed.has(path.resolve(f)));
}

// 渡された場所をファイルの一覧にする。フォルダは、auditと同じ決まり（scripts/lib/ignore.mjsのフォルダを外す。見本は設定のstoriesのときだけ）で
// 中を集め、sxを書いているファイルだけを残す。渡したフォルダ自身は外すフォルダの名前でも読む（auditと同じ）
async function convertTargets(paths) {
  const missing = paths.filter((p) => !fs.existsSync(p));
  if (missing.length) {
    console.error(missing.map((p) => t(`見つかりません: ${p}`, `Not found: ${p}`)).join("\n"));
    process.exit(1);
  }
  const dirs = paths.filter((p) => fs.statSync(p).isDirectory());
  if (!dirs.length) return { files: paths, dirs };
  const { walk, isTarget } = await import("../scripts/lib/audit.mjs");
  const stories = flags.has("--stories") || config.stories === true;
  const files = [];
  for (const p of paths) {
    if (!dirs.includes(p)) { files.push(p); continue; }
    const all = walk(p, [], (f) => isTarget(f, { stories }));
    const links = all.filter(isLink);
    if (links.length) console.log(t(`シンボリックリンクは、書き込み先が別のファイルになるので外しました: ${links.join("、")}`, `Skipped symbolic links, because writing to them changes another file: ${links.join(", ")}`));
    const found = all.filter((f) => !links.includes(f)).filter((f) => /\bsx\s*=/.test(fs.readFileSync(f, "utf8"))).sort();
    if (!found.length) console.log(t(`sxのあるファイルは見つかりませんでした: ${p}`, `No files with sx were found in ${p}`));
    files.push(...found);
  }
  if (files.length) console.log(t(`sxのあるファイル${files.length}個を変換します`, `Converting ${files.length} files that have sx`) + "\n");
  return { files, dirs };
}

async function convert(paths) {
  if (flags.has("--json")) { console.error(t("--json は audit だけで使えます", "--json works only with audit")); process.exit(1); }
  if (!paths.length) {
    console.error(t(
      "変換するファイルかフォルダを指定してください（例: mui-migrate convert src）。sxのあるファイルは`mui-migrate audit`の表で分かります。\n--allは、ループの外のsxもstyledに移す指定です（全ファイルの意味ではありません）",
      "Specify the files or folders to convert (for example: mui-migrate convert src). `mui-migrate audit` lists the files that have sx.\n--all also moves sx outside loops to styled; it does not mean every file",
    ));
    process.exit(1);
  }
  const { files, dirs } = await convertTargets(paths);
  const write = flags.has("--write");
  // フォルダをまとめて書き換えるときは、gitで元に戻せるファイルだけを対象にする。1つでも戻せないものがあれば1つも書かない
  if (write && dirs.length && files.length) {
    const blocked = unrevertable(files);
    if (blocked === null) {
      console.error(t("フォルダを渡して--writeで書き込むのは、gitの管理下だけです（書き換えを元に戻せるように）。1つも書き込んでいません。ファイルを1つずつ渡すと書き込めます", "Writing a folder with --write works only inside a git repository, so the changes can be reverted. Nothing was written. Pass files one by one to write them"));
      process.exit(1);
    }
    if (blocked.length) {
      console.error([
        t("次のファイルは、gitに追跡されていないか、コミットしていない変更があるか、シンボリックリンクなので、書き換えると元に戻せません。1つも書き込んでいません。コミットしてから実行してください:", "These files are untracked, have uncommitted changes, or are symbolic links, so a rewrite could not be reverted. Nothing was written. Commit them first:"),
        ...blocked.map((f) => `  ${f}`),
      ].join("\n"));
      process.exit(1);
    }
  }
  const prettier = write && !flags.has("--no-format") ? prettierBin() : null;
  let changed = 0;
  const failed = [];
  for (const file of files) {
    let src;
    let r;
    try {
      src = fs.readFileSync(file, "utf8");
      // .jsx / .js には型の指定（as typeof ...）を書けない
      r = engineOf().migrate(src, { ...opts, serverComponents: serverComponentsFor(projectDir(), config, file), typescript: /\.[cm]?tsx?$/.test(file) });
    } catch (e) {
      failed.push([file, e.code ?? e.message]);
      continue;
    }
    if (!r.changed) {
      console.log(`${file}: ${t("変換する箇所がありません", "nothing to convert")}`);
      // 変換しなかった理由が同じなら1行にまとめる（サーバーコンポーネントのファイルでは全部の箇所が同じ理由になる）
      const reasons = new Set(r.skipped.flatMap((s) => s.reasons));
      if (reasons.size === 1 && r.skipped.length > 1) console.log(`  ${t(`残した${r.skipped.length}か所`, `Left ${r.skipped.length} places as is`)}: ${msg([...reasons][0])}`);
      else for (const s of r.skipped) console.log(`  ${t(`残した${s.line}行目`, `Left as is, line ${s.line}`)} <${s.tag}>: ${s.reasons.map(msg).join(" / ") || t("対象外", "out of scope")}`);
      continue;
    }
    // 構文の誤りのある結果は、書き込まず、差分も出さない
    if (r.syntaxErrors) {
      const [inSource] = engineOf().checkSyntax(src);
      failed.push([file, inSource
        ? t(`元のファイルに構文の誤りがあります: ${inSource}`, `the file has a syntax error: ${inSource}`)
        : t(`変換した結果に構文の誤りが${r.syntaxErrors}件あります: ${engineOf().checkSyntax(r.code)[0]}`, `the converted code has ${r.syntaxErrors} syntax error(s): ${engineOf().checkSyntax(r.code)[0]}`)]);
      continue;
    }
    changed++;
    const styledCount = r.steps.filter((s) => s.kind === "styled").length;
    const refineCount = r.steps.filter((s) => s.kind === "refine").length;
    const summary = EN
      ? [styledCount && `${styledCount} moved to styled`, refineCount && `${refineCount} fixed in sx`].filter(Boolean).join(", ")
      : [styledCount && `styledにした${styledCount}か所`, refineCount && `sxのまま直した${refineCount}か所`].filter(Boolean).join("、");
    if (write) {
      // 元のファイルが設定どおりに整形されていないと、整形がファイル全体を書き換えて変換の差分が読めなくなる
      const wasFormatted = prettier ? spawnSync(prettier, ["--check", file], { encoding: "utf8" }).status === 0 : false;
      fs.writeFileSync(file, r.code);
      let formatted = "";
      if (prettier && !wasFormatted) {
        formatted = t("（変換の前からprettierの設定どおりでないので、整形していません）", " (not formatted: the file did not match the prettier config before the conversion)");
      } else if (prettier) {
        const p = spawnSync(prettier, ["--write", file], { encoding: "utf8" });
        formatted = p.status === 0 ? t("、prettier で整形しました", ", formatted with prettier") : t("（prettier の整形に失敗）", " (prettier failed to format)");
      }
      console.log(EN ? `${file}: wrote ${summary}${formatted}` : `${file}: ${summary}を書き換えました${formatted}`);
    } else {
      printDiff(file, src, r.code);
      console.log(`${file}: ${summary}${t("（ドライラン。書き込むには --write）", " (dry run; add --write to write)")}`);
    }
    if (r.notice) console.log(`  ${msg(r.notice)}`);
    // 直した理由を、当たる解説とMUI公式のページで示す（同じ解説は1回だけ）
    const ruleIds = new Set();
    for (const s of r.steps) {
      if (s.kind === "refine") {
        console.log(`  ${t(`sxのまま${s.line}行目`, `Kept in sx, line ${s.line}`)} <${s.tag}>: ${s.changes.map(msg).join(" / ")}`);
        s.changes.forEach((c) => ruleIds.add(ruleForChange(c)));
      } else {
        ruleIds.add(ruleForStep(s));
        // styledに移すときにテーマの値へ置き換えた直書き（設定のtokens）も、何を何にしたかを出す
        const movedAt = t(`styledにした${s.line}行目`, `Moved to styled, line ${s.line}`);
        if (s.changes.length) console.log(`  ${movedAt} <${s.tag}>: ${s.changes.map(msg).join(" / ")}`);
        s.changes.forEach((c) => ruleIds.add(ruleForChange(c)));
        // props と CSS 変数に移した値は、名前を機械的に決めている。確かめられるように、何を足したかを出す
        const moved = s.warnings.filter((w) => DYNAMIC_NOTE.test(w));
        if (moved.length) console.log(`  ${movedAt} <${s.tag}>: ${moved.map(msg).join(" / ")}`);
        if (moved.length) ruleIds.add("dynamic-sx-in-loop");
      }
    }
    for (const n of r.notes) {
      console.log(`  ${t("注意", "Note: ")}${msg(n)}`);
      ruleIds.add(ruleForChange(n));
    }
    for (const s of r.skipped) {
      console.log(`  ${t(`残した${s.line}行目`, `Left as is, line ${s.line}`)} <${s.tag}>: ${s.reasons.map(msg).join(" / ") || t("対象外", "out of scope")}`);
      s.reasons.forEach((reason) => ruleIds.add(ruleForSkipReason(reason)));
    }
    if (!opts.dynamicProps && r.skipped.some((s) => s.reasons.some((reason) => DYNAMIC_REASON.test(reason)))) {
      console.log(t("  変数で変わる値は、--props を付けると styled に移せます（条件で切り替わる値は props と variants、文字列の値は CSS 変数）", "  Add --props to move values that change with variables to styled (conditional values become props and variants, string values become CSS variables)"));
    }
    for (const id of ruleIds) if (id) console.log(`  ${EN ? ruleLineEn(id) : ruleLine(rules, id)}`);
    console.log("");
  }
  if (!write && changed) console.log(t("ファイルは変更していません。内容を確認したら --write を付けて実行してください。", "No files were changed. Review the output, then run again with --write."));
  // 変換できなかったファイルがあっても、ほかのファイルは変換する（書き込みの前に読めないことが分かるので、そのファイルは変わらない）
  if (failed.length) {
    for (const [f, why] of failed) console.error(t(`変換できなかったファイル: ${f}（${why}）`, `Could not convert: ${f} (${why})`));
    process.exitCode = 1;
  }
}

function ruleLineEn(id) {
  const r = rules[id];
  if (!r) return "";
  return `Guide: ${r.title} (${r.file})${r.refs[0] ? `  MUI docs: ${r.refs[0].url}` : ""}`;
}

// 対象のプロジェクトで最初に1回実行する。設定を作り、手で行う残りの手順を、そのまま貼れる形で表示する。
// すでにある設定は書き換えない
function init() {
  const root = process.cwd();
  const { shared } = configPaths(root);
  const rel = (p) => path.relative(root, p) || ".";
  if (fs.existsSync(shared)) {
    console.log(t(`設定はすでにあります: ${rel(shared)}（書き換えていません）`, `The settings file already exists: ${rel(shared)} (not changed)`));
    // 既にある設定は書き換えないので、英語を選んだのに設定が英語でなければ、足す行を知らせる
    if (EN && loadConfig().lang !== "en") console.log(`To print the CLI and ESLint messages in English by default, add "lang": "en" to ${rel(shared)}`);
  } else {
    fs.mkdirSync(path.dirname(shared), { recursive: true });
    const initial = {
      mode: "new",
      srcDir: fs.existsSync(path.join(root, "src")) ? "src" : ".",
      useVars: "fallback",
      tokens: { common: false, colors: {}, spacingUnit: 0 },
      // 英語で始めた人には、チームのほかの人とESLintにも英語で出るように、設定にも書いておく
      ...(EN ? { lang: "en" } : {}),
    };
    fs.writeFileSync(shared, JSON.stringify(initial, null, 2) + "\n");
    console.log(t(`設定を作りました: ${rel(shared)}`, `Created the settings file: ${rel(shared)}`));
  }
  const ignore = path.join(root, ".gitignore");
  const wanted = [".claude/mui-migrate/config.local.json", ".claude/tmp/"];
  const current = fs.existsSync(ignore) ? fs.readFileSync(ignore, "utf8") : "";
  const missing = wanted.filter((line) => !current.split(/\r?\n/).includes(line));
  if (missing.length) {
    fs.writeFileSync(ignore, current + (current && !current.endsWith("\n") ? "\n" : "") + missing.join("\n") + "\n");
    console.log(t(`.gitignore に足しました: ${missing.join("、")}`, `Added to .gitignore: ${missing.join(", ")}`));
  }
  // プロジェクトに入れてあるとき（node_modulesの中）は、どのマシンでも同じに書ける形で案内する
  // pnpmなどはnode_modulesの中をリンクにするので、実体の場所で比べる
  const linked = path.join(root, "node_modules", "mui-migrate", "cli");
  const installed = fs.existsSync(linked) && fs.realpathSync(linked) === fs.realpathSync(HERE);
  const cli = installed ? "npx --no mui-migrate" : `node "${path.join(HERE, "mui-migrate.mjs")}"`;
  const plugin = installed ? "mui-migrate/eslint-plugin" : path.join(HERE, "..", "eslint-plugin", "index.js");
  if (EN) {
    console.log(`
Remaining steps (only the ones you need)

1. Detect and fix with ESLint (eslint --fix). Add to eslint.config.js:

   import muiMigrate from "${plugin}";
   // add to the array
   { files: ["${fs.existsSync(path.join(root, "src")) ? "src/" : ""}**/*.{tsx,jsx}"], ...muiMigrate.configs.recommended },

2. Check only the changed lines before a commit (.husky/pre-commit, for example):

   ${cli} check --staged

3. Look at the sx you have now, and fix what can be fixed mechanically:

   ${cli} audit
   ${cli} convert <file>          show the diff only
   ${cli} convert <file> --write  rewrite the file

4. To also replace hard-coded colours and spacing, write the mappings you have checked against your theme in tokens in ${rel(shared)}:

   "tokens": { "common": false, "colors": { "#1976d2": "primary.main" }, "spacingUnit": 8 }

   Set common to true only if your theme does not override palette.common (#fff / #000 become common.white / common.black).
   spacingUnit is the px value of theme.spacing(1).

5. Colours in styled are written as (theme.vars || theme).palette (works with any theme).
   With a CSS variables theme and the themeCssVarsAugmentation types, set useVars to true to get theme.vars.palette.`);
    return;
  }
  console.log(`
残りの手順（必要なものだけ）

1. ESLint で検知と自動修正（eslint --fix）を使う。eslint.config.js に足す:

   import muiMigrate from "${plugin}";
   // 配列に足す
   { files: ["${fs.existsSync(path.join(root, "src")) ? "src/" : ""}**/*.{tsx,jsx}"], ...muiMigrate.configs.recommended },

2. コミット前に、変更した行だけを検査する（.husky/pre-commit など）:

   ${cli} check --staged

3. いまある sx を調べて、機械的に直せる分を直す:

   ${cli} audit
   ${cli} convert <ファイル>          差分を表示するだけ
   ${cli} convert <ファイル> --write  書き込む

4. 直書きの色と余白も自動で置き換えるには、${rel(shared)} の tokens に、テーマと照らした対応を書く:

   "tokens": { "common": false, "colors": { "#1976d2": "primary.main" }, "spacingUnit": 8 }

   common は、テーマが palette.common を変えていないときだけ true にする（#fff / #000 を common.white / common.black にする）。
   spacingUnit は theme.spacing(1) のpx。

5. styled の色は (theme.vars || theme).palette の形で出る（どのテーマでも動く）。
   CSS 変数のテーマで themeCssVarsAugmentation の型を入れているなら、useVars を true にすると theme.vars.palette になる。`);
}

// scriptはscripts/からの名前。スキルと同じスクリプトを使うものは、リポジトリの直下からのパスで渡す
const delegate = (script) => {
  // 言語の指定は環境変数で渡す（渡した先が --lang en の en を対象のフォルダとして読まないように、引数からは外す）
  const rest = withoutLang(args.slice(1));
  const env = { ...process.env, MUI_MIGRATE_LANG: EN ? "en" : "ja" };
  const file = script.includes("/") ? path.join(HERE, "..", script) : path.join(HERE, "..", "scripts", script);
  const r = spawnSync(process.execPath, [file, ...rest], { stdio: "inherit", env });
  process.exit(r.status ?? 1);
};

if (cmd === "audit") delegate("audit.mjs");
else if (cmd === "similar") delegate("similar.mjs");
else if (cmd === "convert") await convert(positional);
else if (cmd === "check") delegate("check-changes.mjs");
else if (cmd === "init") init();
else if (cmd === "modernize") delegate("modernize.mjs");
else if (cmd === "upgrade-check") delegate("upgrade-check.mjs");
else if (cmd === "icons") delegate("skills/mui-icons/scripts/icons.mjs");
else if (cmd === "compare-storybook") delegate("compare-storybook.mjs");
else if (cmd === "--version" || cmd === "-v") console.log(JSON.parse(fs.readFileSync(path.join(HERE, "..", "package.json"), "utf8")).version);
else {
  const known = !cmd || cmd === "--help" || cmd === "-h" || cmd === "help";
  if (!known) console.error(t(`mui-migrate: 知らないコマンドです: ${cmd}`, `mui-migrate: unknown command: ${cmd}`));
  const rows = [
    ["init", "設定を作り、ESLintとコミット前の検査の足し方を表示する", "Create the settings file and print how to add ESLint and a pre-commit check"],
    ["modernize [--out <file>] [--list]", "MUIの既定の見た目を直すテーマのファイルを作る", "Create a theme file that resets MUI's default look"],
    ["audit [dir] [--json] [--stories]", "sxの箇所を優先度つきで一覧にし、テーマを打ち消す書き方を数える", "List every sx with a priority and count styles that override the theme by force"],
    ["convert <file|dir...> [--write] [--all] [--props]", "変換を差分で表示する。--writeで書き込む", "Show the conversion as a diff; --write rewrites the files"],
    ["check [--staged | --range <ref>]", "変更した行だけを検査する", "Check only the changed lines"],
    ["similar [dir] [--propose [--out <file>] [--theme-prefix <name>]]", "2つ以上のファイルにある同じ指定を、共通の部品の候補に出す", "List styles repeated across files as shared component candidates"],
    ["upgrade-check [dir] [--files] [--json]", "MUIをv9へ上げるときに書き換えが要る箇所を数える", "Count what needs changing to upgrade MUI to v9"],
    ["icons [dir] [--out <file>] [--json]", "使っているアイコンを集め、探せる1枚のHTMLを書き出す", "Collect the icons in use and write one searchable HTML page"],
    ["compare-storybook <before> <after>", "組み立てたStorybookを2つ撮って、見た目を比べる", "Shoot two Storybook builds and compare the look"],
  ];
  const width = Math.max(...rows.map((r) => r[0].length));
  const out = [
    `${t("使い方", "Usage")}: mui-migrate <command>`,
    "",
    ...rows.map(([name, ja, en]) => `  ${name.padEnd(width)}  ${t(ja, en)}`),
    "",
    t("後ろに`--lang en`を付けると、この表示とconvertの結果を英語にします。`--version`でバージョンを表示します。", "Append --lang en to print this help and the convert output in English. --version prints the version."),
    t("既にあるコードを書き換えるのは、`convert --write`だけです。auditは、詳細を`.claude/tmp/sx-audit.json`に書きます。", "Only convert --write rewrites existing code. audit writes its details to `.claude/tmp/sx-audit.json`."),
    t("convertにフォルダを渡すと、auditと同じ決まりでsxのあるファイルを集めます。フォルダと--writeを組み合わせたときは、どのファイルもgitに追跡されていてコミットしていない変更が無いときだけ書き込み、1つでも当たれば1つも書きません。読めないファイルがあっても、ほかのファイルは変換し、終了コードを1にします。", "convert accepts folders and collects the files with sx by the same rules as audit. With a folder and --write, it writes only when every file is tracked by git and has no uncommitted changes; otherwise it writes nothing. If a file cannot be read, the other files are still converted and the exit code is 1."),
    t("調べる対象から外すフォルダ: node_modules、dist、build、out、coverage、.next、.git、.claude、storybook-static、.turbo、.cache、__testfixtures__、__fixtures__、__mocks__。", "Folders that are never scanned: node_modules, dist, build, out, coverage, .next, .git, .claude, storybook-static, .turbo, .cache, __testfixtures__, __fixtures__, __mocks__."),
    "https://github.com/BoxPistols/mui-migrate#cli",
  ].join("\n");
  (known ? console.log : console.error)(out);
  process.exit(known ? 0 : 1);
}
