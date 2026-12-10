import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import OutlinedInput from '@mui/material/OutlinedInput';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'shape.borderRadius: 4 (default)', theme: createTheme() },
  { label: 'shape.borderRadius: 12', theme: createTheme({ shape: { borderRadius: 12 } }) },
];

const SURFACE_WIDTH = 300;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  width: SURFACE_WIDTH,
  maxWidth: '100%',
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// テーマの設定を等幅で見せる見出し。どのvariantにも無い13pxなので、行の高さを変えないよう大きさをここに書く
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body1,
  fontFamily: 'monospace',
  fontSize: theme.typography.pxToRem(13),
}));

// ボタンとAvatarを、上下の中央をそろえて並べる行。幅が足りないときは折り返す
const ActionRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

const SummaryPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

export default function Corners() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <CodeLabel>{label}</CodeLabel>
            <ActionRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Avatar variant="rounded">TL</Avatar>
            </ActionRow>
            <OutlinedInput size="small" defaultValue="Write report" inputProps={{ 'aria-label': 'Task name' }} />
            <ToggleButtonGroup size="small" value="all" aria-label="Task filter">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
            <SummaryPaper variant="outlined">Paper: 3 tasks due today</SummaryPaper>
            <Alert severity="info">Alert: 1 task is overdue</Alert>
            <Box>
              {/* Chipの角はshape.borderRadiusを使わない（高さの半分の16px） */}
              <Chip label="Chip: not affected" />
            </Box>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
