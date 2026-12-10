import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, alpha, createTheme, styled, useTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 右: MD3 の状態の層の濃さ（ポインター 8%、フォーカス 10%）を hoverOpacity と focusOpacity に入れたテーマ。
// action.hover は hoverOpacity から計算されないので、既定の 4% のまま残る
const md3Opacity = createTheme({
  palette: {
    primary: { main: '#6750a4' },
    action: { hoverOpacity: 0.08, focusOpacity: 0.1 },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'hoverOpacity 0.08, focusOpacity 0.1', theme: md3Opacity },
];

// 色見本の四角の大きさ
const SWATCH_WIDTH = 32;
const SWATCH_HEIGHT = 24;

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

// 上下の余白を詰めたListItemButton
const CompactItemButton = styled(ListItemButton)(({ theme }) => ({
  paddingTop: theme.spacing(0.5),
  paddingBottom: theme.spacing(0.5),
}));

// 色見本の四角。塗る色はテーマから計算した値なので、CSS変数--swatch-colorで受け取る
const SwatchColor = styled('div')(({ theme }) => ({
  width: SWATCH_WIDTH,
  height: SWATCH_HEIGHT,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: 'var(--swatch-color)',
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// ポインターを乗せたときの地の色は見本では出せないので、部品のスタイルと同じ式で塗った箱で見せる
function Swatch({ label, color }: { label: string; color: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <SwatchColor style={{ '--swatch-color': color } as CSSProperties} />
      <Typography variant="caption">{label}</Typography>
    </Stack>
  );
}

function Swatches() {
  const theme = useTheme();
  const { action, primary } = theme.palette;
  return (
    <Stack spacing={1}>
      <Swatch label={`Button text, hover: primary ${action.hoverOpacity}`} color={alpha(primary.main, action.hoverOpacity)} />
      <Swatch label={`ListItemButton, hover: action.hover`} color={action.hover} />
    </Stack>
  );
}

export default function StateLayers() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <Paper variant="outlined">
              <MenuList dense>
                <MenuItem>All tasks</MenuItem>
                <MenuItem selected>Open (selected)</MenuItem>
                <MenuItem className="Mui-focusVisible">Done (focused)</MenuItem>
              </MenuList>
            </Paper>
            <Paper variant="outlined">
              <CompactItemButton selected className="Mui-focusVisible">
                <ListItemText primary="Selected and focused" />
              </CompactItemButton>
            </Paper>
            <Swatches />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
