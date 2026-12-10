---
title: "Menu（メニュー）"
original: "Menu"
---

# メニュー（Menu）

<p class="description">メニューは、一時的に表示される面の上に選択肢の一覧を表示します。</p>

メニューは、一時的に表示される面の上に選択肢の一覧を表示します。利用者がボタンなどの操作の部品を操作したときに現れます。

:::annot
このページの要点
- メニューは`Menu`と`MenuItem`で作り、必要なら`MenuList`で独自に組み立てます
- `Menu`は内部で`Popover`を使うので、位置はPopoverと同じpropsで決めます
- `MenuItem`の`selected`で選択中の項目を示し、`role`を`menuitemcheckbox`や`menuitemradio`にするとチェックの状態が`aria-checked`で伝わります
- `dense`で余白と文字を小さくでき、トランジションは`slots.transition`と`slotProps.transition`で変えます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

メニューは、関連する複数のコンポーネントを組み合わせて実装します。

- Menu：メニューの入れ物と面です。
- Menu Item：利用者がメニューから選ぶ選択肢です。
- Menu List（省略可）：Menu Itemを入れる、組み立てて使える別の入れ物です。詳しくは[Menu Listを使った組み立て](#composition-with-menu-list)を参照してください。

## 基本のメニュー（Basic menu）

基本のメニューは、既定ではアンカー要素の上に重なって開きます（この設定はpropsで[変えられます](#positioned-menu)）。画面の端に近いときは、すべてのメニューの項目が完全に見えるように、基本のメニューは縦の位置を合わせ直します。

下のデモのように、選択肢を選ぶとすぐに確定してメニューが閉じるように、コンポーネントを設定してください。

{{"demo": "BasicMenu.js"}}

## アイコンのあるメニュー（Icon menu）

デスクトップのビューポートでは、メニューにより広い場所を与えるために余白が大きくなります。

{{"demo": "IconMenu.js", "bg": true}}

## 詰めたメニュー（Dense menu）

項目が多く文字の長いメニューでは、`dense` propを使って余白と文字の大きさを小さくできます。

{{"demo": "DenseMenu.js", "bg": true}}

## 選択のメニュー（Selected menu）

項目の選択に使う場合、単純なメニューは開いたときに、選択されているメニューの項目に最初のフォーカスを置きます。いま選択されているメニューの項目は、`MenuItem`にある`selected` propで設定します。最初のフォーカスに影響を与えずに選択されたメニューの項目を使うには、`variant` propを"menu"にします。

{{"demo": "SimpleListMenu.js"}}

:::annot
補足：`Menu`の`variant`に渡せるのは`'menu'`と`'selectedMenu'`で、既定値は`'selectedMenu'`です。`'selectedMenu'`のときに、選択されている項目に最初のフォーカスが置かれます（根拠：MUI v9.6.0のMenuの型）。
:::

## チェックボックスとラジオのメニューの項目（Checkbox and radio menu items）

切り替えられる選択肢のメニューを作るには、各項目の`role`を設定します。それぞれ別々に切り替えるなら`menuitemcheckbox`、グループの中から1つを選ぶなら`menuitemradio`にします。これらのroleでは、`selected` propが`aria-checked`の値を決めるので、支援技術がチェックの状態を読み上げます。

{{"demo": "CheckboxMenu.js", "bg": true}}

グループの中から1つを選ぶ場合は、`menuitemradio`を使います。

{{"demo": "RadioMenu.js", "bg": true}}

## 位置を決めたメニュー（Positioned menu）

`Menu`コンポーネントは`Popover`コンポーネントを使って位置を決めるので、同じ[位置を決めるprops](/material-ui/react-popover/#anchor-playground)で位置を指定できます。たとえば、メニューをアンカーの上側に表示できます。

{{"demo": "PositionedMenu.js"}}

## Menu Listを使った組み立て（Composition with Menu List）

Menuコンポーネントは内部でPopoverコンポーネントを使っています。しかし、たとえば別の位置の決め方を使いたい場合や、スクロールを止めたくない場合があります。

Menu Listコンポーネントを使うと、こうした使い方のために独自のメニューを組み立てられます。Menu Listの主な役割はフォーカスの扱いです。次のデモは、Menu Listを使い、Menuの既定のPopoverの代わりにPopperコンポーネントを使って組み立てた例です。

{{"demo": "MenuListComposition.js", "bg": true}}

## アカウントのメニュー（Account menu）

`Menu`の内容には、`Avatar`などのほかのコンポーネントを混ぜられます。

{{"demo": "AccountMenu.js"}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedMenus.js"}}

`MenuItem`は、`ListItem`にいくつかのスタイルを足したラッパーです。`MenuItem`コンポーネントでも、リストと同じ組み立ての機能を使えます。

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/menu)を見られます。

## 高さに上限のあるメニュー（Max height menu）

メニューの高さのせいですべてのメニューの項目を表示できない場合は、メニューの中をスクロールできます。

{{"demo": "LongMenu.js"}}

## 制限（Limitations）

flexboxのレイアウトの中で`text-overflow: ellipsis`が効かなくなる[flexboxの不具合](https://issues.chromium.org/issues/40344463)があります。この問題は、`Typography`コンポーネントに`noWrap`を付けて使うことで回避できます。

{{"demo": "TypographyMenu.js", "bg": true}}

## トランジションの変更（Change transition）

別のトランジションを使うには、`slots.transition`と`slotProps.transition`を使います。

{{"demo": "FadeMenu.js"}}

## コンテキストメニュー（Context menu）

コンテキストメニューの例です（右クリックで開きます）。

{{"demo": "ContextMenu.js"}}

## グループに分けたメニュー（Grouped Menu）

`ListSubheader`コンポーネントで分類を表示します。

{{"demo": "GroupedMenu.js"}}

## 補助のプロジェクト（Supplementary projects）

より高度な使い方には、次のものが役立つかもしれません。

### material-ui-popup-state

![stars](https://img.shields.io/github/stars/jcoreio/material-ui-popup-state?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-popup-state.svg)

[`material-ui-popup-state`](https://github.com/jcoreio/material-ui-popup-state)パッケージは、ほとんどの場合、メニューの状態の管理を代わりに引き受けます。

{{"demo": "MenuPopupState.js"}}
