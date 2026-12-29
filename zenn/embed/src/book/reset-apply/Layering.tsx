import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme, ThemeOptions } from '@mui/material/styles';

// プロジェクトにすでにあるテーマの設定（色・角・フォント）
const base: ThemeOptions = {
  palette: { primary: { main: '#00695c' }, secondary: { main: '#6a1b9a' } },
  shape: { borderRadius: 6 },
  typography: { fontFamily: 'system-ui, sans-serif' },
};

// リセットの設定の一部（flat、corners、compact、text、label のレシピから抜き出したもの）
const reset: ThemeOptions = {
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) },
    },
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) },
    },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
};

// 2つめの引数に渡したものが、1つめの上に深く重なる。typographyはfontFamilyを残したままbuttonだけが変わる。
// 左は重ねる前なので、影・大きさ・入力欄のラベルはMUIの既定のまま
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'createTheme(base): MUI defaults', theme: createTheme(base) },
  { label: 'createTheme(base, reset)', theme: createTheme(base, reset) },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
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

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

export default function Layering() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Actions direction="row">
                    <Chip label="Open" color="secondary" />
                    <Stack direction="row" spacing={1}>
                      <Button variant="outlined">Cancel</Button>
                      <Button variant="contained">Save</Button>
                    </Stack>
                  </Actions>
                </Stack>
              </CardContent>
            </Card>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
