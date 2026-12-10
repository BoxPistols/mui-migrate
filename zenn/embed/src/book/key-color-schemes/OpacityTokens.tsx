import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 220;

// 既定の側と上書きした側を、同じ幅で左右に並べる
const Column = styled(Stack)({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
});

// opacityの値もCSS変数なので、囲んだ要素で上書きできる
const StrongerOpacity = styled(Column)({
  '--mui-opacity-inputPlaceholder': '0.7',
  '--mui-opacity-inputUnderline': '0.9',
  '--mui-opacity-switchTrack': '0.6',
  '--mui-opacity-switchTrackDisabled': '0.3',
});

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2">{title}</Typography>
      {/* プレースホルダーの濃さがopacity.inputPlaceholder、下線の濃さがopacity.inputUnderline */}
      {/* 下線を持つのはstandardとfilledだけなので、この欄だけstandardで描く。ラベルは付けない */}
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
      <Column>
        <Sample title="Default" />
      </Column>
      <StrongerOpacity>
        <Sample title="Stronger" />
      </StrongerOpacity>
    </Stack>
  );
}
