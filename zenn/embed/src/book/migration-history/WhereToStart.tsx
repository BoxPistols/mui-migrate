import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// いまのバージョンから、どの節（または章）を順に読むか。上の段から順に1段ずつ上げる
type Route = { from: string; steps: string[] };

const routes: Route[] = [
  { from: 'v3', steps: ['v3からv4へ', 'v4からv5へ', 'v5からv6へ', '以下はv6と同じ'] },
  { from: 'v4', steps: ['v4からv5へ', 'v5からv6へ', '以下はv6と同じ'] },
  { from: 'v5', steps: ['v5からv6へ', '以下はv6と同じ'] },
  { from: 'v6', steps: ['章「v7へのアップグレード」', '以下はv7と同じ'] },
  { from: 'v7', steps: ['章「v9へのアップグレード」'] },
];

const Table = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '64px 1fr',
  alignItems: 'center',
  rowGap: theme.spacing(1),
  columnGap: theme.spacing(1.5),
  width: '100%',
}));

const Steps = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(0.5),
}));

const Arrow = styled('span')(({ theme }) => ({ color: theme.palette.text.secondary, fontSize: 14 }));

const Caption = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary, marginTop: theme.spacing(1.5) }));

function StepChip({ label }: { label: string }) {
  if (label.startsWith('以下は')) return <Chip label={label} size="small" variant="outlined" />;
  return <Chip label={label} size="small" color={label.startsWith('章') ? 'primary' : 'default'} />;
}

function RouteRow({ route }: { route: Route }) {
  return (
    <>
      <Chip label={route.from} />
      <Steps>
        {route.steps.map((step, i) => (
          <Steps key={step}>
            {i > 0 ? <Arrow aria-hidden>→</Arrow> : null}
            <StepChip label={step} />
          </Steps>
        ))}
      </Steps>
    </>
  );
}

export default function WhereToStart() {
  return (
    <Box sx={{ width: '100%' }}>
      <Table>
        {routes.map((route) => (
          <RouteRow key={route.from} route={route} />
        ))}
      </Table>
      <Caption>灰色はこの章の節、青はこの本のほかの章。v8は無いので、v7からv9へ上げる。v9で削除された非推奨のAPIの書き換えは、章「非推奨のAPIからの移行」にある。v0.xからv1への移行は、この章の「v0.xからv1へ」の節にある</Caption>
    </Box>
  );
}
