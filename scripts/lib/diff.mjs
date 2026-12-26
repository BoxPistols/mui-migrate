// git の差分から「変更した行」を求める。既存コードの違反を巻き込まないための土台。
// 比べる時点は3つ。指定なしは作業ツリー、staged はインデックス、range は HEAD。本文も必ず同じ時点から読む（currentSource）
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { projectDir } from "./config.mjs";
import { t } from "./lang.mjs";

/** Gitの比較に失敗した。「変更が無い」と区別して、成功として扱わないようにする */
export class GitError extends Error {}

function git(args, cwd = projectDir()) {
  // ファイル名の [ ] や * をパターンとして読ませない
  const r = spawnSync("git", ["--literal-pathspecs", ...args], { cwd, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
  return { ok: r.status === 0 && !r.error, out: r.stdout ?? "", err: (r.error?.message || r.stderr || "").trim() };
}

function mustGit(args) {
  const r = git(args);
  if (!r.ok) throw new GitError(t(`Gitの比較に失敗しました（git ${args[0]}）: ${r.err}`, `The git comparison failed (git ${args[0]}): ${r.err}`));
  return r.out;
}

// 差分の表示を変える利用者の設定（外部の差分ツールなど）に左右されない形で取る
const DIFF = ["diff", "--no-ext-diff", "--no-textconv", "--no-color"];
const paths = (out) => out.split("\0").filter(Boolean);
// プロジェクトがリポジトリの下のフォルダにあっても読めるように、今の場所からの相対で指す
const at = (rev, rel) => `${rev}:./${rel.split(path.sep).join("/")}`;
const relOf = (file) => path.relative(projectDir(), path.resolve(projectDir(), file));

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
  const rel = relOf(file);
  if (!isGitRepo()) return { all: true, ranges: [] };

  // baseは変更の前の内容を読むコミット。hunksは前と後の行の範囲の組
  const result = (base, diffText) => {
    const hunks = parseHunkPairs(diffText);
    return { all: false, ranges: hunks.filter((h) => h.added).map((h) => h.new), hunks, base, rel };
  };
  const inCommit = (rev) => git(["cat-file", "-e", at(rev, rel)]).ok;

  if (range) {
    // CI 用: 基準のコミット（origin/main など）から HEAD までの変更
    if (!inCommit(range)) return { all: true, ranges: [] };
    return result(range, mustGit([...DIFF, "-U0", range, "HEAD", "--", rel]));
  }

  if (staged) {
    if (!inCommit("HEAD")) return { all: true, ranges: [] };
    return result("HEAD", mustGit([...DIFF, "--cached", "-U0", "--", rel]));
  }

  if (!hasHead() || !git(["ls-files", "--error-unmatch", "--", rel]).ok) return { all: true, ranges: [] };
  if (!inCommit("HEAD")) return { all: true, ranges: [] };
  return result("HEAD", mustGit([...DIFF, "HEAD", "-U0", "--", rel]));
}

/** 変更した行と同じ時点の本文。作業ツリーに無いファイルは null。インデックスとHEADは読むだけで、何も書き換えない */
export function currentSource(file, { staged = false, range = null } = {}) {
  if (range) return mustGit(["show", at("HEAD", relOf(file))]);
  if (staged) return mustGit(["show", at("", relOf(file))]);
  const abs = path.resolve(projectDir(), file);
  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
}

// 変更の前の内容。changedLinesがbaseを返したときだけ読める
export function previousSource(changed) {
  if (!changed.base) return null;
  const r = git(["show", at(changed.base, changed.rel)]);
  return r.ok ? r.out : null;
}

export function inChanged(line, changed) {
  return changed.all || changed.ranges.some(([a, b]) => line >= a && line <= b);
}

/** 変更したファイル（プロジェクトからの相対パス）。比べられないときは GitError */
export function changedFiles({ staged = false, range = null } = {}) {
  mustGit(["rev-parse", "--is-inside-work-tree"]);
  const names = [...DIFF, "--relative", "--name-only", "-z", "--diff-filter=ACMR"];
  if (range) {
    if (!git(["rev-parse", "--verify", "--quiet", "--end-of-options", `${range}^{commit}`]).ok) throw new GitError(t(`比べる基準が見つかりません: ${range}（ブランチ名を確かめるか、git fetchで取得してください）`, `The base to compare with was not found: ${range} (check the name, or fetch it with git fetch)`));
    return paths(mustGit([...names, range, "HEAD"]));
  }
  if (staged) return paths(mustGit([...names, "--cached"]));
  const tracked = hasHead() ? paths(mustGit([...names, "HEAD"])) : [];
  const untracked = paths(mustGit(["ls-files", "-z", "--others", "--exclude-standard"]));
  return [...new Set([...tracked, ...untracked])];
}
