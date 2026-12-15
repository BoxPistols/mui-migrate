---
name: sx-explain
description: Explain why an MUI styling change was made (or should be made), citing this plugin's rule pages and the official MUI docs, with an anti-pattern and a correct example. Use when the user asks why sx was changed, what is wrong with some MUI styling code, or how to write it correctly, and after a hook or mui-migrate convert reports something the user does not understand. / MUIのスタイルの直しについて、なぜ直すのか・何が問題か・どう書けばよいかを、このプラグインの解説ページとMUI公式のドキュメントを引いて説明する。「なぜsxを変えたのか」「このコードの何が悪いのか」「正しい書き方は」と聞かれたとき、Hookやconvertの指摘をユーザーが理解できていないときに使う。
---

# MUIのスタイルの直しを説明する

聞き手は、フロントエンドに慣れておらず、MUIのドキュメントも読んでいない前提で説明する。説明の根拠は、このプラグインの解説（`rules/`）とMUI公式のページに限る。記憶だけで説明しない。

## 解説の場所

解説は、このSKILL.mdから見て`../../rules/`にある（プラグインのフォルダの`rules/`）。1つのファイルが1つの書き方を扱う。

| ファイル | 扱う書き方 |
|---|---|
| `start.md` | 道具の入れ方と使い方、sx・styled・テーマ・props/CSS変数の使い分けの表、用語（variantの3つの意味など） |
| `one-off-sx.md` | 1か所だけの調整はsxのまま残す |
| `loop-sx-to-styled.md` | ループの中のsxをstyledにする |
| `dynamic-sx-in-loop.md` | ループの変数で変わる見た目（props・variants・CSS変数） |
| `typography-variant.md` | 文字の大きさはTypographyのvariantで指定する |
| `palette-mode-apply-styles.md` | ダークの見た目はtheme.applyStylesで書く |
| `raw-color-token.md` | 直書きの色をテーマの色にする |
| `raw-length-spacing.md` | 余白をテーマの間隔の倍数で書く |
| `theme-variants.md` | 何度も出てくる見た目をテーマにまとめる |
| `theme-override.md` | テーマを強さで打ち消さず、テーマの側を直す（`!important`、クラスの重ね書き、ほかの部品のクラスへの指定） |
| `qa.md` | よくある疑問とその答え |

どの書き方を選ぶかの説明は、`start.md`の「使い分けの表」を基準にする。ユーザーがmui-migrateの入れ方や動かし方を知らないときは、`start.md`の該当する節を示す。

Hookやconvertの出力にある「解説: …（ファイルの場所）」の行は、どの解説に当たるかを示している。その行があれば、そのファイルを読む。

## 説明の手順

1. 対象のコードを読み、当たる解説を上の表から選んで読む。当たるものが無ければ、その旨を伝え、MUI公式のページ（https://mui.com/material-ui/ ）を調べてから説明する
2. 次の順で説明する。各項目は短く、解説の文をそのまま写さず、ユーザーのコードの行に当てはめて書く
   - 何が問題か: ユーザーのコードのどの行が、どういう場面で困るのか
   - どう直すか: 直した後のコード。ユーザーのコードの変数名や値を使う
   - アンチパターンと正解例: ユーザーのコードの前後を並べる
   - 根拠: 解説の`refs`にあるMUI公式のURLを、見出しの名前と一緒に示す
3. 疑問が出そうな点（速さ、全部styledにしない理由など）は、`qa.md`に答えがあればそれを使う
4. 解説と違う判断をする場合（例: ループの中でもsxのまま残す）は、その理由を1行で添える

## 書き方

- 専門用語は、初めて出たときに1文で言い換える（例: 「styled（見た目を決めた部品を作る関数）」）
- 根拠の無い「一般的には」で始めない。根拠は解説かMUI公式のページで示す
- 速さについては、解説とQ&Aにある測定の結果を超えて断定しない

## 報告の言語 / Language

ユーザーへの説明は、ユーザーが使っている言語で書く。 / Explain in the language the user is using.
