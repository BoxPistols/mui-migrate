import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// lightだけをmainと離れた色にして、Alertのどこがlightを読むかを見分ける
const theme = createTheme({
  palette: {
    info: { main: '#0288d1', light: '#26a69a' },
  },
});

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

// 入れ子のテーマの地の色と文字の色で描く面。このテーマにはvarsが無いので、テーマの値をそのまま読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function LightInAlert() {
  return (
    <ThemeProvider theme={theme}>
      <Surface sx={{ maxWidth: 520 }}>
        <Typography variant="body2" sx={{ mb: 1 }}>
          main: {theme.palette.info.main} / light: {theme.palette.info.light}
        </Typography>
        <Stack spacing={2}>
          {VARIANTS.map((variant) => (
            <Alert key={variant} severity="info" variant={variant}>
              Tasks are sorted by due date ({variant}).
            </Alert>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
