// テスト用の ESLint の代わり。#hex を含む行を no-raw-sx-values として JSON で返す
import fs from "node:fs";
const file = process.argv[process.argv.length - 1];
const messages = [];
fs.readFileSync(file, "utf8").split("\n").forEach((l, i) => {
  if (/#[0-9a-f]{3,6}\b/i.test(l)) messages.push({ line: i + 1, column: 1, ruleId: "mui-migrate/no-raw-sx-values", message: "色の直書き" });
});
console.log(JSON.stringify([{ filePath: file, messages }]));
process.exit(messages.length ? 1 : 0);
