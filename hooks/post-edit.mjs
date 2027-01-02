#!/usr/bin/env node
// PostToolUse（Edit / Write / MultiEdit）: 編集したファイルの「変更した行」だけを調べる。
//   off     何もしない
//   warn    違反を Claude に知らせるだけ（直させない）
//   new     変更した行に違反があれば exit 2 で差し戻す
//   touched new に加え、同じファイルの既存のループ内 sx を、作業の後に別コミットで直す提案をさせる（1セッション1ファイル1回）
import fs from "node:fs";
import path from "node:path";
import { loadConfig, projectDir } from "../scripts/lib/config.mjs";
import { checkFile, formatViolations } from "../scripts/lib/check.mjs";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;
let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const cfg = loadConfig();
if (cfg.mode === "off") process.exit(0);

const abs = input?.tool_input?.file_path;
if (!abs) process.exit(0);
process.chdir(projectDir());
const file = path.relative(projectDir(), path.resolve(abs));

let result;
try {
  result = checkFile(file, cfg);
} catch {
  process.exit(0); // 調べる側の不具合で作業を止めない
}
if (!result) process.exit(0);

// touched: 既存のループ内 sx の案内は、同じセッション・同じファイルで1回だけ
let legacyNote = "";
if (cfg.mode === "touched" && result.legacyHigh.length > 0) {
  const memo = path.join(".claude", "tmp", "touched-notified.json");
  let seen = {};
  try {
    seen = JSON.parse(fs.readFileSync(memo, "utf8"));
  } catch {}
  const key = `${input.session_id ?? "?"}:${file}`;
  if (!seen[key]) {
    seen[key] = true;
    fs.mkdirSync(path.dirname(memo), { recursive: true });
    fs.writeFileSync(memo, JSON.stringify(seen));
    const where = result.legacyHigh.map((s) => `${s.line}行目 <${s.element}>`).join("、");
    legacyNote = [
      `[sx] このファイルには、今回変更していない繰り返し描画の sx が ${result.legacyHigh.length} 件あります（${where}）。`,
      "今の作業の途中では直さないこと。作業が終わったら、別のコミットとして sx-to-styled で直すかをユーザーに1回だけ提案する。",
    ].join("\n");
  }
}

// 既存のループ内sxの値を変えただけのときは止めず、依頼の範囲を守るよう伝える
const editedNote = (result.editedExisting ?? []).length
  ? [
      `[sx] 既存の繰り返し描画のsx（${result.editedExisting.map((s) => `${s.line}行目 <${s.element}>`).join("、")}）の中を変更しました。`,
      "依頼の範囲の外なら、styledへ書き換えずにこのまま残す。作業の報告で、この要素はstyledに移せることを一言伝える。",
    ].join("\n")
  : "";

if (result.violations.length === 0) {
  const note = [editedNote, legacyNote].filter(Boolean).join("\n");
  if (note) {
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: note } }));
  }
  process.exit(0);
}

const body = formatViolations(result);

if (cfg.mode === "warn") {
  const note = [
    `[sx] 変更した行に ${result.violations.length} 件の指摘があります（検知のみのモード）。`,
    body,
    "このモードでは直さない。作業の報告の最後に、件数と /mui-migrate:sx-fix で直せることをユーザーに一言伝える。",
    editedNote,
  ]
    .filter(Boolean)
    .join("\n");
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: note } }));
  process.exit(0);
}

console.error(
  [
    `[sx] 変更した行に ${result.violations.length} 件の違反があります。この範囲だけを直してから次に進む。`,
    body,
    "直し方: 繰り返し描画の sx は sx-to-styled、直書きの値は theme-token-mapping に従う。",
    "テーマに合う値が無いときは新しい値を作らず、ユーザーに確認する。変更していない行は直さない。",
    editedNote,
    legacyNote,
  ]
    .filter(Boolean)
    .join("\n"),
);
process.exit(2);
