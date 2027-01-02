#!/usr/bin/env node
// 集中移行の進み具合を扱う。
//   sync               監査して状態ファイルを更新する
//   next [件数]         次に着手するファイル（既定 3 件）
//   set <file> <状態> [メモ]   状態を変える（detected / converted / verified / excluded）
//   summary            状態ごとの件数
import { projectDir, loadConfig } from "./lib/config.mjs";
import fs from "node:fs";
import path from "node:path";
import { auditDir, auditSource, walk } from "./lib/audit.mjs";
import { loadState, saveState, syncState, nextFiles, setStatus, STATUS_LABELS } from "./lib/state.mjs";

process.chdir(projectDir());
const [cmd, ...rest] = process.argv.slice(2);
let state;

function summary() {
  const counts = Object.fromEntries(Object.keys(STATUS_LABELS).map((k) => [k, 0]));
  for (const e of Object.values(state.files)) counts[e.status]++;
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  console.log(`対象 ${total} ファイル`);
  for (const [k, label] of Object.entries(STATUS_LABELS)) console.log(`  ${label}: ${counts[k]}`);
}

try {
state = loadState();
switch (cmd) {
  case "sync": {
    // 記録のキーはプロジェクトからの相対パス。srcDirを絶対パスで書いても、同じファイルとして扱う
    const srcDir = path.relative(process.cwd(), path.resolve(loadConfig().srcDir)) || ".";
    if (!fs.existsSync(srcDir) || !fs.statSync(srcDir).isDirectory()) throw new Error(`調べるフォルダがありません: ${srcDir}（設定のsrcDirを確かめてください）。記録は変えていません`);
    const changes = syncState(state, auditDir(srcDir), new Set(walk(srcDir)));
    saveState(state);
    changes.slice(0, 50).forEach((c) => console.log(c));
    if (changes.length > 50) console.log(`ほか ${changes.length - 50} 件`);
    summary();
    break;
  }
  case "next": {
    const list = nextFiles(state, Number(rest[0] ?? 3), fs.existsSync);
    if (list.length === 0) console.log("着手できるファイルはありません（sync を先に実行してください）");
    for (const f of list) console.log(`${f.file}  ループ内 ${f.high} / 直書き ${f.raw} / その他 ${f.medium}`);
    break;
  }
  case "set": {
    const [file, status, ...note] = rest;
    if (!file || !status) throw new Error("使い方: set <file> <状態> [メモ]");
    if (status === "excluded" && note.length === 0) throw new Error("除外にするときは理由をメモに書いてください");
    if (!state.files[file]) throw new Error(`${file} は状態ファイルにありません`);
    if (!fs.existsSync(file) && (status === "verified" || status === "converted")) {
      throw new Error(`${file} が見つからないため、${STATUS_LABELS[status]}にできません（移動したときは、syncで新しい場所を記録してください）`);
    }
    if (fs.existsSync(file)) {
      // 状態を変える前に、そのファイルだけ調べ直して件数を最新にする
      const r = auditSource(file);
      const count = (p) => r.sites.filter((s) => s.priority === p).length;
      Object.assign(state.files[file], { high: count("HIGH"), medium: count("MEDIUM"), low: count("LOW"), raw: r.rawColors.length + r.rawLengths.length });
      if (status === "verified" && state.files[file].high > 0) {
        throw new Error(`${file} にはまだループ内の sx が ${state.files[file].high} 件あるため、確認済みにできません`);
      }
    }
    setStatus(state, file, status, note.join(" "));
    saveState(state);
    console.log(`${file}: ${STATUS_LABELS[status]}`);
    break;
  }
  case "summary":
    summary();
    break;
  default:
    console.log("使い方: migration.mjs sync | next [件数] | set <file> <状態> [メモ] | summary");
}
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
