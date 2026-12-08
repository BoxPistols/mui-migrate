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

## どう直すか

sxの`typography`を`variant`に移します。ただし`variant="h6"`にすると、描かれるHTMLの要素が`<p>`から`<h6>`に変わります。見出しの構造が変わると、スクリーンリーダーでの読まれ方やページの構造が変わるので、mui-migrateは`component="p"`を付けて元の要素を保ちます。

見出しとして扱いたい場合は、`component="p"`を外してください。それは見た目ではなく文書の構造の判断なので、人が決めます。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
<Typography sx={{ typography: 'h6', mb: 2 }}>タスク一覧</Typography>
```

## 正解例

```tsx
// 見た目はh6、要素は元のpのまま
<Typography variant="h6" component="p" sx={{ mb: 2 }}>
  タスク一覧
</Typography>
```

## 確かめ方

`nr compare`で見た目が同じであることを確かめます。要素が`<p>`のままであることは、ブラウザの開発者ツールで確かめられます。
