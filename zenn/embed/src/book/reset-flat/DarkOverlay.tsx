import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// flat レシピと同じ式。1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const noOverlay = { MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } } };

// 左: 既定のダーク。elevation の段に応じて、白の半透明の色が Paper の地に重なる
// 中: 重なる色だけを止めたもの。地と面が同じ色になり、境目が見えない
// 右: flat レシピ（重なる色を止め、影に1pxの輪郭を入れる）
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Dark (default)', theme: createTheme({ palette: { mode: 'dark' } }) },
  { label: 'backgroundImage: none', theme: createTheme({ palette: { mode: 'dark' }, components: noOverlay }) },
  {
    label: 'flat recipe',
    theme: createTheme({ palette: { mode: 'dark' }, shadows: softShadows(), components: noOverlay }),
  },
];

const LEVELS = [0, 1, 8, 24];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// elevationの段を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

export default function DarkOverlay() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            {LEVELS.map((level) => (
              <Sheet key={level} elevation={level}>
                elevation={level}
              </Sheet>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
