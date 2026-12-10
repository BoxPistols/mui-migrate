---
title: "List（リスト）"
original: "Lists"
---

# リスト（Lists）

<p class="description">リストは、文字や画像を縦に続けて並べた索引です。</p>

リストは、文字や画像の連続したまとまりです。リストは項目で構成され、各項目には主な操作と補助の操作が入ります。操作はアイコンと文字で表します。

:::annot
このページの要点
- リストは`List`・`ListItem`・`ListItemButton`・`ListItemText`などの関連するコンポーネントを組み合わせて作ります
- `List`は既定で`<ul>`、`ListItem`は既定で`<li>`としてレンダーされます
- 3行以上の項目でアバターを上にそろえるには`alignItems="flex-start"`を指定します
- `ListSubheader`はCSSのstickyで画面の上に留まります
- 多くの行を表示するときは、react-windowなどで仮想化します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

リストは、文字や画像を縦に続けて並べた索引によって、情報を簡潔に、追いやすい形で示します。

Material UIのリストは、関連する複数のコンポーネントを組み合わせて実装します。

- List：リストの項目を包むラッパーです。既定では`<ul>`としてレンダーされます。
- List Item：一般的なリストの項目です。既定では`<li>`としてレンダーされます。
- List Item Button：リストの項目の中で使う操作の要素です。
- List Item Icon：リストの項目の中で使うアイコンです。
- List Item Avatar：リストの項目の中で使うアバターです。
- List Item Text：リストの項目の中で文字の内容を表示するための入れ物です。
- List Divider：リストの項目どうしの区切りです。
- List Subheader：入れ子のリストのラベルです。

{{"demo": "BasicList.js", "bg": true}}

前のデモの最後の項目は、リンクをレンダーする方法を示しています。

```jsx
<ListItemButton component="a" href="#simple-list">
  <ListItemText primary="Spam" />
</ListItemButton>
```

ドキュメントの[この節の続きに、React Routerを使ったデモ](/material-ui/integrations/routing/#list)があります。

## 基本（Basics）

```jsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
```

## 入れ子のリスト（Nested List）

{{"demo": "NestedList.js", "bg": true}}

## フォルダーのリスト（Folder List）

{{"demo": "FolderList.js", "bg": true}}

## 操作できるデモ（Interactive）

次の操作できるデモでは、さまざまな設定で見た目がどう変わるかを試せます。

{{"demo": "InteractiveList.js", "bg": true}}

## 選択されたListItem（Selected ListItem）

{{"demo": "SelectedListItem.js", "bg": true}}

## リストの項目のそろえ方（Align list items）

3行以上を表示すると、アバターは上にそろいません。Material Designのガイドラインに従ってアバターを上にそろえるには、`alignItems="flex-start"` propを設定してください。

{{"demo": "AlignItemsList.js", "bg": true}}

## リストの操作の部品（List Controls）

### チェックボックス（Checkbox）

チェックボックスは、主な操作にも補助の操作にもできます。

主な操作にする場合は、`ListItemButton`が`role="checkbox"`と`aria-checked`を使ってチェックボックスとして働きます。`CheckBox`と`CheckBoxOutlineBlank`のアイコンが、チェックの状態を表示します。行をクリックするか、行にフォーカスがある状態で<kbd>Space</kbd>を押すと、状態が切り替わります。コメントのボタンは補助の操作で、別の操作の対象です。

{{"demo": "CheckboxList.js", "bg": true}}

チェックボックスは、リストの項目の補助の操作で、別の操作の対象です。

{{"demo": "CheckboxListSecondary.js", "bg": true}}

### スイッチ（Switch）

スイッチは補助の操作で、別の操作の対象です。

{{"demo": "SwitchListSecondary.js", "bg": true}}

## 固定されるサブヘッダー（Sticky subheader）

スクロールすると、サブヘッダーは次のサブヘッダーに押し出されるまで、画面の上に固定されたままになります。この機能は、CSSのstickyの配置に頼っています。

{{"demo": "PinnedSubheaderList.js", "bg": true}}

## 字下げしたリストの項目（Inset List Item）

`inset` propを使うと、先頭にアイコンやアバターが無いリストの項目を、それらがある項目と正しくそろえられます。

{{"demo": "InsetList.js", "bg": true}}

## 左右の余白の無いリスト（Gutterless list）

独自の左右の余白を持つコンポーネントの中にリストをレンダーするときは、`disableGutters`で`ListItem`の左右の余白を無くせます。

{{"demo": "GutterlessList.js", "bg": true}}

## 仮想化したリスト（Virtualized List）

次の例では、[react-window](https://github.com/bvaughn/react-window)を`List`コンポーネントと組み合わせて使う方法を示します。200行をレンダーしており、さらに多くの行も問題なく扱えます。仮想化は性能の問題の解決に役立ちます。

{{"demo": "VirtualizedList.js", "bg": true}}

できるだけ[react-window](https://github.com/bvaughn/react-window)を使うことをおすすめします。このライブラリで目的の使い方に対応できない場合は、[react-virtuoso](https://github.com/petyosi/react-virtuoso)などの代わりのライブラリを検討してください。

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedList.js"}}
