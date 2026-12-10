import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右は、MD3の基準の配色（ライト）の色を、対応するpaletteのキーに入れただけのテーマ。
// 角・影・文字の形は変えていない
const md3Colors = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff' },
    secondary: { main: '#625b71', contrastText: '#ffffff' },
    error: { main: '#b3261e', contrastText: '#ffffff' },
    background: { default: '#fef7ff', paper: '#f7f2fa' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'MD3 baseline colors in palette', theme: md3Colors },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときは折り返す横並び。向きと間隔は、使う側でStackのpropsに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

// 入力欄の上に置くラベル。入力欄との間を4px空け、文字はlabelのレシピと同じ14pxにする
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

// CardContentは最後の子の下の余白だけ24pxなので、ほかの辺と同じ16pxにそろえる
const TaskCardContent = styled(CardContent)(({ theme }) => ({
  '&:last-child': { paddingBottom: theme.spacing(2) },
}));

export default function ColorMapping() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }, index) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Button color="error">Delete</Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Chip label="Open" color="primary" />
              <Chip label="Review" variant="outlined" />
              <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify' } }} />
              <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
            </ControlRow>
            {/* 入れ子のテーマには描く側のラベルの設定が届かないので、ラベルを入力欄の上に置く形を画面のコードで組む */}
            <FormControl size="small">
              <FieldLabel htmlFor={`color-mapping-assignee-${index}`}>Assignee</FieldLabel>
              <OutlinedInput id={`color-mapping-assignee-${index}`} defaultValue="Alex" />
            </FormControl>
            <Card>
              <TaskCardContent>
                <Typography variant="subtitle2">Write release notes</Typography>
                <Typography variant="body2" color="textSecondary">
                  Due Friday
                </Typography>
              </TaskCardContent>
            </Card>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
