import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, responsiveFontSizes, styled } from '@mui/material/styles';

// h1〜h6のfontSizeが、sm・md・lgの幅ごとのメディアクエリになる
const theme = responsiveFontSizes(createTheme());

const VARIANTS = ['h1', 'h3', 'h5', 'h6'] as const;
const SURFACE_MAX_WIDTH = 560;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: SURFACE_MAX_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function Responsive() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Stack spacing={1}>
          {VARIANTS.map((variant) => (
            <Typography key={variant} variant={variant}>
              Tasks ({variant})
            </Typography>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
