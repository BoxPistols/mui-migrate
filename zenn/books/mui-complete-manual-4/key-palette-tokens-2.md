---
title: "テーマのキー：部品ごとの色（LinearProgressからTooltipまで）"
---

CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）では、`palette`の下に、部品の名前のキーが作られます。中身はその部品だけが使う色で、部品はこの色をCSS変数（`--mui-palette-Slider-primaryTrack`など）として読みます。この章では、LinearProgress、Skeleton、Slider、SnackbarContent、SpeedDialAction、StepConnector、StepContent、Switch、TableCell、Tooltipの色を1つずつ説明します。AlertからInputまでの色と、部品ごとの色の決まり方は「テーマのキー：部品ごとの色（AlertからInputまで）」の章にあります。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

どのキーも、`cssVariables`を有効にしたときだけ作られます。ダークの値は、`colorSchemes.dark.palette`の下の同じ名前のキーの値です。

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.LinearProgress.primaryBg` | `rgb(167, 202, 237)` | `rgb(72, 101, 124)` | `--mui-palette-LinearProgress-primaryBg` |
| `palette.LinearProgress.secondaryBg` | `rgb(217, 172, 224)` | `rgb(103, 73, 108)` | `--mui-palette-LinearProgress-secondaryBg` |
| `palette.LinearProgress.errorBg` | `rgb(238, 175, 175)` | `rgb(122, 33, 27)` | `--mui-palette-LinearProgress-errorBg` |
| `palette.LinearProgress.infoBg` | `rgb(158, 209, 237)` | `rgb(20, 91, 123)` | `--mui-palette-LinearProgress-infoBg` |
| `palette.LinearProgress.successBg` | `rgb(175, 205, 177)` | `rgb(51, 93, 53)` | `--mui-palette-LinearProgress-successBg` |
| `palette.LinearProgress.warningBg` | `rgb(248, 199, 158)` | `rgb(127, 83, 19)` | `--mui-palette-LinearProgress-warningBg` |
| `palette.Skeleton.bg` | `rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11)` | `rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13)` | `--mui-palette-Skeleton-bg` |
| `palette.Slider.primaryTrack` | `rgb(167, 202, 237)` | `rgb(72, 101, 124)` | `--mui-palette-Slider-primaryTrack` |
| `palette.Slider.secondaryTrack` | `rgb(217, 172, 224)` | `rgb(103, 73, 108)` | `--mui-palette-Slider-secondaryTrack` |
| `palette.Slider.errorTrack` | `rgb(238, 175, 175)` | `rgb(122, 33, 27)` | `--mui-palette-Slider-errorTrack` |
| `palette.Slider.infoTrack` | `rgb(158, 209, 237)` | `rgb(20, 91, 123)` | `--mui-palette-Slider-infoTrack` |
| `palette.Slider.successTrack` | `rgb(175, 205, 177)` | `rgb(51, 93, 53)` | `--mui-palette-Slider-successTrack` |
| `palette.Slider.warningTrack` | `rgb(248, 199, 158)` | `rgb(127, 83, 19)` | `--mui-palette-Slider-warningTrack` |
| `palette.SnackbarContent.bg` | `rgb(50, 50, 50)` | `rgb(250, 250, 250)` | `--mui-palette-SnackbarContent-bg` |
| `palette.SnackbarContent.color` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-SnackbarContent-color` |
| `palette.SpeedDialAction.fabHoverBg` | `rgb(216, 216, 216)` | `rgb(53, 53, 53)` | `--mui-palette-SpeedDialAction-fabHoverBg` |
| `palette.StepConnector.border` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-StepConnector-border` |
| `palette.StepContent.border` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-StepContent-border` |
| `palette.Switch.defaultColor` | `var(--mui-palette-common-white, #fff)` | `var(--mui-palette-grey-300, #e0e0e0)` | `--mui-palette-Switch-defaultColor` |
| `palette.Switch.defaultDisabledColor` | `var(--mui-palette-grey-100, #f5f5f5)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-Switch-defaultDisabledColor` |
| `palette.Switch.primaryDisabledColor` | `rgb(167, 202, 237)` | `rgb(64, 90, 112)` | `--mui-palette-Switch-primaryDisabledColor` |
| `palette.Switch.secondaryDisabledColor` | `rgb(217, 172, 224)` | `rgb(92, 66, 97)` | `--mui-palette-Switch-secondaryDisabledColor` |
| `palette.Switch.errorDisabledColor` | `rgb(238, 175, 175)` | `rgb(109, 30, 24)` | `--mui-palette-Switch-errorDisabledColor` |
| `palette.Switch.infoDisabledColor` | `rgb(158, 209, 237)` | `rgb(18, 81, 110)` | `--mui-palette-Switch-infoDisabledColor` |
| `palette.Switch.successDisabledColor` | `rgb(175, 205, 177)` | `rgb(45, 84, 47)` | `--mui-palette-Switch-successDisabledColor` |
| `palette.Switch.warningDisabledColor` | `rgb(248, 199, 158)` | `rgb(114, 75, 17)` | `--mui-palette-Switch-warningDisabledColor` |
| `palette.TableCell.border` | `rgba(224, 224, 224, 1)` | `rgba(81, 81, 81, 1)` | `--mui-palette-TableCell-border` |
| `palette.Tooltip.bg` | `rgba(97, 97, 97, 0.92)` | `rgba(97, 97, 97, 0.92)` | `--mui-palette-Tooltip-bg` |

