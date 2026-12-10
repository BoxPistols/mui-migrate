---
title: "部品：Image List・Masonry・Timeline（6/7）カスタマイズ（Customization）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは6章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Timeline](https://mui.com/material-ui/react-timeline/)
- [ImageList API](https://mui.com/material-ui/api/image-list/)
- [ImageListItem API](https://mui.com/material-ui/api/image-list-item/)
- [ImageListItemBar API](https://mui.com/material-ui/api/image-list-item-bar/)
- [Masonry API](https://mui.com/material-ui/api/masonry/)
- [Timeline API](https://mui.com/material-ui/api/timeline/)
- [TimelineConnector API](https://mui.com/material-ui/api/timeline-connector/)
- [TimelineContent API](https://mui.com/material-ui/api/timeline-content/)
- [TimelineDot API](https://mui.com/material-ui/api/timeline-dot/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)で詳しく説明しています。

デモ「CustomizedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#customization)）

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="MuiTimelineOppositeContent-root x2" style="--Typography-textAlign: right;">9:30 am</div><div class="x3"><span class="x4"></span><span class="x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05h-5V1h-1.97v4.05h-4.97l.3 2.34c1.71.47 3.31 1.32 4.27 2.26 1.44 1.42 2.43 2.89 2.43 5.29zM1 21.99V21h15.03v.99c0 .55-.45 1-1.01 1H2.01c-.56 0-1.01-.45-1.01-1m15.03-7c0-8-15.03-8-15.03 0zM1.02 17h15v2h-15z"></path></svg></span><span class="x4"></span></div><div class="MuiTimelineContent-root x7"><span class="x8">Eat</span><p class="x9">Because you need strength</p></div></li><li class="x1"><div class="MuiTimelineOppositeContent-root xa">10:00 am</div><div class="x3"><span class="x4"></span><span class="xb"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2zM4 5h16v11H4zm8 14c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1"></path></svg></span><span class="x4"></span></div><div class="MuiTimelineContent-root x7"><span class="x8">Code</span><p class="x9">Because it's awesome!</p></div></li><li class="x1"><div class="x3"><span class="x4"></span><span class="xc"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3m12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4"></path></svg></span><span class="xd"></span></div><div class="MuiTimelineContent-root x7"><span class="x8">Sleep</span><p class="x9">Because you need rest</p></div></li><li class="x1"><div class="x3"><span class="xd"></span><span class="xe"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2z"></path></svg></span><span class="x4"></span></div><div class="MuiTimelineContent-root x7"><span class="x8">Repeat</span><p class="x9">Because this is the life you love!</p></div></li></ul></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x5,.xb,.xe,.xc{display:flex}.x0,.x3{flex-direction:column}.x0{padding:6px 16px;flex-grow:1}.x3{flex:0;align-items:center}.x5,.xb,.xe,.xc{align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%}.x5,.xb,.xe{box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent}.x5{color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.xb{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.xe{color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.xc{box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-primary-main)}.x1{list-style:none;display:flex;position:relative;min-height:70px}.x2,.xa,.x9,.x7,.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.xa,.x9,.x7{font-weight:400}.x2,.xa{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x2{text-align:var(--Typography-textAlign);padding:6px 16px;margin-right:auto;text-align:right;flex:1;color:var(--mui-palette-text-secondary);margin:auto 0}.xa{padding:6px 16px;margin-right:auto;text-align:right;flex:1;color:var(--mui-palette-text-secondary);margin:auto 0}.x9,.x7{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7{flex:1;padding:6px 16px;text-align:left;padding-top:12px;padding-bottom:12px;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing))}.x8{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x4,.xd{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.xd{background-color:var(--mui-palette-secondary-main)}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.x1:nth-of-type(even){flex-direction:row-reverse}.x1:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.x1:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}</style>
```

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

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="MuiTimelineOppositeContent-root x2">09:30 am</div><div class="x3"><span class="x4"></span><span class="x5"></span></div><div class="x6">Eat</div></li><li class="x1"><div class="MuiTimelineOppositeContent-root x2">10:00 am</div><div class="x3"><span class="x4"></span></div><div class="x6">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x4{display:flex}.x0,.x3{flex-direction:column}.x0{padding:6px 16px;flex-grow:1}.x3{flex:0;align-items:center}.x4{align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.x1{list-style:none;display:flex;position:relative;min-height:70px}.x2,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2{color:var(--mui-palette-text-secondary);padding:6px 16px;margin-right:auto;text-align:right;flex:1}.x6{flex:1;padding:6px 16px;text-align:left}.x5{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTimelineOppositeContent-root{flex:0.2}.x1:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}</style>
```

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

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="MuiTimelineOppositeContent-root x2">09:30 am</div><div class="x3"><span class="x4"></span><span class="x5"></span></div><div class="MuiTimelineContent-root x6">Eat</div></li><li class="x1"><div class="MuiTimelineOppositeContent-root x2">10:00 am</div><div class="x3"><span class="x4"></span></div><div class="MuiTimelineContent-root x6">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x4{display:flex}.x0,.x3{flex-direction:column}.x0{padding:6px 16px;flex-grow:1}.x3{flex:0;align-items:center}.x4{align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.x1{list-style:none;display:flex;position:relative;min-height:70px}.x2,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2{color:var(--mui-palette-text-secondary);padding:6px 16px;margin-right:auto;text-align:right;flex:1}.x6{flex:1;padding:6px 16px;text-align:left}.x5{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTimelineContent-root{flex:0.2}.x1:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}</style>
```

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

```html-embed
<div class="mui-demo"><ul class="x0"><li class="MuiTimelineItem-root x1"><div class="x2"><span class="x3"></span><span class="x4"></span></div><div class="x5">Eat</div></li><li class="MuiTimelineItem-root x1"><div class="x2"><span class="x3"></span></div><div class="x5">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x3{display:flex}.x0,.x2{flex-direction:column}.x0{padding:6px 16px;flex-grow:1}.x2{flex:0;align-items:center}.x3{align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.x1{list-style:none;display:flex;position:relative;min-height:70px}.x4{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiTimelineItem-root:before{flex:0;padding:0}.x1:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}</style>
```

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと、追加のCSSのスタイルを定義できます。詳しくは[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を見てください。 |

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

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
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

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
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
