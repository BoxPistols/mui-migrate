import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// MD3のButtonの5つの色の形（elevated・filled・tonal・outlined・text）を、
// Material UIの3つのvariantと、styledの部品のvariantsで描いたもの。
// 読んでいる画面がダークでも、両方の列をライトの既定のテーマで描く
const light = createTheme();

// MD3の基準の配色（ライト）の色の役割と値。この見本はこの値そのものを見せるので、テーマの色に置き換えず、名前を付けてここにまとめる
const MD3 = {
  primary: '#6750a4',
  onPrimary: '#ffffff',
  secondaryContainer: '#e8def8',
  onSecondaryContainer: '#1d192b',
  surface: '#fef7ff',
  surfaceContainerLow: '#f7f2fa',
  onSurface: '#1d1b20',
  onSurfaceVariant: '#49454f',
  outlineVariant: '#cac4d0',
} as const;

// ボタンの左端を縦にそろえるための、ラベルの幅
const LABEL_WIDTH = 170;

type Md3ButtonStyle = 'elevated' | 'filled' | 'tonal' | 'outlined' | 'text';

// 2つの列を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// テーマの地の色と文字の色で塗る箱。入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// MD3の面の色（surface）と、その上の文字の色（on surface）で塗る箱
const Md3Surface = styled(Surface)({
  backgroundColor: MD3.surface,
  color: MD3.onSurface,
});

// ボタンの左に置く等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  width: LABEL_WIDTH,
  flexShrink: 0,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// MD3のButtonの形。丸い角と文字の形は共通で、色の形はmd3のpropsで選ぶ。
// md3は見た目のためだけのpropsなので、元のButtonには渡さない
const Md3Button = styled(Button, { shouldForwardProp: (prop) => prop !== 'md3' })<{ md3: Md3ButtonStyle }>(({ theme }) => ({
  borderRadius: 9999,
  paddingInline: theme.spacing(3),
  textTransform: 'none',
  letterSpacing: '0.00625rem',
  variants: [
    {
      props: { md3: 'elevated' },
      style: {
        backgroundColor: MD3.surfaceContainerLow,
        color: MD3.primary,
        boxShadow: (theme.vars ?? theme).shadows[1],
        '&:hover': { backgroundColor: MD3.surfaceContainerLow },
      },
    },
    { props: { md3: 'filled' }, style: { backgroundColor: MD3.primary, color: MD3.onPrimary } },
    { props: { md3: 'tonal' }, style: { backgroundColor: MD3.secondaryContainer, color: MD3.onSecondaryContainer } },
    { props: { md3: 'outlined' }, style: { borderColor: MD3.outlineVariant, color: MD3.onSurfaceVariant } },
    { props: { md3: 'text' }, style: { paddingInline: theme.spacing(1.5), color: MD3.primary } },
  ],
}));

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <CodeLabel>{label}</CodeLabel>
      {children}
    </Stack>
  );
}

export default function ButtonStyles() {
  return (
    <ThemeProvider theme={light}>
      <Columns>
        <Surface spacing={1.5}>
          <Typography variant="subtitle2" component="p">
            Material UI variants
          </Typography>
          <Row label='variant="contained"'>
            <Button variant="contained">Add task</Button>
          </Row>
          <Row label='variant="outlined"'>
            <Button variant="outlined">Add task</Button>
          </Row>
          <Row label='variant="text"'>
            <Button>Add task</Button>
          </Row>
        </Surface>
        <Md3Surface spacing={1.5}>
          <Typography variant="subtitle2" component="p">
            MD3 button styles (variant + styled)
          </Typography>
          <Row label="elevated">
            <Md3Button md3="elevated" variant="contained">
              Add task
            </Md3Button>
          </Row>
          <Row label="filled">
            <Md3Button md3="filled" variant="contained" disableElevation>
              Add task
            </Md3Button>
          </Row>
          <Row label="tonal">
            <Md3Button md3="tonal" variant="contained" disableElevation>
              Add task
            </Md3Button>
          </Row>
          <Row label="outlined">
            <Md3Button md3="outlined" variant="outlined">
              Add task
            </Md3Button>
          </Row>
          <Row label="text">
            <Md3Button md3="text">Add task</Md3Button>
          </Row>
        </Md3Surface>
      </Columns>
    </ThemeProvider>
  );
}
