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

function parseHunks(diffText) {
  const ranges = [];
  for (const m of diffText.matchAll(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/gm)) {
    const start = Number(m[1]);
    const count = m[2] === undefined ? 1 : Number(m[2]);
    if (count > 0) ranges.push([start, start + count - 1]);
  }
  return ranges;
}

/**
 * @returns {{ all: boolean, ranges: [number, number][] }}
 *   all=true のときはファイル全体を「変更した行」とみなす（新規ファイル、git 管理外など）
 */
export function changedLines(file, { staged = false, range = null } = {}) {
  const rel = path.relative(projectDir(), path.resolve(projectDir(), file));
  if (!isGitRepo()) return { all: true, ranges: [] };

  if (range) {
    // CI 用: 基準のコミット（origin/main など）から HEAD までの変更
    if (!git(["cat-file", "-e", `${range}:${rel}`]).ok) return { all: true, ranges: [] };
    return { all: false, ranges: parseHunks(git(["diff", "-U0", "--no-color", range, "HEAD", "--", rel]).out) };
  }

  if (staged) {
    if (!git(["cat-file", "-e", `HEAD:${rel}`]).ok) return { all: true, ranges: [] };
    return { all: false, ranges: parseHunks(git(["diff", "--cached", "-U0", "--no-color", "--", rel]).out) };
  }

  if (!hasHead() || !git(["ls-files", "--error-unmatch", rel]).ok) return { all: true, ranges: [] };
  if (!git(["cat-file", "-e", `HEAD:${rel}`]).ok) return { all: true, ranges: [] };
  return { all: false, ranges: parseHunks(git(["diff", "HEAD", "-U0", "--no-color", "--", rel]).out) };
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
