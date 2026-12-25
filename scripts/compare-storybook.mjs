#!/usr/bin/env node
// 変換の前と後のStorybookを全ストーリーで撮り、画像と計算後のスタイルを比べる。
// 使い方: node scripts/compare-storybook.mjs <変換前のbuild> <変換後のbuild> [--out <dir>] [--only <文字>] [--workers <数>] [--playwright <dir>] [--json]
// 組み立ては対象のプロジェクトで行う（変換前をworktreeなどに出してbuild-storybook、変換後もbuild-storybook）
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { projectDir } from "./lib/config.mjs";
import { loadPlaywright, playwrightDirs, compareStorybooks } from "./lib/storybook-compare.mjs";
import { EN, t, withoutLang } from "./lib/lang.mjs";

const args = withoutLang(process.argv.slice(2));
const valueOf = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const valued = new Set(["--out", "--only", "--workers", "--playwright"]);
const positional = args.filter((a, i) => !a.startsWith("--") && !valued.has(args[i - 1]));
const [before, after] = positional;
if (!before || !after) {
  console.error(t("使い方: mui-migrate compare-storybook <変換前のbuild> <変換後のbuild> [--out <dir>] [--only <文字>] [--workers <数>] [--playwright <dir>] [--json]", "Usage: mui-migrate compare-storybook <build before> <build after> [--out <dir>] [--only <text>] [--workers <n>] [--playwright <dir>] [--json]"));
  process.exit(2);
}
for (const dir of [before, after]) {
  if (!fs.existsSync(path.join(dir, "iframe.html"))) {
    console.error(t(`${dir}にiframe.htmlがありません。build-storybookで組み立てたフォルダを指定してください`, `${dir} has no iframe.html. Pass a folder built with build-storybook`));
    process.exit(2);
  }
}
const root = projectDir();
const workers = Number(valueOf("--workers") ?? 4);
if (!Number.isInteger(workers) || workers < 1) {
  console.error(t("--workersには1以上の整数を指定してください", "--workers needs an integer of 1 or more"));
  process.exit(2);
}

let chromium;
try {
  chromium = await loadPlaywright(playwrightDirs({ explicit: valueOf("--playwright"), projectDir: root, builds: [before, after] }));
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
// 既定の出力はOSの一時フォルダ。対象のプロジェクトに追跡していないファイルを残さない。
// 引数とPlaywrightの確認が済んでから作る（途中で止まったときに空のフォルダを残さない）
const outDir = path.resolve(valueOf("--out") ?? fs.mkdtempSync(path.join(os.tmpdir(), "mui-migrate-storybook-compare-")));
const result = await compareStorybooks({
  chromium, before, after, outDir, only: valueOf("--only"), workers,
  onProgress: (done, all) => { if (process.stderr.isTTY) process.stderr.write(t(`\r撮影${done}/${all}`, `\rShooting ${done}/${all}`)); },
});
if (process.stderr.isTTY) process.stderr.write("\n");

if (args.includes("--json")) {
  console.log(JSON.stringify(result, null, 2));
} else {
  if (result.verdict === "unknown") {
    const why = result.compared
      ? t("値を1つ変えても差を見つけられませんでした", "a 1px change was not detected")
      : result.stories
        ? t(`${result.stories}個のストーリーがどれも描くたびに変わります`, `all ${result.stories} stories change on every render`)
        : valueOf("--only") ? t(`--only ${valueOf("--only")}に合うストーリーがありません`, `no story matches --only ${valueOf("--only")}`) : t("比べるストーリーがありません", "there are no stories to compare");
    console.log(t(`見た目が同じかを確かめられませんでした: ${why}`, `Could not confirm that the look is the same: ${why}`));
  }
  const list = (items, n = 10) => `${items.slice(0, n).join(", ")}${items.length > n ? ", …" : ""}`;
  if (EN) {
    console.log(`Compared ${result.compared} of the ${result.stories} stories present before and after (${result.elements} elements)`);
    if (result.added.length) console.log(`  ${result.added.length} stories only after: ${list(result.added)}`);
    if (result.removed.length) console.log(`  ${result.removed.length} stories removed after: ${list(result.removed)}`);
    if (result.unstable.length) console.log(`  ${result.unstable.length} skipped because they change on every render: ${list(result.unstable)}`);
    if (result.failed.length) console.log(`  ${result.failed.length} could not be shot: ${result.failed.slice(0, 5).map((f) => `${f.id} (${f.error})`).join(", ")}`);
    console.log(`  ${result.imageDiff.length} with different images${result.imageDiff.length ? `: ${list(result.imageDiff)}` : ""}`);
    console.log(`  ${result.styleDiff.length} with different computed styles`);
    for (const d of result.styleDiff.slice(0, 10)) console.log(`    ${d.id} (${d.count} places): ${d.diff[0]}`);
    console.log(`  A 1px change was detected: ${result.mutationDetected == null ? "could not check (no story matched)" : result.mutationDetected ? "yes" : "no (check how the stories are compared)"}`);
    console.log(`Result: ${path.join(outDir, "result.json")}${result.imageDiff.length ? " (the differing images are in the same folder)" : ""}`);
    if (result.unstable.length > result.compared / 10) console.log("If many stories change on every render, shooting again with --workers 1 can reduce them");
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
}
// process.exitは標準出力を書き終える前に止めることがあるので、終了コードだけを決める
process.exitCode = result.verdict === "same" ? 0 : 1;
