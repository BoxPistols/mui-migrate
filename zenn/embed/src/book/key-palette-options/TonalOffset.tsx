import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { Palette } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// mainだけを渡し、lightとdarkをtonalOffsetから計算させる
const OFFSETS: Palette['tonalOffset'][] = [0.1, 0.2, 0.4, { light: 0.5, dark: 0.1 }];
const SHADES = ['light', 'main', 'dark'] as const;

// 3つの見本を同じ幅で並べる
const SWATCH_WIDTH = 150;

// 見本を横に並べる行。幅が足りないときは折り返す
const SwatchRow = styled(Stack)({ flexWrap: 'wrap' });

// tonalOffsetごとに作ったテーマから読んだ色を見せる。色は見本ごとに違う値なので、CSS変数で受け取る。
// 2行の文字で見本が高くなりすぎないように、文字を小さくして行を詰める
const ShadeSwatch = styled('div')(({ theme }) => ({
  width: SWATCH_WIDTH,
  padding: theme.spacing(1, 1.5),
  borderRadius: theme.shape.borderRadius,
  fontSize: theme.typography.pxToRem(13),
  lineHeight: 1.4,
  backgroundColor: 'var(--swatch-color)',
  color: 'var(--swatch-text)',
}));

export default function TonalOffset() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {OFFSETS.map((tonalOffset) => {
        const { palette } = createTheme({ palette: { tonalOffset, primary: { main: '#1976d2' } } });
        const { primary } = palette;
        const label = typeof tonalOffset === 'number' ? String(tonalOffset) : JSON.stringify(tonalOffset);
        return (
          <Stack key={label} spacing={1}>
            <Typography variant="subtitle2">tonalOffset: {label}</Typography>
            <SwatchRow direction="row" spacing={1} useFlexGap>
              {SHADES.map((shade) => (
                <ShadeSwatch
                  key={shade}
                  style={
                    {
                      '--swatch-color': primary[shade],
                      // 明るくしたlightでも読めるように、文字の色は地ごとに決める
                      '--swatch-text': palette.getContrastText(primary[shade]),
                    } as CSSProperties
                  }
                >
                  {shade}
                  <br />
                  {primary[shade]}
                </ShadeSwatch>
              ))}
            </SwatchRow>
          </Stack>
        );
      })}
    </Stack>
  );
}