`LinearProgress`、`Slider`、`Switch`の色の多くは、`palette.<色>.main`から計算した`rgb()`の文字です。計算は`createTheme()`の中で1回だけ行われるので、後から`--mui-palette-primary-main`の変数だけを変えても、これらの色は変わりません。元の色を変えるときは、`createTheme()`に渡します。

## 進み具合と溝の色

次の見本は、6つの色のLinearProgress、`variant="buffer"`のLinearProgress、`track="inverted"`のSlider、無効にしたSwitchです。

![見本「TrackColors」の画面](/images/mui-complete-manual/book/key-palette-tokens-2/TrackColors.png =700x)

:::details TrackColors.tsx（コード、47行）
```tsx:TrackColors.tsx
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const COLORS = ['primary', 'secondary', 'error', 'info', 'success', 'warning'] as const;

// 色の名前の幅をそろえて、進み具合のバーの始まりを合わせる
const COLOR_NAME_WIDTH = 80;

// 色の名前とバーを横に並べる行。縦の中心をそろえる
const TrackRow = styled(Stack)({ alignItems: 'center' });

const ColorName = styled(Typography)({ width: COLOR_NAME_WIDTH, flex: 'none' });

// 行の残りの幅をバーに使う
const Track = styled(LinearProgress)({ flex: 1 });

export default function TrackColors() {
  return (
    <Stack spacing={2.5} sx={{ width: '100%', maxWidth: 520 }}>
      {/* 進んでいない部分の地がLinearProgress.<色>Bg */}
      <Stack spacing={1.5}>
        {COLORS.map((color) => (
          <TrackRow key={color} direction="row" spacing={2}>
            <ColorName variant="body2">{color}</ColorName>
            <Track variant="determinate" value={40} color={color} aria-label={`${color} progress`} />
          </TrackRow>
        ))}
      </Stack>
      <LinearProgress variant="buffer" value={30} valueBuffer={60} aria-label="Uploading attachments" />
      {/* track="inverted"のとき、つまみより前の部分がSlider.<色>Track */}
      <Slider track="inverted" defaultValue={35} aria-label="Remaining effort" />
      <Slider track="inverted" defaultValue={65} color="warning" aria-label="Remaining budget" />
      {/* 選んだ状態で無効にしたつまみがSwitch.<色>DisabledColor、選んでいないつまみがSwitch.defaultColor */}
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Switch slotProps={{ input: { 'aria-label': 'Off' } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': 'Off and disabled' } }} />
        <Switch defaultChecked disabled slotProps={{ input: { 'aria-label': 'On and disabled' } }} />
        <Switch defaultChecked disabled color="success" slotProps={{ input: { 'aria-label': 'Done and disabled' } }} />
        <Switch defaultChecked disabled color="error" slotProps={{ input: { 'aria-label': 'Blocked and disabled' } }} />
      </Stack>
    </Stack>
  );
}
```
:::

### `palette.LinearProgress.primaryBg`

