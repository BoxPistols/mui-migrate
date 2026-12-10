import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// buttonのバリアントはButton・Fab・Tab・ToggleButtonの文字に使われる
const customTheme = createTheme({
  typography: {
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ["button: textTransform 'none', fontWeight 600", customTheme],
];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

const ButtonRow = styled(Stack)(({ theme }) => ({
  flexWrap: 'wrap',
  alignItems: 'center',
  marginBottom: theme.spacing(1.5),
}));

// extendedのFabは、アイコンと文字の間をアイコンの側の余白で空ける
const FabIcon = styled(AddIcon)(({ theme }) => ({
  marginRight: theme.spacing(1),
}));

const FilterTabs = styled(Tabs)(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
}));

export default function ButtonText() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <ButtonRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Cancel</Button>
              <Button size="small">Small</Button>
              <Fab variant="extended" size="medium" color="primary">
                <FabIcon />
                New task
              </Fab>
            </ButtonRow>
            <FilterTabs value={0} aria-label="Task filters">
              <Tab label="All tasks" />
              <Tab label="Mine" />
            </FilterTabs>
            <ToggleButtonGroup value="list" exclusive size="small" aria-label="Layout">
              <ToggleButton value="list">List</ToggleButton>
              <ToggleButton value="board">Board</ToggleButton>
            </ToggleButtonGroup>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
