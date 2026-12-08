// エンジンが使うtypescriptを選ぶ。対象のプロジェクトのものを先に使い、対応していなければmui-migrateのものを使う。
// typescript 7はGoで書き直されたもので、エンジンが使うJavaScriptのAPI（createSourceFileなど）を持たない
import path from "node:path";
import { createRequire } from "node:module";

export const SUPPORTED_MAJORS = [5, 6];

const majorOf = (ts) => Number(String(ts?.version ?? "").split(".")[0]);

export function isSupported(ts) {
  return SUPPORTED_MAJORS.includes(majorOf(ts)) && typeof ts.createSourceFile === "function" && typeof ts.SyntaxKind === "object";
}

const tryRequire = (from) => {
  try {
    return createRequire(from)("typescript");
  } catch {
    return null;
  }
};

// CLIと検査の両方から呼ばれるので、同じ場所の結果は1回だけ選び、知らせも1回にする
const cache = new Map();

// 使えるものが無いときは、何を入れればよいかを書いた Error を投げる
export function loadTypescript(projectDir, options = {}) {
  if (!cache.has(projectDir)) cache.set(projectDir, pick(projectDir, options));
  return cache.get(projectDir);
}

function pick(projectDir, { warn = (m) => console.error(m) } = {}) {
  const project = tryRequire(path.join(projectDir, "package.json"));
  if (project && isSupported(project)) return project;
  const own = tryRequire(import.meta.url);
  if (own && isSupported(own)) {
    if (project) warn(`mui-migrate: 対象のプロジェクトのtypescript ${project.version}には対応していないので、mui-migrateに同梱のtypescript ${own.version}で読みます。`);
    return own;
  }
  const found = project ? `対象のプロジェクトのtypescriptは${project.version}です。` : "対象のプロジェクトにtypescriptが見つかりません。";
  throw new Error(
    `mui-migrate: コードを読むためのtypescriptが使えません。${found}` +
      `mui-migrateはtypescriptの${SUPPORTED_MAJORS.join("系か")}系で動きます（7系はJavaScriptのAPIを持たないため使えません）。` +
      `mui-migrateのフォルダで npm ci を実行するか、対象のプロジェクトに npm i -D typescript@5 を入れてください。`,
  );
}