`color="primary"`（既定値）のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(72, 101, 124)`です。

ライトでは`palette.primary.main`を`0.62`明るくした色、ダークでは`0.5`暗くした色です。`variant="buffer"`では、地には出ず、読み込み済みを表すバー（2本目のバー）と、その先の点線の点に使われます。

### `palette.LinearProgress.secondaryBg`

`color="secondary"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(103, 73, 108)`です。元の色は`palette.secondary.main`です。

### `palette.LinearProgress.errorBg`

`color="error"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(122, 33, 27)`です。元の色は`palette.error.main`です。

### `palette.LinearProgress.infoBg`

`color="info"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(20, 91, 123)`です。元の色は`palette.info.main`です。

### `palette.LinearProgress.successBg`

`color="success"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(51, 93, 53)`です。元の色は`palette.success.main`です。

### `palette.LinearProgress.warningBg`

`color="warning"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(127, 83, 19)`です。元の色は`palette.warning.main`です。

### `palette.Slider.primaryTrack`

`color="primary"`（既定値）で、`track="inverted"`のSliderの、始まりからつまみまでの部分（track）の色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(72, 101, 124)`です。

`track="inverted"`では、つまみより後ろの部分（rail）が`palette.primary.main`の濃い色になり、つまみより前がこの淡い色になります。`track="normal"`（既定値）では、この色は使われません。計算のしかたはLinearProgressと同じで、ライトでは`palette.primary.main`を`0.62`明るく、ダークでは`0.5`暗くした色です。

### `palette.Slider.secondaryTrack`

`color="secondary"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(103, 73, 108)`です。

### `palette.Slider.errorTrack`

`color="error"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(122, 33, 27)`です。

### `palette.Slider.infoTrack`

`color="info"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(20, 91, 123)`です。

### `palette.Slider.successTrack`

`color="success"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(51, 93, 53)`です。

### `palette.Slider.warningTrack`

`color="warning"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(127, 83, 19)`です。

### `palette.Switch.defaultColor`

Switchのつまみの、選んでいないときの色です。`color="default"`のSwitchでは、選んだときもこの色です。既定値は、ライトが`var(--mui-palette-common-white, #fff)`、ダークが`var(--mui-palette-grey-300, #e0e0e0)`です。

### `palette.Switch.defaultDisabledColor`

無効にしたSwitchのつまみの色です。選んでいないときと、`color="default"`で選んだときに使われます。既定値は、ライトが`var(--mui-palette-grey-100, #f5f5f5)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.Switch.primaryDisabledColor`

`color="primary"`（既定値）のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(64, 90, 112)`です。

ライトでは`palette.primary.main`を`0.62`明るくした色、ダークでは`0.55`暗くした色です。

### `palette.Switch.secondaryDisabledColor`

`color="secondary"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(92, 66, 97)`です。

### `palette.Switch.errorDisabledColor`

`color="error"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(109, 30, 24)`です。

### `palette.Switch.infoDisabledColor`

`color="info"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(18, 81, 110)`です。

### `palette.Switch.successDisabledColor`

`color="success"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(45, 84, 47)`です。

### `palette.Switch.warningDisabledColor`

`color="warning"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(114, 75, 17)`です。

Switchの溝（track）の濃さは、部品ごとの色ではなく`opacity.switchTrack`と`opacity.switchTrackDisabled`で決まります。この2つは「テーマのキー：colorSchemes・opacity・overlays」の章で説明します。

:::message
LinearProgress、Slider、Switchは`palette`の中の色すべてについてスタイルを作りますが、部品ごとの色は`primary`、`secondary`、`error`、`info`、`success`、`warning`の6つにしか作られません。`palette`に独自の色（たとえば`palette.custom`）を足して`color="custom"`で使うと、CSSテーマ変数を使うテーマでは、LinearProgressの地などが決まりません。`colorSchemes`の`palette.LinearProgress.customBg`のように、キーを自分で足すと変数が作られます（型は`PaletteLinearProgress`を広げます）。
:::

## 面と線の色

次の見本は、Skeleton、SnackbarContent、縦のStepper、Tableです。

![見本「Surfaces」の画面](/images/mui-complete-manual/book/key-palette-tokens-2/Surfaces.png =700x)

:::details Surfaces.tsx（コード、90行）
```tsx:Surfaces.tsx
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const TASKS = [
  { title: 'Write release notes', owner: 'Mina' },
  { title: 'Review pull request', owner: 'Ken' },
];

