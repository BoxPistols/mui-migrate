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
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const engine = require("../engine/engine.js")(ts);
const HERE = path.dirname(new URL(import.meta.url).pathname);

const args = process.argv.slice(2);
const cmd = args[0];
const flags = new Set(args.filter((a) => a.startsWith("--")));
const positional = args.slice(1).filter((a) => !a.startsWith("--"));
const opts = { useVars: !flags.has("--no-vars"), placement: flags.has("--after-imports") ? "afterImports" : "bottom" };

const IGNORE = new Set(["node_modules", ".next", "dist", "build", "storybook-static", ".git"]);
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx|jsx)$/.test(e.name) && !/\.(stories|test|spec)\./.test(e.name)) out.push(p);
  }
  return out;
}

function lineDiff(a, b) {
  const n = a.length, m = b.length;
  const dp = new Uint32Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i * (m + 1) + j] = a[i] === b[j] ? dp[(i + 1) * (m + 1) + j + 1] + 1 : Math.max(dp[(i + 1) * (m + 1) + j], dp[i * (m + 1) + j + 1]);
  const ops = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { ops.push([" ", a[i]]); i++; j++; }
    else if (dp[(i + 1) * (m + 1) + j] >= dp[i * (m + 1) + j + 1]) ops.push(["-", a[i++]]);
    else ops.push(["+", b[j++]]);
  }
  while (i < n) ops.push(["-", a[i++]]);
  while (j < m) ops.push(["+", b[j++]]);
  return ops;
}

function printDiff(file, before, after) {
  const ops = lineDiff(before.split("\n"), after.split("\n"));
  console.log(`--- ${file}\n+++ ${file}（変換後）`);
  let ctx = [];
  let shown = 0;
  ops.forEach(([sign, text], idx) => {
    if (sign === " ") {
      ctx.push(`  ${text}`);
      if (ctx.length > 3) ctx.shift();
      return;
    }
    const near = ops.slice(Math.max(0, idx - 3), idx).every(([s]) => s === " ");
    if (near && shown > 0) console.log("  …");
    ctx.forEach((l) => console.log(l));
    ctx = [];
    console.log(`${sign} ${text}`);
    shown++;
  });
  console.log("");
}

function audit(dir = "src") {
  const rows = [];
  for (const file of walk(dir)) {
    const src = fs.readFileSync(file, "utf8");
    const a = engine.analyze(src, opts);
    for (const s of a.sites) rows.push({ file, line: s.line, tag: s.tag, status: s.status, loop: s.loopDepth > 0, keys: s.keyCount, reasons: s.reasons, warnings: s.warnings });
  }
  const order = { skip: 2, warn: 1, ok: 0 };
  rows.sort((x, y) => Number(y.loop) - Number(x.loop) || order[x.status] - order[y.status] || y.keys - x.keys);
  if (flags.has("--json")) { console.log(JSON.stringify(rows, null, 2)); return; }
  const c = (st) => rows.filter((r) => r.status === st).length;
  console.log(`sx ${rows.length} か所（変換できる ${c("ok")}・注意あり ${c("warn")}・手作業か AI ${c("skip")}）、繰り返し描画 ${rows.filter((r) => r.loop).length} 件\n`);
  for (const r of rows) {
    console.log(`${r.loop ? "●" : "○"} ${r.file}:${r.line}  <${r.tag}>  ${r.status}${r.keys ? `  キー ${r.keys}` : ""}`);
    for (const m of [...r.reasons, ...r.warnings]) console.log(`      ${m}`);
  }
}

function prettierBin() {
  const p = path.join(process.cwd(), "node_modules", ".bin", "prettier");
  return fs.existsSync(p) ? p : null;
}

function convert(files) {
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

if (cmd === "audit") audit(positional[0]);
else if (cmd === "convert") convert(positional);
else if (cmd === "check") {
  const r = spawnSync(process.execPath, [path.join(HERE, "..", "scripts", "check-changes.mjs"), ...args.slice(1)], { stdio: "inherit" });
  process.exit(r.status ?? 1);
}
else {
  console.log("使い方: mui-migrate audit [dir] | convert <file...> [--write] [--loop-only] [--no-vars] [--after-imports] | check [--staged | --range <ref>]");
  process.exit(cmd ? 1 : 0);
}
