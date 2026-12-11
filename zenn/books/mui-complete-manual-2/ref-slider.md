---
title: "部品：Slider・Rating（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Slider](https://mui.com/material-ui/react-slider/)
- [Rating](https://mui.com/material-ui/react-rating/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スライダー（Slider）

スライダーは、値の範囲の中から利用者が選べるようにします。

スライダーは、バーに沿って値の範囲を示し、利用者はその中から1つの値を選べます。音量や明るさのような設定の調整や、画像へのフィルターの適用に向いています。

:::message
【この本の注釈】このページの要点
- 連続した値は`Slider`をそのまま使い、決まった刻みの値は`step`と`marks`で作ります
- `value`に配列を渡すと、範囲の始まりと終わりを選ぶスライダーになります
- 縦向きは`orientation="vertical"`、トラックの表示は`track`で切り替えます
- `scale`で、表示する値を別の尺度に変えられます
- つまみごとに、`aria-label`などのラベルと、値を表す文を用意します
:::

## 連続スライダー（Continuous sliders）

連続スライダーでは、主観的な範囲の中から値を選べます。

デモ「ContinuousSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#continuous-sliders)）

![デモ「ContinuousSlider」の画面](/images/mui-complete-manual/components/slider/ContinuousSlider.png =700x)

```tsx
<Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
  <VolumeDown />
  <Slider aria-label="Volume" value={value} onChange={handleChange} />
  <VolumeUp />
</Stack>
<Slider disabled defaultValue={30} aria-label="Disabled slider" />
```

:::details ContinuousSlider.tsx（コードの全体、25行）
```tsx:ContinuousSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import VolumeDown from '@mui/icons-material/VolumeDown';
import VolumeUp from '@mui/icons-material/VolumeUp';

export default function ContinuousSlider() {
  const [value, setValue] = React.useState<number>(30);

  const handleChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 200 }}>
      <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
        <VolumeDown />
        <Slider aria-label="Volume" value={value} onChange={handleChange} />
        <VolumeUp />
      </Stack>
      <Slider disabled defaultValue={30} aria-label="Disabled slider" />
    </Box>
  );
}
```
:::

## 大きさ（Sizes）

小さいスライダーには、`size="small"`のpropを使います。

デモ「SliderSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#sizes)）

![デモ「SliderSizes」の画面](/images/mui-complete-manual/components/slider/SliderSizes.png =700x)

```tsx
<Slider
  size="small"
  defaultValue={70}
  aria-label="Small"
  valueLabelDisplay="auto"
/>
<Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
```

:::details SliderSizes.tsx（コードの全体、16行）
```tsx:SliderSizes.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

export default function SliderSizes() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        size="small"
        defaultValue={70}
        aria-label="Small"
        valueLabelDisplay="auto"
      />
      <Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
    </Box>
  );
}
```
:::

## 離散スライダー（Discrete sliders）

離散スライダーは、値の表示を手がかりにして、決まった値に合わせられます。`marks={true}`で、刻みごとに目盛りを作れます。

デモ「DiscreteSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#discrete-sliders)）

![デモ「DiscreteSlider」の画面](/images/mui-complete-manual/components/slider/DiscreteSlider.png =700x)

```tsx
<Slider
  aria-label="Temperature"
  defaultValue={30}
  getAriaValueText={valuetext}
  valueLabelDisplay="auto"
  shiftStep={30}
  step={10}
  marks
  min={10}
  max={110}
/>
<Slider defaultValue={30} step={10} marks min={10} max={110} disabled />
```

:::details DiscreteSlider.tsx（コードの全体、25行）
```tsx:DiscreteSlider.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSlider() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Temperature"
        defaultValue={30}
        getAriaValueText={valuetext}
        valueLabelDisplay="auto"
        shiftStep={30}
        step={10}
        marks
        min={10}
        max={110}
      />
      <Slider defaultValue={30} step={10} marks min={10} max={110} disabled />
    </Box>
  );
}
```
:::

### 小さな刻み（Small steps）

既定の刻みの幅を変えられます。そのときは、`shiftStep`のprop（Page Up/DownやShift＋上下の矢印キーで動かすときの刻みの幅）を、`step`で割り切れる値にしてください。

デモ「DiscreteSliderSteps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#small-steps)）

![デモ「DiscreteSliderSteps」の画面](/images/mui-complete-manual/components/slider/DiscreteSliderSteps.png =700x)

```tsx
<Slider
  aria-label="Small steps"
  defaultValue={0.00000005}
  getAriaValueText={valuetext}
  step={0.00000001}
  marks
  min={-0.00000005}
  max={0.0000001}
  valueLabelDisplay="auto"
/>
```

:::details DiscreteSliderSteps.tsx（コードの全体、23行）
```tsx:DiscreteSliderSteps.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderSteps() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Small steps"
        defaultValue={0.00000005}
        getAriaValueText={valuetext}
        step={0.00000001}
        marks
        min={-0.00000005}
        max={0.0000001}
        valueLabelDisplay="auto"
      />
    </Box>
  );
}
```
:::

### 目盛りを指定する（Custom marks）

`marks`のpropに、項目の詳しい配列を渡すと、目盛りを自由に決められます。

デモ「DiscreteSliderMarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#custom-marks)）

![デモ「DiscreteSliderMarks」の画面](/images/mui-complete-manual/components/slider/DiscreteSliderMarks.png =700x)

```tsx
<Slider
  aria-label="Custom marks"
  defaultValue={20}
  getAriaValueText={valuetext}
  step={10}
  valueLabelDisplay="auto"
  marks={marks}
/>
```

:::details DiscreteSliderMarks.tsx（コードの全体、40行）
```tsx:DiscreteSliderMarks.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderMarks() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Custom marks"
        defaultValue={20}
        getAriaValueText={valuetext}
        step={10}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Box>
  );
}
```
:::

### 選べる値を限る（Restricted values）

`step={null}`にすると、選べる値を`marks`のpropで渡した値だけに限れます。

デモ「DiscreteSliderValues」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#restricted-values)）

![デモ「DiscreteSliderValues」の画面](/images/mui-complete-manual/components/slider/DiscreteSliderValues.png =700x)

```tsx
<Slider
  aria-label="Restricted values"
  defaultValue={20}
  getAriaValueText={valuetext}
  step={null}
  valueLabelDisplay="auto"
  marks={marks}
/>
```

:::details DiscreteSliderValues.tsx（コードの全体、40行）
```tsx:DiscreteSliderValues.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderValues() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Restricted values"
        defaultValue={20}
        getAriaValueText={valuetext}
        step={null}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Box>
  );
}
```
:::

### ラベルを常に表示する（Label always visible）

`valueLabelDisplay="on"`で、つまみのラベルを常に表示できます。

デモ「DiscreteSliderLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#label-always-visible)）

![デモ「DiscreteSliderLabel」の画面](/images/mui-complete-manual/components/slider/DiscreteSliderLabel.png =700x)

```tsx
<Slider
  aria-label="Always visible"
  defaultValue={80}
  getAriaValueText={valuetext}
  step={10}
  marks={marks}
  valueLabelDisplay="on"
/>
```

:::details DiscreteSliderLabel.tsx（コードの全体、40行）
```tsx:DiscreteSliderLabel.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderLabel() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Always visible"
        defaultValue={80}
        getAriaValueText={valuetext}
        step={10}
        marks={marks}
        valueLabelDisplay="on"
      />
    </Box>
  );
}
```
:::

## 範囲スライダー（Range slider）

`value`のpropに値の配列を渡すと、スライダーで範囲の始まりと終わりを決められます。

デモ「RangeSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#range-slider)）

![デモ「RangeSlider」の画面](/images/mui-complete-manual/components/slider/RangeSlider.png =700x)

```tsx
<Slider
  getAriaLabel={() => 'Temperature range'}
  value={value}
  onChange={handleChange}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
/>
```

:::details RangeSlider.tsx（コードの全体、27行）
```tsx:RangeSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function RangeSlider() {
  const [value, setValue] = React.useState<number[]>([20, 37]);

  const handleChange = (event: Event, newValue: number[]) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 300 }}>
      <Slider
        getAriaLabel={() => 'Temperature range'}
        value={value}
        onChange={handleChange}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
      />
    </Box>
  );
}
```
:::

### 最小の間隔（Minimum distance）

`onChange`のイベントハンドラーで、値と値の最小の間隔を守らせられます。既定では、あるつまみをドラッグしている間にポインターが別のつまみに重なると、操作しているつまみが重なったほうに入れ替わります。この動きは`disableSwap`のpropで止められます。最小の間隔に達したときに範囲ごとずらしたい場合は、`onChange`の`activeThumb`の引数を使えます。

デモ「MinimumDistanceSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#minimum-distance)）

![デモ「MinimumDistanceSlider」の画面](/images/mui-complete-manual/components/slider/MinimumDistanceSlider.png =700x)

```tsx
<Slider
  getAriaLabel={() => 'Minimum distance'}
  value={value1}
  onChange={handleChange1}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
  disableSwap
/>
<Slider
  getAriaLabel={() => 'Minimum distance shift'}
  value={value2}
  onChange={handleChange2}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
  disableSwap
/>
```

:::details MinimumDistanceSlider.tsx（コードの全体、58行）
```tsx:MinimumDistanceSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

const minDistance = 10;

export default function MinimumDistanceSlider() {
  const [value1, setValue1] = React.useState<number[]>([20, 37]);

  const handleChange1 = (event: Event, newValue: number[], activeThumb: number) => {
    if (activeThumb === 0) {
      setValue1([Math.min(newValue[0], value1[1] - minDistance), value1[1]]);
    } else {
      setValue1([value1[0], Math.max(newValue[1], value1[0] + minDistance)]);
    }
  };

  const [value2, setValue2] = React.useState<number[]>([20, 37]);

  const handleChange2 = (event: Event, newValue: number[], activeThumb: number) => {
    if (newValue[1] - newValue[0] < minDistance) {
      if (activeThumb === 0) {
        const clamped = Math.min(newValue[0], 100 - minDistance);
        setValue2([clamped, clamped + minDistance]);
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setValue2([clamped - minDistance, clamped]);
      }
    } else {
      setValue2(newValue);
    }
  };

  return (
    <Box sx={{ width: 300 }}>
      <Slider
        getAriaLabel={() => 'Minimum distance'}
        value={value1}
        onChange={handleChange1}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
        disableSwap
      />
      <Slider
        getAriaLabel={() => 'Minimum distance shift'}
        value={value2}
        onChange={handleChange2}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
        disableSwap
      />
    </Box>
  );
}
```
:::

## 入力欄つきのスライダー（Slider with input field）

この例では、入力欄で離散の値を設定できます。

デモ「InputSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#slider-with-input-field)）

![デモ「InputSlider」の画面](/images/mui-complete-manual/components/slider/InputSlider.png =700x)

:::details InputSlider.tsx（コード、67行）
```tsx:InputSlider.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';
import MuiInput from '@mui/material/Input';
import VolumeUp from '@mui/icons-material/VolumeUp';

const Input = styled(MuiInput)`
  width: 42px;
`;

export default function InputSlider() {
  const [value, setValue] = React.useState(30);

  const handleSliderChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const handleBlur = () => {
    if (value < 0) {
      setValue(0);
    } else if (value > 100) {
      setValue(100);
    }
  };

  return (
    <Box sx={{ width: 250 }}>
      <Typography id="input-slider" gutterBottom>
        Volume
      </Typography>
      <Grid container spacing={2} sx={{ alignItems: 'center' }}>
        <Grid>
          <VolumeUp />
        </Grid>
        <Grid size="grow">
          <Slider
            value={typeof value === 'number' ? value : 0}
            onChange={handleSliderChange}
            aria-labelledby="input-slider"
          />
        </Grid>
        <Grid>
          <Input
            value={value}
            size="small"
            onChange={handleInputChange}
            onBlur={handleBlur}
            inputProps={{
              step: 10,
              min: 0,
              max: 100,
              type: 'number',
              'aria-labelledby': 'input-slider',
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## 色（Color）

デモ「ColorSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#color)）

![デモ「ColorSlider」の画面](/images/mui-complete-manual/components/slider/ColorSlider.png =700x)

```tsx
<Slider
  aria-label="Temperature"
  defaultValue={30}
  getAriaValueText={valuetext}
  color="secondary"
/>
```

:::details ColorSlider.tsx（コードの全体、19行）
```tsx:ColorSlider.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function ColorSlider() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Temperature"
        defaultValue={30}
        getAriaValueText={valuetext}
        color="secondary"
      />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#customization)）

![デモ「CustomizedSlider」の画面](/images/mui-complete-manual/components/slider/CustomizedSlider.png =700x)

:::details CustomizedSlider.tsx（コード、192行）
```tsx:CustomizedSlider.tsx
import * as React from 'react';
import type { SliderValueLabelProps } from '@mui/material/Slider';
import Slider, { SliderThumb } from '@mui/material/Slider';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';

function ValueLabelComponent(props: SliderValueLabelProps) {
  const { children, value } = props;

  return (
    <Tooltip enterTouchDelay={0} placement="top" title={value}>
      {children}
    </Tooltip>
  );
}

const iOSBoxShadow =
  '0 3px 1px rgba(0,0,0,0.1),0 4px 8px rgba(0,0,0,0.13),0 0 0 1px rgba(0,0,0,0.02)';

const IOSSlider = styled(Slider)(({ theme }) => ({
  color: '#007bff',
  height: 5,
  padding: '15px 0',
  '& .MuiSlider-thumb': {
    height: 20,
    width: 20,
    backgroundColor: '#fff',
    boxShadow: '0 0 2px 0px rgba(0, 0, 0, 0.1)',
    '&:focus, &:hover, &.Mui-active': {
      boxShadow: '0px 0px 3px 1px rgba(0, 0, 0, 0.1)',
      // Reset on touch devices, it doesn't add specificity
      '@media (hover: none)': {
        boxShadow: iOSBoxShadow,
      },
    },
    '&:before': {
      boxShadow:
        '0px 0px 1px 0px rgba(0,0,0,0.2), 0px 0px 0px 0px rgba(0,0,0,0.14), 0px 0px 1px 0px rgba(0,0,0,0.12)',
    },
  },
  '& .MuiSlider-valueLabel': {
    fontSize: 12,
    fontWeight: 'normal',
    top: -6,
    backgroundColor: 'unset',
    color: theme.palette.text.primary,
    '&::before': {
      display: 'none',
    },
    '& *': {
      background: 'transparent',
      color: '#000',
      ...theme.applyStyles('dark', {
        color: '#fff',
      }),
    },
  },
  '& .MuiSlider-track': {
    border: 'none',
    height: 5,
  },
  '& .MuiSlider-rail': {
    opacity: 0.5,
    boxShadow: 'inset 0px 0px 4px -2px #000',
    backgroundColor: '#d0d0d0',
  },
  ...theme.applyStyles('dark', {
    color: '#0a84ff',
  }),
}));

const PrettoSlider = styled(Slider)({
  color: '#52af77',
  height: 8,
  '& .MuiSlider-track': {
    border: 'none',
  },
  '& .MuiSlider-thumb': {
    height: 24,
    width: 24,
    backgroundColor: '#fff',
    border: '2px solid currentColor',
    '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
      boxShadow: 'inherit',
    },
    '&::before': {
      display: 'none',
    },
  },
  '& .MuiSlider-valueLabel': {
    lineHeight: 1.2,
    fontSize: 12,
    background: 'unset',
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: '50% 50% 50% 0',
    backgroundColor: '#52af77',
    transformOrigin: 'bottom left',
    transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
    '&::before': { display: 'none' },
    '&.MuiSlider-valueLabelOpen': {
      transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
    },
    '& > *': {
      transform: 'rotate(45deg)',
    },
  },
});

const AirbnbSlider = styled(Slider)(({ theme }) => ({
  color: '#3a8589',
  height: 3,
  padding: '13px 0',
  '& .MuiSlider-thumb': {
    height: 27,
    width: 27,
    backgroundColor: '#fff',
    border: '1px solid currentColor',
    '&:hover': {
      boxShadow: '0 0 0 8px rgba(58, 133, 137, 0.16)',
    },
    '& .airbnb-bar': {
      height: 9,
      width: 1,
      backgroundColor: 'currentColor',
      marginLeft: 1,
      marginRight: 1,
    },
  },
  '& .MuiSlider-track': {
    height: 3,
  },
  '& .MuiSlider-rail': {
    color: '#d8d8d8',
    opacity: 1,
    height: 3,
    ...theme.applyStyles('dark', {
      color: '#bfbfbf',
      opacity: undefined,
    }),
  },
}));

interface AirbnbThumbComponentProps extends React.HTMLAttributes<unknown> {}

function AirbnbThumbComponent(props: AirbnbThumbComponentProps) {
  const { children, ...other } = props;
  return (
    <SliderThumb {...other}>
      {children}
      <span className="airbnb-bar" />
      <span className="airbnb-bar" />
      <span className="airbnb-bar" />
    </SliderThumb>
  );
}

export default function CustomizedSlider() {
  return (
    <Box sx={{ width: 320 }}>
      <Typography gutterBottom>iOS</Typography>
      <IOSSlider aria-label="ios slider" defaultValue={60} valueLabelDisplay="on" />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>pretto.fr</Typography>
      <PrettoSlider
        valueLabelDisplay="auto"
        aria-label="pretto slider"
        defaultValue={20}
      />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>Tooltip value label</Typography>
      <Slider
        valueLabelDisplay="auto"
        slots={{
          valueLabel: ValueLabelComponent,
        }}
        aria-label="custom thumb label"
        defaultValue={20}
      />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>Airbnb</Typography>
      <AirbnbSlider
        slots={{ thumb: AirbnbThumbComponent }}
        getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
        defaultValue={[20, 40]}
      />
    </Box>
  );
}
```
:::

### 音楽プレーヤー（Music player）

デモ「MusicPlayerSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#music-player)）

![デモ「MusicPlayerSlider」の画面](/images/mui-complete-manual/components/slider/MusicPlayerSlider.png =700x)

コードは241行あるので載せていません。[MusicPlayerSlider.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/slider/MusicPlayerSlider.tsx)

## 縦のスライダー（Vertical sliders）

`orientation`のpropを`"vertical"`にすると、縦のスライダーになります。つまみは、横ではなく縦の動きに合わせて動きます。

デモ「VerticalSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#vertical-sliders)）

![デモ「VerticalSlider」の画面](/images/mui-complete-manual/components/slider/VerticalSlider.png =700x)

:::details VerticalSlider.tsx（コード、54行）
```tsx:VerticalSlider.tsx
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';

export default function VerticalSlider() {
  return (
    <Stack sx={{ height: 300 }} spacing={1} direction="row">
      <Slider
        aria-label="Temperature"
        orientation="vertical"
        getAriaValueText={getAriaValueText}
        valueLabelDisplay="auto"
        defaultValue={30}
      />
      <Slider
        aria-label="Temperature"
        orientation="vertical"
        defaultValue={30}
        valueLabelDisplay="auto"
        disabled
      />
      <Slider
        getAriaLabel={() => 'Temperature'}
        orientation="vertical"
        getAriaValueText={getAriaValueText}
        defaultValue={[20, 37]}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Stack>
  );
}

function getAriaValueText(value: number) {
  return `${value}°C`;
}

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];
```
:::

:::message alert
バージョン124より前のChromeは、縦のスライダーの`aria-orientation`を正しく実装しておらず、アクセシビリティツリーで`'horizontal'`として公開します。（[Chromium issue #40736841](https://issues.chromium.org/issues/40736841)）

古いバージョンでは`-webkit-appearance: slider-vertical`のCSSプロパティでこれを直せます。ただし、新しいバージョンのChromeではコンソールに警告が出ます。

```css
.MuiSlider-thumb input {
  -webkit-appearance: slider-vertical;
}
```

:::

## 目盛りの配置（Marks placement）

最小値と最大値の目盛りを足して位置を変えると、スライダーをカスタマイズできます。

デモ「CustomMarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#marks-placement)）

![デモ「CustomMarks」の画面](/images/mui-complete-manual/components/slider/CustomMarks.png =700x)

:::details CustomMarks.tsx（コード、54行）
```tsx:CustomMarks.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';

const MAX = 100;
const MIN = 0;
const marks = [
  {
    value: MIN,
    label: '',
  },
  {
    value: MAX,
    label: '',
  },
];

export default function CustomMarks() {
  const [val, setVal] = React.useState<number>(MIN);
  const handleChange = (_: Event, newValue: number) => {
    setVal(newValue);
  };

  return (
    <Box sx={{ width: 250 }}>
      <Slider
        marks={marks}
        step={10}
        value={val}
        valueLabelDisplay="auto"
        min={MIN}
        max={MAX}
        onChange={handleChange}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography
          variant="body2"
          onClick={() => setVal(MIN)}
          sx={{ cursor: 'pointer' }}
        >
          {MIN} min
        </Typography>
        <Typography
          variant="body2"
          onClick={() => setVal(MAX)}
          sx={{ cursor: 'pointer' }}
        >
          {MAX} max
        </Typography>
      </Box>
    </Box>
  );
}
```
:::

## トラック（Track）

トラックは、利用者が選べる範囲を示します。

### トラックを消す（Removed track）

`track={false}`でトラックを表示しないようにできます。

デモ「TrackFalseSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#removed-track)）

![デモ「TrackFalseSlider」の画面](/images/mui-complete-manual/components/slider/TrackFalseSlider.png =700x)

:::details TrackFalseSlider.tsx（コード、64行）
```tsx:TrackFalseSlider.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const Separator = styled('div')(
  ({ theme }) => `
  height: ${theme.spacing(3)};
`,
);

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function TrackFalseSlider() {
  const id = React.useId();
  const rangeId = React.useId();
  return (
    <Box sx={{ width: 250 }}>
      <Typography id={`${id}-label`} gutterBottom>
        Removed track
      </Typography>
      <Slider
        track={false}
        aria-labelledby={`${id}-label`}
        getAriaValueText={valuetext}
        defaultValue={30}
        marks={marks}
      />
      <Separator />
      <Typography id={`${rangeId}-label`} gutterBottom>
        Removed track range slider
      </Typography>
      <Slider
        track={false}
        aria-labelledby={`${rangeId}-label`}
        getAriaValueText={valuetext}
        defaultValue={[20, 37, 50]}
        marks={marks}
      />
    </Box>
  );
}
```
:::

### トラックを反転する（Inverted track）

`track="inverted"`でトラックを反転できます。

デモ「TrackInvertedSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#inverted-track)）

![デモ「TrackInvertedSlider」の画面](/images/mui-complete-manual/components/slider/TrackInvertedSlider.png =700x)

:::details TrackInvertedSlider.tsx（コード、61行）
```tsx:TrackInvertedSlider.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const Separator = styled('div')(
  ({ theme }) => `
  height: ${theme.spacing(3)};
`,
);

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function TrackInvertedSlider() {
  return (
    <Box sx={{ width: 250 }}>
      <Typography id="track-inverted-slider" gutterBottom>
        Inverted track
      </Typography>
      <Slider
        track="inverted"
        aria-labelledby="track-inverted-slider"
        getAriaValueText={valuetext}
        defaultValue={30}
        marks={marks}
      />
      <Separator />
      <Typography id="track-inverted-range-slider" gutterBottom>
        Inverted track range
      </Typography>
      <Slider
        track="inverted"
        aria-labelledby="track-inverted-range-slider"
        getAriaValueText={valuetext}
        defaultValue={[20, 37]}
        marks={marks}
      />
    </Box>
  );
}
```
:::

## 非線形の尺度（Non-linear scale）

`scale`のpropを使うと、`value`を別の尺度で表せます。

次のデモでは、値xは2^xを表します。xを1増やすと、表される値は2倍になります。

デモ「NonLinearSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#non-linear-scale)）

![デモ「NonLinearSlider」の画面](/images/mui-complete-manual/components/slider/NonLinearSlider.png =700x)

```tsx
<Typography id="non-linear-slider" gutterBottom>
  Storage: {valueLabelFormat(calculateValue(value))}
</Typography>
<Slider
  value={value}
  min={5}
  step={1}
  max={30}
  scale={calculateValue}
  getAriaValueText={valueLabelFormat}
  valueLabelFormat={valueLabelFormat}
  onChange={handleChange}
  valueLabelDisplay="auto"
  aria-labelledby="non-linear-slider"
/>
```

:::details NonLinearSlider.tsx（コードの全体、50行）
```tsx:NonLinearSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

function valueLabelFormat(value: number) {
  const units = ['KB', 'MB', 'GB', 'TB'];

  let unitIndex = 0;
  let scaledValue = value;

  while (scaledValue >= 1024 && unitIndex < units.length - 1) {
    unitIndex += 1;
    scaledValue /= 1024;
  }

  return `${scaledValue} ${units[unitIndex]}`;
}

function calculateValue(value: number) {
  return 2 ** value;
}

export default function NonLinearSlider() {
  const [value, setValue] = React.useState<number>(10);

  const handleChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 250 }}>
      <Typography id="non-linear-slider" gutterBottom>
        Storage: {valueLabelFormat(calculateValue(value))}
      </Typography>
      <Slider
        value={value}
        min={5}
        step={1}
        max={30}
        scale={calculateValue}
        getAriaValueText={valueLabelFormat}
        valueLabelFormat={valueLabelFormat}
        onChange={handleChange}
        valueLabelDisplay="auto"
        aria-labelledby="non-linear-slider"
      />
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/）

このコンポーネントは、アクセシビリティに必要な作業の大半を引き受けます。ただし、次のことは確かめてください。

- それぞれのつまみに、分かりやすいラベルがある（`aria-label`、`aria-labelledby`、`getAriaLabel`のprop）。
- それぞれのつまみに、いまの値を表す分かりやすい文がある。値がラベルの意味と一致していれば不要です。名前は`getAriaValueText`か`aria-valuetext`のpropで変えられます。

# 評価（Rating）

評価は、ほかの人の意見や体験を知る手がかりになり、利用者が自分の評価を送れるようにもします。

:::message
【この本の注釈】このページの要点
- `value`には小数も渡せ、選べる最小の刻みは`precision`で決めます
- ホバーしている値は`onChangeActive`で受け取れ、ラベルの表示に使えます
- 内部はラジオグループで作られており、フォームの中で一意な`name`を渡します
- 英語以外のページでは、`getLabelText`に読み上げの文を作る関数を渡します
- jsdomでのテストでは`getBoundingClientRect()`が`0`を返すため、ホバーに頼らず`fireEvent`でクリックを再現します
:::

## 基本の評価（Basic rating）

デモ「BasicRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#basic-rating)）

![デモ「BasicRating」の画面](/images/mui-complete-manual/components/rating/BasicRating.png =700x)

```tsx:BasicRating.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';

export default function BasicRating() {
  const [value, setValue] = React.useState<number | null>(2);

  return (
    <Box sx={{ '& > legend': { mt: 2 } }}>
      <Typography component="legend">Controlled</Typography>
      <Rating
        name="simple-controlled"
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      />
      <Typography component="legend">Uncontrolled</Typography>
      <Rating
        name="simple-uncontrolled"
        onChange={(event, newValue) => {
          console.log(newValue);
        }}
        defaultValue={2}
      />
      <Typography component="legend">Read only</Typography>
      <Rating name="read-only" value={value} readOnly />
      <Typography component="legend">Disabled</Typography>
      <Rating name="disabled" value={value} disabled />
      <Typography component="legend">No rating given</Typography>
      <Rating name="no-value" value={null} />
    </Box>
  );
}
```

## 評価の精度（Rating precision）

評価は、`value` propで任意の浮動小数点数を表示できます。許す値の変化の最小の刻みを決めるには、`precision` propを使います。

デモ「HalfRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#rating-precision)）

![デモ「HalfRating」の画面](/images/mui-complete-manual/components/rating/HalfRating.png =700x)

```tsx
<Rating name="half-rating" defaultValue={2.5} precision={0.5} />
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
```

:::details HalfRating.tsx（コードの全体、11行）
```tsx:HalfRating.tsx
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';

export default function HalfRating() {
  return (
    <Stack spacing={1}>
      <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
    </Stack>
  );
}
```
:::

## ホバーでの反応（Hover feedback）

ホバーしたときにラベルを表示して、利用者が正しい評価の値を選べるように助けられます。このデモは`onChangeActive` propを使っています。

デモ「HoverRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#hover-feedback)）

![デモ「HoverRating」の画面](/images/mui-complete-manual/components/rating/HoverRating.png =700x)

```tsx
<Rating
  name="hover-feedback"
  value={value}
  precision={0.5}
  getLabelText={getLabelText}
  onChange={(event, newValue) => {
    setValue(newValue);
  }}
  onChangeActive={(event, newHover) => {
    setHover(newHover);
  }}
  emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
/>
{value !== null && (
  <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>
)}
```

:::details HoverRating.tsx（コードの全体、47行）
```tsx:HoverRating.tsx
import * as React from 'react';
import Rating from '@mui/material/Rating';
import Box from '@mui/material/Box';
import StarIcon from '@mui/icons-material/Star';

const labels: { [index: string]: string } = {
  0.5: 'Useless',
  1: 'Useless+',
  1.5: 'Poor',
  2: 'Poor+',
  2.5: 'Ok',
  3: 'Ok+',
  3.5: 'Good',
  4: 'Good+',
  4.5: 'Excellent',
  5: 'Excellent+',
};

function getLabelText(value: number) {
  return `${value} Star${value !== 1 ? 's' : ''}, ${labels[value]}`;
}

export default function HoverRating() {
  const [value, setValue] = React.useState<number | null>(2);
  const [hover, setHover] = React.useState(-1);

  return (
    <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
      <Rating
        name="hover-feedback"
        value={value}
        precision={0.5}
        getLabelText={getLabelText}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
        onChangeActive={(event, newHover) => {
          setHover(newHover);
        }}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      {value !== null && (
        <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>
      )}
    </Box>
  );
}
```
:::

## 大きさ（Sizes）

評価を大きくしたり小さくしたりするには、`size` propを使います。

デモ「RatingSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#sizes)）

![デモ「RatingSize」の画面](/images/mui-complete-manual/components/rating/RatingSize.png =700x)

```tsx
<Rating name="size-small" defaultValue={2} size="small" />
<Rating name="size-medium" defaultValue={2} />
<Rating name="size-large" defaultValue={2} size="large" />
```

:::details RatingSize.tsx（コードの全体、12行）
```tsx:RatingSize.tsx
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';

export default function RatingSize() {
  return (
    <Stack spacing={1}>
      <Rating name="size-small" defaultValue={2} size="small" />
      <Rating name="size-medium" defaultValue={2} />
      <Rating name="size-large" defaultValue={2} size="large" />
    </Stack>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を見てください。

デモ「CustomizedRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#customization)）

![デモ「CustomizedRating」の画面](/images/mui-complete-manual/components/rating/CustomizedRating.png =700x)

```tsx
<Typography component="legend">Custom icon and color</Typography>
<StyledRating
  name="customized-color"
  defaultValue={2}
  getLabelText={(value: number) => `${value} Heart${value !== 1 ? 's' : ''}`}
  precision={0.5}
  icon={<FavoriteIcon fontSize="inherit" />}
  emptyIcon={<FavoriteBorderIcon fontSize="inherit" />}
/>
<Typography component="legend">10 stars</Typography>
<Rating name="customized-10" defaultValue={2} max={10} />
```

:::details CustomizedRating.tsx（コードの全体、33行）
```tsx:CustomizedRating.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Typography from '@mui/material/Typography';

const StyledRating = styled(Rating)({
  '& .MuiRating-iconFilled': {
    color: '#ff6d75',
  },
  '& .MuiRating-iconHover': {
    color: '#ff3d47',
  },
});

export default function CustomizedRating() {
  return (
    <Box sx={{ '& > legend': { mt: 2 } }}>
      <Typography component="legend">Custom icon and color</Typography>
      <StyledRating
        name="customized-color"
        defaultValue={2}
        getLabelText={(value: number) => `${value} Heart${value !== 1 ? 's' : ''}`}
        precision={0.5}
        icon={<FavoriteIcon fontSize="inherit" />}
        emptyIcon={<FavoriteBorderIcon fontSize="inherit" />}
      />
      <Typography component="legend">10 stars</Typography>
      <Rating name="customized-10" defaultValue={2} max={10} />
    </Box>
  );
}
```
:::

## ラジオグループ（Radio group）

評価はラジオグループで実装されています。ラジオグループ本来の動作に戻すには、`highlightSelectedOnly`を設定します。

デモ「RadioGroupRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#radio-group)）

![デモ「RadioGroupRating」の画面](/images/mui-complete-manual/components/rating/RadioGroupRating.png =700x)

```tsx
<StyledRating
  name="highlight-selected-only"
  defaultValue={2}
  getLabelText={(value: number) => customIcons[value].label}
  slotProps={{ icon: { component: IconContainer } }}
  highlightSelectedOnly
/>
```

:::details RadioGroupRating.tsx（コードの全体、60行）
```tsx:RadioGroupRating.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import type { IconContainerProps } from '@mui/material/Rating';
import Rating from '@mui/material/Rating';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAltOutlined';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';

const StyledRating = styled(Rating)(({ theme }) => ({
  '& .MuiRating-iconEmpty .MuiSvgIcon-root': {
    color: (theme.vars || theme).palette.action.disabled,
  },
}));

const customIcons: {
  [index: string]: {
    icon: React.ReactElement<unknown>;
    label: string;
  };
} = {
  1: {
    icon: <SentimentVeryDissatisfiedIcon color="error" />,
    label: 'Very Dissatisfied',
  },
  2: {
    icon: <SentimentDissatisfiedIcon color="error" />,
    label: 'Dissatisfied',
  },
  3: {
    icon: <SentimentSatisfiedIcon color="warning" />,
    label: 'Neutral',
  },
  4: {
    icon: <SentimentSatisfiedAltIcon color="success" />,
    label: 'Satisfied',
  },
  5: {
    icon: <SentimentVerySatisfiedIcon color="success" />,
    label: 'Very Satisfied',
  },
};

function IconContainer(props: IconContainerProps) {
  const { value, ...other } = props;
  return <span {...other}>{customIcons[value].icon}</span>;
}

export default function RadioGroupRating() {
  return (
    <StyledRating
      name="highlight-selected-only"
      defaultValue={2}
      getLabelText={(value: number) => customIcons[value].label}
      slotProps={{ icon: { component: IconContainer } }}
      highlightSelectedOnly
    />
  );
}
```
:::

## アクセシビリティ（Accessibility）

（[WAIのチュートリアル](https://www.w3.org/WAI/tutorials/forms/custom-controls/#a-star-rating)）

このコンポーネントのアクセシビリティは、次のものに支えられています。

- 入力欄を見た目の上で隠したラジオグループ。星1つごとに1つと、既定で選ばれている星0のためのもう1つの、計6つのラジオボタンを含みます。`name` propには、親のフォームの中で一意な値を必ず渡してください。
- 実際のテキスト（"1 Star"、"2 Stars"、…）を含むラジオボタンのラベル。ページが英語以外の言語のときは、`getLabelText` propに適切な関数を必ず渡してください。[同梱のロケール](https://mui.com/material-ui/guides/localization/)を使うことも、自前のものを渡すこともできます。
- 見た目ではっきり区別できる評価のアイコン。既定では、評価のコンポーネントは色と形（塗りつぶしたアイコンと空のアイコン）の両方の違いで値を示します。色だけで値を示す場合は、このデモのように、情報をテキストでも表示するべきです。これは[WCAG 2.2の達成基準1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)を満たすのに重要です。

デモ「TextRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#accessibility)）

![デモ「TextRating」の画面](/images/mui-complete-manual/components/rating/TextRating.png =700x)

```tsx
<Rating
  name="text-feedback"
  value={value}
  readOnly
  precision={0.5}
  emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
/>
<Box sx={{ ml: 2 }}>{labels[value]}</Box>
```

:::details TextRating.tsx（コードの全体、33行）
```tsx:TextRating.tsx
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';

const labels: { [index: string]: string } = {
  0.5: 'Useless',
  1: 'Useless+',
  1.5: 'Poor',
  2: 'Poor+',
  2.5: 'Ok',
  3: 'Ok+',
  3.5: 'Good',
  4: 'Good+',
  4.5: 'Excellent',
  5: 'Excellent+',
};

export default function TextRating() {
  const value = 3.5;

  return (
    <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
      <Rating
        name="text-feedback"
        value={value}
        readOnly
        precision={0.5}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      <Box sx={{ ml: 2 }}>{labels[value]}</Box>
    </Box>
  );
}
```
:::

### ARIA

読み取り専用の評価は、ロール"img"と、表示している評価を説明するaria-labelを持ちます。

### キーボード（Keyboard）

評価のコンポーネントはラジオボタンを使うため、キーボードでの操作はブラウザー本来の動作に従います。Tabキーで現在の評価にフォーカスが移り、矢印キーで選ぶ評価を変えます。

読み取り専用の評価には、フォーカスが移りません。