// 左右に同じ幅で並べる2列。列の高さは中身に合わせ、上でそろえる
const TwoColumns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

export default function Surfaces() {
  return (
    <TwoColumns>
      <Stack spacing={3}>
        {/* 地がSkeleton.bg */}
        <Stack spacing={1}>
          {/* variant="text"のSkeletonの高さは、囲んだTypographyの文字の大きさで決まる */}
          <Typography variant="body1">
            <Skeleton variant="text" sx={{ maxWidth: 240 }} />
          </Typography>
          <Skeleton variant="rounded" height={40} />
        </Stack>
        {/* 地がSnackbarContent.bg、文字がSnackbarContent.color */}
        <SnackbarContent
          message="Task archived."
          action={
            <Button color="secondary" size="small">
              Undo
            </Button>
          }
        />
        {/* セルの下の線がTableCell.border */}
        <Table size="small" aria-label="Tasks">
          <TableHead>
            <TableRow>
              <TableCell>Task</TableCell>
              <TableCell>Owner</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {TASKS.map((task) => (
              <TableRow key={task.title}>
                <TableCell>{task.title}</TableCell>
                <TableCell>{task.owner}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Stack>
      {/* ステップの間の線がStepConnector.border、縦のときの内容の左の線がStepContent.border */}
      <Stepper activeStep={1} orientation="vertical">
        <Step>
          <StepLabel>Draft</StepLabel>
          <StepContent>
            <Typography variant="body2">Write the first version.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Review</StepLabel>
          <StepContent>
            <Typography variant="body2">Ask a teammate to check the task.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Done</StepLabel>
        </Step>
      </Stepper>
    </TwoColumns>
  );
}
```
:::

### `palette.Skeleton.bg`

Skeletonの地の色です。既定値は、ライトが`rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11)`、ダークが`rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13)`です。

`palette.text.primary`の赤・緑・青の値（`palette.text.primaryChannel`）に、ライトは`0.11`、ダークは`0.13`の濃さを掛けた色です。変数を参照しているので、`palette.text.primary`を変えると、この色も変わります。

### `palette.SnackbarContent.bg`

SnackbarContent（Snackbarの中の、文字とボタンが並ぶ面）の地の色です。既定値は、ライトが`rgb(50, 50, 50)`、ダークが`rgb(250, 250, 250)`です。

`palette.background.default`を強調した色です。ライトは`0.8`暗く、ダークは`0.98`明るくします。画面の地と反対の明るさにして、通知を目立たせます。

### `palette.SnackbarContent.color`

SnackbarContentの文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。`palette.SnackbarContent.bg`の色に対して、`palette.getContrastText()`で決めた色です。

### `palette.SpeedDialAction.fabHoverBg`

SpeedDialActionのボタン（SpeedDialを開くと並ぶ小さい丸いボタン）に、ポインターを乗せたときの地の色です。既定値は、ライトが`rgb(216, 216, 216)`、ダークが`rgb(53, 53, 53)`です。

ふだんの地は`palette.background.paper`で、この色はそれを`0.15`強調した色です（ライトは暗く、ダークは明るくします）。ポインターを乗せたときだけ出るので、上の見本には入っていません。

### `palette.StepConnector.border`

Stepperのステップの間を結ぶ線の色です。横のStepperでも縦のStepperでも使われます。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.StepContent.border`

縦のStepperで、StepContent（ステップの下に開く内容）の左に引く線の色です。最後のステップの内容には線を引きません。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.TableCell.border`

TableCellの下の線の色です。既定値は、ライトが`rgba(224, 224, 224, 1)`、ダークが`rgba(81, 81, 81, 1)`です。

`palette.divider`（ライトは`rgba(0, 0, 0, 0.12)`）の濃さを`1`にした色を、ライトでは`0.88`明るく、ダークでは`0.68`暗くした色です。ソースの説明では、半透明の線は結合したセルでChromeの描画に不具合が出るため、不透明の色にしています。

### `palette.Tooltip.bg`

Tooltipの地の色と、`arrow`を付けたときの矢印の色です。既定値は、ライトもダークも`rgba(97, 97, 97, 0.92)`です。`palette.grey[700]`（`#616161`）を`0.92`の濃さにした色です。文字の色は`palette.common.white`です。

Tooltipは別の場所（`document.body`の下）に描かれるので、上の見本には入っていません。

## 変え方

部品ごとの色は、`createTheme()`の`colorSchemes`の下に、配色ごとに渡します。渡したキーだけが置き換わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        LinearProgress: { primaryBg: '#e0e0e0' },
        Slider: { primaryTrack: '#e0e0e0' },
        TableCell: { border: '#90caf9' },
        Tooltip: { bg: 'rgba(33, 33, 33, 0.92)' },
      },
    },
    dark: {
      palette: {
        LinearProgress: { primaryBg: '#424242' },
        Slider: { primaryTrack: '#424242' },
        TableCell: { border: '#1565c0' },
      },
    },
  },
});
```

画面の一部だけ変えるときは、囲んだ要素でCSS変数を上書きします。次の見本の右側は、`--mui-palette-LinearProgress-primaryBg`、`--mui-palette-Slider-primaryTrack`、`--mui-palette-TableCell-border`を上書きしたものです。

![見本「OverrideTracks」の画面](/images/mui-complete-manual/book/key-palette-tokens-2/OverrideTracks.png =700x)

:::details OverrideTracks.tsx（コード、58行）
```tsx:OverrideTracks.tsx
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 左右に並べる列。幅が足りないときは、折り返して縦に並ぶ
const Column = styled(Stack)({ flex: '1 1 220px' });

