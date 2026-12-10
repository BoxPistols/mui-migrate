import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export default function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      {/* 入力欄のラベルと大きさをそろえて、文字をbody2（14px）にする。1か所だけの指定なのでsxで書く */}
      <FormLabel component="legend" id="task-priority-label" sx={{ typography: 'body2' }}>
        Priority
      </FormLabel>
      <RadioGroup row aria-labelledby="task-priority-label" name="priority" defaultValue="normal">
        <FormControlLabel value="high" control={<Radio />} label="High" />
        <FormControlLabel value="normal" control={<Radio />} label="Normal" />
      </RadioGroup>
    </FormControl>
  );
}
