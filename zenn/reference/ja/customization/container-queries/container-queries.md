---
title: "コンテナクエリ（Container queries）"
original: "Container queries"
---

# コンテナクエリ（Container queries）

<p class="description">Material UIは、テーマのブレークポイントをもとにCSSのコンテナクエリを作るユーティリティ関数を提供しています。</p>

:::annot
このページの要点
- `theme.containerQueries`には、`theme.breakpoints`と同じメソッド（`up`、`down`、`only`、`between`、`not`）があり、`@container`のクエリを返します
- 祖先の要素のどれかに、CSSのコンテナの種類（`container-type`）を指定しておく必要があります
- `theme.containerQueries('sidebar')`のように名前を渡すと、名前付きのコンテナを対象にできます
- `sx` propでは、`@<size>`や`@<size>/<name>`の短い書き方を使えます。単位の無い値は`px`になり、単位はそろえる必要があります
:::

## 使い方（Usage）

[CSSのコンテナクエリ](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)を作るには、`theme.containerQueries`を、[`theme.breakpoints`](/material-ui/customization/breakpoints/#api)にあるどのメソッドとも組み合わせて使えます。値は、単位の無い数値（この場合はピクセルとしてレンダーされます）、文字列、ブレークポイントのキーのどれでもかまいません。たとえば次のとおりです。

```js
theme.containerQueries.up('sm'); // => '@container (min-width: 600px)'
```

{{"demo": "BasicContainerQueries.js"}}

:::info
祖先の要素のどれかに、CSSのコンテナの種類を指定しておく必要があります。
:::

### 名前付きのコンテナの文脈（Named containment contexts）

[コンテナの文脈](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries#naming_containment_contexts)を参照するには、コンテナの名前を渡して`containerQueries`メソッドを呼び出します。返り値から、ブレークポイントのすべてのメソッドを使えます。

```js
theme.containerQueries('sidebar').up('500px'); // => '@container sidebar (min-width: 500px)'
```

## 短い書き方（Shorthand syntax）

`sx` propでスタイルを足すときは、`@<size>`または`@<size>/<name>`の書き方を使うと、テーマを参照せずにコンテナクエリを当てられます。

- `<size>`：幅、またはブレークポイントのキー。
- `<name>`（省略可）：名前付きのコンテナの文脈。

{{"demo": "SxPropContainerQueries.js"}}

### 注意点（Caveats）

- 単位の無い値に`@`を付けると`px`としてレンダーされます。そのため、`@500`は`@500px`と同じです。
- 数値の無い`@`は`0px`としてレンダーされます。
- 次のように、コンテナクエリの単位はそろえる必要があります（大きさを書く順番は問いません）。

  ```js
  // ✅ These container queries will be sorted correctly.
  padding: {
    '@40em': 4,
    '@20em': 2,
    '@': 0,
  }

  // ❌ These container queries won't be sorted correctly
  //    because 40em is typically greater than 50px
  //    and the units don't match.
  padding: {
    '@40em': 4,
    '@50': 2,
    '@': 0,
  }
  ```

## API

CSSのコンテナクエリは、[ブレークポイントのAPI](/material-ui/customization/breakpoints/#api)にあるすべてのメソッドに対応しています。

```js
// For default breakpoints
theme.containerQueries.up('sm'); // => '@container (min-width: 600px)'
theme.containerQueries.down('md'); // => '@container (max-width: 900px)'
theme.containerQueries.only('md'); // => '@container (min-width: 600px) and (max-width: 900px)'
theme.containerQueries.between('sm', 'lg'); // => '@container (min-width: 600px) and (max-width: 1200px)'
theme.containerQueries.not('sm'); // => '@container (max-width: 600px)'
```
