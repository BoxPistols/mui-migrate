import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 上は、採らなかった形。ラベルを枠の線の上に固定する。ラベルはscale(0.75)で縮んだまま（12px）
// 下は、この本が採る形（labelのレシピ）。ラベルを枠の外の上に置く。画面のコードは上下で同じ
const ROWS: { id: string; label: string; theme: Theme }[] = [
  {
    id: 'pinned',
    label: 'Not adopted: label pinned on the outline (shrink + notched)',
    theme: createTheme({
      components: {
        MuiInputLabel: { defaultProps: { shrink: true } },
        MuiOutlinedInput: { defaultProps: { notched: true } },
      },
    }),
  },
  {
    id: 'above',
    label: 'Adopted: label above the field (label recipe)',
    theme: createTheme({
      components: {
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
        MuiOutlinedInput: { defaultProps: { notched: false } },
        MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
      },
    }),
  },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1.5, 2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄を3列に並べ、枠の下をそろえる
const FieldRow = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  alignItems: 'end',
  gap: theme.spacing(1.5),
}));

export default function ShrinkOptions() {
  return (
    <Stack spacing={1} sx={{ width: '100%' }}>
      {ROWS.map(({ id, label, theme }) => (
        <ThemeProvider key={id} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <FieldRow>
              <TextField size="small" label="Title" placeholder="What needs doing" />
              {/* TextFieldを使わずにFormControlで組んだ欄 */}
              <FormControl size="small">
                <InputLabel id={`status-${id}`}>Status</InputLabel>
                <Select labelId={`status-${id}`} label="Status" defaultValue="open">
                  <MenuItem value="open">Open</MenuItem>
                  <MenuItem value="done">Done</MenuItem>
                </Select>
              </FormControl>
              <TextField size="small" label="Assignee" defaultValue="Alex" />
            </FieldRow>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
