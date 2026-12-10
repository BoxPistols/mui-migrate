import Stack from '@mui/material/Stack';
import TablePagination from '@mui/material/TablePagination';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { jaJP } from '@mui/material/locale';

// 2つめの引数にlocaleを渡すと、TablePaginationが自分で出す文言がその言語になる
const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'createTheme({ … }, jaJP)', theme: createTheme({}, jaJP) },
];

// 入れ子のテーマの地の色と文字の色で描く、枠のある面
const LocalePanel = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  padding: theme.spacing(1.5, 2, 0),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function JapaneseLocale() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <LocalePanel>
            <Caption variant="caption">{label}</Caption>
            <TablePagination component="div" count={42} page={0} rowsPerPage={10} rowsPerPageOptions={[10, 25]} onPageChange={() => {}} />
          </LocalePanel>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
