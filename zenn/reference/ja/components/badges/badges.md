---
title: "Badge（バッジ）"
original: "Badge"
---

# バッジ（Badge）

<p class="description">Badgeは、子要素の右上に小さなバッジを作ります。</p>

:::annot
このページの要点
- バッジは補助的な状態を示すものです。意味は、バッジを持つ要素のアクセシブルな名前にも含めます
- `badgeContent`で数やラベルを、`variant="dot"`で数の無い点を表示します
- 表示は`invisible`で制御し、0のときは自動で隠れます。0も見せるには`showZero`を使います
- 位置は`anchorOrigin`で、丸い要素に付けるときは`overlap`で調整します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 使い方の指針（Usage guidelines）

- 補助的な状態にバッジを使う：バッジは、短い数や小さな状態を示すのに使います。受信箱のボタンの未読のメッセージのように、すでにある操作の部品や項目を補うものです。その状態がそれだけで重要なら、バッジだけに頼らず、UIの中に表示します。
- バッジを持つ要素にラベルを付ける：バッジは別の要素に結び付いた視覚的な手がかりなので、その意味はその要素のアクセシブルな名前に含めます。たとえば、対象の要素には`aria-label="Inbox"`ではなく`aria-label="Inbox, 4 unread messages"`を使います。
- 簡単な状態には点のバッジを使う：点のバッジは文字も数も表示しないので、`Online`や`Unread`のように、周りのUIで状態がはっきり分かるときだけ使います。

{{"demo": "BadgeIntro.js"}}

このデモは、同じパターンを`Badge`付きの`ListItemButton`に当てたものです。表示している数を項目のアクセシブルな名前に含めているので、周りのUIの文脈の中で読み上げられます。

{{"demo": "BadgeListItem.js"}}

## バッジの内容（Badge content）

`badgeContent`を使うと、包んだ要素に短い数やラベルを足せます。

{{"demo": "SimpleBadge.js"}}

### 点のバッジ（Dot badge）

数の無い小さな状態の表示には、`variant="dot"`を使います。

{{"demo": "DotBadge.js"}}

### 表示（Visibility）

バッジを表示するかどうかは、`invisible` propで制御します。

{{"demo": "BadgeVisibility.js"}}

`badgeContent`が0のとき、バッジは自動で隠れます。インターフェースにとって0に意味があるときは、`showZero` propでこの動作を上書きします。

{{"demo": "ShowZeroBadge.js"}}

### 最大値（Maximum value）

大きな数値に上限を設けるには、`max` propを使います。

{{"demo": "BadgeMax.js"}}

:::annot
補足：`max`の既定値は`99`で、これを超える数値は「99+」のように表示します（根拠：MUI v9.6.0のBadgeの型）。
:::

## カスタマイズ（Customization）

### 色（Color）

`color` propを使うと、テーマのパレットの色をバッジに当てられます。

{{"demo": "ColorBadge.js"}}

### バッジの配置（Badge alignment）

`anchorOrigin` propを使うと、包んだ要素のどの角にもバッジを動かせます。

{{"demo": "BadgeAlignment.js", "hideToolbar": true}}

### バッジの重なり（Badge overlap）

包んだ要素が円形のときは、`overlap` propを使います。

{{"demo": "BadgeOverlap.js"}}

### 独自のスタイル（Custom styles）

バッジをカスタマイズするには、テーマのスタイルの上書き、`sx` prop、`styled()`を使います。詳しくは[カスタマイズのガイド](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedBadges.js"}}
