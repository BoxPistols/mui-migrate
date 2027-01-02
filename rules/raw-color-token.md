---
id: raw-color-token
title: 直書きの色はテーマの色にする
summary: '#fff'のような直書きの色は、ダークモードでもテーマの変更でも切り替わらないので、テーマの色の名前で書きます。
visible: 変換前は、ダークに切り替えても直書きの色のまま描かれ、周りの面や文字の色と合わなくなります。変換後は、テーマの色になり、ダークでは暗い側の色で描かれます。
refs:
  - Palette: Default colors | https://mui.com/material-ui/customization/palette/#default-colors
  - Default theme viewer | https://mui.com/material-ui/customization/default-theme/
  - Dark mode | https://mui.com/material-ui/customization/dark-mode/
---

## 何が問題か

`color: '#333'`や`bgcolor: '#f5f7fa'`のように色を直接書くと、その色はダークモードに切り替えても、テーマの色を変えても変わりません。ダークで背景だけが暗くなり、直書きの文字色が読めなくなる、という崩れが起きます。

## どう直すか

テーマにある色の名前で書きます。sxでは`'text.secondary'`のような文字列、styledでは`theme.vars.palette.text.secondary`です。

mui-migrateが自動で直すのは、置き換え先が決まっているものだけです。mui-migrateはテーマを読まないので、どの色をどのテーマの色にするかは、プロジェクトの設定（`.claude/mui-migrate/config.json`の`tokens`）に書いて決めます。ここに書いた対応は、CLIの`convert`とESLintの`--fix`が同じように置き換えます。

```json
{ "tokens": { "common": true, "colors": { "#1976d2": "primary.main" } } }
```

- `colors`：直書きの色と、テーマの色の名前の対応です。対応は色の値だけで決まり、どの指定（`color`、`bgcolor`など）に書かれているかは見ません。同じ値を文字の色と面の色の両方に使っているとき（白の文字と白の面など）は、その値を書かないでください。片方がダークで意図と違う色になります
- `common`：`true`にすると、`'#fff'`と`'#ffffff'`と`'white'`を`common.white`に、`'#000'`などを`common.black`に置き換えます。MUIの既定のテーマでは同じ値なので見た目は変わりません。テーマで`palette.common`を変えているプロジェクトでは色が変わるので、既定では置き換えません

設定に無い色（`#1c2320`など）は、どのテーマの色に当てるかが見た目の判断になるので、自動では直さず「人が決める箇所」として知らせます。近い色を機械的に選ぶと、ライトとダークの片方で意図と違う色になることがあるためです。

色の値の近さではなく、その色を何に使っているか（用途）でテーマの色を選びます。よく使う色は次のとおりです。

| 用途 | sxでの名前 | 例 |
|---|---|---|
| 本文の文字 | `text.primary` | 段落、表の値 |
| 補足の文字 | `text.secondary` | 説明、日付、ラベル |
| 押せない状態の文字 | `text.disabled` | 無効のボタンの文字 |
| 画面の背景 | `background.default` | ページ全体の地 |
| カードやパネルの面 | `background.paper` | Paper、Card、メニュー |
| 区切りの線 | `divider` | 行の下線、枠 |
| マウスを載せたときの面 | `action.hover` | 一覧の行のhover |
| 選んでいる項目の面 | `action.selected` | 選択中の行 |
| 主な操作の色 | `primary.main` | 主なボタン、リンク |
| 失敗・危険 | `error.main`、`error.light` | エラーの文字、削除 |
| 成功・完了 | `success.main`、`success.light` | 完了の印 |
| 注意 | `warning.main` | 期限が近い |

テーマにある名前の一覧は、[Default theme viewer](https://mui.com/material-ui/customization/default-theme/)の`palette`で見られます。

用途に当たる名前が無い色（ブランドの色など）は、近い名前に無理に当てず、テーマの`palette`に名前を付けて足すかを、デザインの担当と決めます。決まるまでは直書きのまま残し、「人が決める箇所」の一覧に載せておきます。AIに頼むときは「直書きの色を一覧にし、それぞれの用途と、上の表から当てはまる名前の候補を出して。置き換えはしないで」と頼むと、判断の材料がそろいます。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
<ListItem sx={{ '&:hover': { bgcolor: '#f5f7fa' } }} />
```

## 正解例

```tsx
// 人が決めた例：hoverしたときの背景という用途なので、テーマのaction.hoverを選んだ
<ListItem sx={{ '&:hover': { bgcolor: 'action.hover' } }} />
```

## 確かめ方

ライトとダークの両方で画面を見ます。`npm run compare`（手順は[はじめに](start.md)の「見た目が変わっていないか確かめる」）はライトとダークの両方を撮ります。
