---
name: sx-migrate
description: File-by-file migration of existing sx to styled components and theme values, with audit, prioritisation, conversion, diff review, visual checks and progress tracking. Only when invoked as /mui-migrate:sx-migrate. / 既存の sx をファイル単位でまとめて styled とテーマの値に移す集中移行。監査、優先度付け、変換、差分レビュー、見た目の確認、進み具合の記録までを行う。/mui-migrate:sx-migrate で明示的に呼んだときだけ使う。
disable-model-invocation: true
argument-hint: "[件数 | ファイル | status]"
---

# /mui-migrate:sx-migrate: 集中移行

進み具合は `.claude/mui-migrate/migration.json` に記録し、git で共有する。途中で止めても、次回は続きから始められる。

ファイルの状態:

- 検知済み: sx の件数と優先度が分かっている
- 変換済み・未確認: 書き換えたが、見た目の確認がまだ
- 確認済み: light / dark の見た目の差分が無いことを確かめた
- 除外: sx のまま残す（理由を必ず書く）

一度も監査していないファイルは記録に無い（未検査）。

## 引数

- 引数なし: 次の1ファイルを移行する
- 数字（例 `/mui-migrate:sx-migrate 3`）: 次の N ファイルを順に移行する（上限 5）
- ファイルのパス: そのファイルを移行する
- `status`: 進み具合を表示して終える

## 手順

1. 記録を最新にする。

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/scripts/migration.mjs" sync
   node "${CLAUDE_PLUGIN_ROOT}/scripts/migration.mjs" next 5
   ```

2. 着手するファイルを決め、ユーザーに一覧を示して了承を得る。作業中の未コミットの変更がある場合は、先にコミットするか退避するよう伝えて止める（機能の変更と混ぜないため）。

3. 直書きの色が多い（目安 20 件以上）場合は、先に jev-sx-triage で色を仕分ける。

4. 1ファイルずつ、sx-refactorer エージェントに移行を任せる。Story が無いファイルは、書き換える前に Story を作らせる。

5. sx-change-reviewer エージェントに差分をレビューさせる。指摘があれば sx-refactorer に戻して直す。

6. 見た目を確認する。`.claude/mui-migrate/config.json` の `vrtCommand` が設定されていれば実行する。

   - 通れば `node "${CLAUDE_PLUGIN_ROOT}/scripts/migration.mjs" set <file> verified`
   - 差分が出たら原因を直す。直せなければ変更を戻し、記録は検知済みのままにして報告する
   - `vrtCommand` が未設定なら `set <file> converted` にし、確認すべき Story をユーザーに伝える

7. sx のまま残すと判断したファイルは `set <file> excluded <理由>` にする。

8. 1ファイルを1コミットにする。コミットのメッセージ案と PR の説明案を出し、コミット自体はユーザーの了承を得てから行う。

9. 最後に `migration.mjs summary` の結果と、変換の内容（何を・なぜ）を報告する。

## 守ること

- 1回の呼び出しで扱うのは最大5ファイル
- 見た目を確かめていないファイルを確認済みにしない（スクリプトもループ内の sx が残っていると確認済みにさせない）
- テーマに無い値は作らない。一覧にしてユーザーに確認する

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.
