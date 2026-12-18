---
id: raw-length-spacing
title: 余白は'16px'でなく、テーマの間隔の倍数で書く
summary: sxの余白は数値で書くとtheme.spacingの倍数（既定は8px）になり、画面全体の間隔がそろいます。
refs:
  - Spacing | https://mui.com/material-ui/customization/spacing/
  - The sx prop: Spacing | https://mui.com/system/getting-started/the-sx-prop/#spacing
---

## 何が問題か

`p: '13px'`や`mt: '20px'`のように余白を文字列で書くと、画面ごとに少しずつ違う間隔が増えていきます。MUIは余白の単位を8pxに決めていて（"Material UI uses a recommended 8px scaling factor by default."）、数値で書けばその倍数になります。

## どう直すか

sxの余白（`p`、`m`、`gap`など）は数値で書きます。数値は8倍されるので、`p: 2`は16px、`mt: 1.5`は12pxです（16pxのつもりで`p: 16`と書くと128pxになります）。4px刻みに当たらない値（13pxなど）は、前後の4px刻みの値（`1.5`＝12pxか`2`＝16px）のどちらにするかを人が決めます。迷ったら、同じ画面の周りの余白とそろうほうを選びます。見た目がわずかに変わるので、mui-migrateは自動では直しません。

styledでは`theme.spacing(2)`と書きます。

4px刻みに当たる値（`'16px'`など）は、プロジェクトの設定（`.claude/mui-migrate/config.json`の`tokens.spacingUnit`）に`theme.spacing(1)`のpx（MUIの既定は8）を書いておくと、CLIの`convert`とESLintの`--fix`が数値に置き換えます（`'16px'`は`2`）。mui-migrateはテーマを読まないので、書かれていなければ置き換えません。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
<Box sx={{ p: '16px', mt: '13px' }} />
```

## 正解例

```tsx
<Box sx={{ p: 2, mt: 1.5 }} />
```

## 確かめ方

8の倍数に当たる値（16px → 2）は見た目が変わりません。当たらない値を丸めたときは、画面で間隔を見て確かめます。
