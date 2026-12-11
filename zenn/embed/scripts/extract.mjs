#!/usr/bin/env node
// 公式のデモ（zenn/reference/upstream/demos.json）を、描画用のファイルとして src/upstream に書き出す。
// デモが相対パスで読み込む補助のファイルは support.json から書き出す。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const UPSTREAM = path.resolve(ROOT, "..", "reference", "upstream");
const OUT = path.join(ROOT, "src", "upstream");

// 公式のサイトの中だけにあるパッケージを使うデモは描けないので外す
const UNAVAILABLE = /from\s+['"](@mui\/internal-core-docs|docs)\//;

// この本で書いたデモ（src/book/）の id。book/<章>/<名前> の形。
// 既定のexportの無いファイルは、デモが読み込む部品（チュートリアルの画面など）なので、見本にしない
export function bookDemos() {
  const dir = path.join(ROOT, "src", "book");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { recursive: true })
    .filter((name) => name.endsWith(".tsx") && /^export default /m.test(fs.readFileSync(path.join(dir, name), "utf8")))
    .map((name) => `book/${name.slice(0, -4).split(path.sep).join("/")}`)
    .sort();
}

export function loadDemos() {
  const demos = JSON.parse(fs.readFileSync(path.join(UPSTREAM, "demos.json"), "utf8"));
  const support = JSON.parse(fs.readFileSync(path.join(UPSTREAM, "demo-support.json"), "utf8"));
  const usable = Object.entries(demos).filter(([, demo]) => !UNAVAILABLE.test(demo.code));
  return { demos, support, usable };
}

function main() {
  const { demos, support, usable } = loadDemos();
  fs.rmSync(OUT, { recursive: true, force: true });
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  };
  for (const [id, demo] of usable) write(path.join(OUT, `${id}.${demo.lang}`), demo.code);
  // 補助のファイルには JSX を書いた .js がある。ビルドが JSX として読むように .jsx で書き出す
  for (const [file, text] of Object.entries(support)) write(path.join(OUT, file.replace(/\.js$/, ".jsx")), text);
  console.log(`${usable.length} 個のデモを書き出しました（描けないデモ ${Object.keys(demos).length - usable.length} 個は外しました）`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
