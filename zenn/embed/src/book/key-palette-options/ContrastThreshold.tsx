import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, getContrastRatio } from '@mui/material/styles';

// しきい値だけを変えたテーマを3つ作り、同じ地の色でgetContrastText()の答えを比べる
const THRESHOLDS = [3, 4.5, 7];
const THEMES = THRESHOLDS.map((contrastThreshold) => createTheme({ palette: { contrastThreshold } }));
const BACKGROUNDS = ['#1976d2', '#ed6c02', '#2e7d32', '#9c27b0', '#0288d1', '#00897b'];

export default function ContrastThreshold() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {THEMES.map((theme, index) => (
        <Box key={THRESHOLDS[index]}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            contrastThreshold: {THRESHOLDS[index]}
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {BACKGROUNDS.map((background) => (
              <Box
                key={background}
                sx={{
                  width: 84,
                  px: 1,
                  py: 1,
                  borderRadius: 1,
                  fontSize: 13,
                  lineHeight: 1.4,
                  bgcolor: background,
                  color: theme.palette.getContrastText(background),
                }}
              >
                {background}
                <br />
                {getContrastRatio(background, '#fff').toFixed(2)}
              </Box>
            ))}
          </Stack>
        </Box>
      ))}
      <Typography variant="body2" color="textSecondary">
        The second line is the contrast ratio against white.
      </Typography>
    </Stack>
  );
}
