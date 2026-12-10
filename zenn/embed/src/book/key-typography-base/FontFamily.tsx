import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const defaultTheme = createTheme();

// fontFamilyを変えると、すべてのバリアントと、fontFamilyを直接読む部品（Chipなど）が変わる
const serifTheme = createTheme({
  typography: {
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', defaultTheme],
  ['fontFamily: Georgia, serif', serifTheme],
];

export default function FontFamily() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h6">Today&apos;s tasks</Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              3 tasks left. Review the release notes before Friday.
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" />
              <TextField size="small" label="Task name" defaultValue="Write tests" />
            </Stack>
            <Typography variant="caption" component="p">
              button.letterSpacing: {theme.typography.button.letterSpacing ?? 'not set'}
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
