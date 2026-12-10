import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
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

// 影をすべて消すときは、Paper の輪郭を別に書かないと面の境目が見えなくなる
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default shadows', theme: createTheme() },
  { label: 'softShadows()', theme: createTheme({ shadows: softShadows() }) },
  { label: "Array(25).fill('none')", theme: createTheme({ shadows: Array(25).fill('none') as Shadows }) },
];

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

// 影の段を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

export default function ShadowSets() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Sheet>elevation 1</Sheet>
            <Paper elevation={8}>
              <MenuList dense>
                <MenuItem>Edit</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuList>
            </Paper>
            <Sheet elevation={24}>Delete this task?</Sheet>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
