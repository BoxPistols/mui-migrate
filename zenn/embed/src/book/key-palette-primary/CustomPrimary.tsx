import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// main だけを渡す。light・dark・contrastText は、main から計算される
const theme = createTheme({
  palette: {
    primary: { main: '#00695c' },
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

// primaryの色を地にした見本。どの色かはpropsで受け取り、variantsで切り替える
const ShadeSwatch = styled('div', { shouldForwardProp: (prop) => prop !== 'shade' })<{ shade: Shade }>(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  variants: SHADES.map((shade) => ({
    props: { shade },
    style: { backgroundColor: (theme.vars ?? theme).palette.primary[shade] },
  })),
}));

export default function CustomPrimary() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained">Save</Button>
          <Button variant="outlined">Cancel</Button>
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <ShadeSwatch key={shade} shade={shade}>
              {shade}: {theme.palette.primary[shade]}
            </ShadeSwatch>
          ))}
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
