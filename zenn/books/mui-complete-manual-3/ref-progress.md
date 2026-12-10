---
title: "部品：Progress・Skeleton（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 進行状況の表示（Progress）

進行状況のインジケーターは、スピナーとも呼ばれ、長さのわからない待ち時間を表したり、処理の長さを示したりします。

進行状況のインジケーターは、アプリの読み込み、フォームの送信、更新の保存のような、進んでいる処理の状態を利用者に知らせます。

- 「確定（Determinate）」のインジケーターは、操作にどれだけ時間がかかるかを示します。
- 「不確定（Indeterminate）」のインジケーターは、長さのわからない待ち時間を目に見える形にします。

これらのコンポーネントのアニメーションは、JavaScriptが読み込まれる前でも動くように、できるだけCSSで作られています。

:::message
【この本の注釈】このページの要点
- 円形のCircularProgressと、棒状のLinearProgressの2つがあり、どちらも既定では不確定の表示です
- 進み具合を示すには`variant="determinate"`と`value`を使い、範囲は`min`と`max`で変えられます
- LinearProgressには、向きが逆の`query`と、読み込み済みの量も示す`buffer`のバリアントがあります
- 遅れが1秒を超えたときだけ表示すると、利用者の考えの流れを妨げにくくなります
- アクセシブルな名前を`aria-labelledby`か`aria-label`で付けます
:::

## 円形（Circular）

### 円形の不確定（Circular indeterminate）

CircularProgressの既定の形は、不確定のスピナーをレンダーします。

デモ「CircularIndeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-indeterminate)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex}.x1{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.x2{display:block}.x3{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress aria-label="Loading…" />
```

:::details CircularIndeterminate.tsx（コードの全体、10行）
```tsx:CircularIndeterminate.tsx
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

export default function CircularIndeterminate() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CircularProgress aria-label="Loading…" />
    </Box>
  );
}
```
:::

### 円形の色（Circular color）

デモ「CircularColor」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-color)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="x4" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="x5" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-success-main:#2e7d32;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-success-main:#66bb6a;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row;color:var(--mui-palette-grey-500)}.x5,.x1,.x4{display:inline-block;animation:animation-61bdi0 1.4s linear infinite}.x1{color:var(--mui-palette-secondary-main)}.x4{color:var(--mui-palette-success-main)}.x2{display:block}.x3{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress color="secondary" aria-label="Loading…" />
<CircularProgress color="success" aria-label="Loading…" />
<CircularProgress color="inherit" aria-label="Loading…" />
```

:::details CircularColor.tsx（コードの全体、12行）
```tsx:CircularColor.tsx
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularColor() {
  return (
    <Stack sx={{ color: 'grey.500' }} spacing={2} direction="row">
      <CircularProgress color="secondary" aria-label="Loading…" />
      <CircularProgress color="success" aria-label="Loading…" />
      <CircularProgress color="inherit" aria-label="Loading…" />
    </Stack>
  );
}
```
:::

### 円形の大きさ（Circular size）

デモ「CircularSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-size)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-label="Loading…" style="width: 30px; height: 30px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="x1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="x1" role="progressbar" aria-label="Loading…" style="width: 3rem; height: 3rem;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row;align-items:center}.x1{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.x2{display:block}.x3{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress size="30px" aria-label="Loading…" />
<CircularProgress size={40} aria-label="Loading…" />
<CircularProgress size="3rem" aria-label="Loading…" />
```

:::details CircularSize.tsx（コードの全体、12行）
```tsx:CircularSize.tsx
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularSize() {
  return (
    <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
      <CircularProgress size="30px" aria-label="Loading…" />
      <CircularProgress size={40} aria-label="Loading…" />
      <CircularProgress size="3rem" aria-label="Loading…" />
    </Stack>
  );
}
```
:::

### 円形の確定（Circular determinate）

操作の読み込みの進み具合を示すには、`variant` propに`determinate`の値を使います。実際の進み具合を示すには、`value` propを使います。

デモ「CircularDeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-determinate)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 95.19px;"></circle></svg></span><span class="x1" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 63.46px;"></circle></svg></span><span class="x1" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 31.73px;"></circle></svg></span><span class="x1" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 0px;"></circle></svg></span><span class="x1" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 126.92px;"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1{display:inline-block;color:var(--mui-palette-primary-main)}.x2{display:block}.x3{stroke:currentColor}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<CircularProgress variant="determinate" value={25} aria-label="Export data" />
<CircularProgress variant="determinate" value={50} aria-label="Export data" />
<CircularProgress variant="determinate" value={75} aria-label="Export data" />
<CircularProgress variant="determinate" value={100} aria-label="Export data" />
<CircularProgress
  variant="determinate"
  value={progress}
  aria-label="Export data"
/>
```

