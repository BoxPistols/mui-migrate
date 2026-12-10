import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

// variantの3つの種類と、errorを付けたとき。ラベル・入力欄・補足の文をまとめて描く
export default function TextFieldVariants() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <TextField id="task-name-outlined" label="Name" helperText='variant="outlined"' defaultValue="Write docs" />
      <TextField id="task-name-filled" variant="filled" label="Name" helperText='variant="filled"' defaultValue="Write docs" />
      <TextField id="task-name-standard" variant="standard" label="Name" helperText='variant="standard"' defaultValue="Write docs" />
      <TextField id="task-name-error" label="Name" error helperText="Enter a task name" />
    </Stack>
  );
}
