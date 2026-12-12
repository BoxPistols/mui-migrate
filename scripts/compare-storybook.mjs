#!/usr/bin/env node
// 変換の前と後のStorybookを全ストーリーで撮り、画像と計算後のスタイルを比べる。
// 使い方: node scripts/compare-storybook.mjs <変換前のbuild> <変換後のbuild> [--out <dir>] [--only <文字>] [--workers <数>] [--json]
// 組み立ては対象のプロジェクトで行う（変換前をworktreeなどに出してbuild-storybook、変換後もbuild-storybook）
import fs from "node:fs";
import path from "node:path";
import { projectDir } from "./lib/config.mjs";
import { loadPlaywright, compareStorybooks } from "./lib/storybook-compare.mjs";

const args = process.argv.slice(2);
const valueOf = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const valued = new Set(["--out", "--only", "--workers"]);
const positional = args.filter((a, i) => !a.startsWith("--") && !valued.has(args[i - 1]));
const [before, after] = positional;
if (!before || !after) {
  console.error("使い方: mui-migrate compare-storybook <変換前のbuild> <変換後のbuild> [--out <dir>] [--only <文字>] [--workers <数>] [--json]");
  process.exit(2);
}
for (const dir of [before, after]) {
  if (!fs.existsSync(path.join(dir, "iframe.html"))) {
    console.error(`${dir}にiframe.htmlがありません。build-storybookで組み立てたフォルダを指定してください`);
    process.exit(2);
  }
}
const root = projectDir();
const outDir = path.resolve(valueOf("--out") ?? path.join(root, ".claude", "tmp", "storybook-compare"));
const workers = Number(valueOf("--workers") ?? 4);
if (!Number.isInteger(workers) || workers < 1) {
  console.error("--workersには1以上の整数を指定してください");
  process.exit(2);
}

let chromium;
try {
  chromium = await loadPlaywright(root);
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
const result = await compareStorybooks({
  chromium, before, after, outDir, only: valueOf("--only"), workers,
  onProgress: (done, all) => { if (process.stderr.isTTY) process.stderr.write(`\r撮影${done}/${all}`); },
});
if (process.stderr.isTTY) process.stderr.write("\n");

if (args.includes("--json")) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`前と後の両方にあるストーリー${result.stories}個のうち${result.compared}個（要素${result.elements}個）を比べました`);
  if (result.added.length) console.log(`  変換後にだけあるストーリー${result.added.length}個: ${result.added.slice(0, 10).join(", ")}`);
  if (result.removed.length) console.log(`  変換後に無くなったストーリー${result.removed.length}個: ${result.removed.slice(0, 10).join(", ")}`);
  if (result.unstable.length) console.log(`  描くたびに変わるので比べなかったもの${result.unstable.length}個: ${result.unstable.slice(0, 10).join(", ")}${result.unstable.length > 10 ? "ほか" : ""}`);
  if (result.failed.length) console.log(`  撮れなかったもの${result.failed.length}個: ${result.failed.slice(0, 5).map((f) => `${f.id}（${f.error}）`).join(", ")}`);
  console.log(`  画像が違うもの${result.imageDiff.length}個${result.imageDiff.length ? `: ${result.imageDiff.slice(0, 10).join(", ")}` : ""}`);
  console.log(`  計算後のスタイルが違うもの${result.styleDiff.length}個`);
  for (const d of result.styleDiff.slice(0, 10)) console.log(`    ${d.id}（${d.count}か所）: ${d.diff[0]}`);
  console.log(`  値を1つ変えた変換後の差を見つけられたか: ${result.mutationDetected == null ? "確かめられませんでした（一致したストーリーがありません）" : result.mutationDetected ? "はい" : "いいえ（比べ方を見直してください）"}`);
  console.log(`結果: ${path.join(outDir, "result.json")}${result.imageDiff.length ? `（違った画像も同じフォルダにあります）` : ""}`);
  if (result.unstable.length > result.compared / 10) console.log("描くたびに変わるものが多いときは、--workers 1で撮り直すと減ることがあります");
}
const differs = result.imageDiff.length || result.styleDiff.length || result.failed.length || result.added.length || result.removed.length || result.mutationDetected === false;
// process.exitは標準出力を書き終える前に止めることがあるので、終了コードだけを決める
process.exitCode = differs ? 1 : 0;
