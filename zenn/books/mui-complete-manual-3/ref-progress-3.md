---
title: "部品：Progress・Skeleton（3/3）明滅の例（Pulsate example）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Skeleton](https://mui.com/material-ui/react-skeleton/)
- [CircularProgress API](https://mui.com/material-ui/api/circular-progress/)
- [LinearProgress API](https://mui.com/material-ui/api/linear-progress/)
- [Skeleton API](https://mui.com/material-ui/api/skeleton/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### 明滅の例（Pulsate example）

デモ「YouTube」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#pulsate-example)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x0"><div class="x2"><span class="x3" style="width: 210px; height: 118px;"></span><div class="x4"><span class="x5"></span><span class="x5" style="width: 60%;"></span></div></div><div class="x2"><span class="x3" style="width: 210px; height: 118px;"></span><div class="x4"><span class="x5"></span><span class="x5" style="width: 60%;"></span></div></div><div class="x2"><span class="x3" style="width: 210px; height: 118px;"></span><div class="x4"><span class="x5"></span><span class="x5" style="width: 60%;"></span></div></div></div><div class="x0"><div class="x2"><img alt="Don Diablo @ Tomorrowland Main Stage 2019 | Official…" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E" style="width: 210px; height: 118px;"><div class="x6"><p class="x7">Don Diablo @ Tomorrowland Main Stage 2019 | Official…</p><span class="x8">Don Diablo</span><span class="x9">396k views • a week ago</span></div></div><div class="x2"><img alt="Queen - Greatest Hits" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E" style="width: 210px; height: 118px;"><div class="x6"><p class="x7">Queen - Greatest Hits</p><span class="x8">Queen Official</span><span class="x9">40M views • 3 years ago</span></div></div><div class="x2"><img alt="Calvin Harris, Sam Smith - Promises (Official Video)" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E" style="width: 210px; height: 118px;"><div class="x6"><p class="x7">Calvin Harris, Sam Smith - Promises (Official Video)</p><span class="x8">Calvin Harris</span><span class="x9">130M views • 10 months ago</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);color-scheme:dark}.x0{--Grid-columnSpacing:0px;--Grid-rowSpacing:0px;flex-flow:row;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{overflow:hidden}.x2{width:210px;margin-right:calc(0.5 * var(--mui-spacing));margin-top:calc(5 * var(--mui-spacing));margin-bottom:calc(5 * var(--mui-spacing))}.x3,.x5{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em}.x3{animation:animation-c7515d 2s ease-in-out 0.5s infinite}.x5{margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.x4{padding-top:calc(0.5 * var(--mui-spacing))}.x6{padding-right:calc(2 * var(--mui-spacing))}.x7,.x8,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x7{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:0.35em}.x8,.x9{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x8{display:block;color:var(--mui-palette-text-secondary)}.x9{color:var(--mui-palette-text-secondary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5:empty:before{content:"\00a0"}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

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

```html-embed
<div class="mui-demo"><div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x2"><div class="x3"><span class="x4" style="width: 40px; height: 40px;"></span></div><div class="x5"><span class="MuiTypography-root MuiCardHeader-title x6"><span class="x7" style="width: 80%; height: 10px; margin-bottom: 6px;"></span></span><span class="MuiTypography-root MuiCardHeader-subheader x8"><span class="x7" style="width: 40%; height: 10px;"></span></span></div></div><span class="x9"></span><div class="xa"><span class="x7" style="height: 10px; margin-bottom: 6px;"></span><span class="x7" style="width: 80%; height: 10px;"></span></div></div><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x2"><div class="x3"><div class="xb"><img alt="Ted talk" class="xc" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="x5"><span class="MuiTypography-root MuiCardHeader-title x6">Ted</span><span class="MuiTypography-root MuiCardHeader-subheader x8">5 hours ago</span></div><div class="xd"><span class="x0" aria-label="settings" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2"></path></svg></span></div></div><img class="xf" height="140" alt="Nicola Sturgeon on a TED talk stage" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"><div class="xa"><p class="MuiTypography-root xg">Why First Minister of Scotland Nicola Sturgeon thinks GDP is the wrong measure of a country's success:</p></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-hover:rgba(0,0,0,0.04);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255,255,255,0.08);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden;max-width:345px;margin:calc(2 * var(--mui-spacing))}.x2,.x3{display:flex}.x2{align-items:center;padding:16px}.x3{flex:0 0 auto;margin-right:16px}.x4,.x7,.x9,.xf{display:block}.x4,.x7,.x9{background-color:var(--mui-palette-Skeleton-bg);height:1.2em}.x4{border-radius:50%;position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white,black)}.x7{margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px;position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white,black)}.x9{position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white,black);height:190px}.xf{background-size:cover;background-repeat:no-repeat;background-position:center;width:100%;object-fit:cover}.x5{flex:1 1 auto}.x6,.x8,.xg{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x8,.xg{color:var(--mui-palette-text-secondary)}.xa{padding:16px}.xb{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.xc{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.xd{flex:0 0 auto;align-self:flex-start;margin-top:-4px;margin-right:-8px;margin-bottom:-4px}.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4::after{background:linear-gradient(
                90deg,transparent,var(--mui-palette-action-hover),transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.x4::after{animation:animation-wiooy9 2s linear 0.5s infinite}.MuiTypography-root:where(.x5 .MuiCardHeader-title){display:block}.MuiTypography-root:where(.x5 .MuiCardHeader-subheader){display:block}.x7:empty:before{content:"\00a0"}.x7::after{background:linear-gradient(
                90deg,transparent,var(--mui-palette-action-hover),transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.x7::after{animation:animation-wiooy9 2s linear 0.5s infinite}.x9::after{background:linear-gradient(
                90deg,transparent,var(--mui-palette-action-hover),transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.x9::after{animation:animation-wiooy9 2s linear 0.5s infinite}.xa:last-child{padding-bottom:24px}@keyframes animation-wiooy9{0%{transform:translateX(-100%)}50%{transform:translateX(100%)}100%{transform:translateX(100%)}}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><div class="x2"><span class="x3"></span></div><div class="x4"><span class="x3"></span></div><div class="x5"><span class="x3"></span></div><div class="x6"><span class="x3"></span></div></div></div><div class="x1"><div><div class="x2">h1</div><div class="x4">h3</div><div class="x5">body1</div><div class="x6">caption</div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);color-scheme:dark}.x0{--Grid-columnSpacing:calc(8 * var(--mui-spacing));--Grid-rowSpacing:calc(8 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.x2,.x4,.x5,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2{font-weight:300;font-size:6rem;line-height:1.167;letter-spacing:-0.01562em}.x4,.x5,.x6{font-weight:400}.x4{font-size:3rem;line-height:1.167;letter-spacing:0em}.x5{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x3{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3:empty:before{content:"\00a0"}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><div class="x2"><div class="x3"><span class="x4"><div class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg></div></span></div><div class="x7"><span class="x8" style="width: 100%;"><p class="x9">.</p></span></div></div><span class="xa" style="width: 100%;"><div style="padding-top: 57%;"></div></span></div></div><div class="x1"><div><div class="x2"><div class="x3"><div class="xb"><img class="xc" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="x7"><p class="x9">Ted</p></div></div><img alt="" class="xd" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);color-scheme:dark}.x0{--Grid-columnSpacing:calc(8 * var(--mui-spacing));--Grid-rowSpacing:calc(8 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.x2{display:flex;align-items:center}.x3{margin:var(--mui-spacing)}.x4,.x8,.xa{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em}.x4{border-radius:50%;max-width:fit-content;height:auto;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.x8{margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px;height:auto;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.xa{height:auto;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.xb,.x5{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden}.x5{color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;width:75%;height:75%}.x7,.xd,.xc{width:100%}.xc{height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4>*{visibility:hidden}@media (forced-colors: active){.x5{box-sizing:border-box;border:1px solid ButtonBorder}}.x8:empty:before{content:"\00a0"}.x8>*{visibility:hidden}.xa>*{visibility:hidden}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" style="width: 210px; height: 118px;"></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:#121212;padding:calc(8 * var(--mui-spacing));width:100%;display:flex;justify-content:center}.x1{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;animation:animation-c7515d 2s ease-in-out 0.5s infinite;background-color:var(--mui-palette-grey-900)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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

- [Skeleton](https://mui.com/material-ui/react-skeleton/)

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
