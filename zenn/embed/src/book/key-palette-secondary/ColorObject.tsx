import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { purple } from '@mui/material/colors';
import { createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 同じpurpleを渡しても、primaryとsecondaryでは使われる段が違う
const theme = createTheme({
  palette: {
    primary: purple,
    secondary: purple,
  },
});

const INTENTS = ['primary', 'secondary'] as const;
const SHADES = ['light', 'main', 'dark'] as const;

// 3つの見本を同じ幅で並べる
const SWATCH_WIDTH = 150;

// 見本を横に並べる行。幅が足りないときは折り返す
const SwatchRow = styled(Stack)({ flexWrap: 'wrap' });

// 上で作ったテーマから読んだ色を見せる。色は見本ごとに違う値なので、CSS変数で受け取る
const Swatch = styled('div')(({ theme }) => ({
  width: SWATCH_WIDTH,
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  fontSize: theme.typography.body2.fontSize,
  backgroundColor: 'var(--swatch-color)',
  color: 'var(--swatch-text)',
}));

export default function ColorObject() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {INTENTS.map((intent) => (
        <Stack key={intent} spacing={1}>
          <Typography variant="body2">{intent}: purple</Typography>
          <SwatchRow direction="row" spacing={1} useFlexGap>
            {SHADES.map((shade) => (
              <Swatch
                key={shade}
                style={
                  {
                    '--swatch-color': theme.palette[intent][shade],
                    '--swatch-text': theme.palette[intent].contrastText,
                  } as CSSProperties
                }
              >
                {shade}: {theme.palette[intent][shade]}
              </Swatch>
            ))}
          </SwatchRow>
        </Stack>
      ))}
    </Stack>
  );
}
