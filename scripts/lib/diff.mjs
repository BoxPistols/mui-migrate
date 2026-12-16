// git の差分から「変更した行」を求める。既存コードの違反を巻き込まないための土台。
import { spawnSync } from "node:child_process";
import path from "node:path";
import { projectDir } from "./config.mjs";

function git(args, cwd = projectDir()) {
  const r = spawnSync("git", args, { cwd, encoding: "utf8" });
  return { ok: r.status === 0 && !r.error, out: r.stdout ?? "" };
}

export function isGitRepo() {
  return git(["rev-parse", "--is-inside-work-tree"]).ok;
}

function hasHead() {
  return git(["rev-parse", "--verify", "HEAD"]).ok;
}

// かたまりごとに、変更の前の行の範囲（old）と後の行の範囲（new）を返す。行を足しただけ・消しただけのかたまりは、
// 前か後の範囲が空になるので、その位置の前後の2行を範囲にする（そこを囲む要素を見つけるため）
function parseHunkPairs(diffText) {
  const hunks = [];
  for (const m of diffText.matchAll(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm)) {
    const span = (start, count) => (count > 0 ? [start, start + count - 1] : [start, start + 1]);
    const oc = m[2] === undefined ? 1 : Number(m[2]);
    const nc = m[4] === undefined ? 1 : Number(m[4]);
    // os・oc・ns・ncは、差分に書かれたままの始まりの行と行数（行数0のときの始まりは、その位置の1つ前の行）
    hunks.push({ old: span(Number(m[1]), oc), new: span(Number(m[3]), nc), added: nc > 0, os: Number(m[1]), oc, ns: Number(m[3]), nc });
  }
  return hunks;
}

/**
 * @returns {{ all: boolean, ranges: [number, number][] }}
 *   all=true のときはファイル全体を「変更した行」とみなす（新規ファイル、git 管理外など）
 */
export function changedLines(file, { staged = false, range = null } = {}) {
  const rel = path.relative(projectDir(), path.resolve(projectDir(), file));
  if (!isGitRepo()) return { all: true, ranges: [] };

  // baseは変更の前の内容を読むコミット。hunksは前と後の行の範囲の組
  const result = (base, diffText) => {
    const hunks = parseHunkPairs(diffText);
    return { all: false, ranges: hunks.filter((h) => h.added).map((h) => h.new), hunks, base, rel };
  };

  if (range) {
    // CI 用: 基準のコミット（origin/main など）から HEAD までの変更
    if (!git(["cat-file", "-e", `${range}:${rel}`]).ok) return { all: true, ranges: [] };
    return result(range, git(["diff", "-U0", "--no-color", range, "HEAD", "--", rel]).out);
  }

  if (staged) {
    if (!git(["cat-file", "-e", `HEAD:${rel}`]).ok) return { all: true, ranges: [] };
    return result("HEAD", git(["diff", "--cached", "-U0", "--no-color", "--", rel]).out);
  }

  if (!hasHead() || !git(["ls-files", "--error-unmatch", rel]).ok) return { all: true, ranges: [] };
  if (!git(["cat-file", "-e", `HEAD:${rel}`]).ok) return { all: true, ranges: [] };
  return result("HEAD", git(["diff", "HEAD", "-U0", "--no-color", "--", rel]).out);
}

// 変更の前の内容。changedLinesがbaseを返したときだけ読める
export function previousSource(changed) {
  if (!changed.base) return null;
  const r = git(["show", `${changed.base}:${changed.rel}`]);
  return r.ok ? r.out : null;
}

export function inChanged(line, changed) {
  return changed.all || changed.ranges.some(([a, b]) => line >= a && line <= b);
}

export function changedFiles({ staged = false, range = null } = {}) {
  if (!isGitRepo()) return [];
  if (range) return git(["diff", "--name-only", "--diff-filter=ACMR", range, "HEAD"]).out.split("\n").filter(Boolean);
  if (staged) {
    return git(["diff", "--cached", "--name-only", "--diff-filter=ACMR"]).out.split("\n").filter(Boolean);
  }
  const tracked = hasHead() ? git(["diff", "HEAD", "--name-only", "--diff-filter=ACMR"]).out.split("\n") : [];
  const untracked = git(["ls-files", "--others", "--exclude-standard"]).out.split("\n");
  return [...new Set([...tracked, ...untracked].filter(Boolean))];
}
