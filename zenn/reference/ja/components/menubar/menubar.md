---
title: "Menubar（メニューバー）"
original: "Menubar"
---

# メニューバー（Menubar）

<p class="description">アクセシブルなアプリケーションのメニューを作るためのReactコンポーネントです。</p>

:::annot
このページの要点
- Material UIにはメニューバーのコンポーネントが含まれていません
- このページのデモは、Base UIの`Menubar`で組み立て、Material Design（MD2）に合わせてスタイルを当てたものです
- 使うには`@base-ui/react`をインストールし、デモのコードを自分のプロジェクトに写します
- ショートカットの表示は`hint`、アイコンは`icon`のpropで付けます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

メニューバーは、デスクトップのアプリケーションにあるような、常に表示されているメニューです。よく使うコマンドを、いつも同じ形でまとめて示します。

Material UIには、メニューバーのコンポーネントは最初からは含まれていません。そこでこのページでは、[Base UIの`Menubar`](https://base-ui.com/react/components/menubar)で組み立て、Material Design（MD2）の仕様に合わせてスタイルを当てたコンポーネントを示します。これらはMaterial UIと一緒に使えます。

そのため、先に進む前にBase UIをインストールする必要があります。そのあと、以降の例をそのまま自分のアプリにコピーして貼り付けられます。Base UIはツリーシェイキングに対応しているので、最終的なバンドルには、プロジェクトで使ったコンポーネントだけが含まれます。

<!-- #npm-tag-reference -->

<codeblock storageKey="package-manager">

```bash npm
npm install @base-ui/react
```

```bash pnpm
pnpm add @base-ui/react
```

```bash yarn
yarn add @base-ui/react
```

</codeblock>

## 使い方（Usage）

1. 下のデモから、見た目の必要に合うものを1つ選びます。
2. ツールバーの「Expand code」をクリックします。
3. `./Menubar`で始まるファイルを選びます。
4. コードをコピーして、プロジェクトに貼り付けます。

## 基本のメニューバー（Basic menubar）

基本のメニューバーのコンポーネントは、メニューを開くボタンを1行に並べて表示します。それぞれのボタンは、メニューの項目を入れたドロップダウンを開きます。

{{"demo": "BasicMenubar.js"}}

## ショートカットの表示（Shortcut hints）

`hint` propを使うと、メニューの項目の横にキーボードのショートカットを表示できます。

{{"demo": "ShortcutHintsMenubar.js"}}

## チェックボックスの項目（Checkbox items）

それぞれを別々に有効や無効にできる、切り替えの選択肢に使います。

{{"demo": "CheckboxItemsMenubar.js"}}

## ラジオグループの項目（Radio group items）

一度に1つしか選べない、互いに排他的な選択肢に使います。

{{"demo": "RadioGroupItemsMenubar.js"}}

## アイコンのあるメニューの項目（Icon menu items）

`icon` propを使ってメニューの項目にアイコンを付けると、見てすぐに見分けられるようになります。

{{"demo": "IconItemsMenubar.js"}}

## グループのラベル（Group labels）

ラベルを付けたグループで、メニューの項目を論理的な節に分けて整理します。

{{"demo": "GroupLabelMenubar.js"}}

## Base UIのAPI（Base UI API）

すべてのpropsの完全なリファレンスは、次のドキュメントを参照してください。

- [`Menubar`](https://base-ui.com/react/components/menubar#api-reference)
- [`Menu`](https://base-ui.com/react/components/menu#api-reference)
