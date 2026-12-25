// テスト用の ESLint の代わり。#hex を含む行を no-raw-sx-values として JSON で返す
// ESLintと同じく、--stdinがあれば標準入力の本文を調べ、--stdin-filenameをファイル名にする
import fs from "node:fs";
const file = process.argv[process.argv.length - 1];
const source = fs.readFileSync(process.argv.includes("--stdin") ? 0 : file, "utf8");
const messages = [];
source.split("\n").forEach((l, i) => {
  if (/#[0-9a-f]{3,6}\b/i.test(l)) messages.push({ line: i + 1, column: 1, ruleId: "mui-migrate/no-raw-sx-values", message: "色の直書き" });
});
console.log(JSON.stringify([{ filePath: file, messages }]));
process.exit(messages.length ? 1 : 0);
