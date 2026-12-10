---
title: "部品：Progress・Skeleton（2/3）棒状の確定（Linear determinate）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)
- [Skeleton](https://mui.com/material-ui/react-skeleton/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### 棒状の確定（Linear determinate）

読み込みのバーに進み具合を示すには、`variant` propに`determinate`の値を使い、`value` propと組み合わせます。

デモ「LinearDeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-determinate)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-valuenow="6.186503426864551" aria-valuemin="0" aria-valuemax="100" aria-label="Export data"><span class="x2" style="transform: translateX(-93.8135%);"></span></span></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2{width:100%}.x2{position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main)}.x1{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<LinearProgress
  variant="determinate"
  value={progress}
  aria-label="Export data"
/>
```

:::details LinearDeterminate.tsx（コードの全体、33行）
```tsx:LinearDeterminate.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearDeterminate() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          return 0;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 500);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress
        variant="determinate"
        value={progress}
        aria-label="Export data"
      />
    </Box>
  );
}
```
:::

### 棒状のバッファー（Linear buffer）

実際の進み具合の値と並べてバッファーの進み具合を示すには、`variant` propに`buffer`の値を使います。`valueBuffer` propは、`value` propより大きくする必要があります。

デモ「LinearBuffer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-buffer)）

```html-embed
<div class="mui-demo"><div class="x1"><span class="x2" role="progressbar" aria-valuenow="6" aria-valuemin="0" aria-valuemax="100" aria-label="Loading…"><span class="x3"></span><span class="x4" style="transform: translateX(-94%);"></span><span class="x0" style="transform: translateX(-69.3664%);"></span></span></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);color-scheme:dark}.x1,.x0,.x4{width:100%}.x0,.x4{position:absolute}.x0{left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--mui-palette-LinearProgress-primaryBg)}.x4{left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main);z-index:1}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);background-color:transparent}.x3{position:absolute;margin-top:0;height:100%;width:100%;background-size:10px 10px;background-position:0 -23px;background-image:radial-gradient(var(--mui-palette-LinearProgress-primaryBg) 0%,var(--mui-palette-LinearProgress-primaryBg) 16%,transparent 42%);animation:animation-1lq7mgo 3s infinite linear}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@keyframes animation-1lq7mgo{0%{opacity:1;background-position:0px -23px}60%{opacity:0;background-position:0px -23px}100%{opacity:1;background-position:-200px -23px}}</style>
```

```tsx
<LinearProgress
  variant="buffer"
  value={progress}
  valueBuffer={buffer}
  aria-label="Loading…"
