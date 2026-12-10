import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// main だけを渡す。light・dark・contrastText は、main から計算される
const theme = createTheme({
  palette: {
    primary: { main: '#00695c' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;

export default function CustomPrimary() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained">Save</Button>
          <Button variant="outlined">Cancel</Button>
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <Box
              key={shade}
              sx={{ px: 2, py: 1, borderRadius: 1, bgcolor: `primary.${shade}`, color: 'primary.contrastText' }}
            >
              {shade}: {theme.palette.primary[shade]}
            </Box>
          ))}
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
