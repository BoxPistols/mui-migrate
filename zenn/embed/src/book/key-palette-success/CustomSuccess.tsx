import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// mainだけを渡す。light・dark・contrastTextはmainから計算される
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;
type Shade = (typeof SHADES)[number];

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// successの色を地にした見本。どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  fontSize: theme.typography.body2.fontSize,
  color: (theme.vars ?? theme).palette.success.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.success[shade] },
  })),
}));

export default function CustomSuccess() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2} sx={{ maxWidth: 520 }}>
        <Alert>The task was marked as done.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="success">
            Complete
          </Button>
          <Button variant="outlined" color="success">
            Reopen
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <ShadeSwatch key={shade} shade={shade}>
              {shade}: {theme.palette.success[shade]}
            </ShadeSwatch>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
