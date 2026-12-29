import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { ThemeProvider, createTheme, styled, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

const THEMES: { id: string; label: string; theme: Theme }[] = [
  { id: 'default', label: 'Default', theme: createTheme() },
  {
    // compact レシピ（--density props）の一部
    id: 'small',
    label: 'compact recipe',
    theme: createTheme({
      components: {
        MuiButton: { ...SMALL, styleOverrides: { sizeSmall: { minHeight: 32 } } },
        MuiOutlinedInput: { styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) } },
        MuiFormControl: SMALL,
        MuiCheckbox: SMALL,
        MuiChip: SMALL,
      },
    }),
  },
  {
    // compact レシピ（--density enhance）と同じ。touchTarget の既定は32px
    id: 'enhance',
    label: 'unstable_enhanceDensity',
    theme: enhanceDensity(createTheme(), { touchTarget: 32 }),
  },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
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

// 入力欄の上に置くラベル。3つとも同じ形にして、入力欄の高さの違いだけが見えるようにする
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// ボタンとChipを、上下の中央をそろえて並べる
const Actions = styled(Stack)({
  alignItems: 'center',
});

export default function ThreeWays() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ id, label, theme }) => (
        <ThemeProvider key={id} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <FormControl fullWidth>
              <FieldLabel htmlFor={`three-ways-title-${id}`}>Title</FieldLabel>
              <OutlinedInput id={`three-ways-title-${id}`} defaultValue="Write report" />
            </FormControl>
            <Actions direction="row" spacing={1}>
              <Button variant="contained">Save</Button>
              <Chip label="Open" />
            </Actions>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Done" />
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" />
              <Tab label="Mine" />
            </Tabs>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
