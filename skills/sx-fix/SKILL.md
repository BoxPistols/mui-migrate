---
name: sx-fix
description: Fix sx problems (sx inside loops, hard-coded colours or spacing) only in the lines you changed. Run as /mui-migrate:sx-fix after a pre-commit check fails or to tidy hand-written sx. / 自分が変更した行の範囲だけ、sx の問題（繰り返し描画の sx、色や余白の直書き）を直す。コミット前チェックで指摘されたときや、手で書いた sx を整えたいときに /mui-migrate:sx-fix で呼ぶ。
disable-model-invocation: true
argument-hint: "[--staged]"
---

# /mui-migrate:sx-fix: 変更した行だけを直す

対象は、まだコミットしていない変更のうち、指摘が出ている行だけ。変更していない既存のコードは直さない。

## 手順

1. 指摘を取得する。引数に `--staged` があればコミット予定の変更だけを見る。

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/scripts/check-changes.mjs" --json          # 作業中の変更すべて
   node "${CLAUDE_PLUGIN_ROOT}/scripts/check-changes.mjs" --json --staged # コミット予定の変更だけ
   ```

   終了コードが0でなく`error`があるときは、Gitの比較に失敗していて何も調べていない。`error`の理由を伝えて止まる。
   `lintSkipped`があるときは、そこに載ったファイルをリンターで調べていない。報告に書く。
   `--staged`の行番号は、ステージした内容の行番号。ステージの後に編集したファイルは行がずれるので、作業中のファイルで同じ箇所か確かめてから直す。
   `results` が空なら「直す箇所はありません」と伝えて終える。

2. 指摘の種類ごとに直す。
   - `loop-sx`（繰り返し描画の sx）: sx-to-styled の変換表に従って styled にする
   - `theme-override`（`!important`、クラスの重ね書き）: 強さを上げずに書き直す。打ち消そうとしている相手がテーマなら、テーマの`styleOverrides`か`variants`を直す案を出す（テーマの変更は範囲が広いので、書き換える前にユーザーに確認する）。外のライブラリーの`style`属性に勝つためなど、外せない理由があるものは、ユーザーに確認してから`mui-migrate-allow: 理由`のコメントを添えて残す
   - それ以外（直書きの値）: theme-token-mapping に従ってテーマの値にする
   - テーマに合う値が無いものは直さず、一覧にしてユーザーに確認する

3. 直したら同じコマンドをもう一度実行し、指摘が残っていないことを確かめる。`--staged`の結果は、ユーザーがステージし直すまで変わらないので、直した直後は`--staged`を付けずに確かめ、ステージし直してもらうことを伝える。`npx tsc --noEmit` も通す。

4. sx-change-reviewer エージェントに差分のレビューを依頼する。指摘があれば直す。

5. 報告する。各変換に「何を・なぜ」を1行ずつ添える（styled に慣れていない人が読む前提）。
   - 例: 「UserList.tsx 12行目: リストの行の sx を styled の `UserRow` にしました。件数ぶん描画されるためです」
   - 対象の Story があれば、確認してほしい Story 名（light / dark）を書く。無ければ「見た目は未確認」と書く

## 守ること

- 指摘の出ていない行、変更していない行は変えない。気づいた点があっても報告で件数を伝えるだけにする
- 機能のロジックや JSX の構造は変えない
- コミットはしない。ユーザーが差分を見てから行う

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.
