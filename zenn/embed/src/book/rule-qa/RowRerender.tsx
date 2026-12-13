import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// mui-migrateの速さの測定（visual-test/bench）で、同じ見た目の行を3,000行描き直した時間の中央の値。
// 2026-12-13、Apple M2・Chromium 159で12回測った結果。端末が違えば値は変わる
type Row = { label: string; code: string; ms: number };

const rows: Row[] = [
  { label: '行ごとにBoxとsx', code: '<Box sx={…}>', ms: 65.7 },
  { label: '行ごとにstyledの部品', code: "styled('div')", ms: 51.0 },
  { label: '親の1つのsxに子のセレクタ', code: "sx={{ '& .row': … }}", ms: 32.0 },
];

const MAX = 70;

const Chart = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '220px 1fr',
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

function BarRow({ row }: { row: Row }) {
  return (
    <>
      <Name>
        <NameText>{row.label}</NameText>
        <Code>{row.code}</Code>
      </Name>
      <Track>
        <Bar style={{ '--ratio': row.ms / MAX } as React.CSSProperties} />
        <Value>{row.ms.toFixed(1)}ms</Value>
      </Track>
    </>
  );
}

export default function RowRerender() {
  return (
    <Box sx={{ width: '100%' }}>
      <Chart>
        {rows.map((row) => (
          <BarRow key={row.label} row={row} />
        ))}
      </Chart>
      <Caption>同じ見た目の行を3,000行描き直した時間（中央の値）。2026-12-13、Apple M2・Chromium 159で12回測った。端末が違えば値は変わる</Caption>
    </Box>
  );
}
