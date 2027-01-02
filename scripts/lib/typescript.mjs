// エンジンが使うtypescriptを選ぶ。対象のプロジェクトのものを先に使い、対応していなければmui-migrateのものを使う。
// typescript 7はGoで書き直されたもので、エンジンが使うJavaScriptのAPI（createSourceFileなど）を持たない
import path from "node:path";
import { createRequire } from "node:module";
import { t } from "./lang.mjs";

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
    if (project) {
      warn(
        t(
          `mui-migrate: 対象のプロジェクトのtypescript ${project.version}には対応していないので、mui-migrateに同梱のtypescript ${own.version}で読みます。`,
          `mui-migrate: typescript ${project.version} in this project is not supported, so the code is read with typescript ${own.version} bundled with mui-migrate.`,
        ),
      );
    }
    return own;
  }
  const majors = SUPPORTED_MAJORS.join(t("系か", " or "));
  throw new Error(
    t(
      `mui-migrate: コードを読むためのtypescriptが使えません。${project ? `対象のプロジェクトのtypescriptは${project.version}です。` : "対象のプロジェクトにtypescriptが見つかりません。"}` +
        `mui-migrateはtypescriptの${majors}系で動きます（7系はJavaScriptのAPIを持たないため使えません）。` +
        `mui-migrateのフォルダで npm ci を実行するか、対象のプロジェクトに npm i -D typescript@5 を入れてください。`,
      `mui-migrate: no usable typescript to read the code. ${project ? `This project has typescript ${project.version}.` : "typescript was not found in this project."} ` +
        `mui-migrate works with typescript ${majors} (7 has no JavaScript API). ` +
        `Run npm i -D typescript@5 in this project, or npm ci in the mui-migrate folder.`,
    ),
  );
}
