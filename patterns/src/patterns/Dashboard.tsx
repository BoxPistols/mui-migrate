import type { ReactNode } from 'react';
import { Box, Button, Link, Paper, Skeleton, Typography } from '@mui/material';
import CloudOffIcon from '@mui/icons-material/CloudOffOutlined';
import BarChartIcon from '@mui/icons-material/BarChart';
import { StateView } from './StateView';
import { styled } from '@mui/material/styles';

export type Metric = { label: string; unit: string; status: 'loading' | 'error' | 'success'; value: number | null; diff?: number; note?: string };
export type Series = { status: 'loading' | 'error' | 'success'; items: { label: string; value: number }[] };
export type DashboardProps = { period: string; metrics: Metric[]; series: Series; onRetry?: (what: string) => void };

const MAX_SERIES = 5;
/** 100万以上は万・億・兆に丸める。正確な値はtitleと補足に残す */
export function compact(v: number): string {
  const a = Math.abs(v);
  if (a >= 1e12) return `${(v / 1e12).toFixed(1)}兆`;
  if (a >= 1e8) return `${(v / 1e8).toFixed(1)}億`;
  if (a >= 1e6) return `${Math.round(v / 1e4).toLocaleString('ja-JP')}万`;
  return v.toLocaleString('ja-JP');
}
export function topItems(items: Series['items']) {
  const s = [...items].sort((a, b) => b.value - a.value);
  if (s.length <= MAX_SERIES) return s;
  const rest = s.slice(MAX_SERIES);
  return [...s.slice(0, MAX_SERIES), { label: `その他 ${rest.length}件`, value: rest.reduce((t, x) => t + x.value, 0) }];
}

function MetricCard({ m, onRetry }: { m: Metric; onRetry?: () => void }) {
  let body: ReactNode;
  if (m.status === 'loading') body = <><Skeleton animation={false} width="70%" height={40} /><Skeleton animation={false} width="50%" /></>;
  else if (m.status === 'error') body = <Box role="alert"><MetricCardText variant="body2" color="error">読み込めませんでした</MetricCardText><MetricCardButton size="small" onClick={onRetry}>再読み込み</MetricCardButton></Box>;
  else if (m.value === null) body = <><Typography variant="h5" component="p" aria-label="データなし">—</Typography><Typography variant="body2" color="textSecondary">{m.note ?? 'まだ集計がありません'}</Typography></>;
  else body = <>
    <Typography variant="h5" component="p" title={`${m.value.toLocaleString('ja-JP')}${m.unit}`} noWrap>{compact(m.value)}<MetricCardUnit component="span" variant="body2">{m.unit}</MetricCardUnit></Typography>
    <Typography variant="body2" color="textSecondary" noWrap title={m.note}>{m.diff === undefined ? m.note : `前月より ${m.diff > 0 ? '+' : m.diff < 0 ? '−' : '±'}${compact(Math.abs(m.diff))}${m.unit}`}</Typography>
  </>;
  return <MetricCardPaper><MetricCardLabel variant="body2" noWrap title={m.label}>{m.label}</MetricCardLabel>{body}</MetricCardPaper>;
}

