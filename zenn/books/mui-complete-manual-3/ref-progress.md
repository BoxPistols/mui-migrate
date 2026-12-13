---
title: "部品：Progress・Skeleton（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)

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