:::details CircularDeterminate.tsx（コードの全体、31行）
```tsx:CircularDeterminate.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularDeterminate() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Stack spacing={2} direction="row">
      <CircularProgress variant="determinate" value={25} aria-label="Export data" />
      <CircularProgress variant="determinate" value={50} aria-label="Export data" />
      <CircularProgress variant="determinate" value={75} aria-label="Export data" />
      <CircularProgress variant="determinate" value={100} aria-label="Export data" />
      <CircularProgress
        variant="determinate"
        value={progress}
        aria-label="Export data"
      />
    </Stack>
  );
}
```
:::

### 円形の目盛りのカスタマイズ（Circular custom scale）

既定では、進み具合の値は0〜100の範囲だと想定されています。この範囲は、`min`と`max`のpropsでカスタマイズできます。

デモ「CircularCustomScale」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-custom-scale)）

```html-embed
<div class="mui-demo"><span class="x0" role="progressbar" aria-valuenow="10" aria-valuemin="10" aria-valuemax="20" aria-label="Loading" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x1" viewBox="22 22 44 44"><circle class="x2" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 126.92px;"></circle></svg></span></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:inline-block;color:var(--mui-palette-primary-main)}.x1{display:block}.x2{stroke:currentColor}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<CircularProgress
  variant="determinate"
  min={10}
  max={20}
  value={progress}
  aria-label="Loading"
/>
```

:::details CircularCustomScale.tsx（コードの全体、26行）
```tsx:CircularCustomScale.tsx
import * as React from 'react';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularCustomScale() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 20 ? 10 : prevProgress + 2));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <CircularProgress
      variant="determinate"
      min={10}
      max={20}
      value={progress}
      aria-label="Loading"
    />
  );
}
```
:::

### 円形のトラック（Circular track）

円形のトラックを常に表示するには、`enableTrackSlot` propを渡します。

デモ「CircularEnableTrack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-track)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-label="Loading…" style="width: 30px; height: 30px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="x4" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="x1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="x4" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="x1" role="progressbar" aria-label="Loading…" style="width: 3rem; height: 3rem;"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="x4" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="x5" role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="x6" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 38.076px;"></circle></svg></span><span class="x7" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Upload photos" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="x6" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 126.92px;"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-activatedOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-activatedOpacity:0.24;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x5,.x7{display:inline-block}.x1{animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.x5{color:var(--mui-palette-primary-main)}.x7{color:var(--mui-palette-secondary-main)}.x2{display:block}.x6,.x3,.x4{stroke:currentColor}.x3{opacity:var(--mui-palette-action-activatedOpacity)}.x4{stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress enableTrackSlot size="30px" aria-label="Loading…" />
<CircularProgress enableTrackSlot size={40} aria-label="Loading…" />
<CircularProgress enableTrackSlot size="3rem" aria-label="Loading…" />
<CircularProgress
  enableTrackSlot
  variant="determinate"
  value={70}
  aria-label="Export data"
/>
<CircularProgress
  enableTrackSlot
  variant="determinate"
  color="secondary"
  value={progress}
  aria-label="Upload photos"
