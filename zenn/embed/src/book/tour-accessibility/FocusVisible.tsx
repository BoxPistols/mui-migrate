import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'focusVisible: true', theme: createTheme({ focusVisible: true, palette: { contrastThreshold: 4.5 } }) },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// フォーカスの印を見比べる部品の並び
const Controls = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

// 見本は動かないので、キーボードでフォーカスされた状態をclassName="Mui-focusVisible"で最初から描く
export default function FocusVisible() {
  return (
    <Columns>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <Caption variant="caption">{label}</Caption>
            <Controls direction="row" spacing={2} useFlexGap>
              <Button variant="contained" className="Mui-focusVisible">Add task</Button>
              <Button className="Mui-focusVisible">Cancel</Button>
              <IconButton aria-label="Delete Review PR" className="Mui-focusVisible">
                <DeleteIcon />
              </IconButton>
              <Chip label="In progress" onClick={() => {}} className="Mui-focusVisible" />
            </Controls>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
