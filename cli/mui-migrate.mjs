#!/usr/bin/env node
// mui-migrate: sx の監査と変換。書き込みは --write を付けたときだけ行う（既定はドライラン）。
//   mui-migrate audit [dir]                       sx の箇所を優先度付きで一覧にする
//   mui-migrate convert <file...> [--write]       変換結果を差分で表示する。--write でファイルを書き換える
//   mui-migrate check [--staged | --range <ref>]  変更した行だけを検査する（pre-commit / CI 用）
//   オプション: --no-vars（theme.vars ではなく theme.palette を使う） --after-imports（定義を import の直後に置く）
//               --no-format（--write のあと、プロジェクトの prettier があっても掛けない）
//               --loop-only（繰り返し描画の sx だけを変換する） --json（audit を JSON で出す）
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

// typescript は対象プロジェクトのものを使う（プラグインとして配布されたとき、この場所には node_modules が無い）
const localRequire = createRequire(import.meta.url);
const ts = (() => {
  try { return createRequire(path.join(process.cwd(), "package.json"))("typescript"); }
  catch { return localRequire("typescript"); }
})();
const engine = localRequire("../engine/engine.js")(ts);
const HERE = path.dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
const cmd = args[0];
const flags = new Set(args.filter((a) => a.startsWith("--")));
const positional = args.slice(1).filter((a) => !a.startsWith("--"));
const opts = { useVars: !flags.has("--no-vars"), placement: flags.has("--after-imports") ? "afterImports" : "bottom" };

function printDiff(file, before, after) {
  const ops = engine.lineDiff(before.split("\n"), after.split("\n"));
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
    const a = engine.analyze(src, opts);
    const targets = a.sites.filter((s) => s.status !== "skip" && (!flags.has("--loop-only") || s.loopDepth > 0));
    const skipped = a.sites.filter((s) => !targets.includes(s));
    const r = engine.apply(src, targets.map((s) => ({ site: s, name: s.defaultName })), opts);
    if (!r.changed) { console.log(`${file}: 変換する箇所がありません`); continue; }
    changed++;
    if (write) {
      fs.writeFileSync(file, r.code);
      let formatted = "";
      if (prettier) {
        const p = spawnSync(prettier, ["--write", file], { encoding: "utf8" });
        formatted = p.status === 0 ? "、prettier で整形しました" : "（prettier の整形に失敗）";
      }
      console.log(`${file}: ${targets.length} か所を書き換えました${formatted}${r.syntaxErrors ? `（構文エラー ${r.syntaxErrors} 件。確認してください）` : ""}`);
    } else {
      printDiff(file, src, r.code);
      console.log(`${file}: ${targets.length} か所を変換（ドライラン。書き込むには --write）`);
    }
    if (r.notice) console.log(`  ${r.notice}`);
    for (const s of skipped) console.log(`  残した ${s.line}行目 <${s.tag}>: ${s.reasons.join(" / ") || "対象外"}`);
    console.log("");
  }
  if (!write && changed) console.log("ファイルは変更していません。内容を確認したら --write を付けて実行してください。");
}

const delegate = (script) => {
  const r = spawnSync(process.execPath, [path.join(HERE, "..", "scripts", script), ...args.slice(1)], { stdio: "inherit" });
  process.exit(r.status ?? 1);
};

if (cmd === "audit") delegate("audit.mjs");
else if (cmd === "convert") convert(positional);
else if (cmd === "check") delegate("check-changes.mjs");
else {
  console.log("使い方: mui-migrate audit [dir] | convert <file...> [--write] [--loop-only] [--no-vars] [--after-imports] | check [--staged | --range <ref>]");
  process.exit(cmd ? 1 : 0);
}
