import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// focusVisibleを有効にしたテーマ。applyFocusVisible() はフォーカスの線のスタイルを返す
const theme = createTheme({ focusVisible: true });
const POSITIONS = ['outset', 'inset'] as const;

export default function FocusRing() {
  return (
    <ThemeProvider theme={theme}>
      <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
        {POSITIONS.map((position) => (
          <Stack key={position} spacing={1}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13, color: 'text.primary' }}>
              applyFocusVisible(&apos;{position}&apos;)
            </Typography>
            {/* 見本ではフォーカスできないので、:focus-visibleのときのスタイルを最初から当てる */}
            <Box
              sx={[
                { width: 200, px: 2, py: 1.5, borderRadius: 1, bgcolor: 'action.hover', color: 'text.primary', fontSize: 14 },
                (t) => t.applyFocusVisible(position),
              ]}
            >
              Write report
            </Box>
          </Stack>
        ))}
      </Stack>
    </ThemeProvider>
  );
}
