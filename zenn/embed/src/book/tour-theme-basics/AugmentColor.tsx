// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const base = createTheme({ palette: { contrastThreshold: 4.5 } });
// mainだけを渡し、light・dark・contrastTextをaugmentColorで作る
const done = base.palette.augmentColor({ color: { main: '#2e7d32' }, name: 'done' });

// 見本では型の宣言を足さないため、作った色をprimaryに入れてButtonに当てる
const theme = createTheme({ palette: { primary: done } });

const KEYS = ['light', 'main', 'dark', 'contrastText'] as const;

// 色見本の四角の大きさ
const SWATCH_MIN_WIDTH = 110;
const SWATCH_HEIGHT = 40;

// 色見本と、その下の名前と値
const SwatchItem = styled('div')({ flex: `1 1 ${SWATCH_MIN_WIDTH}px` });

// 色は見本ごとに違うので、CSS変数で受け取る
const Swatch = styled('div')(({ theme }) => ({
  height: SWATCH_HEIGHT,
  marginBottom: theme.spacing(0.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: 'var(--swatch-color)',
}));

const SwatchText = styled(Typography)({ display: 'block', fontFamily: 'monospace' });

export default function AugmentColor() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {KEYS.map((key) => (
          <SwatchItem key={key}>
            <Swatch style={{ '--swatch-color': done[key] } as CSSProperties} />
            <SwatchText variant="caption">done.{key}</SwatchText>
            <SwatchText variant="caption" color="textSecondary">
              {done[key]}
            </SwatchText>
          </SwatchItem>
        ))}
      </Stack>
      <ThemeProvider theme={theme}>
        <div>
          <Button variant="contained">Done</Button>
        </div>
      </ThemeProvider>
    </Stack>
  );
}
