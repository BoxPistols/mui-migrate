import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// captionはFormHelperTextとStepIconの数字に、overlineはTypographyだけで使われる
const customTheme = createTheme({
  typography: {
    caption: { fontSize: '0.8125rem', lineHeight: 1.5 },
    overline: { fontWeight: 500, letterSpacing: '0.12em' },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ['caption: 13px, overline: 500', customTheme],
];

export default function CaptionOverline() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <TextField
              size="small"
              label="Task name"
              helperText="Use a short verb phrase."
              sx={{ mb: 2, width: '100%', maxWidth: 280 }}
            />
            <Stepper activeStep={1} sx={{ mb: 2 }}>
              <Step>
                <StepLabel>Draft</StepLabel>
              </Step>
              <Step>
                <StepLabel>Review</StepLabel>
              </Step>
              <Step>
                <StepLabel>Done</StepLabel>
              </Step>
            </Stepper>
            <Typography variant="caption" component="p">
              Updated 5 minutes ago
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
