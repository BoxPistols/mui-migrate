# 状態（v0.1.0 時点）

## 確かめたこと
- engine: fixture 3 件（タスク一覧、稼働状況、コメント保持）の変換が期待値と一致。`npm test`
- scripts: 一時的な git リポジトリで、変更行だけの検査（作業中 / staged）、モード（off / warn / new / touched）ごとの動き、編集後フックの差し戻し、集中移行の状態管理を自動テスト。`npm test`
- ESLint プラグイン: RuleTester で 2 ルールの検知と非検知を自動テスト。`npm test`
- プラグイン定義: `claude plugin validate --strict` で marketplace.json と plugin.json が通る（Claude Code 2.1.283）。`npm run validate:plugin`
- CLI: audit / convert のドライランと --write（prettier があれば整形）、check
- Web: 変換・差分・名前の変更・レスポンシブ表示（ヘッドレスブラウザ）。AI 機能は模擬の応答で表示と検証の流れだけ
- Jev の仕分けスクリプト: 模擬サーバーで 529 のやり直しとキー無し時の切り替え

## まだ確かめていないこと（実物で動かしていない）
- Claude Code のセッションでプラグインを読み込み、Skills と Agents を本物の Claude に使わせたときの出来（/mui-migrate:sx-fix、/mui-migrate:sx-migrate、サブエージェントの受け渡し）。定義の形式は validate で通っている
- `disable-model-invocation: true` の Skill をスラッシュコマンドで呼んだときに、Claude が実行を拒む報告がある（Claude Code の既知の問題）。起きたらこの指定を外す
- Web の AI 機能を本物の Claude で使ったときの提案の質
- Jev の本物の API（エンドポイントと応答の形は設計資料どおりに書いたが未実行）
- GitHub Actions（ci.yml / release.yml）。Pages の配置はリポジトリ設定が必要

## 分かっている制約
- `{` の直後に書かれたコメント（`'&:hover': { // …`）は変換で消える。それ以外のコメントは残る
- ラッパー経由の sx、スプレッドの中身、`palette.mode` の分岐、直書きの色のトークン化は変換しない（検知と注意まで）
- 直書きの検知は文字列リテラルだけ。三項演算子やテンプレート文字列の中の `#hex` は engine も ESLint ルールも拾わない
- 既定の名前は「コンポーネント名 + 要素名」の機械的なもの。役割の名前は AI 機能か手作業
- ESLint ルールは 2 つだけ。mui-lint の theme 探索を使う検知はまだ入っていない
- `lintCommand` はプロジェクトの config.json に書かれたコマンドをそのまま実行する。信頼できるリポジトリでだけ使う
- claude.ai と Cowork では、プラグイン直下に `bin/` があると導入できないため、CLI は `cli/` に置いている

## 完成の目安
- v0.2: 自分のリポジトリで Claude Code のプラグインとして動き、ずれた例が fixture に 10 件以上ある
- v0.5: mui-lint のルールを取り込み、release.yml が一度通っている
- v1.0: 他人のリポジトリ（theme 構成が違うもの）で問題なく動く
