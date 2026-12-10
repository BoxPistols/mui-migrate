import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontSize: 14 (default)', createTheme()],
  // 14を基準に、すべてのremの値が13/14倍になる
  ['fontSize: 13', createTheme({ typography: { fontSize: 13 } })],
  ['fontSize: 16', createTheme({ typography: { fontSize: 16 } })],
];

// 3つのテーマを左右に並べて比べる
const PanelGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// AvatarとボタンとChipと入力欄を、上下の中央をそろえて並べる行。幅が足りないときは折り返す
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

// 入力欄の上に置くラベル。大きさをpxToRem(14)で書くと、fontSize: 13では13px、16では16pxになる。
// 既定の浮き上がるラベルは縮むと0.75倍になり、fontSize: 13では12pxを下回る
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

// remの値は桁が長いので、幅の狭い箱でも折り返す
const ThemeValues = styled(Typography)({
  overflowWrap: 'anywhere',
});

export default function FontSize() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme], index) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5} useFlexGap>
            <div>
              {/* fontSize: 13ではcaptionとoverlineが12pxを下回るので、subtitle2とbody2で書く */}
              <Typography variant="subtitle2" component="p" color="textSecondary">
                {label}
              </Typography>
              <Typography>Review the release notes before Friday.</Typography>
            </div>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Avatar>TL</Avatar>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" />
              <FormControl size="small">
                <FieldLabel htmlFor={`font-size-task-${index}`}>Task name</FieldLabel>
                <OutlinedInput id={`font-size-task-${index}`} defaultValue="Write tests" />
              </FormControl>
            </ControlRow>
            <ThemeValues variant="body2">
              body1: {theme.typography.body1.fontSize} / pxToRem(16): {theme.typography.pxToRem(16)}
            </ThemeValues>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}
