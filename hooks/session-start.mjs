#!/usr/bin/env node
// SessionStart: 今のモードと Jev キーの有無を Claude に前提として渡す（標準出力が前提になる）。
// キーの値そのものは出力しない。
import { loadConfig, MODE_LABELS } from "../scripts/lib/config.mjs";

const cfg = loadConfig();
const lines = [
  `[sx] 今のモード: ${cfg.mode}（${MODE_LABELS[cfg.mode]}）。MUIのスタイルを書くときはmui-stylingスキルに従う。直した理由を聞かれたらsx-explainスキルで説明する。`,
];
if (cfg.mode === "off") lines.push("[sx] 停止中なので、sx に関する自動の指摘は出ない。スタイルの書き方の決まりは引き続き守る。");
lines.push(
  process.env.TYPESAFE_API_KEY
    ? "[Jev] この開発者は TYPESAFE_API_KEY を持っている。色の一括仕分けでは jev-sx-triage のスクリプトを使う。"
    : "[Jev] この開発者は TYPESAFE_API_KEY を持っていない。色の仕分けは同じ基準で Claude が判定する。キーの設定を求めない。",
);
lines.push("[mui-migrate] Report to the user in the language they are using. / ユーザーへの報告はユーザーの言語で書く。");
console.log(lines.join("\n"));
