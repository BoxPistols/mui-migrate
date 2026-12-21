#!/usr/bin/env node
// sx-audit の結果（rawColors）を Jev で仕分ける。
// 使い方: node .claude/mui-migrate/bin/jev-classify-colors.mjs [.claude/tmp/sx-audit.json] [--out .claude/tmp/color-triage.json]
// キー: 環境変数 TYPESAFE_API_KEY（各自の .claude/settings.local.json の env に置く）
// 終了コード: 0=完了 / 3=キーが無い（Claude 自身の判断に切り替える） / 1=その他の失敗

import fs from "node:fs";
import path from "node:path";

process.chdir(process.env.CLAUDE_PROJECT_DIR ?? process.cwd());

const API_KEY = process.env.TYPESAFE_API_KEY;
const BASE_URL = process.env.TYPESAFE_BASE_URL ?? "https://api.typesafe.ai";
const CONCURRENCY = 5;
const TIMEOUT_MS = 15_000;
const LOW_CONFIDENCE = 0.3;

if (!API_KEY) {
  console.error("TYPESAFE_API_KEY が設定されていません。Jev は使わず、Claude が同じ基準で判定してください。");
  process.exit(3);
}

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const outPath = outIdx >= 0 ? args[outIdx + 1] : ".claude/tmp/color-triage.json";
const inPath = args.find((a, i) => !a.startsWith("--") && i !== outIdx + 1) ?? ".claude/tmp/sx-audit.json";
const audit = JSON.parse(fs.readFileSync(inPath, "utf8"));

const SUBJECT = "MUI のテーマを整備しているデザインシステム担当として、コード中に直書きされた色の値を判定する。";

// 判定基準はここ1か所で管理する。外れが多いときは選択肢の説明に境目を足す。
const QUESTIONS = {
  role: {
    type: "choice",
    instructions: `${SUBJECT} この色が画面上で担っている役割を1つ選ぶ。property と selector と element を手がかりにする。`,
    criteria: {
      background: "面の塗り。backgroundColor / bgcolor / background に入る色。hover 時の面の変化もここ",
      text: "文字やアイコンの色。color / fill に入る色",
      border: "境界線や区切り線。borderColor や border の値に含まれる色、divider 相当",
      status: "成功・警告・エラー・情報など、状態を伝える色。赤系のエラー表示や緑系の完了表示。役割より意味が優先するときはこちら",
      decoration: "上のどれにも当てはまらない装飾（グラデーションの一部、影の色、ブランドの差し色）",
    },
  },
  needs_dark_variant: {
    type: "noul",
    instructions: `${SUBJECT} この色をダークモードでもそのまま使うと、読みにくい・浮いて見えるなどの問題が起きるか。`,
    criteria: {
      true: "明るい面の色や濃い文字色など、ダークモードでは別の値が必要になる",
      false: "ブランドの差し色や状態色など、どちらのモードでも同じ値で成り立つ",
    },
  },
};

async function callJev(item) {
  const state = {
    element: item.element,
    property: item.property,
    selector: item.selector,
    value: item.value,
    file: item.file,
  };
  for (let attempt = 0; attempt < 3; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(`${BASE_URL}/v1/systemone`, {
        method: "POST",
        headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: "jev-latest", state, questions: QUESTIONS }),
        signal: ctrl.signal,
      });
      if (res.status === 429 || res.status === 529) {
        const wait = Number(res.headers.get("retry-after")) * 1000 || 1000 * (attempt + 1);
        await new Promise((r) => setTimeout(r, wait));
        continue;
      }
      if (res.status === 401) throw Object.assign(new Error("キーが無効です（401）"), { fatal: true });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { answers } = await res.json();
      const role = answers.role;
      const dark = answers.needs_dark_variant;
      const confidence = Math.min(role.confidence ?? 0, dark.confidence ?? 0);
      return {
        ...item,
        role: role.choice,
        roleProbabilities: role.probabilities,
        needsDarkVariant: dark.noul >= 0.5,
        darkProbability: dark.noul,
        confidence,
        needsReview: confidence < LOW_CONFIDENCE,
      };
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error("混雑のため判定できませんでした（429/529）");
}

const items = audit.rawColors ?? [];
const results = new Array(items.length);
let next = 0;
let fatal = null;

async function worker() {
  while (next < items.length && !fatal) {
    const i = next++;
    try {
      results[i] = await callJev(items[i]);
    } catch (e) {
      if (e.fatal) fatal = e;
      results[i] = { ...items[i], error: e.message }; // 1件の失敗で全体は止めない
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));
if (fatal) {
  console.error(fatal.message);
  process.exit(1);
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify({ source: inPath, results }, null, 2));

const ok = results.filter((r) => !r.error);
const byRole = ok.reduce((m, r) => ((m[r.role] = (m[r.role] ?? 0) + 1), m), {});
console.log(`判定: ${ok.length}/${results.length} 件（要確認 ${ok.filter((r) => r.needsReview).length} 件、失敗 ${results.length - ok.length} 件）`);
console.log(`役割の内訳: ${JSON.stringify(byRole)}`);
console.log(`ダーク用の値が必要: ${ok.filter((r) => r.needsDarkVariant).length} 件`);
console.log(`詳細: ${outPath}`);
