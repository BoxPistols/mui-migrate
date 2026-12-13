import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// MUI Systemの「Performance tradeoffs」の表の「Time normalized」の値。素の要素を1,000個描く行が100ms
type Row = { label: string; code: string; ms: number };

const rows: Row[] = [
  { label: 'a. 素の要素', code: '<div className="…">', ms: 100 },
  { label: 'b. 部品', code: '<Div>', ms: 112 },
  { label: 'c. styledの部品', code: '<StyledDiv>', ms: 181 },
  { label: 'd. Box', code: '<Box sx={…}>', ms: 296 },
];

const MAX = 300;

const Chart = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '180px 1fr',
  alignItems: 'center',
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(1.25),
  width: '100%',
}));

const Name = styled('div')({ display: 'flex', flexDirection: 'column' });

const NameText = styled(Typography)({ fontSize: 14, fontWeight: 700 });

const Code = styled('code')(({ theme }) => ({ fontFamily: 'monospace', fontSize: 12, color: theme.palette.text.secondary }));

const Track = styled('div')({ display: 'flex', alignItems: 'center' });

// 棒の長さは値に比例させる。幅はCSS変数で渡す
const Bar = styled('div')(({ theme }) => ({
  height: 20,
  width: 'calc(var(--ratio) * 85%)',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.primary.main,
}));

const Value = styled(Typography)(({ theme }) => ({ fontSize: 13, marginLeft: theme.spacing(1), fontVariantNumeric: 'tabular-nums' }));

const Caption = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary, marginTop: theme.spacing(1.5) }));

// 同じ見た目の要素を1,000個描いたときの時間（公式の表の値）
export default function RenderTimes() {
  return (
    <Box sx={{ width: '100%' }}>
      <Chart>
        {rows.map((row) => (
          <Row key={row.label} row={row} />
        ))}
      </Chart>
      <Caption>要素を1,000個描いたときの時間。素の要素を100msにそろえた値（MUI System「Performance tradeoffs」の表）</Caption>
    </Box>
  );
}

function Row({ row }: { row: Row }) {
  return (
    <>
      <Name>
        <NameText>{row.label}</NameText>
        <Code>{row.code}</Code>
      </Name>
      <Track>
        <Bar style={{ '--ratio': row.ms / MAX } as React.CSSProperties} />
        <Value>{row.ms}ms</Value>
      </Track>
    </>
  );
}
