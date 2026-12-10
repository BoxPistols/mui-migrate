---
title: "AvatarGroup API"
original: "AvatarGroup API"
---

# AvatarGroup API

ReactのAvatarGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](/material-ui/react-avatar/)

## インポート（Import）
```jsx
import AvatarGroup from '@mui/material/AvatarGroup';
// or
import { AvatarGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | 重ねて並べるアバターです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| max | number | 5 | +xの前に表示するアバターの最大数です。 |
| renderSurplus | func | \- | extraAvatarsを独自に描画する関数です。シグネチャ:function(surplus: number) => React.ReactNode。surplusは追加のアバターの数です。 |
| slotProps | { surplus?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { surplus?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| spacing | 'medium'\| 'small'\| number | 'medium' | アバターの間隔です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| total | number | children.length | アバターの総数です。追加のアバターの数を計算するのに使われます。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiAvatarGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| surplus |  | Avatar | 表示しきれないアバターの数を示すアバターを描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatarGroup-avatar | avatar | アバターの各要素に適用されるスタイルです。 |
| .MuiAvatarGroup-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AvatarGroup/AvatarGroup.js)を見ることを検討してください。
