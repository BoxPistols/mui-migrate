import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

const FIELD_WIDTH = 220;

// 2つの入力欄の幅をそろえる
const TaskField = styled(TextField)({
  width: FIELD_WIDTH,
});

// どの部品にもcolorを指定していない。errorのpropだけでpalette.error.mainになる
export default function ErrorFields() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <TaskField error required label="Task title" defaultValue="" helperText="Enter a title." />
        <TaskField error label="Due date" defaultValue="2026-13-01" helperText="Use a valid date." />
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
