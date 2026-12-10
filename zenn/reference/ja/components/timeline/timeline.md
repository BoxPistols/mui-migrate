---
title: "Timeline（タイムライン）"
original: "Timeline"
---

# タイムライン（Timeline）

<p class="description">タイムラインは、出来事の一覧を時間の順に表示します。</p>

:::info
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には書かれていませんが、Material UIでは使えます。
:::

:::annot
このページの要点
- Timelineは`@mui/lab`のパッケージにあり、`TimelineItem`・`TimelineSeparator`・`TimelineDot`・`TimelineConnector`・`TimelineContent`・`TimelineOppositeContent`を組み合わせて作ります
- 内容を時間の軸の左に置く、左右交互に置く、交互の順番を逆にする、といった配置ができます
- `TimelineDot`の色はテーマのパレットから選べます
- 既定では中央にそろうので、左右の幅を変えたいときはスタイルを上書きします
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のタイムライン（Basic timeline）

出来事の一覧を表示する基本のタイムラインです。

{{"demo": "BasicTimeline.js"}}

## 左に置いたタイムライン（Left-positioned timeline）

タイムラインの主な内容は、時間の軸に対して左側に置けます。

{{"demo": "LeftPositionedTimeline.js"}}

## 左右交互のタイムライン（Alternating timeline）

タイムラインは、出来事を左右交互に表示できます。

{{"demo": "AlternateTimeline.js"}}

## 逆順の左右交互のタイムライン（Reverse Alternating timeline）

タイムラインは、出来事を左右交互に、逆の順番で表示できます。

{{"demo": "AlternateReverseTimeline.js"}}

## 色（Color）

`TimelineDot`は、テーマのパレットにあるさまざまな色で表示できます。

{{"demo": "ColorsTimeline.js"}}

## 枠線（Outlined）

{{"demo": "OutlinedTimeline.js"}}

## 反対側の内容（Opposite content）

タイムラインは、反対側に内容を表示できます。

{{"demo": "OppositeContentTimeline.js"}}

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)で詳しく説明しています。

{{"demo": "CustomizedTimeline.js"}}

## 配置（Alignment）

Timelineをコンテナの中に置く方法はいくつかあります。

スタイルを上書きすると、配置を変えられます。

既定では、Timelineはコンテナの中央にそろいます。

次のデモでは、Timelineの左側と右側の幅の比を調整する方法を示します。

### 左寄せ（Left-aligned）

{{"demo": "LeftAlignedTimeline.js"}}

### 右寄せ（Right-aligned）

{{"demo": "RightAlignedTimeline.js"}}

### 反対側の内容が無い左寄せ（Left-aligned with no opposite content）

{{"demo": "NoOppositeContent.js"}}
