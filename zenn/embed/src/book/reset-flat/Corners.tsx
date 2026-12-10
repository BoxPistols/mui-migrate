import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// corners レシピ: Chip の角を shape.borderRadius にそろえる
const corners = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

// corners に足して、Pagination と IconButton の丸もそろえる
const cornersPlus = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
    MuiPagination: { defaultProps: { shape: 'rounded' } },
    MuiIconButton: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'corners recipe', theme: corners },
  { label: '+ Pagination, IconButton', theme: cornersPlus },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときに折り返すChipの並び
const ChipRow = styled(Stack)({
  flexWrap: 'wrap',
});

// ポインターを乗せたときの地を、最初から描いたIconButton
const HoveredIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
}));

// 角を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

export default function Corners() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Stack direction="row" spacing={1}>
              <Button variant="contained" size="small">
                Save
              </Button>
              <Button variant="outlined" size="small">
                Cancel
              </Button>
            </Stack>
            {/* 角だけを比べるので、ラベルは付けない（読み上げ用の名前はaria-labelで付ける） */}
            <OutlinedInput size="small" defaultValue="Write report" inputProps={{ 'aria-label': 'Title' }} />
            <ChipRow direction="row" spacing={1} useFlexGap>
              <Chip label="Open" />
              <Chip label="Done" size="small" color="success" />
              <Chip label="Mine" size="small" variant="outlined" />
            </ChipRow>
            <Stack direction="row" spacing={1}>
              <HoveredIconButton aria-label="Edit task">
                <EditOutlinedIcon />
              </HoveredIconButton>
              <IconButton aria-label="Delete task">
                <DeleteOutlinedIcon />
              </IconButton>
            </Stack>
            <Pagination count={3} page={1} size="small" />
            <Sheet variant="outlined">Paper: 3 tasks</Sheet>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
