import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右は、MD3の基準の配色（ライト）の色を、対応するpaletteのキーに入れただけのテーマ。
// 角・影・文字の形は変えていない
const md3Colors = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff' },
    secondary: { main: '#625b71', contrastText: '#ffffff' },
    error: { main: '#b3261e', contrastText: '#ffffff' },
    background: { default: '#fef7ff', paper: '#f7f2fa' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'MD3 baseline colors in palette', theme: md3Colors },
];

export default function ColorMapping() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Button color="error">Delete</Button>
            </Stack>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Chip label="Open" color="primary" />
              <Chip label="Review" variant="outlined" />
              <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify' } }} />
              <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
            </Stack>
            <TextField size="small" label="Assignee" defaultValue="Alex" />
            <Card>
              <CardContent sx={{ '&:last-child': { pb: 2 } }}>
                <Typography variant="subtitle2">Write release notes</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Due Friday
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
