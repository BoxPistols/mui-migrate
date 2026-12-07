import { Box, List, ListItem, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

// 見た目が同じ行を3通りの書き方で並べる。違いは書き方だけにする
export type Row = { id: number; name: string; progress: number };

export function RowsSxInline({ rows }: { rows: Row[] }) {
  return (
    <List>
      {rows.map((row) => (
        <ListItem
          key={row.id}
          sx={{ py: 1.5, px: { xs: 1, md: 2 }, borderBottom: 1, borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
        >
          <Typography sx={{ flex: 1, fontWeight: 'medium' }}>{row.name}</Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>{row.progress}%</Typography>
        </ListItem>
      ))}
    </List>
  );
}

// sx のオブジェクトを描画の外に出す書き方。参照は毎回同じになる
const ROW_SX = { py: 1.5, px: { xs: 1, md: 2 }, borderBottom: 1, borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } };
const NAME_SX = { flex: 1, fontWeight: 'medium' };
const PROGRESS_SX = { color: 'text.secondary', fontSize: 14 };

export function RowsSxHoisted({ rows }: { rows: Row[] }) {
  return (
    <List>
      {rows.map((row) => (
        <ListItem key={row.id} sx={ROW_SX}>
          <Typography sx={NAME_SX}>{row.name}</Typography>
          <Typography sx={PROGRESS_SX}>{row.progress}%</Typography>
        </ListItem>
      ))}
    </List>
  );
}

const RowItem = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  borderBottom: '1px solid',
  borderColor: theme.vars.palette.divider,
  '&:hover': { backgroundColor: theme.vars.palette.action.hover },
  [theme.breakpoints.up('md')]: { paddingLeft: theme.spacing(2), paddingRight: theme.spacing(2) },
}));
const RowName = styled(Typography)(({ theme }) => ({ flex: 1, fontWeight: theme.typography.fontWeightMedium }));
const RowProgress = styled(Typography)(({ theme }) => ({ color: theme.vars.palette.text.secondary, fontSize: 14 }));

export function RowsStyled({ rows }: { rows: Row[] }) {
  return (
    <List>
      {rows.map((row) => (
        <RowItem key={row.id}>
          <RowName>{row.name}</RowName>
          <RowProgress>{row.progress}%</RowProgress>
        </RowItem>
      ))}
    </List>
  );
}

// 行ごとに違う値（進み具合のバーの幅）を持つ見た目。sx に入れると行の数だけ CSS のクラスができる
const DYNAMIC_ROW_SX = { py: 1.5, px: 2, borderBottom: 1, borderColor: 'divider', display: 'block' };

export function RowsSxDynamic({ rows }: { rows: Row[] }) {
  return (
    <List>
      {rows.map((row) => (
        <ListItem key={row.id} sx={DYNAMIC_ROW_SX}>
          <Typography sx={NAME_SX}>{row.name}</Typography>
          <Box sx={{ width: `${row.progress}%`, height: 4, bgcolor: 'primary.main', borderRadius: 1 }} />
        </ListItem>
      ))}
    </List>
  );
}

const DynamicRow = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  borderBottom: '1px solid',
  borderColor: theme.vars.palette.divider,
  display: 'block',
}));
const ProgressBar = styled('div')(({ theme }) => ({
  height: 4,
  backgroundColor: theme.vars.palette.primary.main,
  borderRadius: theme.shape.borderRadius,
}));

// 行ごとに違う値だけを style 属性で渡す。クラスは全行で1つになる
export function RowsStyledDynamic({ rows }: { rows: Row[] }) {
  return (
    <List>
      {rows.map((row) => (
        <DynamicRow key={row.id}>
          <RowName>{row.name}</RowName>
          <ProgressBar style={{ width: `${row.progress}%` }} />
        </DynamicRow>
      ))}
    </List>
  );
}

// MUI公式の「Performance tradeoffs」と同じ組。Box と sx の組み合わせと、styled('div') を比べる
export function BoxesSx({ rows }: { rows: Row[] }) {
  return (
    <div>
      {rows.map((row) => (
        <Box key={row.id} sx={{ display: 'flex', gap: 2, py: 1.5, px: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Box sx={{ flex: 1, fontWeight: 'medium' }}>{row.name}</Box>
          <Box sx={{ color: 'text.secondary', fontSize: 14 }}>{row.progress}%</Box>
        </Box>
      ))}
    </div>
  );
}

// MUI公式の回避策。親の1つの sx に子セレクタで書き、各行は素の div にする（スタイルを入れる場所が1か所になる）
export function ParentSx({ rows }: { rows: Row[] }) {
  return (
    <Box
      sx={{
        '& .row': { display: 'flex', gap: 2, py: 1.5, px: 2, borderBottom: 1, borderColor: 'divider' },
        '& .row-name': { flex: 1, fontWeight: 'medium' },
        '& .row-progress': { color: 'text.secondary', fontSize: 14 },
      }}
    >
      {rows.map((row) => (
        <div key={row.id} className="row">
          <div className="row-name">{row.name}</div>
          <div className="row-progress">{row.progress}%</div>
        </div>
      ))}
    </Box>
  );
}

const DivRow = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(2),
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  borderBottom: '1px solid',
  borderColor: theme.vars.palette.divider,
}));
const DivName = styled('div')(({ theme }) => ({ flex: 1, fontWeight: theme.typography.fontWeightMedium }));
const DivProgress = styled('div')(({ theme }) => ({ color: theme.vars.palette.text.secondary, fontSize: 14 }));

export function DivsStyled({ rows }: { rows: Row[] }) {
  return (
    <div>
      {rows.map((row) => (
        <DivRow key={row.id}>
          <DivName>{row.name}</DivName>
          <DivProgress>{row.progress}%</DivProgress>
        </DivRow>
      ))}
    </div>
  );
}
