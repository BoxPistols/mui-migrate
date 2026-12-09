# 状態（v0.1.0 時点）

## 確かめたこと
- engine: fixture3件（タスク一覧、進み具合、コメント保持）の変換が期待値と一致。`npm test`
- scripts: 一時的な git リポジトリで、変更行だけの検査（作業中 / staged）、モード（off / warn / new / touched）ごとの動き、編集後フックの差し戻し、集中移行の状態管理を自動テスト。`npm test`
- ESLint プラグイン: RuleTester で 2 ルールの検知と非検知を自動テスト。`npm test`
- プラグイン定義: `claude plugin validate --strict` で marketplace.json と plugin.json が通る（Claude Code 2.1.283）。`npm run validate:plugin`
- CLI: audit / convert のドライランと --write（prettier があれば整形）、check
- Web: 変換・差分・名前の変更・レスポンシブ表示（ヘッドレスブラウザ）。AI 機能は模擬の応答で表示と検証の流れだけ
- Jev の仕分けスクリプト: 模擬サーバーで 529 のやり直しとキー無し時の切り替え
- ESLintの自動修正（`eslint --fix`）: RuleTesterと、ESLintクラス経由の実行で自動テスト。配布のtarball（`npm pack`）を別のフォルダに展開し、そこから読み込んで直せることも確かめた
- 他人のリポジトリでの実行（2026-12-09、MUI v7・React 18・テーマを大きく変えているデザインシステムのリポジトリ。手元の複製で実行し、元のリポジトリには書き込んでいない）
  - `eslint --fix`を`src`に実行: ループ内の`sx` 654か所のうち505か所を`styled`に変換（57ファイル）。残りの149か所は、ループの変数を参照するなど機械的に移せないものとして検知だけ
  - 変換の前後で、型の検査（`tsc --noEmit`、`noUnusedLocals`あり）はどちらも誤り0件、単体テスト（vitest 709件）はどちらもすべて通過
  - 変換の前後で、Storybookのストーリー107件（変換したファイルに関わるもの）を同じ条件で撮って画素ごとに比べ、差は0。変換前を2回撮って撮影が安定していることも確かめた。撮ったのはライトの配色だけ
  - この実行で見つかり、直したもの: 三項演算子の中のパレットの色名と余白の数値が`sx`の解釈を受けずに出る / `theme.vars`が型の誤りになる、CSS変数でないテーマでは実行時に落ちる / `component`を持つ要素が型の誤りになる / `sx`の中だけで使っていた`useTheme`が残る / テーマが`palette.common`を変えていると`#000`の置き換えで色が変わる
- Claude Codeの実際のセッション（2026-12-09、Claude Code 2.1.340、`--plugin-dir`で読み込み、上と同じリポジトリの複製で実行）
  - プラグインの読み込み、Skills 8つとコマンドの登録、SessionStartとPostToolUse（Edit）のHookの発火
  - 新しい部品を頼むと、`mui-styling`スキルを読んで最初から`styled`で書いた
  - `/mui-migrate:sx-fix`: 指摘の取得 → `sx-to-styled`と`theme-token-mapping`の読み込み → 書き換え（ループの変数で変わる値は`variants`と`shouldForwardProp`）→ 再検査と型の検査 → `sx-change-reviewer`エージェントのレビューまで動いた。`disable-model-invocation: true`のSkillをコマンドで呼んでも拒まれなかった
- 同梱の見本（`sandbox/src/components`の3つ）の、手順ごとの見た目の比較（2026-12-09、`visual-test`の`npm run compare`）
  - 手順を1つ進めるごとに、ライトとダーク、幅375pxと1280px、通常とマウスを載せた状態で撮り、1つ前の手順と画素ごとに比べた。104件のうち、直すつもりのない差は0件
  - `SummaryCard`（`Box`に色と余白を直書きした見本）は、設定の`tokens`で直書きをテーマの値に置き換える。ライトではどの手順も差が0で、ダークでは色を置き換えた手順だけ見た目が変わる（直書きの明るい色が、ダークの色になる）

## まだ確かめていないこと（実物で動かしていない）
- `/mui-migrate:sx-migrate`（ファイル単位の集中移行）と`sx-refactorer`エージェントを、本物のClaudeに使わせたときの出来。`/mui-migrate:sx-fix`と`sx-change-reviewer`は上のとおり確かめた
- marketplaceからの導入（`/plugin marketplace add`）。リポジトリが非公開で、Releaseもまだ無いため。確かめたのは`--plugin-dir`での読み込みまで
- ダークの配色での見た目の比較、MUI v5とv6のリポジトリでの実行
- Web の AI 機能を本物の Claude で使ったときの提案の質
- Jev の本物の API（エンドポイントと応答の形は設計資料どおりに書いたが未実行）
- GitHub Actions（ci.yml / release.yml）

## 分かっている制約
- `{` の直後に書かれたコメント（`'&:hover': { // …`）は変換で消える。それ以外のコメントは残る
- ラッパー経由のsx、スプレッドの中身は変換しない（検知と注意まで）。直書きの色と余白は、設定の`tokens`に対応が書かれたものだけを置き換える
- ループの変数やpropsを参照するsxは機械的には変換しない。実際のリポジトリでは、変換できなかった箇所のほとんどがこれだった（149か所のうち140か所）
- 直書きの検知は文字列リテラルだけ。三項演算子やテンプレート文字列の中の `#hex` は engine も ESLint ルールも拾わない
- 既定の名前は「コンポーネント名 + 要素名」の機械的なもの。役割の名前は AI 機能か手作業
- ESLintのルールは2つだけ。mui-lintのtheme探索を使う検知はまだ入っていない。テーマのファイルは読まないので、色と余白の対応はプロジェクトが`tokens`に書く
- `lintCommand` はプロジェクトの config.json に書かれたコマンドをそのまま実行する。信頼できるリポジトリでだけ使う
- claude.ai と Cowork では、プラグイン直下に `bin/` があると導入できないため、CLI は `cli/` に置いている

## 完成の目安
- v0.2: 自分のリポジトリで Claude Code のプラグインとして動き、ずれた例が fixture に 10 件以上ある
- v0.5: mui-lint のルールを取り込み、release.yml が一度通っている
- v1.0: 他人のリポジトリ（theme 構成が違うもの）で問題なく動く
