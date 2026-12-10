import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// buttonのバリアントはButton・Fab・Tab・ToggleButtonの文字に使われる
const customTheme = createTheme({
  typography: {
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ["button: textTransform 'none', fontWeight 600", customTheme],
];

export default function ButtonText() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 1.5 }}>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Cancel</Button>
              <Button size="small">Small</Button>
              <Fab variant="extended" size="medium" color="primary">
                <AddIcon sx={{ mr: 1 }} />
                New task
              </Fab>
            </Stack>
            <Tabs value={0} aria-label="Task filters" sx={{ mb: 1.5 }}>
              <Tab label="All tasks" />
              <Tab label="Mine" />
            </Tabs>
            <ToggleButtonGroup value="list" exclusive size="small" aria-label="Layout">
              <ToggleButton value="list">List</ToggleButton>
              <ToggleButton value="board">Board</ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
