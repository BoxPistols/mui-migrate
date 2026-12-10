---
title: "Button Group（ボタングループ）"
original: "Button Group"
---

# ボタングループ（Button Group）

<p class="description">ButtonGroupコンポーネントを使うと、関連するボタンをまとめられます。</p>

:::annot
このページの要点
- ボタンを`ButtonGroup`で包むとまとまります。ボタンは直接の子にします
- `variant`・`size`・`color`・`orientation`で見た目と向きを変えます
- ドロップダウンと組み合わせて、分割ボタンを作れます
- `disableElevation`でエレベーションを無くし、`Button`の`loading`で読み込み中にできます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のボタングループ（Basic button group）

ボタンは、`ButtonGroup`コンポーネントで包むとまとめられます。ボタンは直接の子である必要があります。

{{"demo": "BasicButtonGroup.js"}}

## ボタンのバリアント（Button variants）

標準のボタンのバリアントにすべて対応しています。

{{"demo": "VariantButtonGroup.js"}}

## サイズと色（Sizes and colors）

`size`と`color`のpropsを使うと、ボタングループの見た目を制御できます。

{{"demo": "GroupSizesColors.js"}}

## 縦のグループ（Vertical group）

`orientation` propを使うと、ボタングループを縦に表示できます。

{{"demo": "GroupOrientation.js"}}

## 分割ボタン（Split button）

`ButtonGroup`を使って、分割ボタンも作れます。ドロップダウンでは、（この例のように）ボタンの操作を変えたり、関連する操作をすぐに実行したりできます。

{{"demo": "SplitButton.js"}}

## エレベーションを無くす（Disabled elevation）

`disableElevation` propで、エレベーションを無くせます。

{{"demo": "DisableElevation.js"}}

## 読み込み中（Loading）

`Button`の`loading` propを使うと、ボタンを読み込み中の状態にして、操作できないようにできます。

{{"demo": "LoadingButtonGroup.js"}}
