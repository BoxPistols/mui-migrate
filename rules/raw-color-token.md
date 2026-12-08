---
id: raw-color-token
title: 直書きの色はテーマの色にする
summary: '#fff'のような直書きの色は、ダークモードでもテーマの変更でも切り替わらないので、テーマの色の名前で書きます。
refs:
  - Palette: Default colors | https://mui.com/material-ui/customization/palette/#default-colors
  - Default theme viewer | https://mui.com/material-ui/customization/default-theme/
  - Dark mode | https://mui.com/material-ui/customization/dark-mode/
---

## 何が問題か

`color: '#333'`や`bgcolor: '#f5f7fa'`のように色を直接書くと、その色はダークモードに切り替えても、テーマの色を変えても変わりません。ダークで背景だけが暗くなり、直書きの文字色が読めなくなる、という崩れが起きます。

## どう直すか

テーマにある色の名前で書きます。sxでは`'text.secondary'`のような文字列、styledでは`theme.vars.palette.text.secondary`です。

mui-migrateが自動で直すのは、値がまったく同じものだけです。`'#fff'`と`'#ffffff'`と`'white'`は`common.white`に、`'#000'`などは`common.black`に置き換えます。見た目は変わりません。

それ以外の色（`#1c2320`など）は、どのテーマの色に当てるかが見た目の判断になるので、自動では直さず「人が決める箇所」として知らせます。近い色を機械的に選ぶと、ライトとダークの片方で意図と違う色になることがあるためです。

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

ライトとダークの両方で画面を見ます。`nr compare`はライトとダークの両方を撮ります。
