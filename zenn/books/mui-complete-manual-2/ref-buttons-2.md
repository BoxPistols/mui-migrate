---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（2/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Floating Action Button](https://mui.com/material-ui/react-floating-action-button/)
- [Toggle Button](https://mui.com/material-ui/react-toggle-button/)
- [Button API](https://mui.com/material-ui/api/button/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# フローティングアクションボタン（Floating Action Button）

フローティングアクションボタン（FAB）は、画面の主となる操作、または最もよく使う操作を実行します。

フローティングアクションボタンは、画面のすべての内容の手前に表示され、通常は中央にアイコンを持つ円の形をしています。FABには、通常のものと横に伸ばしたもの（extended）の2つの種類があります。

FABは、画面の主となる操作を示すのに最も適した方法である場合にだけ使ってください。最もよく使う操作を示すために、1つの画面に置くのは1つだけにすることを勧めます。

:::message
【この本の注釈】このページの要点
- FABは`Fab`コンポーネントで作り、`variant="extended"`で文字を添えた横長の形にできます
- 既定の大きさは`large`で、`size`で小さくできます
- 画面を切り替えたときに操作が変わるFABは、Zoomのトランジションでいったん消してから出し直します
:::

## 基本のFAB（Basic FAB）

デモ「FloatingActionButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#basic-fab)）

![デモ「FloatingActionButtons」の画面](/images/mui-complete-manual/components/floating-action-button/FloatingActionButtons.png =700x)

```tsx
<Fab color="primary" aria-label="add">
  <AddIcon />
</Fab>
<Fab color="secondary" aria-label="edit">
  <EditIcon />
</Fab>
<Fab variant="extended">
  <NavigationIcon sx={{ mr: 1 }} />
  Navigate
</Fab>
<Fab disabled aria-label="like">
  <FavoriteIcon />
</Fab>
```

:::details FloatingActionButtons.tsx（コードの全体、26行）
```tsx:FloatingActionButtons.tsx
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import FavoriteIcon from '@mui/icons-material/Favorite';
import NavigationIcon from '@mui/icons-material/Navigation';

export default function FloatingActionButtons() {
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <Fab color="primary" aria-label="add">
        <AddIcon />
      </Fab>
      <Fab color="secondary" aria-label="edit">
        <EditIcon />
      </Fab>
      <Fab variant="extended">
        <NavigationIcon sx={{ mr: 1 }} />
        Navigate
      </Fab>
      <Fab disabled aria-label="like">
        <FavoriteIcon />
      </Fab>
    </Box>
  );
}
```
:::

## 大きさ（Size）

既定の大きさは`large`です。小さいフローティングアクションボタンにするには、`size` propを使います。

デモ「FloatingActionButtonSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#size)）

![デモ「FloatingActionButtonSize」の画面](/images/mui-complete-manual/components/floating-action-button/FloatingActionButtonSize.png =700x)

```tsx
<Fab size="small" color="secondary" aria-label="add">
  <AddIcon />
</Fab>
<Fab size="medium" color="secondary" aria-label="add">
  <AddIcon />
</Fab>
<Fab color="secondary" aria-label="add">
  <AddIcon />
</Fab>
```

:::details FloatingActionButtonSize.tsx（コードの全体、19行）
```tsx:FloatingActionButtonSize.tsx
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';

export default function FloatingActionButtonSize() {
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <Fab size="small" color="secondary" aria-label="add">
        <AddIcon />
      </Fab>
      <Fab size="medium" color="secondary" aria-label="add">
        <AddIcon />
      </Fab>
      <Fab color="secondary" aria-label="add">
        <AddIcon />
      </Fab>
    </Box>
  );
}
```
:::

デモ「FloatingActionButtonExtendedSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#size)）

![デモ「FloatingActionButtonExtendedSize」の画面](/images/mui-complete-manual/components/floating-action-button/FloatingActionButtonExtendedSize.png =700x)

```tsx
<Fab variant="extended" size="small" color="primary">
  <NavigationIcon sx={{ mr: 1 }} />
  Extended
</Fab>
<Fab variant="extended" size="medium" color="primary">
  <NavigationIcon sx={{ mr: 1 }} />
  Extended
</Fab>
<Fab variant="extended" color="primary">
  <NavigationIcon sx={{ mr: 1 }} />
  Extended
</Fab>
```

:::details FloatingActionButtonExtendedSize.tsx（コードの全体、22行）
```tsx:FloatingActionButtonExtendedSize.tsx
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import NavigationIcon from '@mui/icons-material/Navigation';

export default function FloatingActionButtonExtendedSize() {
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <Fab variant="extended" size="small" color="primary">
        <NavigationIcon sx={{ mr: 1 }} />
        Extended
      </Fab>
      <Fab variant="extended" size="medium" color="primary">
        <NavigationIcon sx={{ mr: 1 }} />
        Extended
      </Fab>
      <Fab variant="extended" color="primary">
        <NavigationIcon sx={{ mr: 1 }} />
        Extended
      </Fab>
    </Box>
  );
}
```
:::

## アニメーション（Animation）

既定では、フローティングアクションボタンは、広がっていく素材の一片のようなアニメーションで画面に現れます。

複数の横に並んだ画面（タブで切り替える画面など）にまたがって表示するフローティングアクションボタンは、操作が変わる場合に、いったん短い間消えてから、もう一度現れるようにします。

これにはZoomのトランジションを使えます。なお、出ていくアニメーションと入ってくるアニメーションが同時に始まるため、`enterDelay`を使って、出ていくフローティングアクションボタンのアニメーションが終わってから新しいものが入ってくるようにしています。

デモ「FloatingActionButtonZoom」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#animation)）

![デモ「FloatingActionButtonZoom」の画面](/images/mui-complete-manual/components/floating-action-button/FloatingActionButtonZoom.png =700x)

:::details FloatingActionButtonZoom.tsx（コード、144行）
```tsx:FloatingActionButtonZoom.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Zoom from '@mui/material/Zoom';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import UpIcon from '@mui/icons-material/KeyboardArrowUp';
import { green } from '@mui/material/colors';
import Box from '@mui/material/Box';
import type { SxProps } from '@mui/system';

interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <Typography
      component="div"
      role="tabpanel"
      hidden={value !== index}
      id={`action-tabpanel-${index}`}
      aria-labelledby={`action-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </Typography>
  );
}

function a11yProps(index: any) {
  return {
    id: `action-tab-${index}`,
    'aria-controls': `action-tabpanel-${index}`,
  };
}

const fabStyle = {
  position: 'absolute',
  bottom: 16,
  right: 16,
};

const fabGreenStyle = {
  color: 'common.white',
  bgcolor: green[500],
  '&:hover': {
    bgcolor: green[600],
  },
};

export default function FloatingActionButtonZoom() {
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event: unknown, newValue: number) => {
    setValue(newValue);
  };

  const transitionDuration = {
    enter: theme.transitions.duration.enteringScreen,
    exit: theme.transitions.duration.leavingScreen,
  };

  const fabs = [
    {
      color: 'primary' as const,
      sx: fabStyle as SxProps,
      icon: <AddIcon />,
      label: 'Add',
    },
    {
      color: 'secondary' as const,
      sx: fabStyle as SxProps,
      icon: <EditIcon />,
      label: 'Edit',
    },
    {
      color: 'inherit' as const,
      sx: { ...fabStyle, ...fabGreenStyle } as SxProps,
      icon: <UpIcon />,
      label: 'Expand',
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        width: 500,
        position: 'relative',
        minHeight: 200,
      }}
    >
      <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          aria-label="action tabs example"
        >
          <Tab label="Item One" {...a11yProps(0)} />
          <Tab label="Item Two" {...a11yProps(1)} />
          <Tab label="Item Three" {...a11yProps(2)} />
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0} dir={theme.direction}>
        Item One
      </TabPanel>
      <TabPanel value={value} index={1} dir={theme.direction}>
        Item Two
      </TabPanel>
      <TabPanel value={value} index={2} dir={theme.direction}>
        Item Three
      </TabPanel>
      {fabs.map((fab, index) => (
        <Zoom
          key={fab.color}
          in={value === index}
          timeout={transitionDuration}
          style={{
            transitionDelay: `${value === index ? transitionDuration.exit : 0}ms`,
          }}
          unmountOnExit
        >
          <Fab sx={fab.sx} aria-label={fab.label} color={fab.color}>
            {fab.icon}
          </Fab>
        </Zoom>
      ))}
    </Box>
  );
}
```
:::

:::message
【この本の注釈】補足：原文では`enterDelay`を使うとありますが、v9.6.0のZoomには`enterDelay`というpropはありません。デモでは、入ってくるFabの`style`の`transitionDelay`に、出ていくトランジションの時間を設定して遅らせています（根拠：公式のこのページのデモFloatingActionButtonZoomとMUI v9.6.0のZoomの型）。
:::

# トグルボタン（Toggle Button）

トグルボタンを使うと、関係のある選択肢をまとめられます。

関係のあるトグルボタンのまとまりを目立たせるには、まとまりで1つのコンテナを共有します。`ToggleButtonGroup`は、自身に`value` propを渡されると、子のボタンの選択の状態を制御します。

:::message
【この本の注釈】このページの要点
- `ToggleButtonGroup`に`exclusive`を付けると1つだけを選ぶ形、付けないと複数を選べる形になります
- 選択の状態はグループの`value`で決まり、変更は`onChange`で受け取ります
- 少なくとも1つを選んだままにしたいときは、`onChange`の中で`null`や空の配列を無視します
- 向きは`orientation`、大きさは`size`で変えます
:::

## 1つだけを選ぶ（Exclusive selection）

1つだけを選ぶ形では、ある選択肢を選ぶと、ほかの選択肢の選択は外れます。

この例では、文字の揃え方のトグルボタンが、左揃え、中央揃え、右揃え、両端揃え（無効）の選択肢を示し、一度に選べるのは1つだけです。

注：1つだけを選ぶ形でも、どれかのボタンが必ず選ばれているとは限りません。そうしたいときは、[値が必ずある状態にする](#%E5%80%A4%E3%81%8C%E5%BF%85%E3%81%9A%E3%81%82%E3%82%8B%E7%8A%B6%E6%85%8B%E3%81%AB%E3%81%99%E3%82%8B%EF%BC%88enforce-value-set%EF%BC%89)を見てください。

デモ「ToggleButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#exclusive-selection)）

![デモ「ToggleButtons」の画面](/images/mui-complete-manual/components/toggle-button/ToggleButtons.png =700x)

```tsx:ToggleButtons.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtons() {
  const [alignment, setAlignment] = React.useState<string | null>('left');

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <ToggleButtonGroup
      value={alignment}
      exclusive
      onChange={handleAlignment}
      aria-label="text alignment"
    >
      <ToggleButton value="left" aria-label="left aligned">
        <FormatAlignLeftIcon />
      </ToggleButton>
      <ToggleButton value="center" aria-label="centered">
        <FormatAlignCenterIcon />
      </ToggleButton>
      <ToggleButton value="right" aria-label="right aligned">
        <FormatAlignRightIcon />
      </ToggleButton>
      <ToggleButton value="justify" aria-label="justified" disabled>
        <FormatAlignJustifyIcon />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
```

## 複数を選ぶ（Multiple selection）

複数を選ぶ形では、太字、斜体、下線のように論理的にまとまった選択肢から、複数を選べます。

デモ「ToggleButtonsMultiple」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#multiple-selection)）

![デモ「ToggleButtonsMultiple」の画面](/images/mui-complete-manual/components/toggle-button/ToggleButtonsMultiple.png =700x)

```tsx:ToggleButtonsMultiple.tsx
import * as React from 'react';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatColorFillIcon from '@mui/icons-material/FormatColorFill';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtonsMultiple() {
  const [formats, setFormats] = React.useState(() => ['bold', 'italic']);

  const handleFormat = (
    event: React.MouseEvent<HTMLElement>,
    newFormats: string[],
  ) => {
    setFormats(newFormats);
  };

  return (
    <ToggleButtonGroup
      value={formats}
      onChange={handleFormat}
      aria-label="text formatting"
    >
      <ToggleButton value="bold" aria-label="bold">
        <FormatBoldIcon />
      </ToggleButton>
      <ToggleButton value="italic" aria-label="italic">
        <FormatItalicIcon />
      </ToggleButton>
      <ToggleButton value="underlined" aria-label="underlined">
        <FormatUnderlinedIcon />
      </ToggleButton>
      <ToggleButton value="color" aria-label="color" disabled>
        <FormatColorFillIcon />
        <ArrowDropDownIcon />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
```

## 大きさ（Size）

ボタンを大きく、または小さくするには、`size` propを使います。

デモ「ToggleButtonSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#size)）

![デモ「ToggleButtonSizes」の画面](/images/mui-complete-manual/components/toggle-button/ToggleButtonSizes.png =700x)

```tsx
<ToggleButtonGroup size="small" {...control} aria-label="Small sizes">
  {children}
</ToggleButtonGroup>
<ToggleButtonGroup {...control} aria-label="Medium sizes">
  {children}
</ToggleButtonGroup>
<ToggleButtonGroup size="large" {...control} aria-label="Large sizes">
  {children}
</ToggleButtonGroup>
```

:::details ToggleButtonSizes.tsx（コードの全体、54行）
```tsx:ToggleButtonSizes.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtonSizes() {
  const [alignment, setAlignment] = React.useState('left');

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  const children = [
    <ToggleButton value="left" key="left">
      <FormatAlignLeftIcon />
    </ToggleButton>,
    <ToggleButton value="center" key="center">
      <FormatAlignCenterIcon />
    </ToggleButton>,
    <ToggleButton value="right" key="right">
      <FormatAlignRightIcon />
    </ToggleButton>,
    <ToggleButton value="justify" key="justify">
      <FormatAlignJustifyIcon />
    </ToggleButton>,
  ];

  const control = {
    value: alignment,
    onChange: handleChange,
    exclusive: true,
  };

  return (
    <Stack spacing={2} sx={{ alignItems: 'center' }}>
      <ToggleButtonGroup size="small" {...control} aria-label="Small sizes">
        {children}
      </ToggleButtonGroup>
      <ToggleButtonGroup {...control} aria-label="Medium sizes">
        {children}
      </ToggleButtonGroup>
      <ToggleButtonGroup size="large" {...control} aria-label="Large sizes">
        {children}
      </ToggleButtonGroup>
    </Stack>
  );
}
```
:::

## 色（Color）

デモ「ColorToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#color)）

![デモ「ColorToggleButton」の画面](/images/mui-complete-manual/components/toggle-button/ColorToggleButton.png =700x)

```tsx
<ToggleButtonGroup
  color="primary"
  value={alignment}
  exclusive
  onChange={handleChange}
  aria-label="Platform"
>
  <ToggleButton value="web">Web</ToggleButton>
  <ToggleButton value="android">Android</ToggleButton>
  <ToggleButton value="ios">iOS</ToggleButton>
</ToggleButtonGroup>
```

:::details ColorToggleButton.tsx（コードの全体、28行）
```tsx:ColorToggleButton.tsx
import * as React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ColorToggleButton() {
  const [alignment, setAlignment] = React.useState('web');

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <ToggleButtonGroup
      color="primary"
      value={alignment}
      exclusive
      onChange={handleChange}
      aria-label="Platform"
    >
      <ToggleButton value="web">Web</ToggleButton>
      <ToggleButton value="android">Android</ToggleButton>
      <ToggleButton value="ios">iOS</ToggleButton>
    </ToggleButtonGroup>
  );
}
```
:::

## 縦に並べたボタン（Vertical buttons）

`orientation` propを"vertical"にすると、ボタンを縦に積み重ねられます。

デモ「VerticalToggleButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#vertical-buttons)）

![デモ「VerticalToggleButtons」の画面](/images/mui-complete-manual/components/toggle-button/VerticalToggleButtons.png =700x)

```tsx
<ToggleButtonGroup
  orientation="vertical"
  value={view}
  exclusive
  onChange={handleChange}
>
  <ToggleButton value="list" aria-label="list">
    <ViewListIcon />
  </ToggleButton>
  <ToggleButton value="module" aria-label="module">
    <ViewModuleIcon />
  </ToggleButton>
  <ToggleButton value="quilt" aria-label="quilt">
    <ViewQuiltIcon />
  </ToggleButton>
</ToggleButtonGroup>
```

:::details VerticalToggleButtons.tsx（コードの全体、33行）
```tsx:VerticalToggleButtons.tsx
import * as React from 'react';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewQuiltIcon from '@mui/icons-material/ViewQuilt';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function VerticalToggleButtons() {
  const [view, setView] = React.useState('list');

  const handleChange = (event: React.MouseEvent<HTMLElement>, nextView: string) => {
    setView(nextView);
  };

  return (
    <ToggleButtonGroup
      orientation="vertical"
      value={view}
      exclusive
      onChange={handleChange}
    >
      <ToggleButton value="list" aria-label="list">
        <ViewListIcon />
      </ToggleButton>
      <ToggleButton value="module" aria-label="module">
        <ViewModuleIcon />
      </ToggleButton>
      <ToggleButton value="quilt" aria-label="quilt">
        <ViewQuiltIcon />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
```
:::

## 値が必ずある状態にする（Enforce value set）

少なくとも1つのボタンが必ず選ばれているようにしたいときは、handleChange関数を書き換えます。

```jsx
const handleAlignment = (event, newAlignment) => {
  if (newAlignment !== null) {
    setAlignment(newAlignment);
  }
};

const handleDevices = (event, newDevices) => {
  if (newDevices.length) {
    setDevices(newDevices);
  }
};
```

デモ「ToggleButtonNotEmpty」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#enforce-value-set)）

![デモ「ToggleButtonNotEmpty」の画面](/images/mui-complete-manual/components/toggle-button/ToggleButtonNotEmpty.png =700x)

:::details ToggleButtonNotEmpty.tsx（コード、70行）
```tsx:ToggleButtonNotEmpty.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import LaptopIcon from '@mui/icons-material/Laptop';
import TvIcon from '@mui/icons-material/Tv';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ToggleButtonNotEmpty() {
  const [alignment, setAlignment] = React.useState('left');
  const [devices, setDevices] = React.useState(() => ['phone']);

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    if (newAlignment !== null) {
      setAlignment(newAlignment);
    }
  };

  const handleDevices = (
    event: React.MouseEvent<HTMLElement>,
    newDevices: string[],
  ) => {
    if (newDevices.length) {
      setDevices(newDevices);
    }
  };

  return (
    <Stack direction="row" spacing={4}>
      <ToggleButtonGroup
        value={alignment}
        exclusive
        onChange={handleAlignment}
        aria-label="text alignment"
      >
        <ToggleButton value="left" aria-label="left aligned">
          <FormatAlignLeftIcon />
        </ToggleButton>
        <ToggleButton value="center" aria-label="centered">
          <FormatAlignCenterIcon />
        </ToggleButton>
        <ToggleButton value="right" aria-label="right aligned">
          <FormatAlignRightIcon />
        </ToggleButton>
      </ToggleButtonGroup>

      <ToggleButtonGroup
        value={devices}
        onChange={handleDevices}
        aria-label="device"
      >
        <ToggleButton value="laptop" aria-label="laptop">
          <LaptopIcon />
        </ToggleButton>
        <ToggleButton value="tv" aria-label="tv">
          <TvIcon />
        </ToggleButton>
        <ToggleButton value="phone" aria-label="phone">
          <PhoneAndroidIcon />
        </ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}
```
:::

## 単独のトグルボタン（Standalone toggle button）

デモ「StandaloneToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#standalone-toggle-button)）

![デモ「StandaloneToggleButton」の画面](/images/mui-complete-manual/components/toggle-button/StandaloneToggleButton.png =700x)

```tsx
<ToggleButton
  value="check"
  selected={selected}
  onChange={() => setSelected((prevSelected) => !prevSelected)}
  aria-label="mark as done"
>
  <CheckIcon />
</ToggleButton>
```

:::details StandaloneToggleButton.tsx（コードの全体、18行）
```tsx:StandaloneToggleButton.tsx
import * as React from 'react';
import CheckIcon from '@mui/icons-material/Check';
import ToggleButton from '@mui/material/ToggleButton';

export default function StandaloneToggleButton() {
  const [selected, setSelected] = React.useState(false);

  return (
    <ToggleButton
      value="check"
      selected={selected}
      onChange={() => setSelected((prevSelected) => !prevSelected)}
      aria-label="mark as done"
    >
      <CheckIcon />
    </ToggleButton>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)で詳しく説明しています。

デモ「CustomizedDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#customization)）

![デモ「CustomizedDividers」の画面](/images/mui-complete-manual/components/toggle-button/CustomizedDividers.png =700x)

:::details CustomizedDividers.tsx（コード、107行）
```tsx:CustomizedDividers.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatColorFillIcon from '@mui/icons-material/FormatColorFill';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  [`& .${toggleButtonGroupClasses.grouped}`]: {
    margin: theme.spacing(0.5),
    border: 0,
    borderRadius: theme.shape.borderRadius,
    [`&.${toggleButtonGroupClasses.disabled}`]: {
      border: 0,
    },
  },
  [`& .${toggleButtonGroupClasses.middleButton},& .${toggleButtonGroupClasses.lastButton}`]:
    {
      marginLeft: -1,
      borderLeft: '1px solid transparent',
    },
}));

export default function CustomizedDividers() {
  const [alignment, setAlignment] = React.useState('left');
  const [formats, setFormats] = React.useState(() => ['italic']);

  const handleFormat = (
    event: React.MouseEvent<HTMLElement>,
    newFormats: string[],
  ) => {
    setFormats(newFormats);
  };

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <div>
      <Paper
        elevation={0}
        sx={(theme) => ({
          display: 'flex',
          border: `1px solid ${theme.palette.divider}`,
          flexWrap: 'wrap',
        })}
      >
        <StyledToggleButtonGroup
          size="small"
          value={alignment}
          exclusive
          onChange={handleAlignment}
          aria-label="text alignment"
        >
          <ToggleButton value="left" aria-label="left aligned">
            <FormatAlignLeftIcon />
          </ToggleButton>
          <ToggleButton value="center" aria-label="centered">
            <FormatAlignCenterIcon />
          </ToggleButton>
          <ToggleButton value="right" aria-label="right aligned">
            <FormatAlignRightIcon />
          </ToggleButton>
          <ToggleButton value="justify" aria-label="justified" disabled>
            <FormatAlignJustifyIcon />
          </ToggleButton>
        </StyledToggleButtonGroup>
        <Divider flexItem orientation="vertical" sx={{ mx: 0.5, my: 1 }} />
        <StyledToggleButtonGroup
          size="small"
          value={formats}
          onChange={handleFormat}
          aria-label="text formatting"
        >
          <ToggleButton value="bold" aria-label="bold">
            <FormatBoldIcon />
          </ToggleButton>
          <ToggleButton value="italic" aria-label="italic">
            <FormatItalicIcon />
          </ToggleButton>
          <ToggleButton value="underlined" aria-label="underlined">
            <FormatUnderlinedIcon />
          </ToggleButton>
          <ToggleButton value="color" aria-label="color" disabled>
            <FormatColorFillIcon />
            <ArrowDropDownIcon />
          </ToggleButton>
        </StyledToggleButtonGroup>
      </Paper>
    </div>
  );
}
```
:::

### 間隔（Spacing）

次のデモでは、横向きと縦向きのそれぞれで、トグルボタンの間の間隔を調整する方法を示します。

#### 横の間隔（Horizontal Spacing）

デモ「HorizontalSpacingToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#spacing)）

![デモ「HorizontalSpacingToggleButton」の画面](/images/mui-complete-manual/components/toggle-button/HorizontalSpacingToggleButton.png =700x)

:::details HorizontalSpacingToggleButton.tsx（コード、62行）
```tsx:HorizontalSpacingToggleButton.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToggleButton, { toggleButtonClasses } from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';
import { styled } from '@mui/material/styles';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  gap: '2rem',
  [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
    },
  [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderLeft: `1px solid ${(theme.vars || theme).palette.divider}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
    {
      borderLeft: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`,
    },
}));

export default function HorizontalSpacingToggleButton() {
  const [alignment, setAlignment] = React.useState<string | null>('left');

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <StyledToggleButtonGroup
      value={alignment}
      exclusive
      onChange={handleAlignment}
      aria-label="text alignment"
    >
      <ToggleButton value="left" aria-label="left aligned">
        <FormatAlignLeftIcon />
      </ToggleButton>
      <ToggleButton value="center" aria-label="centered">
        <FormatAlignCenterIcon />
      </ToggleButton>
      <ToggleButton value="right" aria-label="right aligned">
        <FormatAlignRightIcon />
      </ToggleButton>
      <ToggleButton value="justify" aria-label="justified" disabled>
        <FormatAlignJustifyIcon />
      </ToggleButton>
    </StyledToggleButtonGroup>
  );
}
```
:::

#### 縦の間隔（Vertical Spacing）

デモ「VerticalSpacingToggleButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-toggle-button/#spacing)）

![デモ「VerticalSpacingToggleButton」の画面](/images/mui-complete-manual/components/toggle-button/VerticalSpacingToggleButton.png =700x)

:::details VerticalSpacingToggleButton.tsx（コード、63行）
```tsx:VerticalSpacingToggleButton.tsx
import * as React from 'react';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToggleButton, { toggleButtonClasses } from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';
import { styled } from '@mui/material/styles';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  gap: '2rem',
  [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
    },
  [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
      borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderTop: `1px solid ${(theme.vars || theme).palette.divider}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
    {
      borderTop: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`,
    },
}));

export default function VerticalSpacingToggleButton() {
  const [alignment, setAlignment] = React.useState<string | null>('left');

  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <StyledToggleButtonGroup
      value={alignment}
      exclusive
      onChange={handleAlignment}
      aria-label="text alignment"
      orientation="vertical"
    >
      <ToggleButton value="left" aria-label="left aligned">
        <FormatAlignLeftIcon />
      </ToggleButton>
      <ToggleButton value="center" aria-label="centered">
        <FormatAlignCenterIcon />
      </ToggleButton>
      <ToggleButton value="right" aria-label="right aligned">
        <FormatAlignRightIcon />
      </ToggleButton>
      <ToggleButton value="justify" aria-label="justified" disabled>
        <FormatAlignJustifyIcon />
      </ToggleButton>
    </StyledToggleButtonGroup>
  );
}
```
:::

## アクセシビリティ（Accessibility）

### ARIA

- ToggleButtonGroupには`role="group"`が付きます。`aria-label="label"`、`aria-labelledby="id"`、または`<label>`で、アクセシブルなラベルを付けてください。
- ToggleButtonは、ボタンの状態に応じて`aria-pressed="<bool>"`を設定します。各ボタンには`aria-label`でラベルを付けてください。

### キーボード（Keyboard）

グループのタブの停止位置は1つです。横向きのグループでは左右の矢印キーで、縦向きのグループでは上下の矢印キーで、フォーカスを動かします。`Home`キーと`End`キーは、有効なボタンの最初と最後にフォーカスを動かします。フォーカスは端まで行くと反対の端に戻り、無効なボタンを飛ばし、選択されている値は変えません。`Space`キーか`Enter`キーを押すと、フォーカスのあるボタンの選択を切り替えます。

# APIリファレンス

## Button API

ReactのButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Button Group](https://mui.com/material-ui/react-button-group/)
- [Button](https://mui.com/material-ui/react-button/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

### インポート（Import）
```jsx
import Button from '@mui/material/Button';
// or
import { Button } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'success'\| 'error'\| 'info'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableElevation | bool | false | trueの場合、エレベーションを使いません。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| endIcon | node | \- | 子要素の後ろに置く要素です。 |
| fullWidth | bool | false | trueの場合、ボタンはコンテナの幅いっぱいに広がります。 |
| href | string | \- | ボタンを押したときのリンク先のURLです。指定すると、ルートのノードにa要素を使います。 |
| loading | bool | null | trueの場合、読み込み中の表示が見え、ボタンは無効になります。true \| falseの場合、[Google翻訳によるクラッシュ](https://github.com/mui/material-ui/issues/27853)を防ぐため、読み込み中のラッパーを常に子の前にレンダーします。 |
| loadingIndicator | node | <CircularProgress color="inherit" size={16} /> | ボタンが読み込み中の状態のときに、子の前に置く要素です。このノードには、role="progressbar"を持ち、アクセシブルな名前の付いた要素を含めてください。既定では、ボタン自体によってラベル付けされたCircularProgressをレンダーします。 |
| loadingPosition | 'center'\| 'end'\| 'start' | 'center' | 読み込み中のインジケーターは、ボタンの先頭、末尾、中央のいずれかに配置できます。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。smallは、denseのボタンのスタイルと同じです。 |
| startIcon | node | \- | 子要素の前に置く要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'contained'\| 'outlined'\| 'text'\| string | 'text' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Buttonでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | ボタンがキーボードでフォーカスされたときに、ButtonBaseのルート要素に適用される状態のクラスです。 |
| .MuiButton-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorInherit | colorInherit | color="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-contained | contained | variant="contained"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-disableElevation | disableElevation | disableElevation={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-endIcon | endIcon | endIconが渡された場合に、endIcon要素に適用されるスタイルです。 |
| .MuiButton-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-icon | icon | アイコンが渡された場合に、アイコンの要素に適用されるスタイルです。 |
| .MuiButton-loading | loading | loading={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingIconPlaceholder | loadingIconPlaceholder | loadingIconPlaceholder要素に適用されるスタイルです。 |
| .MuiButton-loadingIndicator | loadingIndicator | loadingIndicator要素に適用されるスタイルです。 |
| .MuiButton-loadingPositionCenter | loadingPositionCenter | loadingPosition="center"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingPositionEnd | loadingPositionEnd | loadingPosition="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingPositionStart | loadingPositionStart | loadingPosition="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-loadingWrapper | loadingWrapper | loadingWrapper要素に適用されるスタイルです。 |
| .MuiButton-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiButton-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiButton-startIcon | startIcon | startIconが渡された場合に、startIcon要素に適用されるスタイルです。 |
| .MuiButton-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Button/Button.js)を見ることを検討してください。
