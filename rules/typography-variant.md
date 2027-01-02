---
id: typography-variant
title: 文字の大きさはsxで上書きせず、Typographyのvariantで指定する
summary: sxのtypography指定はvariantに移し、元の要素（pなど）はcomponentで保ちます。
refs:
  - Typography: Changing the semantic element | https://mui.com/material-ui/react-typography/#changing-the-semantic-element
  - Typography | https://mui.com/material-ui/react-typography/
---

## 何が問題か

`<Typography sx={{ typography: 'h6' }}>`は、Typographyの既定の設定（本文の`body1`）を、sxで`h6`の設定に上書きしています。同じことは`variant="h6"`で書けます。上書きの形にすると、あとから読む人には「本文なのか見出しなのか」がコードから読み取れません。

`sx={{ fontSize: 14 }}`や`fontSize: '13px'`のように大きさを直接書く場合も同じです。テーマの文字の大きさの段階（`h1`〜`h6`、`body1`、`body2`、`caption`など）から外れた大きさが画面ごとに増え、テーマで文字の大きさを変えても追従しません。

## どう直すか

sxの`typography`を`variant`に移します。ただし`variant="h6"`にすると、描かれるHTMLの要素が`<p>`から`<h6>`に変わります。見出しの構造が変わると、スクリーンリーダーでの読まれ方やページの構造が変わるので、mui-migrateは`component="p"`を付けて元の要素を保ちます。

見出しとして扱いたい場合は、`component="p"`を外してください。それは見た目ではなく文書の構造の判断なので、人が決めます。決めるときの目安は次のとおりです。

- その文字の下に、その文字が名前になっている内容のまとまり（一覧、フォーム、カードの並びなど）が続くなら見出しにします。画面の読み上げでは、見出しを順にたどってページの中を移動するためです
- ボタンの中の文字、数値のラベル、注記のように、下にまとまりが続かないものは見出しにしません
- 迷ったときは`component="p"`のまま残します。見た目は同じで、あとから見出しに変えても見た目は変わりません

大きさを直接書いている箇所は、mui-migrateは自動では直しません。`fontSize: '13px'`のように単位付きの文字列で書いたものは直書きの長さとして知らせますが、`fontSize: 14`のような数値は知らせないので、検索して探します。見つけたら、近い段階の`variant`を選んで置き換えます。MUIの既定のテーマでは、`body1`が16px、`body2`が14px、`caption`が12pxです（[Default theme viewer](https://mui.com/material-ui/customization/default-theme/)の`typography`で確かめられます）。どの段階にも近くない大きさが何度も出てくるなら、テーマの`typography`に段階を足すかを決めます。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
<Typography sx={{ typography: 'h6', mb: 2 }}>タスク一覧</Typography>

// 大きさを直接書いている
<Typography sx={{ fontSize: 14 }}>最終更新：3分前</Typography>
```

## 正解例

```tsx
// 見た目はh6、要素は元のpのまま
<Typography variant="h6" component="p" sx={{ mb: 2 }}>
  タスク一覧
</Typography>

// fontSize: 14の直書きは、14pxの段階であるbody2にする
<Typography variant="body2">最終更新：3分前</Typography>
```

## 確かめ方

`npm run compare`（手順は[はじめに](start.md)の「見た目が変わっていないか確かめる」）で見た目が同じであることを確かめます。要素が`<p>`のままであることは、ブラウザの開発者ツールで確かめられます。