/>
```

:::details LinearBuffer.tsx（コードの全体、45行）
```tsx:LinearBuffer.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearBuffer() {
  const [progress, setProgress] = React.useState(0);
  const [buffer, setBuffer] = React.useState(10);

  const progressRef = React.useRef(() => {});
  React.useEffect(() => {
    progressRef.current = () => {
      if (progress === 100) {
        setProgress(0);
        setBuffer(10);
      } else {
        setProgress(progress + 1);
        if (buffer < 100 && progress % 5 === 0) {
          const newBuffer = buffer + 1 + Math.random() * 10;
          setBuffer(newBuffer > 100 ? 100 : newBuffer);
        }
      }
    };
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      progressRef.current();
    }, 100);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress
        variant="buffer"
        value={progress}
        valueBuffer={buffer}
        aria-label="Loading…"
      />
    </Box>
  );
}
```
:::

### ラベル付きの棒状（Linear with label）

進み具合の`value`は、進行状況のバーと並べて表示することもできます。

デモ「LinearWithValueLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-with-label)）

```html-embed
<div class="mui-demo"><div class="x0"><div><p class="x1" id="_r_1_">Uploading photos…</p><div class="x2"><div class="x3"><span class="x4" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100" aria-labelledby="_r_1_"><span class="x5" style="transform: translateX(-90%);"></span></span></div><div class="x6"><p class="x7">10%</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x5{width:100%}.x3{margin-right:var(--mui-spacing)}.x5{position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main)}.x1,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x7{color:var(--mui-palette-text-secondary)}.x2{display:flex;align-items:center}.x4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}.x6{min-width:35px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<LinearProgressWithLabelAndValue value={progress} />
```

:::details LinearWithValueLabel.tsx（コードの全体、51行）
```tsx:LinearWithValueLabel.tsx
import * as React from 'react';
import type { LinearProgressProps } from '@mui/material/LinearProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function LinearProgressWithLabelAndValue(
  props: LinearProgressProps & { value: number },
) {
  const progressId = React.useId();
  return (
    <div>
      <Typography id={progressId} variant="body2" color="text.secondary">
        Uploading photos…
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress
            variant="determinate"
            aria-labelledby={progressId}
            {...props}
          />
        </Box>
        <Box sx={{ minWidth: 35 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {`${Math.round(props.value)}%`}
          </Typography>
        </Box>
      </Box>
    </div>
  );
}

export default function LinearWithValueLabel() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 10 : prevProgress + 10));
    }, 800);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgressWithLabelAndValue value={progress} />
    </Box>
  );
}
```
:::

### 値の読み上げの文をカスタマイズした棒状（Linear with custom value text）

既定では、進み具合の値は支援技術にパーセントとして読み上げられます。進み具合の値がパーセントでないときは、`aria-valuetext`を使います。

デモ「LinearWithAriaValueText」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-with-custom-value-text)）

```html-embed
<div class="mui-demo"><div class="x0"><div><p class="x1" id="_r_1_">Elevator status</p><div class="x2"><div class="x3"><span class="x4" role="progressbar" aria-valuenow="1" aria-valuemin="1" aria-valuemax="10" aria-labelledby="_r_1_" aria-valuetext="Elevator at floor 1 out of 10."><span class="x5" style="transform: translateX(-100%);"></span></span></div><div class="x6"><p class="x7">Elevator at floor 1 out of 10.</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x5{width:100%}.x3{margin-right:var(--mui-spacing)}.x5{position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main)}.x1,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x1{margin-right:var(--mui-spacing)}.x7{color:var(--mui-palette-text-secondary)}.x2{display:flex;align-items:center}.x4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}.x6{white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<LinearProgressWithLabelAndValue value={progress} min={1} max={10} />
```

:::details LinearWithAriaValueText.tsx（コードの全体、70行）
```tsx:LinearWithAriaValueText.tsx
import * as React from 'react';
import type { LinearProgressProps } from '@mui/material/LinearProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

type LinearProgressWithLabelAndValueProps = LinearProgressProps & {
  min: number;
  max: number;
  value: number;
};

function LinearProgressWithLabelAndValue({
  max,
  min,
  value,
  ...rest
}: LinearProgressWithLabelAndValueProps) {
  const progressText = `Elevator at floor ${value} out of ${max}.`;
  const progressId = React.useId();
  return (
    <div>
      <Typography
        id={progressId}
        variant="body2"
        color="text.secondary"
        sx={{ mr: 1 }}
      >
        Elevator status
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress
            variant="determinate"
            aria-labelledby={progressId}
            aria-valuetext={progressText}
            min={min}
            max={max}
            value={value}
            {...rest}
          />
        </Box>
        <Box sx={{ whiteSpace: 'nowrap' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {progressText}
          </Typography>
        </Box>
      </Box>
    </div>
  );
}

export default function LinearWithAriaValueText() {
  const [progress, setProgress] = React.useState(1);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 10 ? 1 : prevProgress + 1));
    }, 800);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgressWithLabelAndValue value={progress} min={1} max={10} />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を見てください。

