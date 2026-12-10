import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { Duration } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();
const NAMES: (keyof Duration)[] = ['shortest', 'shorter', 'leavingScreen', 'enteringScreen', 'short', 'standard', 'complex'];
const LONGEST = Math.max(...NAMES.map((name) => plain.transitions.duration[name]));

const NAME_WIDTH = 120;
const VALUE_WIDTH = 52;
const BAR_HEIGHT = 14;

const DurationRow = styled(Stack)({
  alignItems: 'center',
});

// 名前と値は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const DurationName = styled(Typography)({
  width: NAME_WIDTH,
  flex: 'none',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const DurationValue = styled(Typography)({
  width: VALUE_WIDTH,
  flex: 'none',
  textAlign: 'right',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

// 棒が伸びられる幅。名前と値の間の残りをすべて使う
const BarTrack = styled('div')({
  flex: 1,
  minWidth: 0,
});

// 棒の長さは行ごとに違うので、CSS変数で受け取る
const DurationBar = styled('div')(({ theme }) => ({
  height: BAR_HEIGHT,
  width: 'var(--length)',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  // shape.borderRadiusは数か文字。数なら掛け、文字ならcalcにする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

export default function Durations() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 560 }}>
      {NAMES.map((name) => {
        const ms = plain.transitions.duration[name];
        return (
          <DurationRow key={name} direction="row" spacing={1.5}>
            <DurationName component="code">{name}</DurationName>
            {/* 棒の長さを時間に比例させる */}
            <BarTrack>
              <DurationBar style={{ '--length': `${(ms / LONGEST) * 100}%` } as CSSProperties} />
            </BarTrack>
            <DurationValue component="code">{ms}ms</DurationValue>
          </DurationRow>
        );
      })}
    </Stack>
  );
}