// 囲んだ要素でCSS変数を上書きすると、その中の部品の色だけが変わる。
// 上書きする値そのものを見せる見本なので、色はここに直接書く
const OverriddenColumn = styled(Column)(({ theme }) => ({
  '--mui-palette-LinearProgress-primaryBg': '#e0e0e0',
  '--mui-palette-Slider-primaryTrack': '#e0e0e0',
  '--mui-palette-TableCell-border': '#90caf9',
  ...theme.applyStyles('dark', {
    '--mui-palette-LinearProgress-primaryBg': '#424242',
    '--mui-palette-Slider-primaryTrack': '#424242',
    '--mui-palette-TableCell-border': '#1565c0',
  }),
}));

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2">{title}</Typography>
      <LinearProgress variant="determinate" value={40} aria-label={`${title} progress`} />
      <Slider track="inverted" defaultValue={40} aria-label={`${title} remaining effort`} />
      <Table size="small" aria-label={`${title} tasks`}>
        <TableBody>
          <TableRow>
            <TableCell>Write release notes</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Review pull request</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Stack>
  );
}

export default function OverrideTracks() {
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Column>
        <Sample title="Default" />
      </Column>
      <OverriddenColumn>
        <Sample title="Overridden" />
      </OverriddenColumn>
    </Stack>
  );
}
```
:::

`styleOverrides`の中で部品ごとの色を使うときは、`theme.vars`から読みます。

```ts
const theme = createTheme({
  cssVariables: true,
  components: {
    MuiCard: {
      styleOverrides: {
        // 表のセルと同じ線の色で、カードを囲む
        root: ({ theme }) => ({
          border: `1px solid ${theme.vars?.palette.TableCell.border}`,
        }),
      },
    },
  },
});
```

## 型

```ts
interface PaletteLinearProgress {
  primaryBg: string;
  secondaryBg: string;
  errorBg: string;
  infoBg: string;
  successBg: string;
  warningBg: string;
}

interface PaletteSkeleton {
  bg: string;
}

interface PaletteSlider {
  primaryTrack: string;
  secondaryTrack: string;
  errorTrack: string;
  infoTrack: string;
  successTrack: string;
  warningTrack: string;
}

interface PaletteSnackbarContent {
  bg: string;
  color: string;
}

interface PaletteSpeedDialAction {
  fabHoverBg: string;
}

interface PaletteStepConnector {
  border: string;
}

interface PaletteStepContent {
  border: string;
}

interface PaletteSwitch {
  defaultColor: string;
  defaultDisabledColor: string;
  primaryDisabledColor: string;
  secondaryDisabledColor: string;
  errorDisabledColor: string;
  infoDisabledColor: string;
  successDisabledColor: string;
  warningDisabledColor: string;
}

interface PaletteTableCell {
  border: string;
}

interface PaletteTooltip {
  bg: string;
}
```

`createTheme()`の`colorSchemes`に渡すときは、どのキーも省けます。
