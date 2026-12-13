import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// paletteに色doneを足すときの3つの宣言と、それぞれが型を通す場所。1つ欠けると、その場所が型のエラーになる
type Pair = { declaration: string; module: string; usage: string; where: string };

const pairs: Pair[] = [
  {
    declaration: 'interface PaletteOptions { done?: … }',
    module: "'@mui/material/styles'",
    usage: 'createTheme({ palette: { done: { main: … } } })',
    where: 'テーマを作るところ',
  },
  {
    declaration: 'interface Palette { done: … }',
    module: "'@mui/material/styles'",
    usage: 'theme.palette.done.main',
    where: 'テーマの値を読むところ',
  },
  {
    declaration: 'interface ButtonPropsColorOverrides { done: true }',
    module: "'@mui/material/Button'",
    usage: '<Button color="done">',
    where: '部品のcolorに渡すところ',
  },
];

const Rows = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 24px 1fr',
  alignItems: 'stretch',
  rowGap: theme.spacing(1),
  width: '100%',
}));

const Card = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1, 1.25),
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: theme.spacing(0.5),
}));

const Code = styled('code')({ fontFamily: 'monospace', fontSize: 12, overflowWrap: 'anywhere' });

const Note = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary }));

const Arrow = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
  fontSize: 16,
}));

const Heading = styled(Typography)(({ theme }) => ({ fontSize: 12, fontWeight: 700, color: theme.palette.text.secondary }));

function PairRow({ pair }: { pair: Pair }) {
  return (
    <>
      <Card variant="outlined">
        <Code>{pair.declaration}</Code>
        <Note>declare module {pair.module}</Note>
      </Card>
      <Arrow aria-hidden>→</Arrow>
      <Card variant="outlined">
        <Code>{pair.usage}</Code>
        <Note>{pair.where}</Note>
      </Card>
    </>
  );
}

export default function PaletteDeclarations() {
  return (
    <Box sx={{ width: '100%' }}>
      <Rows>
        <Heading>宣言</Heading>
        <span />
        <Heading>型が通るようになるところ</Heading>
        {pairs.map((pair) => (
          <PairRow key={pair.declaration} pair={pair} />
        ))}
      </Rows>
    </Box>
  );
}
