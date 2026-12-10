import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const noRipple = { MuiButtonBase: { defaultProps: { disableRipple: true } } };

// focusVisible に渡す値ごとの輪郭。どれもキーボードでフォーカスした状態を最初から描く
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
  {
    label: "outlineColor: '#7b1fa2'",
    theme: createTheme({ focusVisible: { outlineColor: '#7b1fa2' }, components: noRipple }),
  },
  {
    label: 'outline + boxShadow',
    theme: createTheme({
      focusVisible: { outlineColor: '#ffffff', outlineOffset: 0, boxShadow: '0 0 0 4px #193146' },
      components: noRipple,
    }),
  },
  {
    label: 'boxShadow only',
    theme: createTheme({
      focusVisible: { outlineColor: 'transparent', boxShadow: '0 0 0 3px #1976d2' },
      components: noRipple,
    }),
  },
];

// 輪郭の形を2列に並べる
const StyleGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(1),
}));

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品を、上下の中央をそろえて横に並べる
const PartRow = styled(Stack)({
  alignItems: 'center',
});

export default function FocusRingStyles() {
  return (
    <StyleGrid>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <PartRow direction="row" spacing={2}>
              <Button variant="contained" className="Mui-focusVisible">
                Save
              </Button>
              <Button variant="outlined" className="Mui-focusVisible">
                Cancel
              </Button>
              <Checkbox defaultChecked className="Mui-focusVisible" slotProps={{ input: { 'aria-label': 'Done' } }} />
            </PartRow>
          </Surface>
        </ThemeProvider>
      ))}
    </StyleGrid>
  );
}