/>
```

:::details CircularEnableTrack.tsx（コードの全体、38行）
```tsx:CircularEnableTrack.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularEnableTrack() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Stack spacing={2} direction="row">
      <CircularProgress enableTrackSlot size="30px" aria-label="Loading…" />
      <CircularProgress enableTrackSlot size={40} aria-label="Loading…" />
      <CircularProgress enableTrackSlot size="3rem" aria-label="Loading…" />
      <CircularProgress
        enableTrackSlot
        variant="determinate"
        value={70}
        aria-label="Export data"
      />
      <CircularProgress
        enableTrackSlot
        variant="determinate"
        color="secondary"
        value={progress}
        aria-label="Upload photos"
      />
    </Stack>
  );
}
```
:::

### 操作との組み合わせ（Interactive integration）

次の例は、CircularProgressをButtonとFABのコンポーネントに組み込み、利用者の操作で始まる読み込みの状態を作る方法を示します。

デモ「CircularIntegration」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#interactive-integration)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><span class="x3" aria-label="save" role="button" style="text-align: center;"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span></div><div class="x2"><span class="x0" role="button" style="text-align: center;">Accept terms</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;align-items:center}.x2{margin:var(--mui-spacing);position:relative}.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details CircularIntegration.tsx（コード、92行）
```tsx:CircularIntegration.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { green } from '@mui/material/colors';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import CheckIcon from '@mui/icons-material/Check';
import SaveIcon from '@mui/icons-material/Save';

export default function CircularIntegration() {
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  const buttonSx = {
    ...(success && {
      bgcolor: green[500],
      '&:hover': {
        bgcolor: green[700],
      },
    }),
  };

  React.useEffect(() => {
    return () => {
      clearTimeout(timer.current);
    };
  }, []);

  const handleButtonClick = () => {
    if (!loading) {
      setSuccess(false);
      setLoading(true);
      timer.current = setTimeout(() => {
        setSuccess(true);
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Box sx={{ m: 1, position: 'relative' }}>
        <Fab
          aria-label="save"
          color="primary"
          sx={buttonSx}
          onClick={handleButtonClick}
        >
          {success ? <CheckIcon /> : <SaveIcon />}
        </Fab>
        {loading && (
          <CircularProgress
            aria-label="Loading…"
            size={68}
            sx={{
              color: green[500],
              position: 'absolute',
              top: -6,
              left: -6,
              zIndex: 1,
            }}
          />
        )}
      </Box>
      <Box sx={{ m: 1, position: 'relative' }}>
        <Button
          variant="contained"
          sx={buttonSx}
          disabled={loading}
          onClick={handleButtonClick}
        >
          Accept terms
        </Button>
        {loading && (
          <CircularProgress
            aria-label="Loading…"
            size={24}
            sx={{
              color: green[500],
              position: 'absolute',
              top: '50%',
              left: '50%',
              marginTop: '-12px',
              marginLeft: '-12px',
            }}
          />
        )}
      </Box>
    </Box>
  );
}
```
:::

### ラベル付きの円形（Circular with label）

この例は、進み具合の値を目に見える形でCircularProgressコンポーネントに組み込む方法を示します。

デモ「CircularWithValueLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-with-label)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100" aria-label="Upload photos" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x2" viewBox="22 22 44 44"><circle class="x3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 114.228px;"></circle></svg></span><div class="x4"><div class="x5">10%</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{position:relative;display:inline-flex}.x1{display:inline-block;color:var(--mui-palette-primary-main)}.x2{display:block}.x3{stroke:currentColor}.x4{top:0;left:0;bottom:0;right:0;position:absolute;display:flex;align-items:center;justify-content:center}.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-text-secondary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<CircularProgressWithLabel value={progress} />
```

:::details CircularWithValueLabel.tsx（コードの全体、52行）
```tsx:CircularWithValueLabel.tsx
import * as React from 'react';
import type { CircularProgressProps } from '@mui/material/CircularProgress';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function CircularProgressWithLabel(
  props: CircularProgressProps & { value: number },
) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        aria-label="Upload photos"
        {...props}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="caption"
          component="div"
          sx={{ color: 'text.secondary' }}
        >{`${Math.round(props.value)}%`}</Typography>
      </Box>
    </Box>
  );
}

export default function CircularWithValueLabel() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return <CircularProgressWithLabel value={progress} />;
}
```
:::

## 棒状（Linear）

### 棒状の不確定（Linear indeterminate）

LinearProgressは、既定で不確定の進行状況のバーを表示します。

デモ「LinearIndeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-indeterminate)）

```html-embed
<div class="mui-demo"><div class="x1"><span class="x2" role="progressbar" aria-label="Loading…"><span class="x3"></span><span class="x0"></span></span></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);color-scheme:dark}.x0{--LinearProgressBar2-barColor:var(--mui-palette-primary-main);position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x3{width:100%}.x3{position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65,0.815,0.735,0.395) infinite}.x2{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@keyframes animation-ozg7p2{0%{left:-35%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}@keyframes animation-19gglwu{0%{left:-200%;right:100%}60%{left:107%;right:-8%}100%{left:107%;right:-8%}}</style>
```

```tsx
<LinearProgress aria-label="Loading…" />
```

:::details LinearIndeterminate.tsx（コードの全体、10行）
```tsx:LinearIndeterminate.tsx
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearIndeterminate() {
  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress aria-label="Loading…" />
    </Box>
  );
}
```
:::

### 棒状のクエリ（Linear query）

不確定のアニメーションの向きを逆にするには、`variant` propに`query`の値を使います。

デモ「LinearQuery」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-query)）

```html-embed
<div class="mui-demo"><div class="x1"><span class="x2" role="progressbar" aria-label="Loading…"><span class="x3"></span><span class="x0"></span></span></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);color-scheme:dark}.x0{--LinearProgressBar2-barColor:var(--mui-palette-primary-main);position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x3{width:100%}.x3{position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65,0.815,0.735,0.395) infinite}.x2{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);transform:rotate(180deg)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@keyframes animation-ozg7p2{0%{left:-35%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}@keyframes animation-19gglwu{0%{left:-200%;right:100%}60%{left:107%;right:-8%}100%{left:107%;right:-8%}}</style>
```

```tsx
<LinearProgress aria-label="Loading…" variant="query" />
```

:::details LinearQuery.tsx（コードの全体、10行）
```tsx:LinearQuery.tsx
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearQuery() {
  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress aria-label="Loading…" variant="query" />
    </Box>
  );
}
```
:::

### 棒状の色（Linear color）

デモ「LinearColor」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-color)）

