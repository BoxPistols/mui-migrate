---
title: "Chip（チップ）"
original: "Chip"
---

# チップ（Chip）

<p class="description">チップは、入力、属性、操作を表す小さな要素です。</p>

チップを使うと、利用者は情報を入力したり、選択をしたり、内容を絞り込んだり、操作を実行したりできます。

ここでは単独のコンポーネントとして載せていますが、最もよくある使い方は何らかの入力の中で使うものです。そのため、ここで示す動作の一部は、実際に使う場面の中では示していません。

:::annot
このページの要点
- Chipのバリアントは、塗りつぶし（既定）と枠線の2つです
- `onClick`を渡すとクリックでき、`onDelete`を渡すと削除のアイコンが出ます
- 先頭には`avatar`でアバターを、`icon`でアイコンを置けます
- 複数行で表示するには、`sx`で高さとラベルの`whiteSpace`を変えます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のチップ（Basic chip）

`Chip`コンポーネントは、枠線と塗りつぶしのスタイルに対応しています。

{{"demo": "BasicChips.js"}}

## チップの操作（Chip actions）

次の操作を使えます。

- `onClick` propを定義したチップは、フォーカス、ホバー、クリックで見た目が変わります。
- `onDelete` propを定義したチップは、削除のアイコンを表示します。このアイコンはホバーで見た目が変わります。

### クリックできるチップ（Clickable）

{{"demo": "ClickableChips.js"}}

### 削除できるチップ（Deletable）

{{"demo": "DeletableChips.js"}}

### クリックも削除もできるチップ（Clickable and deletable）

{{"demo": "ClickableAndDeletableChips.js"}}

### クリックできるリンク（Clickable link）

{{"demo": "ClickableLinkChips.js"}}

### 独自の削除のアイコン（Custom delete icon）

{{"demo": "CustomDeleteIconChips.js"}}

## チップの装飾（Chip adornments）

コンポーネントの先頭に装飾を足せます。

アバターを足すには`avatar` propを、アイコンを足すには`icon` propを使います。

### アバターのチップ（Avatar chip）

{{"demo": "AvatarChips.js"}}

### アイコンのチップ（Icon chip）

{{"demo": "IconChips.js"}}

## チップの色（Color chip）

`color` propを使うと、テーマのパレットから色を指定できます。

{{"demo": "ColorChips.js"}}

## チップの大きさ（Sizes chip）

`size` propを使うと、小さいChipを指定できます。

{{"demo": "SizesChips.js"}}

## 複数行のチップ（Multiline chip）

既定では、Chipはラベルを1行だけで表示します。複数行の内容に対応させるには、`sx` propを使って、Chipコンポーネントに`height:auto`を、`label`のスタイルに`whiteSpace: normal`を足します。

{{"demo": "MultilineChips.js"}}

## チップの配列（Chip array）

値の配列から複数のチップをレンダーする例です。チップを削除すると、配列からも取り除かれます。なお、`onClick` propを定義していないため、`Chip`はフォーカスできますが、クリックやタッチをしても浮き上がる表示にはなりません。

{{"demo": "ChipsArray.js"}}

## チップを試す場所（Chip playground）

{{"demo": "ChipsPlayground.js", "hideToolbar": true}}

## アクセシビリティ（Accessibility）

Chipが削除できるかクリックできる場合、Chipはタブ順の中のボタンになります。Chipにフォーカスがあるとき（たとえばTabキーで移ったとき）、`Backspace`か`Delete`を離す（`keyup`イベント）と`onDelete`ハンドラーが呼ばれ、`Escape`を離すとChipからフォーカスが外れます。
