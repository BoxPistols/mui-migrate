---
title: "部品：Image List・Masonry・Timeline（2/2）反対側の内容（Opposite content）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Timeline](https://mui.com/material-ui/react-timeline/)
- [ImageList API](https://mui.com/material-ui/api/image-list/)
- [ImageListItem API](https://mui.com/material-ui/api/image-list-item/)
- [ImageListItemBar API](https://mui.com/material-ui/api/image-list-item-bar/)
- [Masonry API](https://mui.com/material-ui/api/masonry/)
- [Timeline API](https://mui.com/material-ui/api/timeline/)
- [TimelineConnector API](https://mui.com/material-ui/api/timeline-connector/)
- [TimelineContent API](https://mui.com/material-ui/api/timeline-content/)
- [TimelineDot API](https://mui.com/material-ui/api/timeline-dot/)
- [TimelineItem API](https://mui.com/material-ui/api/timeline-item/)
- [TimelineOppositeContent API](https://mui.com/material-ui/api/timeline-opposite-content/)
- [TimelineSeparator API](https://mui.com/material-ui/api/timeline-separator/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 反対側の内容（Opposite content）

タイムラインは、反対側に内容を表示できます。

デモ「OppositeContentTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#opposite-content)）

![デモ「OppositeContentTimeline」の画面](/images/mui-complete-manual/components/timeline/OppositeContentTimeline.png =700x)

:::details OppositeContentTimeline.tsx（コード、70行）
```tsx:OppositeContentTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';

export default function OppositeContentTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          12:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          9:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)で詳しく説明しています。

デモ「CustomizedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#customization)）

![デモ「CustomizedTimeline」の画面](/images/mui-complete-manual/components/timeline/CustomizedTimeline.png =700x)

:::details CustomizedTimeline.tsx（コード、98行）
```tsx:CustomizedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import TimelineDot from '@mui/lab/TimelineDot';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import HotelIcon from '@mui/icons-material/Hotel';
import RepeatIcon from '@mui/icons-material/Repeat';
import Typography from '@mui/material/Typography';

export default function CustomizedTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent
          align="right"
          variant="body2"
          sx={{
            color: 'text.secondary',
            m: 'auto 0',
          }}
        >
          9:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot>
            <FastfoodIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Eat
          </Typography>
          <Typography>Because you need strength</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          variant="body2"
          sx={{
            color: 'text.secondary',
            m: 'auto 0',
          }}
        >
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="primary">
            <LaptopMacIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Code
          </Typography>
          <Typography>Because it&apos;s awesome!</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="primary" variant="outlined">
            <HotelIcon />
          </TimelineDot>
          <TimelineConnector sx={{ bgcolor: 'secondary.main' }} />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Sleep
          </Typography>
          <Typography>Because you need rest</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector sx={{ bgcolor: 'secondary.main' }} />
          <TimelineDot color="secondary">
            <RepeatIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Repeat
          </Typography>
          <Typography>Because this is the life you love!</Typography>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::

## 配置（Alignment）

Timelineをコンテナの中に置く方法はいくつかあります。

スタイルを上書きすると、配置を変えられます。

既定では、Timelineはコンテナの中央にそろいます。

次のデモでは、Timelineの左側と右側の幅の比を調整する方法を示します。

### 左寄せ（Left-aligned）

デモ「LeftAlignedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-aligned)）

![デモ「LeftAlignedTimeline」の画面](/images/mui-complete-manual/components/timeline/LeftAlignedTimeline.png =700x)

```tsx:LeftAlignedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from '@mui/lab/TimelineOppositeContent';

export default function LeftAlignedTimeline() {
  return (
    <Timeline
      sx={{
        [`& .${timelineOppositeContentClasses.root}`]: {
          flex: 0.2,
        },
      }}
    >
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

### 右寄せ（Right-aligned）

デモ「RightAlignedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#right-aligned)）

![デモ「RightAlignedTimeline」の画面](/images/mui-complete-manual/components/timeline/RightAlignedTimeline.png =700x)

```tsx:RightAlignedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent, { timelineContentClasses } from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';

export default function RightAlignedTimeline() {
  return (
    <Timeline
      sx={{
        [`& .${timelineContentClasses.root}`]: {
          flex: 0.2,
        },
      }}
    >
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

### 反対側の内容が無い左寄せ（Left-aligned with no opposite content）

デモ「NoOppositeContent」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-aligned-with-no-opposite-content)）

![デモ「NoOppositeContent」の画面](/images/mui-complete-manual/components/timeline/NoOppositeContent.png =700x)

```tsx:NoOppositeContent.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function NoOppositeContent() {
  return (
    <Timeline
      sx={{
        [`& .${timelineItemClasses.root}:before`]: {
          flex: 0,
          padding: 0,
        },
      }}
    >
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

# APIリファレンス

## ImageList API

ReactのImageListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](https://mui.com/material-ui/react-image-list/)

### インポート（Import）
```jsx
import ImageList from '@mui/material/ImageList';
// or
import { ImageList } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | node | \- | コンポーネントの内容です。ふつうはImageListItemです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| cols | integer | 2 | 列の数です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| gap | number | 4 | アイテムの間の間隔（px）です。 |
| rowHeight | 'auto'\| number | 'auto' | 1行の高さ（px）です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'masonry'\| 'quilted'\| 'standard'\| 'woven'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiImageList`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageList-masonry | masonry | variant="masonry"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-quilted | quilted | variant="quilted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageList-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-woven | woven | variant="woven"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageList/ImageList.js)を見ることを検討してください。

## ImageListItem API

ReactのImageListItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](https://mui.com/material-ui/react-image-list/)

### インポート（Import）
```jsx
import ImageListItem from '@mui/material/ImageListItem';
// or
import { ImageListItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの内容です。ふつうは![]()です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| cols | integer | 1 | グリッドの列の数で表したアイテムの幅です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| rows | integer | 1 | 項目の高さをグリッドの行の数で表します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiImageListItem`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageListItem-img | img | img要素が項目を覆うようにするために、img要素に適用されるスタイルです。 |
| .MuiImageListItem-masonry | masonry | variant="masonry"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-quilted | quilted | variant="quilted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-woven | woven | variant="woven"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageListItem/ImageListItem.js)を見ることを検討してください。

## ImageListItemBar API

ReactのImageListItemBarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](https://mui.com/material-ui/react-image-list/)

### インポート（Import）
```jsx
import ImageListItemBar from '@mui/material/ImageListItemBar';
// or
import { ImageListItemBar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| actionIcon | node | \- | 副次的な操作の対象として使うIconButton要素です（主な操作の対象は項目自体です）。 |
| actionPosition | 'left'\| 'right' | 'right' | 副次的な操作のIconButtonの位置です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| position | 'below'\| 'bottom'\| 'top' | 'bottom' | タイトルバーの位置です。 |
| subtitle | node | \- | 副題（補足のテキスト）として使う文字列または要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | 表示するタイトルです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiImageListItemBar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageListItemBar-actionIcon | actionIcon | actionIconが渡された場合に、actionIconに適用されるスタイルです。 |
| .MuiImageListItemBar-actionPositionLeft | actionPositionLeft | actionPosition="left"の場合に、アクションのコンテナの要素に適用されるスタイルです。 |
| .MuiImageListItemBar-actionPositionRight | actionPositionRight | actionPosition="right"の場合に、アクションのコンテナの要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionBelow | positionBelow | position="below"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionBottom | positionBottom | position="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionTop | positionTop | position="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-subtitle | subtitle | サブタイトルのコンテナー要素に適用されるスタイルです。 |
| .MuiImageListItemBar-title | title | タイトルのコンテナー要素に適用されるスタイルです。 |
| .MuiImageListItemBar-titleWrap | titleWrap | タイトルとサブタイトルのコンテナー要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageListItemBar/ImageListItemBar.js)を見ることを検討してください。

## Masonry API

ReactのMasonryコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Masonry](https://mui.com/material-ui/react-masonry/)

### インポート（Import）
```jsx
import Masonry from '@mui/lab/Masonry';
// or
import { Masonry } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| columns | Array<number\| string>\| number\| object\| string | 4 | 列の数です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| defaultColumns | number | \- | コンポーネントの既定の列の数です。サーバーサイドレンダリングのために用意されています。 |
| defaultHeight | number | \- | コンポーネントの既定の高さ（px）です。サーバーサイドレンダリングのために用意されています。 |
| defaultSpacing | number | \- | コンポーネントの既定のスペーシングです。spacingと同じく、テーマのスペーシングに掛ける係数です。サーバーサイドレンダリングのために用意されています。 |
| sequential | bool | false | 最も短い列に足していく代わりに、順番どおりに並べます。 |
| spacing | Array<number\| string>\| number\| object\| string | 1 | 子要素の間隔を定めます。テーマのスペーシングに掛ける係数です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと、追加のCSSのスタイルを定義できます。詳しくは[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を見てください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiMasonry`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiMasonry-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/Masonry/Masonry.tsx)を見ることを検討してください。

## Timeline API

ReactのTimelineコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](https://mui.com/material-ui/react-timeline/)

### インポート（Import）
```jsx
import Timeline from '@mui/lab/Timeline';
// or
import { Timeline } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| position | 'alternate-reverse'\| 'alternate'\| 'left'\| 'right' | 'right' | 時間軸を基準にして、TimelineContentが表示される位置です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimeline`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimeline-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/Timeline/Timeline.tsx)を見ることを検討してください。

## TimelineConnector API

ReactのTimelineConnectorコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](https://mui.com/material-ui/react-timeline/)

### インポート（Import）
```jsx
import TimelineConnector from '@mui/lab/TimelineConnector';
// or
import { TimelineConnector } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineConnector`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineConnector-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineConnector/TimelineConnector.tsx)を見ることを検討してください。

## TimelineContent API

ReactのTimelineContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](https://mui.com/material-ui/react-timeline/)

### インポート（Import）
```jsx
import TimelineContent from '@mui/lab/TimelineContent';
// or
import { TimelineContent } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TimelineContentでも[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiTimelineContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineContent-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineContent/TimelineContent.tsx)を見ることを検討してください。

## TimelineDot API

ReactのTimelineDotコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](https://mui.com/material-ui/react-timeline/)

### インポート（Import）
```jsx
import TimelineDot from '@mui/lab/TimelineDot';
// or
import { TimelineDot } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-7)を参照してください。 |
| color | 'error'\| 'grey'\| 'info'\| 'inherit'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | 'grey' | ドットには異なる色を付けられます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| string | 'filled' | ドットは、塗りつぶしか輪郭線で表示できます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineDot`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineDot-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledGrey | filledGrey | color="grey"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledPrimary | filledPrimary | color="primary"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledSecondary | filledSecondary | color="secondary"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedGrey | outlinedGrey | color="grey"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedPrimary | outlinedPrimary | color="primary"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedSecondary | outlinedSecondary | color="secondary"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineDot/TimelineDot.tsx)を見ることを検討してください。

## TimelineItem API

ReactのTimelineItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](https://mui.com/material-ui/react-timeline/)

### インポート（Import）
```jsx
import TimelineItem from '@mui/lab/TimelineItem';
// or
import { TimelineItem } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-8)を参照してください。 |
| position | 'alternate-reverse'\| 'alternate'\| 'left'\| 'right' | タイムラインのアイテムが表示される位置です。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineItem`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineItem-missingOppositeContent | missingOppositeContent | TimelineOppositeContentが渡されていない場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineItem/TimelineItem.tsx)を見ることを検討してください。

## TimelineOppositeContent API

ReactのTimelineOppositeContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](https://mui.com/material-ui/react-timeline/)

### インポート（Import）
```jsx
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
// or
import { TimelineOppositeContent } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-9)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TimelineOppositeContentでも[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiTimelineOppositeContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineOppositeContent-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineOppositeContent/TimelineOppositeContent.tsx)を見ることを検討してください。

## TimelineSeparator API

ReactのTimelineSeparatorコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](https://mui.com/material-ui/react-timeline/)

### インポート（Import）
```jsx
import TimelineSeparator from '@mui/lab/TimelineSeparator';
// or
import { TimelineSeparator } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-10)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineSeparator`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineSeparator-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineSeparator/TimelineSeparator.tsx)を見ることを検討してください。
