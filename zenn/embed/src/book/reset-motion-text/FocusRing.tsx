import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// どちらもリップルを止めている。左はそれだけ、右はテーマの focusVisible で輪郭を出す（ripple レシピ）。
// キーボードでフォーカスした状態（Mui-focusVisible）を、すべての部品に最初から付けて描く
const noRipple = {
  MuiButtonBase: { defaultProps: { disableRipple: true } },
  MuiButton: { defaultProps: { disableElevation: true } },
};

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'disableRipple only', theme: createTheme({ components: noRipple }) },
  { label: 'disableRipple + focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
];

const FOCUSED = 'Mui-focusVisible';

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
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

// 部品を、上下の中央をそろえて横に並べる
const PartRow = styled(Stack)({
  alignItems: 'center',
});

export default function FocusRing() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <PartRow direction="row" spacing={2}>
              <Button variant="contained" className={FOCUSED}>
                Save
              </Button>
              <Button variant="outlined" className={FOCUSED}>
                Cancel
              </Button>
              <IconButton aria-label="Delete task" className={FOCUSED}>
                <DeleteIcon />
              </IconButton>
            </PartRow>
            <PartRow direction="row" spacing={2}>
              <Checkbox defaultChecked className={FOCUSED} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Chip label="Open" onClick={() => {}} className={FOCUSED} />
            </PartRow>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" className={FOCUSED} />
              <Tab label="Mine" />
            </Tabs>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
