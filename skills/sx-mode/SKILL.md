---
name: sx-mode
description: Show or change the strictness of sx checks (mode). Only when invoked as /mui-migrate:sx-mode. / sx のチェックの強さ（モード）を表示・変更する。/mui-migrate:sx-mode で明示的に呼んだときだけ使う。
disable-model-invocation: true
argument-hint: "[off|warn|new|touched] [shared]"
---

# /mui-migrate:sx-mode: モードの表示と変更

| モード | 動き |
|---|---|
| off | 何もしない |
| warn | 変更した行の問題を知らせるだけ。直さない。コミットも止めない |
| new | 変更した行の問題を直させる。コミット前チェックで止める（既定） |
| touched | new に加え、編集したファイルに既存の繰り返し描画の sx があれば、作業後に別コミットで直すことを提案する |

既存のコードをまとめて直すのはどのモードでもなく、/mui-migrate:sx-migrate で行う。

## 手順

- 引数なし: `node "${CLAUDE_PLUGIN_ROOT}/scripts/set-mode.mjs"` を実行して今のモードを伝える
- `off` / `warn` / `new` / `touched`: `node "${CLAUDE_PLUGIN_ROOT}/scripts/set-mode.mjs" <モード>` を実行する。自分だけに効く（config.local.json）
- 末尾に `shared` が付いていたら `--shared` を付けて、リポジトリ共通の既定値（config.json）を変える。この場合はコミットが必要なことと、チーム全員に影響することを伝え、実行前に了承を得る

変更後、Claude Code を開き直すとセッション開始時の案内にも反映されることを伝える（編集時のチェックはすぐに新しいモードで動く）。

## 報告の言語 / Language

ユーザーへの報告は、ユーザーが使っている言語で書く（このファイルが日本語でも同じ）。 / Write reports to the user in the language the user is using, even though this file is in Japanese.
