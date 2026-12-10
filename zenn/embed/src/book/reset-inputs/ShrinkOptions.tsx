import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const ROWS: { label: string; theme: Theme }[] = [
  { label: 'A. Default', theme: createTheme() },
  {
    // TextField の既定値で shrink を渡す。FormControl と Select で組んだ欄には届かない
    label: 'B. MuiTextField slotProps.inputLabel.shrink',
    theme: createTheme({ components: { MuiTextField: { defaultProps: { slotProps: { inputLabel: { shrink: true } } } } } }),
  },
  {
    // InputLabel だけに shrink を渡す。枠の切れ目が開かず、線がラベルを横切る
    label: 'C. MuiInputLabel shrink only',
    theme: createTheme({ components: { MuiInputLabel: { defaultProps: { shrink: true } } } }),
  },
  {
    // label レシピ。ラベルを枠の上に出し、枠の切れ目を作らない
    label: 'D. label recipe',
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

export default function ShrinkOptions() {
  return (
    <Stack spacing={1} sx={{ width: '100%' }}>
      {ROWS.map(({ label, theme }, index) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ px: 2, py: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1.5, alignItems: 'end' }}>
              <TextField size="small" label="Title" />
              <FormControl size="small">
                <InputLabel id={`status-${index}`}>Status</InputLabel>
                <Select labelId={`status-${index}`} label="Status" defaultValue="">
                  <MenuItem value="open">Open</MenuItem>
                </Select>
              </FormControl>
              <TextField size="small" label="Assignee" defaultValue="Alex" />
            </Box>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
