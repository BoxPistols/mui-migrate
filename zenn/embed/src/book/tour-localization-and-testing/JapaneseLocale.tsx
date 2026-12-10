import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TablePagination from '@mui/material/TablePagination';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { jaJP } from '@mui/material/locale';

// 2つめの引数にlocaleを渡すと、TablePaginationが自分で出す文言がその言語になる
const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'createTheme({ … }, jaJP)', theme: createTheme({}, jaJP) },
];

export default function JapaneseLocale() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', px: 2, pt: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <TablePagination component="div" count={42} page={0} rowsPerPage={10} rowsPerPageOptions={[10, 25]} onPageChange={() => {}} />
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
