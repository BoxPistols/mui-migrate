import type { ReactNode } from 'react';
import { Paper, Typography } from '@mui/material';
import { styled, useColorScheme, useTheme, type Theme } from '@mui/material/styles';
import { colorNames, SHADOWS, SPACING, TYPES } from './token-list';

const px = (v: unknown, base = 16) => (typeof v === 'number' ? v : /rem$/.test(String(v)) ? parseFloat(String(v)) * base : parseFloat(String(v)));

/** テーマの値の一覧。値はすべてテーマから読むので、テーマを変えればここもFigmaの写しも変わる */
export function Tokens() {
  const theme = useTheme();
  const { mode } = useColorScheme();
  const palette = (theme as unknown as { colorSchemes: Record<string, { palette: Record<string, Record<string, string> | string> }> }).colorSchemes[mode === 'dark' ? 'dark' : 'light'].palette;
  const read = (name: string) => { const [g, k] = name.split('/'); const v = palette[g]; return typeof v === 'string' ? v : v[k]; };
  return (
    <Page>
      <Typography variant="h5" component="h1">デザイントークン</Typography>
      <Section title="色">
        <Grid>{colorNames.map((n) => <Cell key={n}><Swatch style={{ backgroundColor: `var(--mui-palette-${n.replace('/', '-')})` }} /><div><Typography variant="body2">{n}</Typography><Value variant="caption">{read(n)}</Value></div></Cell>)}</Grid>
      </Section>
      <Section title="文字">
        {TYPES.map((k) => { const t = theme.typography[k]; return <TypeRow key={k}><Value variant="caption">{k}　{px(t.fontSize)}px / {String(t.fontWeight)}</Value><Typography variant={k} component="div">利用状況を確認する Aa 123</Typography></TypeRow>; })}
      </Section>
      <Section title="余白">
        {SPACING.map((n) => <TypeRow key={n}><Value variant="caption">spacing({n})　{n * 8}px</Value><Bar style={{ width: n * 8 }} /></TypeRow>)}
      </Section>
      <Section title="角丸">
        <Cell><Corner /><Value variant="caption">shape.borderRadius　{px(theme.shape.borderRadius)}px</Value></Cell>
      </Section>
      <Section title="影">
        <Grid>{SHADOWS.map((n) => <Cell key={n}><Raised style={{ boxShadow: `var(--mui-shadows-${n})` }} /><Value variant="caption">shadows[{n}]</Value></Cell>)}</Grid>
      </Section>
    </Page>
  );
}

const Section = ({ title, children }: { title: string; children: ReactNode }) => <Block><Typography variant="h6" component="h2">{title}</Typography>{children}</Block>;

const line = (theme: Theme) => `1px solid ${(theme.vars || theme).palette.divider}`;
const Page = styled('div')(({ theme }) => ({ padding: theme.spacing(4), maxWidth: 1240, [theme.breakpoints.down('sm')]: { padding: theme.spacing(2) } }));
const Block = styled(Paper)(({ theme }) => ({ padding: theme.spacing(2), marginTop: theme.spacing(2), display: 'flex', flexDirection: 'column', gap: theme.spacing(1.5) }));
const Grid = styled('div')(({ theme }) => ({ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: theme.spacing(3, 2) }));
const Cell = styled('div')(({ theme }) => ({ display: 'flex', alignItems: 'center', gap: theme.spacing(1) }));
const Swatch = styled('div')(({ theme }) => ({ width: 32, height: 32, flex: 'none', borderRadius: (theme.vars || theme).shape.borderRadius, border: line(theme) }));
const Value = styled(Typography)(({ theme }) => ({ fontFamily: '"IBM Plex Mono", "IBM Plex Sans JP", monospace', color: (theme.vars || theme).palette.text.secondary, display: 'block' }));
const TypeRow = styled('div')(({ theme }) => ({ display: 'grid', gridTemplateColumns: '240px minmax(0, 1fr)', alignItems: 'center', gap: theme.spacing(2), overflowWrap: 'anywhere', [theme.breakpoints.down('md')]: { gridTemplateColumns: 'minmax(0, 1fr)', gap: 0 } }));
const Bar = styled('div')(({ theme }) => ({ height: 16, backgroundColor: (theme.vars || theme).palette.primary.main }));
const Corner = styled('div')(({ theme }) => ({ width: 64, height: 32, border: line(theme), borderRadius: (theme.vars || theme).shape.borderRadius }));
const Raised = styled('div')(({ theme }) => ({ width: 64, height: 32, flex: 'none', backgroundColor: (theme.vars || theme).palette.background.paper, borderRadius: (theme.vars || theme).shape.borderRadius }));
