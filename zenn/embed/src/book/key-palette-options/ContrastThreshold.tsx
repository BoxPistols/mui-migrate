import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, getContrastRatio, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// しきい値だけを変えたテーマを3つ作り、同じ地の色でgetContrastText()の答えを比べる
const THRESHOLDS = [3, 4.5, 7];
const THEMES = THRESHOLDS.map((contrastThreshold) => createTheme({ palette: { contrastThreshold } }));
const BACKGROUNDS = ['#1976d2', '#ed6c02', '#2e7d32', '#9c27b0', '#0288d1', '#00897b'];

// 6つの見本が1行に収まる幅
const SWATCH_WIDTH = 84;

// 見本を横に並べる行。幅が足りないときは折り返す
const SwatchRow = styled(Stack)({ flexWrap: 'wrap' });

// 地の色と、しきい値ごとに決まる文字の色は、見本ごとに違う値なのでCSS変数で受け取る。
// 2行の文字が見本の幅に収まるように、文字を小さくして行を詰める
const ContrastSwatch = styled('div')(({ theme }) => ({
  width: SWATCH_WIDTH,
  padding: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  fontSize: theme.typography.pxToRem(13),
  lineHeight: 1.4,
  backgroundColor: 'var(--swatch-color)',
  color: 'var(--swatch-text)',
}));

export default function ContrastThreshold() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {THEMES.map((theme, index) => (
        <Stack key={THRESHOLDS[index]} spacing={1}>
          <Typography variant="subtitle2">contrastThreshold: {THRESHOLDS[index]}</Typography>
          <SwatchRow direction="row" spacing={1} useFlexGap>
            {BACKGROUNDS.map((background) => (
              <ContrastSwatch
                key={background}
                style={
                  {
                    '--swatch-color': background,
                    '--swatch-text': theme.palette.getContrastText(background),
                  } as CSSProperties
                }
              >
                {background}
                <br />
                {getContrastRatio(background, '#fff').toFixed(2)}
              </ContrastSwatch>
            ))}
          </SwatchRow>
        </Stack>
      ))}
      <Typography variant="body2" color="textSecondary">
        The second line is the contrast ratio against white.
      </Typography>
    </Stack>
  );
}
