# 対応の一覧・スキャナの項目・Jev の判定（初版）

## 方針
- 公式の codemod があるものは自作しない（非推奨 props、システム props、Grid の移行）。ツールは検知・順序付け・実行・確認を担う
- 自作するのは公式に無いものだけ（sx → styled、直書き → テーマの値、分岐 sx → variants、Story と見た目の確認）
- 直書きを theme.vars に寄せるには CSS 変数のテーマ（v6 以降）が要る。v5 ではバージョン更新が先。繰り返し描画の sx の styled 化はどの版でもできる
- 次のメジャーで Emotion からの独立が検討されているため、出力は theme.vars と variants など残りそうな形に限定する

## 対応の一覧
| 対応 | 検知の材料 | 手段 |
|---|---|---|
| MUI のメジャー更新（v5→v6→v7→v9） | package.json、React の版、lockfile | 公式ガイドと codemod。段階ごとに1PR |
| CSS 変数のテーマへ移行 | createTheme に cssVariables が無い、palette.mode の三項演算子 | theme.ts の書き換え |
| Grid の移行 | Grid2 の import、GridLegacy、item / xs props | 公式 codemod |
| システム props の除去 | `<Typography mt={2}>` のような props | 公式 codemod（v9.0.0/system-props） |
| 非推奨 props の置き換え | components= / componentsProps=、Accordion の Transition 系 | 公式 codemod |
| 消えたアイコン名の置き換え | *Outline の import | 置換 |
| sx → styled | 繰り返し描画の sx、キー数の多い sx | 変換エンジン |
| 直書き → テーマの値 | 色・余白・角丸の直書き | mui-lint の theme 探索を使う |
| 分岐 sx → variants | 配列・三項演算子の sx | AI の変換案 |
| Box を素の要素へ | 繰り返し描画の中の Box | 変換エンジン |
| Story の追加 | sx を含むが Story が無いファイル | Claude が作成 |
| 触らない・除外 | 変更が無く、繰り返し描画も無い | 記録だけ |

## スキャナで集める事実
- リポジトリ単位: MUI と React の版、cssVariables の有無、Emotion か Pigment か、Storybook と見た目の差分テストの有無、公式 codemod の適用履歴
- ファイル単位: sx の数と繰り返し描画の有無、直書きの数、配列・三項の sx、Box の使い方、システム props の数、非推奨 API と旧 Grid の使用、Story の有無、git log の変更回数と最終更新、行数、import 元

## Jev の判定
- 推奨する対応（choice）: 一覧のうち最初に施す1つ。リポジトリ側の依存があるときは「リポジトリの対応待ち」
- 急ぎ度（score）: 変更が頻繁で、繰り返し描画の sx や非推奨 API が多いほど高い。長く触られていないファイルは低い
- 人が見るか（noul）: Story が無く、分岐 sx や式の値が多く、見た目の影響が読めない

Jev には事実の表だけを渡し、コードは渡さない。上位の数十件だけ Claude が実際のコードを読み、順番と理由を書く。
