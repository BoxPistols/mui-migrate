// 生成とキャッシュの置き場所。どのスクリプトもここから場所を取る
import path from "node:path";
import { fileURLToPath } from "node:url";

export const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const REPO = path.resolve(PKG, "..");
export const REF = path.join(REPO, "zenn", "reference");
export const UPSTREAM_JSON = path.join(REF, "upstream");
export const JA = path.join(REF, "ja");
export const RECIPES = path.join(REPO, "modern", "recipes.mjs");

// 訳と同じ原文（mui/material-uiのv9.6.0）
export const MUI_VERSION = "9.6.0";
export const MUI_COMMIT = "595a6eb64f2c629d0bfaaad43aca86862e963d7c";

// 取得した英語の原文の置き場所（gitの外）
export const CACHE = path.join(PKG, ".cache", "upstream", MUI_COMMIT);
export const CACHE_DOCS = path.join(CACHE, "docs", "data", "material");
export const CACHE_API = path.join(CACHE, "api");
export const CACHE_TRANSLATIONS = path.join(CACHE, "docs", "translations", "translations.json");

// 生成物の置き場所（gitの外）
export const GENERATED = path.join(PKG, "src", "generated");
