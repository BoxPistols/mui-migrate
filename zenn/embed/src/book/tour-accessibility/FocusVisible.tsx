import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'focusVisible: true', theme: createTheme({ focusVisible: true, palette: { contrastThreshold: 4.5 } }) },
];

// 見本は動かないので、キーボードでフォーカスされた状態をclassName="Mui-focusVisible"で最初から描く
export default function FocusVisible() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained" className="Mui-focusVisible">Add task</Button>
              <Button className="Mui-focusVisible">Cancel</Button>
              <IconButton aria-label="Delete Review PR" className="Mui-focusVisible">
                <DeleteIcon />
              </IconButton>
              <Chip label="In progress" onClick={() => {}} className="Mui-focusVisible" />
            </Stack>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
