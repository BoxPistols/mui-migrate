import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

export default function OverrideTokens() {
  return (
    <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Stack spacing={1.5} sx={{ flex: '1 1 240px' }}>
        <Alert severity="info">Default info alert.</Alert>
        <Chip variant="outlined" label="Default chip" sx={{ alignSelf: 'flex-start' }} />
        <TextField variant="filled" label="Default field" defaultValue="Plan sprint" />
      </Stack>
      {/* 部品ごとの色はCSS変数なので、囲んだ要素で変数を上書きすると中の部品だけが変わる */}
      <Stack
        spacing={1.5}
        sx={[
          {
            flex: '1 1 240px',
            '--mui-palette-Alert-infoStandardBg': '#ede7f6',
            '--mui-palette-Alert-infoColor': '#311b92',
            '--mui-palette-Alert-infoIconColor': '#5e35b1',
            '--mui-palette-Chip-defaultBorder': '#5e35b1',
            '--mui-palette-FilledInput-bg': 'rgba(94, 53, 177, 0.08)',
          },
          (theme) =>
            theme.applyStyles('dark', {
              '--mui-palette-Alert-infoStandardBg': '#1f1633',
              '--mui-palette-Alert-infoColor': '#d1c4e9',
              '--mui-palette-Alert-infoIconColor': '#b39ddb',
              '--mui-palette-Chip-defaultBorder': '#b39ddb',
              '--mui-palette-FilledInput-bg': 'rgba(179, 157, 219, 0.12)',
            }),
        ]}
      >
        <Alert severity="info">Overridden info alert.</Alert>
        <Chip variant="outlined" label="Overridden chip" sx={{ alignSelf: 'flex-start' }} />
        <TextField variant="filled" label="Overridden field" defaultValue="Plan sprint" />
      </Stack>
    </Stack>
  );
}
