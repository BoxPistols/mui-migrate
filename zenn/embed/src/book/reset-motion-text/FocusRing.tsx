import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// どちらもリップルを止めている。左はそれだけ、右はテーマの focusVisible で輪郭を出す（ripple レシピ）。
// キーボードでフォーカスした状態（Mui-focusVisible）を、すべての部品に最初から付けて描く
const noRipple = {
  MuiButtonBase: { defaultProps: { disableRipple: true } },
  MuiButton: { defaultProps: { disableElevation: true } },
};

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'disableRipple only', theme: createTheme({ components: noRipple }) },
  { label: 'disableRipple + focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
];

const FOCUSED = 'Mui-focusVisible';

export default function FocusRing() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary', minWidth: 0, alignItems: 'flex-start' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Button variant="contained" className={FOCUSED}>
                Save
              </Button>
              <Button variant="outlined" className={FOCUSED}>
                Cancel
              </Button>
              <IconButton aria-label="Delete task" className={FOCUSED}>
                <DeleteIcon />
              </IconButton>
            </Stack>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Checkbox defaultChecked className={FOCUSED} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Chip label="Open" onClick={() => {}} className={FOCUSED} />
            </Stack>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" className={FOCUSED} />
              <Tab label="Mine" />
            </Tabs>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
