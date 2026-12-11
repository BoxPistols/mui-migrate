---
title: "部品：Progress・Skeleton（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)
- [Skeleton](https://mui.com/material-ui/react-skeleton/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

![デモ「CircularIndeterminate」の画面](/images/mui-complete-manual/components/progress/CircularIndeterminate.png =700x)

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

![デモ「CircularColor」の画面](/images/mui-complete-manual/components/progress/CircularColor.png =700x)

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

![デモ「CircularSize」の画面](/images/mui-complete-manual/components/progress/CircularSize.png =700x)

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

![デモ「CircularDeterminate」の画面](/images/mui-complete-manual/components/progress/CircularDeterminate.png =700x)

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

![デモ「CircularCustomScale」の画面](/images/mui-complete-manual/components/progress/CircularCustomScale.png =700x)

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

![デモ「CircularEnableTrack」の画面](/images/mui-complete-manual/components/progress/CircularEnableTrack.png =700x)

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

![デモ「CircularIntegration」の画面](/images/mui-complete-manual/components/progress/CircularIntegration.png =700x)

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

![デモ「CircularWithValueLabel」の画面](/images/mui-complete-manual/components/progress/CircularWithValueLabel.png =700x)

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

![デモ「LinearIndeterminate」の画面](/images/mui-complete-manual/components/progress/LinearIndeterminate.png =700x)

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

![デモ「LinearQuery」の画面](/images/mui-complete-manual/components/progress/LinearQuery.png =700x)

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

![デモ「LinearColor」の画面](/images/mui-complete-manual/components/progress/LinearColor.png =700x)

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

### 棒状の確定（Linear determinate）

読み込みのバーに進み具合を示すには、`variant` propに`determinate`の値を使い、`value` propと組み合わせます。

デモ「LinearDeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-determinate)）

![デモ「LinearDeterminate」の画面](/images/mui-complete-manual/components/progress/LinearDeterminate.png =700x)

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

![デモ「LinearBuffer」の画面](/images/mui-complete-manual/components/progress/LinearBuffer.png =700x)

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

![デモ「LinearWithValueLabel」の画面](/images/mui-complete-manual/components/progress/LinearWithValueLabel.png =700x)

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

![デモ「LinearWithAriaValueText」の画面](/images/mui-complete-manual/components/progress/LinearWithAriaValueText.png =700x)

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

![デモ「CustomizedProgressBars」の画面](/images/mui-complete-manual/components/progress/CustomizedProgressBars.png =700x)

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

![デモ「DelayingAppearance」の画面](/images/mui-complete-manual/components/progress/DelayingAppearance.png =700x)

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
