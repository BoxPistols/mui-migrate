import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 文字の3つの値だけを変える。ほかのキーは既定値のまま
const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});

const KEYS = ['primary', 'secondary', 'disabled'] as const;

export default function CustomText() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
        <Stack spacing={0.5}>
          {KEYS.map((key) => (
            <Box key={key} sx={{ color: `text.${key}` }}>
              text.{key}: {theme.palette.text[key]}
            </Box>
          ))}
        </Stack>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <TextField label="Title" defaultValue="Review the plan" helperText="Shown in the list" />
          <TextField label="Owner" defaultValue="Unassigned" disabled />
        </Stack>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
      </Stack>
    </ThemeProvider>
  );
}
