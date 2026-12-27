import { Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const rows: [string, string, string, string, string, string][] = [
  ['その場で編集', '1項目だけ直す', '1', '不要', '見たまま直せる', '項目が増えると保存の単位が曖昧になる'],
  ['ダイアログ', '取り消せない操作の確認。1つだけの判断', '0〜1', '不要', '全画面を覆う。短い内容だけ', 'URLが無い。戻る操作で消える。長い内容は読めない'],
  ['ドロワー（横から出る面）', '一覧を見ながら1件の中身を確かめる', '2〜3', 'あると良い', '全画面になる', '入力が増えると一覧と行き来できなくなる'],
  ['専用ページ', '入力や閲覧が主な目的。中断や共有がある', '4以上', '必要', 'そのまま1列になる', '画面が増える。一覧に戻る道が要る'],
];
const ask = ['人にURLで渡すことがあるか → あるなら専用ページ', '入力は4項目以上か → 以上なら専用ページ', '元の一覧を見ながら進めるか → 見るならドロワー', '取り消せない操作の直前か → そうならダイアログ', 'どれでもない → その場で編集'];

export function Guide() {
  return (
    <GuideContainer className="frame" data-frame="guide/surface/pc">
      <Typography variant="h5" component="h1">どの面で見せるか</Typography>
      <GuideText variant="body1" color="textSecondary">ダイアログを最初の候補にしない。上から順に確かめ、最初に当てはまったものを使う。項目数の境目は初期案なので、チームで決め直す。</GuideText>
      <GuidePaper><GuideHeading variant="h6" component="h2">確かめる順番</GuideHeading><GuideList>{ask.map((a) => <Typography component="li" variant="body1" key={a}>{a}</Typography>)}</GuideList></GuidePaper>
      <GuideScrollablePaper tabIndex={0} role="region" aria-label="面の比較">
        <GuideTable>
          <TableHead><TableRow>{['面', '向く場面', '入力の数', 'URL', 'スマホ', '弱いところ'].map((h) => <GuideHTableCell key={h}>{h}</GuideHTableCell>)}</TableRow></TableHead>
          <TableBody>{rows.map((r) => <TableRow key={r[0]}>{r.map((c, i) => <GuideCell key={i}>{c}</GuideCell>)}</TableRow>)}</TableBody>
        </GuideTable>
      </GuideScrollablePaper>
    </GuideContainer>
  );
}

const GuideContainer = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  maxWidth: 1240,
  backgroundColor: (theme.vars || theme).palette.background.default,
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(4),
  },
}));

const GuideText = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const GuidePaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
}));

const GuideHeading = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(1),
})) as typeof Typography;

const GuideList = styled('ol')(({ theme }) => ({
  margin: theme.spacing(0),
  paddingLeft: theme.spacing(3),
  '& li': {
    marginBottom: theme.spacing(0.5),
  },
}));

const GuideScrollablePaper = styled(Paper)({
  overflowX: 'auto',
});

const GuideTable = styled(Table)({
  minWidth: 960,
});

const GuideHTableCell = styled(TableCell)({
  whiteSpace: 'nowrap',
});

// 面の名前は太字。面・入力の数・URLは短いので折り返さない
const GuideCell = styled(TableCell)({
  '&:first-of-type': { fontWeight: 600 },
  '&:nth-of-type(1), &:nth-of-type(3), &:nth-of-type(4)': { whiteSpace: 'nowrap' },
});