export function Dashboard({ period, metrics, series, onRetry }: DashboardProps) {
  const items = topItems(series.items), max = Math.max(1, ...items.map((i) => i.value));
  return (
    <DashboardContainer>
      <Box sx={{ p: { '@': 2, '@720': 3 }, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box><Typography variant="h5" component="h1">利用状況</Typography><Typography variant="body2" color="textSecondary">{period}</Typography></Box>
        <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { '@': 'repeat(2, minmax(0,1fr))', '@720': 'repeat(4, minmax(0,1fr))' } }}>{metrics.map((m) => <MetricCard key={m.label} m={m} onRetry={() => onRetry?.(m.label)} />)}</Box>
        <Paper sx={{ p: { '@': 2, '@720': 3 } }}>
          <DashboardRow><Typography variant="h6" component="h2">部署別の利用回数</Typography>{series.status === 'success' && items.length > 0 && <DashboardLink href="#" variant="body2">一覧で見る</DashboardLink>}</DashboardRow>
          {series.status === 'loading' && Array.from({ length: 5 }, (_, i) => <Skeleton key={i} animation={false} height={28} width={`${90 - i * 14}%`} />)}
          {series.status === 'error' && <StateView compact tone="error" icon={<CloudOffIcon />} title="グラフを読み込めませんでした" body="上の指標は最新です。" action={<Button variant="outlined" size="small" onClick={() => onRetry?.('series')}>再読み込み</Button>} />}
          {series.status === 'success' && items.length === 0 && <StateView compact icon={<BarChartIcon />} title="この期間の利用はありません" body="部署を設定したユーザーが利用すると、ここに回数が出ます。" action={<Button variant="outlined" size="small">集計の対象を設定する</Button>} />}
          {series.status === 'success' && items.length > 0 && (
            <DashboardList>
              {items.map((i) => (
                <SeriesRow key={i.label}>
                  <Typography variant="body2" noWrap title={i.label}>{i.label}</Typography>
                  <SeriesTrack><SeriesBar rest={i.label.startsWith('その他')} style={{ width: `${Math.max(1, (i.value / max) * 100)}%` }} /></SeriesTrack>
                  <DashboardItemText variant="body2" title={`${i.value.toLocaleString('ja-JP')}回`}>{compact(i.value)}回</DashboardItemText>
                </SeriesRow>))}
            </DashboardList>
          )}
        </Paper>
      </Box>
    </DashboardContainer>
  );
}

const MetricCardText = styled(Typography)({
  fontWeight: 600,
});

const MetricCardButton = styled(Button)(({ theme }) => ({
  marginLeft: theme.spacing(-0.75),
  marginTop: theme.spacing(0.5),
}));

const MetricCardUnit = styled(Typography)(({ theme }) => ({
  marginLeft: theme.spacing(0.5),
})) as typeof Typography;

const MetricCardPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  minHeight: 116,
  minWidth: 0,
}));

const MetricCardLabel = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontWeight: 600,
}));

const DashboardContainer = styled('div')(({ theme }) => ({
  containerType: 'inline-size',
  backgroundColor: (theme.vars || theme).palette.background.default,
}));

const DashboardRow = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const DashboardLink = styled(Link)({
  flexShrink: 0,
});

const DashboardList = styled('ul')(({ theme }) => ({
  margin: theme.spacing(0),
  padding: theme.spacing(0),
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.25),
}));

const DashboardItemText = styled(Typography)({
  textAlign: 'right',
  fontVariantNumeric: 'tabular-nums',
});

const SeriesRow = styled('li')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) auto',
  columnGap: theme.spacing(2),
  rowGap: theme.spacing(0.5),
  alignItems: 'center',
  [theme.containerQueries.up(720)]: { gridTemplateColumns: '180px minmax(0,1fr) 88px' },
}));

const SeriesTrack = styled('div')(({ theme }) => ({
  gridColumn: '1 / -1',
  order: 3,
  height: 12,
  borderRadius: `calc(0.5 * ${(theme.vars || theme).shape.borderRadius})`,
  backgroundColor: (theme.vars || theme).palette.action.hover,
  [theme.containerQueries.up(720)]: { gridColumn: 'auto', order: 0 },
}));

// 棒の長さは値ごとに変わるのでstyleで渡す（styledに渡すと値の数だけクラスができる）
const SeriesBar = styled('div', { shouldForwardProp: (p) => p !== 'rest' })<{ rest: boolean }>(({ theme }) => ({
  height: '100%',
  borderRadius: 'inherit',
  backgroundColor: (theme.vars || theme).palette.primary.main,
  variants: [{ props: { rest: true }, style: { backgroundColor: (theme.vars || theme).palette.text.secondary } }],
}));
