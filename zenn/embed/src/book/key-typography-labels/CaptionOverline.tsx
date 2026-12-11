import FormControl from '@mui/material/FormControl';
import FormHelperText, { formHelperTextClasses } from '@mui/material/FormHelperText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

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

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

const FIELD_MAX_WIDTH = 280;

// 入力欄と、その下の補足の文字。箱の幅に合わせて縮み、広い箱では伸びすぎない。
// 枠のある入力欄の補足は、既定では左右に14pxの余白が付いて枠より内側に入るので、枠の左右にそろえる
const NameField = styled(FormControl)({
  width: '100%',
  maxWidth: FIELD_MAX_WIDTH,
  [`& .${formHelperTextClasses.contained}`]: {
    marginLeft: 0,
    marginRight: 0,
  },
});

export default function CaptionOverline() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme], index) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2} useFlexGap>
            <div>
              <Typography variant="overline" component="p" color="textSecondary">
                {label}
              </Typography>
              <NameField size="small">
                <OutlinedInput
                  placeholder="Task name"
                  inputProps={{ 'aria-label': 'Task name' }}
                  aria-describedby={`caption-overline-help-${index}`}
                />
                <FormHelperText id={`caption-overline-help-${index}`}>Use a short verb phrase.</FormHelperText>
              </NameField>
            </div>
            <Stepper activeStep={1}>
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
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
