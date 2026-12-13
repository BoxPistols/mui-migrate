---
title: "部品：Progress・Skeleton（2/2）制約（Limitations）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)
- [Skeleton](https://mui.com/material-ui/react-skeleton/)
- [CircularProgress API](https://mui.com/material-ui/api/circular-progress/)
- [LinearProgress API](https://mui.com/material-ui/api/linear-progress/)
- [Skeleton API](https://mui.com/material-ui/api/skeleton/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 制約（Limitations）

### CPUの高い負荷（High CPU load）

負荷が重いと、線の破線のアニメーションが止まったり、`CircularProgress`の輪の太さがばらばらに見えたりすることがあります。レンダーのメインスレッドを止めないように、処理の重い操作はWeb Workerの中で行うか、まとめて行ってください。

[動画を公式サイトで見る](https://mui.com/static/material-ui/react-components/progress-heavy-load.mp4)

それができないときは、`disableShrink` propを使って問題を和らげられます。[このissue](https://github.com/mui/material-ui/issues/10327)を見てください。

デモ「CircularUnderLoad」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#high-cpu-load)）

![デモ「CircularUnderLoad」の画面](/images/mui-complete-manual/components/progress/CircularUnderLoad.png =700x)

```tsx
<CircularProgress disableShrink aria-label="Loading…" />
```

:::details CircularUnderLoad.tsx（コードの全体、5行）
```tsx:CircularUnderLoad.tsx
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularUnderLoad() {
  return <CircularProgress disableShrink aria-label="Loading…" />;
}
```
:::

### 頻繁な更新（High frequency updates）

`LinearProgress`は、異なる値の間をなめらかに更新するために、CSSのtransformのプロパティにトランジションを使います。トランジションの既定の長さは200msです。親のコンポーネントが`value` propを速く更新しすぎると、再レンダーから進行状況のバーが更新し終わるまで、少なくとも200msの遅れが生じます。

1秒に30回以上の再レンダーが必要なら、トランジションを無効にすることを勧めます。

```css
.MuiLinearProgress-bar {
  transition: none;
}
```

# スケルトン（Skeleton）

データが読み込まれる前に内容の仮のプレビューを表示して、読み込みの待ち時間のいらだちを減らします。

コンポーネントのデータは、すぐには手に入らないことがあります。スケルトンを使うと、ページの応答の速さの感じ方を良くできます。すぐに何かが起きているように感じられ、そのあと情報が少しずつ画面に表示されます（参考：[Avoid The Spinner](https://www.lukew.com/ff/entry.asp?1797)）。

:::message
【この本の注釈】このページの要点
- Skeletonは、読み込み中に内容の代わりに置く仮の表示で、コンポーネントの中で条件に応じて出し分けます
- 形のバリアントは`text`（既定）・`circular`・`rectangular`・`rounded`の4つです
- アニメーションは既定で明滅し、波に変えることも止めることもできます
- `width`と`height`を渡さなくても、タイポグラフィや`children`から大きさを推し量れます
:::

## 使い方（Usage）

このコンポーネントは、「コンポーネントの中で直接」使うように設計されています。たとえば次のようにします。

```jsx
{
  item ? (
    <img
      style={{
        width: 210,
        height: 118,
      }}
      alt={item.title}
      src={item.src}
    />
  ) : (
    <Skeleton variant="rectangular" width={210} height={118} />
  );
}
```

## バリアント（Variants）

このコンポーネントは、形のバリアントを4つ持ちます。

- `text`（既定）：1行のテキストを表します（高さはフォントの大きさで調整できます）。
- `circular`、`rectangular`、`rounded`：角の丸みがそれぞれ異なり、大きさは自分で決められます。

デモ「Variants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#variants)）

![デモ「Variants」の画面](/images/mui-complete-manual/components/skeleton/Variants.png =700x)

```tsx
{/* For variant="text", adjust the height via font-size */}
<Skeleton variant="text" sx={{ fontSize: '1rem' }} />

{/* For other variants, adjust the size with `width` and `height` */}
<Skeleton variant="circular" width={40} height={40} />
<Skeleton variant="rectangular" width={210} height={60} />
<Skeleton variant="rounded" width={210} height={60} />
```

:::details Variants.tsx（コードの全体、16行）
```tsx:Variants.tsx
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export default function Variants() {
  return (
    <Stack spacing={1}>
      {/* For variant="text", adjust the height via font-size */}
      <Skeleton variant="text" sx={{ fontSize: '1rem' }} />

      {/* For other variants, adjust the size with `width` and `height` */}
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="rectangular" width={210} height={60} />
      <Skeleton variant="rounded" width={210} height={60} />
    </Stack>
  );
}
```
:::

## アニメーション（Animations）

既定ではスケルトンは明滅します。アニメーションを波に変えたり、まったく無くしたりもできます。

デモ「Animations」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#animations)）

![デモ「Animations」の画面](/images/mui-complete-manual/components/skeleton/Animations.png =700x)

```tsx
<Skeleton />
<Skeleton animation="wave" />
<Skeleton animation={false} />
```

:::details Animations.tsx（コードの全体、12行）
```tsx:Animations.tsx
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

export default function Animations() {
  return (
    <Box sx={{ width: 300 }}>
      <Skeleton />
      <Skeleton animation="wave" />
      <Skeleton animation={false} />
    </Box>
  );
}
```
:::

### 明滅の例（Pulsate example）

デモ「YouTube」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#pulsate-example)）

![デモ「YouTube」の画面](/images/mui-complete-manual/components/skeleton/YouTube.png =700x)

```tsx
<Media loading />
<Media />
```

:::details YouTube.tsx（コードの全体、84行）
```tsx:YouTube.tsx
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';

const data = [
  {
    src: 'https://i.ytimg.com/vi/pLqipJNItIo/hqdefault.jpg?sqp=-oaymwEYCNIBEHZIVfKriqkDCwgBFQAAiEIYAXAB&rs=AOn4CLBkklsyaw9FxDmMKapyBYCn9tbPNQ',
    title: 'Don Diablo @ Tomorrowland Main Stage 2019 | Official…',
    channel: 'Don Diablo',
    views: '396k views',
    createdAt: 'a week ago',
  },
  {
    src: 'https://i.ytimg.com/vi/_Uu12zY01ts/hqdefault.jpg?sqp=-oaymwEZCPYBEIoBSFXyq4qpAwsIARUAAIhCGAFwAQ==&rs=AOn4CLCpX6Jan2rxrCAZxJYDXppTP4MoQA',
    title: 'Queen - Greatest Hits',
    channel: 'Queen Official',
    views: '40M views',
    createdAt: '3 years ago',
  },
  {
    src: 'https://i.ytimg.com/vi/kkLk2XWMBf8/hqdefault.jpg?sqp=-oaymwEYCNIBEHZIVfKriqkDCwgBFQAAiEIYAXAB&rs=AOn4CLB4GZTFu1Ju2EPPPXnhMZtFVvYBaw',
    title: 'Calvin Harris, Sam Smith - Promises (Official Video)',
    channel: 'Calvin Harris',
    views: '130M views',
    createdAt: '10 months ago',
  },
];

interface MediaProps {
  loading?: boolean;
}

function Media(props: MediaProps) {
  const { loading = false } = props;

  return (
    <Grid container wrap="nowrap">
      {(loading ? Array.from(new Array(3)) : data).map((item, index) => (
        <Box key={index} sx={{ width: 210, marginRight: 0.5, my: 5 }}>
          {item ? (
            <img
              style={{ width: 210, height: 118 }}
              alt={item.title}
              src={item.src}
            />
          ) : (
            <Skeleton variant="rectangular" width={210} height={118} />
          )}
          {item ? (
            <Box sx={{ pr: 2 }}>
              <Typography gutterBottom variant="body2">
                {item.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{ display: 'block', color: 'text.secondary' }}
              >
                {item.channel}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {`${item.views} • ${item.createdAt}`}
              </Typography>
            </Box>
          ) : (
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          )}
        </Box>
      ))}
    </Grid>
  );
}

export default function YouTube() {
  return (
    <Box sx={{ overflow: 'hidden' }}>
      <Media loading />
      <Media />
    </Box>
  );
}
```
:::

### 波の例（Wave example）

デモ「Facebook」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#wave-example)）

![デモ「Facebook」の画面](/images/mui-complete-manual/components/skeleton/Facebook.png =700x)

```tsx
<Media loading />
<Media />
```

:::details Facebook.tsx（コードの全体、94行）
```tsx:Facebook.tsx
import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Skeleton from '@mui/material/Skeleton';

interface MediaProps {
  loading?: boolean;
}

function Media(props: MediaProps) {
  const { loading = false } = props;

  return (
    <Card sx={{ maxWidth: 345, m: 2 }}>
      <CardHeader
        avatar={
          loading ? (
            <Skeleton animation="wave" variant="circular" width={40} height={40} />
          ) : (
            <Avatar
              alt="Ted talk"
              src="https://pbs.twimg.com/profile_images/877631054525472768/Xp5FAPD5_reasonably_small.jpg"
            />
          )
        }
        action={
          loading ? null : (
            <IconButton aria-label="settings">
              <MoreVertIcon />
            </IconButton>
          )
        }
        title={
          loading ? (
            <Skeleton
              animation="wave"
              height={10}
              width="80%"
              style={{ marginBottom: 6 }}
            />
          ) : (
            'Ted'
          )
        }
        subheader={
          loading ? (
            <Skeleton animation="wave" height={10} width="40%" />
          ) : (
            '5 hours ago'
          )
        }
      />
      {loading ? (
        <Skeleton sx={{ height: 190 }} animation="wave" variant="rectangular" />
      ) : (
        <CardMedia
          component="img"
          height="140"
          image="https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/72bda89f-9bbf-4685-910a-2f151c4f3a8a/NicolaSturgeon_2019T-embed.jpg?w=512"
          alt="Nicola Sturgeon on a TED talk stage"
        />
      )}
      <CardContent>
        {loading ? (
          <React.Fragment>
            <Skeleton animation="wave" height={10} style={{ marginBottom: 6 }} />
            <Skeleton animation="wave" height={10} width="80%" />
          </React.Fragment>
        ) : (
          <Typography variant="body2" component="p" sx={{ color: 'text.secondary' }}>
            {
              "Why First Minister of Scotland Nicola Sturgeon thinks GDP is the wrong measure of a country's success:"
            }
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default function Facebook() {
  return (
    <div>
      <Media loading />
      <Media />
    </div>
  );
}
```
:::

## 大きさを推し量る（Inferring dimensions）

このコンポーネントは、`width`と`height`のpropsを受け取るほかに、大きさを推し量ることもできます。

タイポグラフィでは、高さが`em`の単位で設定されるため、うまく働きます。

```jsx
<Typography variant="h1">{loading ? <Skeleton /> : 'h1'}</Typography>
```

デモ「SkeletonTypography」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#inferring-dimensions)）

![デモ「SkeletonTypography」の画面](/images/mui-complete-manual/components/skeleton/SkeletonTypography.png =700x)

```tsx
<Grid container spacing={8}>
  <Grid size="grow">
    <TypographyDemo loading />
  </Grid>
  <Grid size="grow">
    <TypographyDemo />
  </Grid>
</Grid>
```

:::details SkeletonTypography.tsx（コードの全体、38行）
```tsx:SkeletonTypography.tsx
import type { TypographyProps } from '@mui/material/Typography';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';

const variants = [
  'h1',
  'h3',
  'body1',
  'caption',
] as readonly TypographyProps['variant'][];

function TypographyDemo(props: { loading?: boolean }) {
  const { loading = false } = props;

  return (
    <div>
      {variants.map((variant) => (
        <Typography component="div" key={variant} variant={variant}>
          {loading ? <Skeleton /> : variant}
        </Typography>
      ))}
    </div>
  );
}

export default function SkeletonTypography() {
  return (
    <Grid container spacing={8}>
      <Grid size="grow">
        <TypographyDemo loading />
      </Grid>
      <Grid size="grow">
        <TypographyDemo />
      </Grid>
    </Grid>
  );
}
```
:::

タイポグラフィから大きさを推し量るときは`variant="text"`を使います。タイポグラフィに基づく大きさを保ったまま別の形にしたいときは、`sx` propで角の丸みをカスタマイズします。

一方、ほかのコンポーネントでは、幅と高さを繰り返し書きたくないかもしれません。その場合は`children`を渡すと、そこから幅と高さを推し量ります。

```jsx
loading ? (
  <Skeleton variant="circular">
    <Avatar />
  </Skeleton>
) : (
  <Avatar src={data.avatar} />
);
```

デモ「SkeletonChildren」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#inferring-dimensions)）

![デモ「SkeletonChildren」の画面](/images/mui-complete-manual/components/skeleton/SkeletonChildren.png =700x)

```tsx
<Grid container spacing={8}>
  <Grid size="grow">
    <SkeletonChildrenDemo loading />
  </Grid>
  <Grid size="grow">
    <SkeletonChildrenDemo />
  </Grid>
</Grid>
```

:::details SkeletonChildren.tsx（コードの全体、62行）
```tsx:SkeletonChildren.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';

const Image = styled('img')({
  width: '100%',
});

function SkeletonChildrenDemo(props: { loading?: boolean }) {
  const { loading = false } = props;

  return (
    <div>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ margin: 1 }}>
          {loading ? (
            <Skeleton variant="circular">
              <Avatar />
            </Skeleton>
          ) : (
            <Avatar src="https://pbs.twimg.com/profile_images/877631054525472768/Xp5FAPD5_reasonably_small.jpg" />
          )}
        </Box>
        <Box sx={{ width: '100%' }}>
          {loading ? (
            <Skeleton width="100%">
              <Typography>.</Typography>
            </Skeleton>
          ) : (
            <Typography>Ted</Typography>
          )}
        </Box>
      </Box>
      {loading ? (
        <Skeleton variant="rectangular" width="100%">
          <div style={{ paddingTop: '57%' }} />
        </Skeleton>
      ) : (
        <Image
          src="https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/72bda89f-9bbf-4685-910a-2f151c4f3a8a/NicolaSturgeon_2019T-embed.jpg?w=512"
          alt=""
        />
      )}
    </div>
  );
}

export default function SkeletonChildren() {
  return (
    <Grid container spacing={8}>
      <Grid size="grow">
        <SkeletonChildrenDemo loading />
      </Grid>
      <Grid size="grow">
        <SkeletonChildrenDemo />
      </Grid>
    </Grid>
  );
}
```
:::

## 色（Color）

このコンポーネントの色は、CSSのプロパティ`background-color`を変えてカスタマイズできます。これは特に黒い背景の上で役立ちます（そうしないとスケルトンが見えなくなるためです）。

デモ「SkeletonColor」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#color)）

![デモ「SkeletonColor」の画面](/images/mui-complete-manual/components/skeleton/SkeletonColor.png =700x)

```tsx
<Skeleton
  sx={{ bgcolor: 'grey.900' }}
  variant="rectangular"
  width={210}
  height={118}
/>
```

:::details SkeletonColor.tsx（コードの全体、23行）
```tsx:SkeletonColor.tsx
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';

export default function SkeletonColor() {
  return (
    <Box
      sx={{
        bgcolor: '#121212',
        p: 8,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Skeleton
        sx={{ bgcolor: 'grey.900' }}
        variant="rectangular"
        width={210}
        height={118}
      />
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

スケルトンの画面は、従来のスピナーの方法の代わりになります。抽象的な部品を見せるのではなく、スケルトンの画面はこれから表示されるものを予期させ、認知の負荷を減らします。

スケルトンの背景の色は、良い条件（十分な周りの明るさ、良い画面、視覚の障害が無い）で見える最小の輝度を使っています。

### ARIA

ありません。

### キーボード（Keyboard）

スケルトンには、フォーカスが移りません。

# APIリファレンス

## CircularProgress API

ReactのCircularProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](https://mui.com/material-ui/react-progress/)

### インポート（Import）
```jsx
import CircularProgress from '@mui/material/CircularProgress';
// or
import { CircularProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disableShrink | bool | false | trueの場合、縮むアニメーションを無効にします。variantがindeterminateのときだけ効きます。 |
| enableTrackSlot | bool | false | trueの場合、進捗の控えめな背景を表示するために、トラックの円のスロットをマウントします。sizeとthicknessはトラックのスロットにも適用され、進捗の円とそろいます。 |
| max | number | 100 | determinateのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateのバリアントで、進捗のインジケーターの最小値です。 |
| size | number\| string | 40 | コンポーネントのサイズです。数値の場合は、単位はピクセルとみなされます。文字列の場合は、'3rem'のようにCSSの単位を付ける必要があります。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| thickness | number | 3.6 | 円の太さです。 |
| value | number | props.min ?? 0 | determinateのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| variant | 'determinate'\| 'indeterminate' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateを使います。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCircularProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCircularProgress-circle | circle | 円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-circleDisableShrink | circleDisableShrink | disableShrink={true}の場合に、円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-root | root | ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-svg | svg | svg要素に適用されるスタイルです。 |
| .MuiCircularProgress-track | track | enableTrackSlot={true}の場合に、trackスロットに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CircularProgress/CircularProgress.js)を見ることを検討してください。

## LinearProgress API

ReactのLinearProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](https://mui.com/material-ui/react-progress/)

### インポート（Import）
```jsx
import LinearProgress from '@mui/material/LinearProgress';
// or
import { LinearProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| max | number | 100 | determinateとbufferのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateとbufferのバリアントで、進捗のインジケーターの最小値です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | determinateとbufferのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| valueBuffer | number | \- | bufferのバリアントの値です。minとmaxの間の値です。 |
| variant | 'buffer'\| 'determinate'\| 'indeterminate'\| 'query' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateかqueryを使います。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiLinearProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiLinearProgress-bar | bar | 重ねて表示するbar1とbar2の要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar1 | bar1 | bar1要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar2 | bar2 | bar2要素に適用されるスタイルです。 |
| .MuiLinearProgress-buffer | buffer | variant="buffer"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-colorPrimary | colorPrimary | color="primary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-colorSecondary | colorSecondary | color="secondary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-dashed | dashed | variant="buffer"の場合に、追加のバーの要素に適用されるスタイルです。 |
| .MuiLinearProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-query | query | variant="query"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/LinearProgress/LinearProgress.js)を見ることを検討してください。

## Skeleton API

ReactのSkeletonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Skeleton](#%E3%82%B9%E3%82%B1%E3%83%AB%E3%83%88%E3%83%B3%EF%BC%88skeleton%EF%BC%89)

### インポート（Import）
```jsx
import Skeleton from '@mui/material/Skeleton';
// or
import { Skeleton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| animation | 'pulse'\| 'wave'\| false | 'pulse' | アニメーションです。falseの場合、アニメーションの効果は無効になります。 |
| children | node | \- | 幅と高さを決める元にする、任意の子要素です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| height | number\| string | \- | スケルトンの高さです。スケルトンを文字の要素ではなく、たとえばカードに合わせたいときに役立ちます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rectangular'\| 'rounded'\| 'text'\| string | 'text' | 描画する内容の種類です。 |
| width | number\| string | \- | スケルトンの幅です。スケルトンが、自身の幅を持たないインライン要素の中にあるときに役に立ちます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSkeleton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSkeleton-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-fitContent | fitContent | コンポーネントにchildrenが渡され、widthが無いときに適用されるスタイルです。 |
| .MuiSkeleton-heightAuto | heightAuto | コンポーネントにchildrenが渡され、heightが無いときに適用されるスタイルです。 |
| .MuiSkeleton-pulse | pulse | animation="pulse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-rectangular | rectangular | variant="rectangular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-rounded | rounded | variant="rounded"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-wave | wave | animation="wave"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-withChildren | withChildren | コンポーネントにchildrenが渡されたときに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Skeleton/Skeleton.js)を見ることを検討してください。