デモ「CustomizedProgressBars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#customization)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="MuiCircularProgress-track x3" cx="44" cy="44" r="20" fill="none" stroke-width="4" aria-hidden="true"></circle><circle class="MuiCircularProgress-circle x4" cx="44" cy="44" r="20" fill="none" stroke-width="4"></circle></svg></span><svg width="0" height="0"><defs><linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#e01cd5"></stop><stop offset="100%" stop-color="#1CB5E0"></stop></linearGradient></defs></svg><span class="x5" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle x6" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><br><span class="MuiLinearProgress-colorPrimary x7" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Export data"><span class="MuiLinearProgress-bar x8" style="transform: translateX(-50%);"></span></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-grey-200:#eeeeee;--mui-palette-grey-800:#424242;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-activatedOpacity:0.12;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-grey-200:#eeeeee;--mui-palette-grey-800:#424242;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-activatedOpacity:0.24;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;flex-grow:1}.x5,.x1{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.x1{color:#1a90ff;animation-duration:550ms}.x2{display:block}.x3,.x4,.x6{stroke:currentColor}.x3{opacity:var(--mui-palette-action-activatedOpacity)}.x4,.x6{stroke-dasharray:80px,200px;stroke-dashoffset:0}.x6{animation:animation-1o38n3e 1.4s ease-in-out infinite}.x7{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);height:10px;border-radius:5px}.x8{width:100%;position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1 .MuiCircularProgress-circle{stroke-linecap:round}.x1 .MuiCircularProgress-track{opacity:1;stroke:var(--mui-palette-grey-200)}*:where([data-theme="dark"]) .x1 .MuiCircularProgress-track{stroke:var(--mui-palette-grey-800)}*:where([data-theme="dark"]) .x1{color:#308fe8}.x5 svg circle{stroke:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E")}.x7.MuiLinearProgress-colorPrimary{background-color:#eeeeee}*:where([data-theme="dark"]) .x7.MuiLinearProgress-colorPrimary{background-color:#424242}.x7 .MuiLinearProgress-bar{border-radius:5px;background-color:#1a90ff}*:where([data-theme="dark"]) .x7 .MuiLinearProgress-bar{background-color:#308fe8}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<FacebookCircularProgress />
<GradientCircularProgress />
<br />
<BorderLinearProgress
  variant="determinate"
  value={50}
  aria-label="Export data"
/>
```

:::details CustomizedProgressBars.tsx（コードの全体、92行）
```tsx:CustomizedProgressBars.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import type { CircularProgressProps } from '@mui/material/CircularProgress';
import CircularProgress, {
  circularProgressClasses,
} from '@mui/material/CircularProgress';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
    ...theme.applyStyles('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: '#1a90ff',
    ...theme.applyStyles('dark', {
      backgroundColor: '#308fe8',
    }),
  },
}));

// Inspired by the former Facebook spinners.
function FacebookCircularProgress(props: CircularProgressProps) {
  return (
    <CircularProgress
      variant="indeterminate"
      disableShrink
      enableTrackSlot
      sx={(theme) => ({
        color: '#1a90ff',
        animationDuration: '550ms',
        [`& .${circularProgressClasses.circle}`]: {
          strokeLinecap: 'round',
        },
        [`& .${circularProgressClasses.track}`]: {
          opacity: 1,
          stroke: (theme.vars || theme).palette.grey[200],
          ...theme.applyStyles('dark', {
            stroke: (theme.vars || theme).palette.grey[800],
          }),
        },
        ...theme.applyStyles('dark', {
          color: '#308fe8',
        }),
      })}
      size={40}
      thickness={4}
      aria-label="Loading…"
      {...props}
    />
  );
}

// From https://github.com/mui/material-ui/issues/9496#issuecomment-959408221
function GradientCircularProgress() {
  return (
    <React.Fragment>
      <svg width={0} height={0}>
        <defs>
          <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e01cd5" />
            <stop offset="100%" stopColor="#1CB5E0" />
          </linearGradient>
        </defs>
      </svg>
      <CircularProgress
        aria-label="Loading…"
        sx={{ 'svg circle': { stroke: 'url(#my_gradient)' } }}
      />
    </React.Fragment>
  );
}
export default function CustomizedProgressBars() {
  return (
    <Stack spacing={2} sx={{ flexGrow: 1 }}>
      <FacebookCircularProgress />
      <GradientCircularProgress />
      <br />
      <BorderLinearProgress
        variant="determinate"
        value={50}
        aria-label="Export data"
      />
    </Stack>
  );
}
```
:::

## 表示を遅らせる（Delaying appearance）

応答時間については、知っておくべき[3つの重要な限界](https://www.nngroup.com/articles/response-times-3-important-limits/)があります。`ButtonBase`コンポーネントのリップルの効果によって、利用者はUIがすぐに反応していると感じられます。通常、0.1秒より長く1.0秒より短い遅れの間は、特別なフィードバックは要りません。1.0秒を過ぎたら、ローダーを表示して、利用者の考えの流れが途切れないようにできます。

デモ「DelayingAppearance」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#delaying-appearance)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"></div><span class="x0" role="button" style="text-align: center;">Loading</span><div class="x2"></div><span class="x0" role="button" style="text-align: center;">Simulate a load</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);margin:calc(2 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;flex-direction:column;align-items:center}.x2{height:40px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details DelayingAppearance.tsx（コード、76行）
```tsx:DelayingAppearance.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

