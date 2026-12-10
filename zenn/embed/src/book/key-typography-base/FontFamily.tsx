import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

const defaultTheme = createTheme();

// fontFamilyを変えると、すべてのバリアントと、fontFamilyを直接読む部品（Chipなど）が変わる
const serifTheme = createTheme({
  typography: {
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', defaultTheme],
  ['fontFamily: Georgia, serif', serifTheme],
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

// ボタンとChipと入力欄を、上下の中央をそろえて並べる行。幅が足りないときは折り返す
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function FontFamily() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2} useFlexGap>
            <div>
              <Typography variant="overline" component="p" color="textSecondary">
                {label}
              </Typography>
              <Typography variant="h6">Today&apos;s tasks</Typography>
              <Typography variant="body2" color="textSecondary">
                3 tasks left. Review the release notes before Friday.
              </Typography>
            </div>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" />
              <OutlinedInput size="small" defaultValue="Write tests" inputProps={{ 'aria-label': 'Task name' }} />
            </ControlRow>
            <Typography variant="caption" component="p">
              button.letterSpacing: {theme.typography.button.letterSpacing ?? 'not set'}
            </Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
