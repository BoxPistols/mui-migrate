import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled, useTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 表示する文字は、CSSテーマ変数を使わない既定のテーマで計算する
const plain = createTheme();
const FACTORS = [0.5, 1, 2, 3, 4, 6, 8, 12];

const LABEL_WIDTH = 150;
const BAR_HEIGHT = 16;

const ScaleRow = styled(Stack)({
  alignItems: 'center',
});

// 呼び方と戻り値は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const ScaleLabel = styled(Typography)({
  width: LABEL_WIDTH,
  flex: 'none',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

// 棒の幅は行ごとに違うので、CSS変数で受け取る
const ScaleBar = styled('div')(({ theme }) => ({
  height: BAR_HEIGHT,
  width: 'var(--bar-width)',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  // shape.borderRadiusは数か文字。数なら掛け、文字ならcalcにする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

export default function Scale() {
  const theme = useTheme();
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 520 }}>
      {FACTORS.map((factor) => (
        <ScaleRow key={factor} direction="row" spacing={2}>
          <ScaleLabel component="code">
            spacing({factor}) = {plain.spacing(factor)}
          </ScaleLabel>
          {/* 棒の幅にtheme.spacing() の値をそのまま使う */}
          <ScaleBar style={{ '--bar-width': theme.spacing(factor) } as CSSProperties} />
        </ScaleRow>
      ))}
    </Stack>
  );
}
