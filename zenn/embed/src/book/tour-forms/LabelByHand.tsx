import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// テーマの設定に頼らない形なので、既定のテーマで描いて確かめる
const theme = createTheme();

// 入力欄の上に置くラベル。文字はbody2（14px）にし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// 補足の文。左右の余白を消して、ラベルと左をそろえる
const FieldHelperText = styled(FormHelperText)({ marginLeft: 0, marginRight: 0 });

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function LabelByHand() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Caption variant="caption">Default theme</Caption>
        <Stack direction="row" spacing={2}>
          <FormControl required fullWidth>
            <FieldLabel htmlFor="task-name">Name</FieldLabel>
            <OutlinedInput id="task-name" placeholder="e.g. Write docs" aria-describedby="task-name-help" />
            <FieldHelperText id="task-name-help">Up to 50 characters</FieldHelperText>
          </FormControl>
          <FormControl fullWidth>
            <FieldLabel id="task-status-label">Status</FieldLabel>
            <Select labelId="task-status-label" id="task-status" defaultValue="open">
              <MenuItem value="open">Open</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
