---
title: "MenuList API"
original: "MenuList API"
---

# MenuList API

ReactのMenuListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Menu](/material-ui/react-menu/)
- [Transfer List](/material-ui/react-transfer-list/)

## インポート（Import）
```jsx
import MenuList from '@mui/material/MenuList';
// or
import { MenuList } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


<https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/>に沿った、常に表示されるメニューです。[Menu](/material-ui/api/menu/)コンポーネントをカスタマイズしやすくするために公開しています。単独で使う場合は、コンポーネントの中へ手動でフォーカスを移す必要があります。フォーカスがコンポーネントの中に置かれると、キーボードですべて操作できます。

## Props
[List](/material-ui/api/list/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoFocus | bool | false | trueの場合、\[role="menu"\]のコンテナにフォーカスし、タブ順に加えます。 |
| autoFocusItem | bool | false | trueの場合、variant="menu"のときは最初のmenuitemに、variant="selectedMenu"のときは選ばれた項目にフォーカスします。 |
| children | node | \- | MenuListの内容です。ふつうはMenuItemを入れます。 |
| disabledItemsFocusable | bool | false | trueの場合、無効になっている項目にもフォーカスできるようにします。 |
| disableListWrap | bool | false | trueの場合、メニューの項目でフォーカスが端から反対の端へ回りません。 |
| variant | 'menu'\| 'selectedMenu' | 'selectedMenu' | 使うバリアントです。選択されたアイテムが、最初のフォーカスと、アンカー要素を基準にした縦の位置に影響しないようにするには、menuを使います。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、MenuListでも[List](/material-ui/api/list/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiMenuList`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiMenuList-dense | dense | denseの場合に、ルート要素に適用されるスタイルです。 |
| .MuiMenuList-padding | padding | disablePadding={true}でない場合に、ルート要素に適用されるスタイルです。 |
| .MuiMenuList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiMenuList-subheader | subheader | サブヘッダーを指定した場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/MenuList/MenuList.js)を見ることを検討してください。
