import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

// compact レシピのうち、ここに並べた部品のぶん。画面のコードには size を書いていない
const compact = createTheme({
  components: {
    MuiButton: { ...SMALL, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiIconButton: { ...SMALL, styleOverrides: { sizeSmall: { padding: 4 } } },
    MuiTextField: SMALL,
    MuiOutlinedInput: { styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) } },
    MuiChip: SMALL,
    MuiCheckbox: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButton: { styleOverrides: { sizeSmall: { minHeight: 32, paddingTop: 3, paddingBottom: 3 } } },
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
  },
});

const COLUMNS: { label: string; theme: Theme; heights: string[] }[] = [
  { label: 'Default (medium)', theme: createTheme(), heights: ['36.5', '40', '56', '32', '42', '38', '48.5', '32'] },
  { label: 'compact recipe', theme: compact, heights: ['32', '32', '32', '24', '38', '24', '32', '26'] },
];

// 入力欄の幅（px）。高さだけを比べるので、幅は左右で同じにする
const FIELD_WIDTH = 150;

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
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

// 測った高さと部品を横に並べる1行
const SizeRow = styled(Stack)({
  alignItems: 'center',
});

// 測った高さ（px）
const Height = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  width: theme.spacing(5.5),
  flexShrink: 0,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄の高さだけを比べるので、ラベルは付けない（読み上げ用の名前はaria-labelで付ける）
const TitleField = styled(TextField)({
  width: FIELD_WIDTH,
});

const PARTS = [
  <Button key="button" variant="contained">
    Save
  </Button>,
  <IconButton key="icon-button" aria-label="Delete task">
    <DeleteIcon />
  </IconButton>,
  <TitleField key="text-field" defaultValue="Write report" slotProps={{ htmlInput: { 'aria-label': 'Title' } }} />,
  <Chip key="chip" label="Open" />,
  <Checkbox key="checkbox" defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />,
  <Switch key="switch" defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />,
  <ToggleButtonGroup key="toggle" value="list" aria-label="View">
    <ToggleButton value="list">List</ToggleButton>
    <ToggleButton value="board">Board</ToggleButton>
  </ToggleButtonGroup>,
  <Pagination key="pagination" count={3} page={1} />,
];

export default function Sizes() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {COLUMNS.map(({ label, theme, heights }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <ThemeName>{label}</ThemeName>
            {PARTS.map((part, index) => (
              <SizeRow key={part.key} direction="row" spacing={1}>
                <Height>{heights[index]}</Height>
                {part}
              </SizeRow>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
