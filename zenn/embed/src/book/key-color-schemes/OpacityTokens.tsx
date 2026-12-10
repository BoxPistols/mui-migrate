import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2">{title}</Typography>
      {/* プレースホルダーの濃さがopacity.inputPlaceholder、下線の濃さがopacity.inputUnderline */}
      <TextField
        variant="standard"
        placeholder="Add a task"
        slotProps={{ htmlInput: { 'aria-label': `${title} new task` } }}
      />
      {/* 溝の濃さがopacity.switchTrack、無効のときがopacity.switchTrackDisabled */}
      <Stack direction="row" spacing={1}>
        <Switch slotProps={{ input: { 'aria-label': `${title} off` } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': `${title} off and disabled` } }} />
        <Switch disabled defaultChecked slotProps={{ input: { 'aria-label': `${title} on and disabled` } }} />
      </Stack>
    </Stack>
  );
}

export default function OpacityTokens() {
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Stack sx={{ flex: '1 1 220px' }}>
        <Sample title="Default" />
      </Stack>
      {/* opacityの値もCSS変数なので、囲んだ要素で上書きできる */}
      <Stack
        sx={{
          flex: '1 1 220px',
          '--mui-opacity-inputPlaceholder': '0.7',
          '--mui-opacity-inputUnderline': '0.9',
          '--mui-opacity-switchTrack': '0.6',
          '--mui-opacity-switchTrackDisabled': '0.3',
        }}
      >
        <Sample title="Stronger" />
      </Stack>
    </Stack>
  );
}
