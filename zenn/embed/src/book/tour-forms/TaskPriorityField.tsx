import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export default function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id="task-priority-label">
        Priority
      </FormLabel>
      <RadioGroup row aria-labelledby="task-priority-label" name="priority" defaultValue="normal">
        <FormControlLabel value="high" control={<Radio />} label="High" />
        <FormControlLabel value="normal" control={<Radio />} label="Normal" />
      </RadioGroup>
    </FormControl>
  );
}
