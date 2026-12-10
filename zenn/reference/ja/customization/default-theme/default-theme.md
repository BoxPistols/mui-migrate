---
title: "既定のテーマのビューアー（Default theme viewer）"
original: "Default theme viewer"
---

# 既定のテーマのビューアー（Default theme viewer）

<p class="description">このツリー表示で、既定値でのテーマのオブジェクトがどのような形かを調べられます。</p>

テーマがどのように組み立てられるかを詳しく知りたい場合は、[`material-ui/style/createTheme.ts`](https://github.com/mui/material-ui/blob/-/packages/mui-material/src/styles/createTheme.ts)と、`createTheme()`が使っている関連の読み込み先を見てください。

ドキュメントのすべてのページで`theme`変数が公開されているので、ブラウザのコンソールでドキュメントのテーマのオブジェクトを試せます。

:::annot
このページの要点
- 既定値で作ったテーマのオブジェクトを、ツリー表示で調べられます
- テーマの組み立ては`createTheme.ts`と、そこから読み込むファイルで行われます
- ドキュメントの各ページでは、ブラウザのコンソールから`theme`変数でテーマを参照できます
- ドキュメントのサイト自体は独自のテーマを使っているため、コンソールの`theme`は既定のテーマと異なります
:::

:::warning
ドキュメントのサイトは独自のテーマ（MUIという組織のブランド）を使っていることに注意してください。
:::

<hr/>

{{"demo": "DefaultTheme.js", "hideToolbar": true, "bg": "inline"}}
