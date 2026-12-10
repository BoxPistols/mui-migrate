---
title: "PaginationItem API"
original: "PaginationItem API"
---

# PaginationItem API

ReactのPaginationItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](/material-ui/react-pagination/)

## インポート（Import）
```jsx
import PaginationItem from '@mui/material/PaginationItem';
// or
import { PaginationItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'standard'\| string | 'standard' | アクティブなときの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| nativeButton | bool | \- | componentまたはslots propでReactコンポーネントを描画するときに、その独自のコンポーネントがネイティブの<button>要素を描画すべきかどうかです。 |
| page | node | \- | 現在のページ番号です。 |
| selected | bool | false | trueの場合、ページネーションの項目が選ばれた状態になります。 |
| shape | 'circular'\| 'rounded' | 'circular' | ページネーションのアイテムの形です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { first?: func\| object, last?: func\| object, next?: func\| object, previous?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { first?: elementType, last?: elementType, next?: elementType, previous?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| type | 'end-ellipsis'\| 'first'\| 'last'\| 'next'\| 'page'\| 'previous'\| 'start-ellipsis' | 'page' | ページネーションのアイテムの種類です。 |
| variant | 'outlined'\| 'text'\| string | 'text' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、PaginationItemでも[ButtonBase](/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiPaginationItem`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| first |  | FirstPageIcon | firstPageスロットを描画するコンポーネントです。 |
| last |  | LastPageIcon | lastPageスロットを描画するコンポーネントです。 |
| next |  | NavigateNextIcon | nextPageスロットを描画するコンポーネントです。 |
| previous |  | NavigateBeforeIcon | previousPageスロットを描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiPaginationItem-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-ellipsis | ellipsis | type="start-ellipsis"またはtype="end-ellipsis"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-firstLast | firstLast | type="first"またはtype="last"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-icon | icon | 表示するアイコンに適用されるスタイルです。 |
| .MuiPaginationItem-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-page | page | type="page"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-previousNext | previousNext | type="previous"またはtype="next"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-root | root | ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-rounded | rounded | rounded="true"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PaginationItem/PaginationItem.js)を見ることを検討してください。
