import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// テーマの型にbrandを足し、colorのpropでbrandを選べる部品にも足す
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Badge' {
  interface BadgePropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Checkbox' {
  interface CheckboxPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Switch' {
  interface SwitchPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/LinearProgress' {
  interface LinearProgressPropsColorOverrides {
    brand: true;
  }
}

// 1回めのテーマのaugmentColorで、mainからlight・dark・contrastTextを作る
const base = createTheme();
const theme = createTheme(base, {
  palette: {
    brand: base.palette.augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
  },
});

const COLORS = ['primary', 'brand'] as const;

// 入れ子のテーマの地と文字の色で囲み、2つの色を左右に並べる箱。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
}));

// 部品を横に並べる行。折り返しと縦の位置はStackのpropsに無いので、ここに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function BrandColor() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {COLORS.map((color) => (
          <Stack key={color} spacing={1.5}>
            <CodeLabel>color=&quot;{color}&quot;</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained" color={color}>
                Save
              </Button>
              <Button variant="outlined" color={color}>
                Cancel
              </Button>
              <Button color={color}>Details</Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1.5} useFlexGap>
              <Chip label="In progress" color={color} />
              <Chip label="Todo" color={color} variant="outlined" />
              <Badge badgeContent={4} color={color}>
                <MailIcon color="action" />
              </Badge>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Checkbox defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Switch defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Notify me' } }} />
            </ControlRow>
            <LinearProgress variant="determinate" value={60} color={color} aria-label="Completed tasks" />
            <Typography color={color}>3 tasks due today</Typography>
          </Stack>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
