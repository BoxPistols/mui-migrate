# 状態（v0.1.0 時点）

## 確かめたこと（サンドボックスで実行）
- engine: fixture 2 件の変換が期待値と一致
- CLI: audit / convert のドライランと --write、check の変更行だけの検査
- ESLint プラグイン: 2 ルールが見本コードで検知
- Hooks: 編集後に ESLint の結果から変更行の違反だけを差し戻す（既存の違反は無視）
- Web: 変換・差分・名前の変更・レスポンシブ表示（ヘッドレスブラウザ）。AI 機能は模擬の応答で表示と検証の流れだけ
- Jev の仕分けスクリプト: 模擬サーバーで 529 のやり直しとキー無し時の切り替え

## まだ確かめていないこと（実物で動かしていない）
- Claude Code でプラグインとして読み込めるか（plugin.json / marketplace.json / hooks.json の形式、Skills の frontmatter、`${CLAUDE_PLUGIN_ROOT}` の解決）
- Skills と Agents を実際の Claude に使わせたときの出来（/sx-fix、/sx-migrate、サブエージェントの受け渡し）
- Web の AI 機能を本物の Claude で使ったときの提案の質
- Jev の本物の API（エンドポイントと応答の形は設計資料どおりに書いたが未実行）
- GitHub Actions（ci.yml / release.yml）。Pages の配置はリポジトリ設定が必要

## 分かっている制約
- sx の中のコメントは変換で消える（オブジェクトを組み立て直すため）
- 変換後のコードに Prettier をかけていない。導入側で `prettier --write` を通す前提
- ラッパー経由の sx、スプレッドの中身、`palette.mode` の分岐、直書きの色のトークン化は変換しない（検知と注意まで）
- 既定の名前は「コンポーネント名 + 要素名」の機械的なもの。役割の名前は AI 機能か手作業
- ESLint ルールは 2 つだけ。mui-lint の theme 探索を使う検知はまだ入っていない
- scripts（変更行の検査、状態管理）に自動テストが無い
- `lintCommand` はプロジェクトの config.json に書かれたコマンドをそのまま実行する。信頼できるリポジトリでだけ使う

## 完成の目安
- v0.2: 自分のリポジトリで Claude Code のプラグインとして動き、ずれた例が fixture に 10 件以上ある
- v0.5: mui-lint のルールを取り込み、scripts のテストがあり、release.yml が一度通っている
- v1.0: 他人のリポジトリ（theme 構成が違うもの）で問題なく動く