export default function DelayingAppearance() {
  const [loading, setLoading] = React.useState(false);
  const [query, setQuery] = React.useState('idle');
  const timerRef = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(
    () => () => {
      clearTimeout(timerRef.current);
    },
    [],
  );

  const handleClickLoading = () => {
    setLoading((prevLoading) => !prevLoading);
  };

  const handleClickQuery = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (query !== 'idle') {
      setQuery('idle');
      return;
    }

    setQuery('progress');
    timerRef.current = setTimeout(() => {
      setQuery('success');
    }, 2000);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ height: 40 }}>
        <Fade
          in={loading}
          style={{
            transitionDelay: loading ? '800ms' : '0ms',
          }}
          unmountOnExit
        >
          <CircularProgress aria-label="Loading…" />
        </Fade>
      </Box>
      <Button onClick={handleClickLoading} sx={{ m: 2 }}>
        {loading ? 'Stop loading' : 'Loading'}
      </Button>
      <Box sx={{ height: 40 }}>
        {query === 'success' ? (
          <Typography>Success!</Typography>
        ) : (
          <Fade
            in={query === 'progress'}
            style={{
              transitionDelay: query === 'progress' ? '800ms' : '0ms',
            }}
            unmountOnExit
          >
            <CircularProgress aria-label="Loading…" />
          </Fade>
        )}
      </Box>
      <Button onClick={handleClickQuery} sx={{ m: 2 }}>
        {query !== 'idle' ? 'Reset' : 'Simulate a load'}
      </Button>
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

進行状況のバーには、アクセシブルな名前を必ず付けてください。目に見えるテキストのラベルの`id`を指す`aria-labelledby`を設定するか、`aria-label`属性を使います。

## 制約（Limitations）

### CPUの高い負荷（High CPU load）

負荷が重いと、線の破線のアニメーションが止まったり、`CircularProgress`の輪の太さがばらばらに見えたりすることがあります。レンダーのメインスレッドを止めないように、処理の重い操作はWeb Workerの中で行うか、まとめて行ってください。

[動画を公式サイトで見る](https://mui.com/static/material-ui/react-components/progress-heavy-load.mp4)

それができないときは、`disableShrink` propを使って問題を和らげられます。[このissue](https://github.com/mui/material-ui/issues/10327)を見てください。

デモ「CircularUnderLoad」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#high-cpu-load)）

```html-embed
<div class="mui-demo"><span class="x0" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x1" viewBox="22 22 44 44"><circle class="x2" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.x1{display:block}.x2{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"></span><span class="x2" style="width: 40px; height: 40px;"></span><span class="x3" style="width: 210px; height: 60px;"></span><span class="x4" style="width: 210px; height: 60px;"></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column}.x1,.x2,.x3,.x4{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em}.x1{margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite;font-size:1rem}.x2{border-radius:50%;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.x3{animation:animation-c7515d 2s ease-in-out 0.5s infinite}.x4{border-radius:var(--mui-shape-borderRadius);animation:animation-c7515d 2s ease-in-out 0.5s infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x1:empty:before{content:"\00a0"}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"></span><span class="x2"></span><span class="x3"></span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0,0,0,0.04);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255,255,255,0.08);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x3,.x1,.x2{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px}.x1{animation:animation-c7515d 2s ease-in-out 0.5s infinite}.x2{position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white,black)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1:empty:before{content:"\00a0"}.x2:empty:before{content:"\00a0"}.x2::after{background:linear-gradient(
                90deg,transparent,var(--mui-palette-action-hover),transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.x2::after{animation:animation-wiooy9 2s linear 0.5s infinite}.x3:empty:before{content:"\00a0"}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}@keyframes animation-wiooy9{0%{transform:translateX(-100%)}50%{transform:translateX(100%)}100%{transform:translateX(100%)}}</style>
```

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
