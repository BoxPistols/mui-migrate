import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 240;

// 既定の側と上書きした側を、同じ幅で左右に並べる
const Column = styled(Stack)({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
});

// 部品ごとの色はCSS変数なので、囲んだ要素で変数を上書きすると中の部品だけが変わる。
// 上書きする値そのものを見せるので、色はテーマの値にせずここに書く
const OverriddenTokens = styled(Column)(({ theme }) => ({
  '--mui-palette-Alert-infoStandardBg': '#ede7f6',
  '--mui-palette-Alert-infoColor': '#311b92',
  '--mui-palette-Alert-infoIconColor': '#5e35b1',
  '--mui-palette-Chip-defaultBorder': '#5e35b1',
  '--mui-palette-FilledInput-bg': 'rgba(94, 53, 177, 0.08)',
  ...theme.applyStyles('dark', {
    '--mui-palette-Alert-infoStandardBg': '#1f1633',
    '--mui-palette-Alert-infoColor': '#d1c4e9',
    '--mui-palette-Alert-infoIconColor': '#b39ddb',
    '--mui-palette-Chip-defaultBorder': '#b39ddb',
    '--mui-palette-FilledInput-bg': 'rgba(179, 157, 219, 0.12)',
  }),
}));

// 縦に並べると幅いっぱいに伸びるので、Chipだけ中身の幅に戻す
const SampleChip = styled(Chip)({
  alignSelf: 'flex-start',
});

export default function OverrideTokens() {
  return (
    <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Column spacing={1.5}>
        <Alert severity="info">Default info alert.</Alert>
        <SampleChip variant="outlined" label="Default chip" />
        {/* FilledInput.bgを読むのはfilledだけなので、この欄だけfilledで描く。ラベルは付けない */}
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Default field"
          slotProps={{ htmlInput: { 'aria-label': 'Task name' } }}
        />
      </Column>
      <OverriddenTokens spacing={1.5}>
        <Alert severity="info">Overridden info alert.</Alert>
        <SampleChip variant="outlined" label="Overridden chip" />
        <TextField
          variant="filled"
          hiddenLabel
          defaultValue="Overridden field"
          slotProps={{ htmlInput: { 'aria-label': 'Task name' } }}
        />
      </OverriddenTokens>
    </Stack>
  );
}