```html-embed
<div class="mui-demo"><div class="x2"><span class="x3" role="progressbar" aria-label="Loading…"><span class="x4"></span><span class="x0"></span></span><span class="x5" role="progressbar" aria-label="Loading…"><span class="x6"></span><span class="x1"></span></span><span class="x7" role="progressbar" aria-label="Loading…"><span class="x8"></span><span class="x9"></span></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-success-main:#2e7d32;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-secondaryBg:rgb(217,172,224);--mui-palette-LinearProgress-successBg:rgb(175,205,177);color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-success-main:#66bb6a;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-secondaryBg:rgb(103,73,108);--mui-palette-LinearProgress-successBg:rgb(51,93,53);color-scheme:dark}.x0{--LinearProgressBar2-barColor:var(--mui-palette-secondary-main);position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.x1{--LinearProgressBar2-barColor:var(--mui-palette-success-main);position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;width:100%;color:var(--mui-palette-grey-500)}.x7,.x3,.x5{position:relative;overflow:hidden;display:block;height:4px;z-index:0}.x3{background-color:var(--mui-palette-LinearProgress-secondaryBg)}.x5{background-color:var(--mui-palette-LinearProgress-successBg)}.x4,.x6,.x8,.x9{width:100%;position:absolute;left:0;bottom:0;top:0;transform-origin:left}.x4{background-color:var(--mui-palette-secondary-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65,0.815,0.735,0.395) infinite}.x6{background-color:var(--mui-palette-success-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65,0.815,0.735,0.395) infinite}.x8,.x9{background-color:currentColor}.x8{width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65,0.815,0.735,0.395) infinite}.x9{opacity:0.3;width:auto;animation:animation-19gglwu 2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x7::before{content:"";position:absolute;left:0;top:0;right:0;bottom:0;background-color:currentColor;opacity:0.3}@keyframes animation-ozg7p2{0%{left:-35%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}@keyframes animation-19gglwu{0%{left:-200%;right:100%}60%{left:107%;right:-8%}100%{left:107%;right:-8%}}</style>
```

```tsx
<LinearProgress color="secondary" aria-label="Loading…" />
<LinearProgress color="success" aria-label="Loading…" />
<LinearProgress color="inherit" aria-label="Loading…" />
```

:::details LinearColor.tsx（コードの全体、12行）
```tsx:LinearColor.tsx
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearColor() {
  return (
    <Stack sx={{ width: '100%', color: 'grey.500' }} spacing={2}>
      <LinearProgress color="secondary" aria-label="Loading…" />
      <LinearProgress color="success" aria-label="Loading…" />
      <LinearProgress color="inherit" aria-label="Loading…" />
    </Stack>
  );
}
```
:::
