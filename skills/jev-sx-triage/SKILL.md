---
name: jev-sx-triage
description: Bulk-classify hard-coded colours found by the audit by role (background, text, border, status, decoration) and whether a dark-mode value is needed. Uses Jev when TYPESAFE_API_KEY is set, otherwise Claude applies the same criteria. Use before theme-token-mapping when there are many hard-coded colours. / 監査で見つかった直書きの色を、役割（背景・文字・線・状態色・装飾）とダーク用の値の要否で一括仕分けする。TYPESAFE_API_KEY を持つ開発者は Jev で、持たない開発者は Claude が同じ基準で判定する。直書きの色が多いとき、theme-token-mapping の前に使う。
---

# 直書きの色を仕分ける

## Jev を使うか決める

セッション開始時に `[Jev]` で始まる前提が渡されている。それに従う。

- キーあり: 下のスクリプトを使う
- キーなし: スクリプトを使わず、Claude が「判定基準」の節と同じ基準で判定する。キーの設定をユーザーに求めない

スクリプトは、キーが無いと終了コード 3 で止まる。前提の表示と食い違ったときもこの終了コードを優先する。

件数が少ない（目安 20 件未満）ときは、キーがあっても Claude が判定してよい。Jev が速さで効くのは件数が多いときだけで、Claude の作業の途中に1件ずつ挟むとかえって遅くなる。

## 実行

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/audit.mjs"                 # まだなら
node "${CLAUDE_PLUGIN_ROOT}/scripts/jev-classify-colors.mjs"
```

- 入力: `.claude/tmp/sx-audit.json` の `rawColors`
- 出力: `.claude/tmp/color-triage.json`（各件に `role`、`needsDarkVariant`、`confidence`、`needsReview`）
- 1件につき1回呼ぶ。同時に5件まで。429 と 529 だけを最大2回やり直し、15秒で打ち切る
- 1件の失敗で全体は止めない。失敗した件には `error` が付く

## 判定基準

スクリプトの `QUESTIONS` と同じ内容。Claude が判定するときもこれに従う。基準を直すときはスクリプトとこの節の両方を直す。

- 役割（1つ選ぶ）
  - background: 面の塗り。hover 時の面の変化も含む
  - text: 文字やアイコンの色
  - border: 境界線や区切り線
  - status: 成功・警告・エラー・情報など、状態を伝える色。役割より意味が優先するときはこちら
  - decoration: 上のどれでもない装飾（グラデーション、影の色、ブランドの差し色）
- ダーク用の値が要るか（はい / いいえ）
  - はい: 明るい面の色や濃い文字色など、ダークでは別の値が必要
  - いいえ: ブランドの差し色や状態色など、どちらのモードでも成り立つ

## 結果の扱い

- `needsReview: true`（確信度 0.3 未満）の件は自動で置き換えず、一覧にしてユーザーに確認する
- Jev の判定は決定済みとして theme-token-mapping に渡す。後の工程で Claude が役割を上書きしない。判定がおかしいと思った件は、上書きせずに「判定と違う可能性」として報告する
- 外れが目立つときは、選択肢の説明に境目を足して再実行する

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.
