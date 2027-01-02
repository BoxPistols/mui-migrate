// 集中移行の進み具合をファイルごとに記録する（.claude/mui-migrate/migration.json、git で共有する）
import fs from "node:fs";
import path from "node:path";
import { projectDir, readJsonToUpdate, isRecord } from "./config.mjs";
import { summarizeByFile } from "./audit.mjs";

export const STATUS_LABELS = {
  detected: "検知済み",
  converted: "変換済み・未確認",
  verified: "確認済み",
  excluded: "除外",
};

export const statePath = () => path.join(projectDir(), ".claude", "mui-migrate", "migration.json");

/** 記録が無ければ空から始める。読めない・形が違うときは、保存で上書きしないように止める */
export function loadState() {
  const state = readJsonToUpdate(statePath());
  if (state === null) return { files: {} };
  const bad = !isRecord(state.files) ? "files がありません" : Object.entries(state.files).filter(([, e]) => !isRecord(e) || !Object.hasOwn(STATUS_LABELS, e.status)).map(([f]) => `${f} の状態が読めません`)[0];
  if (bad) throw new Error(`${statePath()} の内容が移行の記録の形ではありません（${bad}）。書き換えずに終わります。内容を直してから、もう一度実行してください`);
  return state;
}

export function saveState(state) {
  state.updatedAt = new Date().toISOString();
  const sorted = Object.fromEntries(Object.entries(state.files).sort(([a], [b]) => a.localeCompare(b)));
  fs.mkdirSync(path.dirname(statePath()), { recursive: true });
  fs.writeFileSync(statePath(), JSON.stringify({ ...state, files: sorted }, null, 2) + "\n");
}

const today = () => new Date().toISOString().slice(0, 10);

/**
 * 監査結果を状態に反映する。確認済みのファイルに新しいループ内 sx が増えていたら検知済みに戻す。
 * inspected は、今回の監査で実際に読んだファイル。ここに無いファイルは、sx が無くなったとは言えないので状態を進めない
 */
export function syncState(state, auditResult, inspected) {
  const seen = new Set();
  const changes = [];
  for (const f of summarizeByFile(auditResult)) {
    seen.add(f.file);
    const prev = state.files[f.file];
    const counts = { high: f.high, medium: f.medium, low: f.low, raw: f.raw };
    if (!prev) {
      state.files[f.file] = { status: "detected", ...counts, updatedAt: today() };
      changes.push(`追加: ${f.file}`);
    } else if (prev.status === "verified" && f.high > 0) {
      state.files[f.file] = { ...prev, ...counts, status: "detected", note: "確認済みだったが、ループ内の sx が見つかった", updatedAt: today() };
      changes.push(`検知済みに戻した: ${f.file}`);
    } else {
      state.files[f.file] = { ...prev, ...counts };
    }
  }
  for (const [file, entry] of Object.entries(state.files)) {
    if (seen.has(file) || entry.status !== "detected") continue;
    if (!inspected.has(file)) {
      changes.push(`見つからないか調べる対象の外なので、状態を変えていない: ${file}`);
    } else {
      state.files[file] = { ...entry, high: 0, medium: 0, low: 0, raw: 0, status: "converted", note: "sx が無くなった（見た目は未確認）", updatedAt: today() };
      changes.push(`変換済みにした: ${file}`);
    }
  }
  return changes;
}

/** 次に着手するファイル。検知済みのうち、ループ内 sx が多い順、次に直書きが多い順。existsで、移動や削除で無くなったファイルを外す */
export function nextFiles(state, n = 3, exists = () => true) {
  return Object.entries(state.files)
    .filter(([file, e]) => exists(file) && e.status === "detected" && (e.high > 0 || e.raw > 0 || e.medium > 0))
    .sort(([, a], [, b]) => b.high - a.high || b.raw - a.raw || b.medium - a.medium)
    .slice(0, n)
    .map(([file, e]) => ({ file, ...e }));
}

export function setStatus(state, file, status, note) {
  if (!Object.hasOwn(STATUS_LABELS, status)) throw new Error(`状態は ${Object.keys(STATUS_LABELS).join(" / ")} のどれかです`);
  const prev = state.files[file] ?? {};
  state.files[file] = { ...prev, status, updatedAt: today(), ...(note ? { note } : {}) };
  if (!note) delete state.files[file].note;
}
