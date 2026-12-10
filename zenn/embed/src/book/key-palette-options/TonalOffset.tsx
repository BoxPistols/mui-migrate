import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';
import type { Palette } from '@mui/material/styles';

// mainだけを渡し、lightとdarkをtonalOffsetから計算させる
const OFFSETS: Palette['tonalOffset'][] = [0.1, 0.2, 0.4, { light: 0.5, dark: 0.1 }];
const SHADES = ['light', 'main', 'dark'] as const;

export default function TonalOffset() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {OFFSETS.map((tonalOffset) => {
        const { palette } = createTheme({ palette: { tonalOffset, primary: { main: '#1976d2' } } });
        const { primary } = palette;
        const label = typeof tonalOffset === 'number' ? String(tonalOffset) : JSON.stringify(tonalOffset);
        return (
          <Box key={label}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              tonalOffset: {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              {SHADES.map((shade) => (
                <Box
                  key={shade}
                  sx={{
                    width: 150,
                    px: 1.5,
                    py: 1,
                    borderRadius: 1,
                    fontSize: 13,
                    lineHeight: 1.4,
                    bgcolor: primary[shade],
                    // 明るくしたlightでも読めるように、文字の色は地ごとに決める
                    color: palette.getContrastText(primary[shade]),
                  }}
                >
                  {shade}
                  <br />
                  {primary[shade]}
                </Box>
              ))}
            </Stack>
          </Box>
        );
      })}
    </Stack>
  );
}
