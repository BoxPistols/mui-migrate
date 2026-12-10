import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 既定のテーマのまま、画面のコードでラベルを入力欄の上に置く。
// InputLabelを使わないので、テーマにlabelのレシピが無くてもラベルは動かない
const theme = createTheme();

// 既定のテーマで描く面
const Surface = styled(Stack)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄を3列に並べる
const FieldRow = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  alignItems: 'start',
  gap: theme.spacing(2),
}));

// 入力欄の上に置くラベル。FormLabelの文字は既定で16pxなので14px（body2）にし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// 入力欄の下の説明。outlinedのhelperTextの左右の余白（14px）を消して、ラベルと左をそろえる
const FieldHelp = styled(FormHelperText)({
  marginLeft: 0,
  marginRight: 0,
});

export default function ComposedLabel() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={1.5}>
        <ThemeName>Default theme + FormLabel and OutlinedInput in JSX</ThemeName>
        <FieldRow>
          <FormControl required size="small">
            <FieldLabel htmlFor="composed-title">Title</FieldLabel>
            <OutlinedInput id="composed-title" placeholder="What needs doing" />
          </FormControl>
          {/* Selectにはlabelを渡さない。FieldLabelのidをlabelIdで結ぶ */}
          <FormControl size="small">
            <FieldLabel id="composed-status-label">Status</FieldLabel>
            <Select labelId="composed-status-label" defaultValue="open">
              <MenuItem value="open">Open</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </Select>
          </FormControl>
          <FormControl error size="small">
            <FieldLabel htmlFor="composed-due">Due</FieldLabel>
            <OutlinedInput id="composed-due" aria-describedby="composed-due-help" />
            <FieldHelp id="composed-due-help">Enter a date</FieldHelp>
          </FormControl>
        </FieldRow>
      </Surface>
    </ThemeProvider>
  );
}
