#!/usr/bin/env node
// 英語の原文を取得して .cache/upstream/<コミット>/ に置く（gitの外）。
// - 本文のページ: mui/material-uiのdocs/data/material/<id>.md（v9.6.0のコミット）
// - サイドバーの並び: docs/data/material/pages.ts、pagesApi.js、docs/translations/translations.json
// - APIのページ: https://llms.mui.com/material-ui/9.6.0/api/<名前>.md
// 同じコミットの写しが手元にあれば（環境変数MUI_LOCAL_REPOで場所を渡す）そこから写し、無いものだけを取得する。
// すでにキャッシュにあるファイルは取得し直さない（--forceで取得し直す）。
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { CACHE, CACHE_API, CACHE_DOCS, MUI_COMMIT, MUI_VERSION, UPSTREAM_JSON } from "./lib/paths.mjs";

const RAW = `https://raw.githubusercontent.com/mui/material-ui/${MUI_COMMIT}`;
const LLMS = `https://llms.mui.com/material-ui/${MUI_VERSION}/api`;
const LOCAL_CANDIDATES = [process.env.MUI_LOCAL_REPO].filter(Boolean);
const force = process.argv.includes("--force");

function localRepo() {
  for (const dir of LOCAL_CANDIDATES) {
    try {
      const head = execFileSync("git", ["-C", dir, "rev-parse", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
      if (head === MUI_COMMIT) return dir;
    } catch {
      // 写しが無いか、gitのリポジトリでない
    }
  }
  return null;
}

async function download(url) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url);
    if (res.ok) return res.text();
    if (attempt >= 3 || res.status === 404) throw new Error(`${res.status} ${url}`);
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }
}

async function main() {
  const pages = JSON.parse(fs.readFileSync(path.join(UPSTREAM_JSON, "pages.json"), "utf8"));
  const local = localRepo();
  const jobs = [];
  const repoFile = (rel) => ({ rel, dest: path.join(CACHE, rel), local: local && path.join(local, rel), url: `${RAW}/${rel}` });
  jobs.push(repoFile("docs/data/material/pages.ts"), repoFile("docs/data/material/pagesApi.js"), repoFile("docs/translations/translations.json"));
  for (const page of pages) {
    if (page.section === "api") {
      const name = page.id.slice("api/".length);
      jobs.push({ rel: `api/${name}.md`, dest: path.join(CACHE_API, `${name}.md`), url: `${LLMS}/${name}.md` });
    } else {
      jobs.push(repoFile(`docs/data/material/${page.id}.md`));
    }
  }
  let copied = 0;
  let fetched = 0;
  let kept = 0;
  const failed = [];
  const queue = [...jobs];
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      if (!force && fs.existsSync(job.dest)) {
        kept++;
        continue;
      }
      fs.mkdirSync(path.dirname(job.dest), { recursive: true });
      if (job.local && fs.existsSync(job.local)) {
        fs.copyFileSync(job.local, job.dest);
        copied++;
        continue;
      }
      try {
        fs.writeFileSync(job.dest, await download(job.url));
        fetched++;
      } catch (error) {
        failed.push(`${job.rel}: ${error.message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  console.log(`英語の原文: ${jobs.length}件（手元の写しから${copied}件、取得${fetched}件、キャッシュ済み${kept}件）`);
  console.log(`置き場所: ${CACHE}`);
  if (!fs.existsSync(CACHE_DOCS)) throw new Error("本文のページを1件も置けませんでした");
  if (failed.length) {
    console.error(`取得できなかったもの（${failed.length}件）:\n${failed.map((f) => `  ${f}`).join("\n")}`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
