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
