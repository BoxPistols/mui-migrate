import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import TextField from '@mui/material/TextField';

// どの部品にもcolorを指定していない。errorのpropだけでpalette.error.mainになる
export default function ErrorFields() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <TextField
          error
          required
          label="Task title"
          defaultValue=""
          helperText="Enter a title."
          sx={{ width: 220 }}
        />
        <TextField
          error
          variant="filled"
          label="Due date"
          defaultValue="2026-13-01"
          helperText="Use a valid date."
          sx={{ width: 220 }}
        />
        <TextField
          error
          variant="standard"
          label="Estimate"
          defaultValue="-2"
          helperText="Must be 0 or more."
          sx={{ width: 220 }}
        />
      </Stack>
      <FormControl error>
        <FormControlLabel required control={<Checkbox />} label="I have reviewed the task" />
        <FormHelperText>Check this box to continue.</FormHelperText>
      </FormControl>
      <Stepper activeStep={1}>
        <Step completed>
          <StepLabel>Draft</StepLabel>
        </Step>
        <Step>
          <StepLabel error>Review</StepLabel>
        </Step>
        <Step>
          <StepLabel>Done</StepLabel>
        </Step>
      </Stepper>
    </Stack>
  );
}
