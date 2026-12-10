import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 外のテーマ（接頭辞mui）の中に置くので、接頭辞を変える。
// 同じ接頭辞のままだと、中のThemeProviderはCSS変数を書き出さない
const theme = createTheme({
  cssVariables: { cssVarPrefix: 'task', colorSchemeSelector: 'data-theme' },
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});

export default function PrefixTheme() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Typography variant="body2" sx={{ width: 64 }}>
          mui
        </Typography>
        <Button variant="contained">Save</Button>
        <Chip label="In progress" color="primary" />
      </Stack>
      <ThemeProvider theme={theme}>
        <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ width: 64 }}>
              task
            </Typography>
            <Button variant="contained">Save</Button>
            <Chip label="In progress" color="primary" />
          </Stack>
          <Typography variant="body2" component="code" sx={{ display: 'block', mt: 1, fontFamily: 'monospace' }}>
            {theme.vars?.palette.primary.main}
          </Typography>
        </Box>
      </ThemeProvider>
    </Stack>
  );
}
