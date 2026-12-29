import { Box, Button, Card, CardActionArea, Chip, IconButton, InputAdornment, Link, Paper, Skeleton, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import GroupIcon from '@mui/icons-material/GroupOutlined';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import CloudOffIcon from '@mui/icons-material/CloudOffOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { StateView } from './StateView';
import { styled } from '@mui/material/styles';

export type User = { id: string; name: string | null; email: string; department: string | null; roles: string[]; lastLogin: string | null };
export type UserListProps = {
  status: 'loading' | 'error' | 'success'; users: User[]; total: number; query: string; from?: number;
  onQueryChange?: (q: string) => void; onRetry?: () => void; onAdd?: () => void; onPage?: (d: 1 | -1) => void; getUserHref?: (id: string) => string;
};

const n = (v: number) => v.toLocaleString('ja-JP');
const Unset = () => <Typography component="span" variant="body2" color="textSecondary">未設定</Typography>;

function Roles({ roles }: { roles: string[] }) {
  if (roles.length === 0) return <Unset />;
  return (
    <RolesStack direction="row" spacing={0.5} useFlexGap>
      {roles.slice(0, 2).map((r) => <RoleChip key={r} label={r} size="small" title={r} style={{ minWidth: 0, flexShrink: r.length > 4 ? 1 : 0 }} />)}
      {roles.length > 2 && <RolesChip label={`+${roles.length - 2}`} size="small" variant="outlined" title={roles.slice(2).join('、')} />}
    </RolesStack>
  );
}
const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const;
const COLUMNS = [['名前', '22%'], ['メール', '27%'], ['部署', '16%'], ['役割', '21%'], ['最終ログイン', '14%']] as const;

export function UserList({ status, users, total, query, from = 1, onQueryChange, onRetry, onAdd, onPage, getUserHref = () => '#' }: UserListProps) {
  const neverUsed = status === 'success' && total === 0 && query === '';
  const noResults = status === 'success' && users.length === 0 && query !== '';
  const rows = status === 'success' && users.length > 0;
  return (
    <UserListContainer>
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <UserListRow>
          <UserListTypographyContainer>
            <Typography variant="h5" component="h1">ユーザー</Typography>
            <Typography variant="body2" color="textSecondary">{status === 'success' ? `${n(total)}人` : status === 'loading' ? '読み込んでいます' : '人数を取得できません'}</Typography>
          </UserListTypographyContainer>
          {!neverUsed && <UserListButton variant="contained" startIcon={<AddIcon />} onClick={onAdd}>追加</UserListButton>}
        </UserListRow>
        {!neverUsed && (
          <TextField label="名前またはメールで検索" value={query} onChange={(e) => onQueryChange?.(e.target.value)} sx={{ width: { '@': '100%', '@900': 360 } }}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }} />
        )}
        {rows && total > 1000 && <Typography variant="body2" color="textSecondary">{n(total)}人います。検索で絞り込むと探しやすくなります。</Typography>}

        {neverUsed && <Paper><StateView icon={<GroupIcon />} title="ユーザーはまだいません" body="追加すると、ここに名前と部署が並びます。招待メールは追加したときに送られます。" action={<Button variant="contained" startIcon={<AddIcon />} onClick={onAdd}>ユーザーを追加</Button>} /></Paper>}
        {noResults && <Paper><StateView icon={<SearchOffIcon />} title={`「${query}」に合うユーザーはいません`} body="名前の一部やメールアドレスでも検索できます。" action={<Button variant="outlined" onClick={() => onQueryChange?.('')}>検索条件を消す</Button>} /></Paper>}
        {status === 'error' && <Paper><StateView tone="error" icon={<CloudOffIcon />} title="一覧を読み込めませんでした" body="通信が途切れた可能性があります。検索の入力はそのまま残っています。" action={<Button variant="outlined" onClick={onRetry}>再読み込み</Button>} /></Paper>}

        {(rows || status === 'loading') && (
          <>
            <TableContainer component={Paper} sx={{ display: { '@': 'none', '@900': 'block' } }}>
              <UserListTable aria-busy={status === 'loading'}>
                <TableHead><TableRow>{COLUMNS.map(([h, w]) => <HeadCell key={h} style={{ width: w }}>{h}</HeadCell>)}</TableRow></TableHead>
                <TableBody>
                  {status === 'loading' ? Array.from({ length: 5 }, (_, i) => <TableRow key={i}>{[70, 85, 60, 50, 60].map((w, j) => <TableCell key={j}><Skeleton animation={false} width={`${w}%`} height={24} /></TableCell>)}</TableRow>)
                    : users.map((u) => (
                      <TableRow key={u.id} hover>
                        <EllipsisCell title={u.name ?? undefined}><UserListItemLink href={getUserHref(u.id)} underline="hover">{u.name ?? '名前は未設定'}</UserListItemLink></EllipsisCell>
                        <EllipsisCell title={u.email}>{u.email}</EllipsisCell>
                        <EllipsisCell title={u.department ?? undefined}>{u.department ?? <Unset />}</EllipsisCell>
                        <UserListItemTableCell><Roles roles={u.roles} /></UserListItemTableCell>
                        <EllipsisCell>{u.lastLogin ?? <Unset />}</EllipsisCell>
                      </TableRow>))}
                </TableBody>
              </UserListTable>
            </TableContainer>
            <Stack spacing={1} sx={{ display: { '@': 'flex', '@900': 'none' } }}>
              {status === 'loading' ? Array.from({ length: 4 }, (_, i) => <UserListCard key={i}><Skeleton animation={false} width="50%" height={24} /><Skeleton animation={false} width="80%" /><Skeleton animation={false} width="40%" /></UserListCard>)
                : users.map((u) => (
                  <Card key={u.id}><UserListItemCardActionArea component="a" href={getUserHref(u.id)}>
                    <Typography variant="subtitle1" component="p" noWrap>{u.name ?? '名前は未設定'}</Typography>
                    <Typography variant="body2" color="textSecondary" noWrap>{u.email}</Typography>
                    <UserListItemRow>
                      <UserListItemText variant="body2" component="div">{u.department ?? '部署は未設定'}</UserListItemText><Roles roles={u.roles} />
                    </UserListItemRow>
                  </UserListItemCardActionArea></Card>))}
            </Stack>
          </>
        )}
        {rows && total > users.length && (
          <UserListNav aria-label="ページ送り">
            <Typography variant="body2" color="textSecondary">{n(from)}–{n(from + users.length - 1)} / {n(total)}人</Typography>
            <IconButton aria-label="前のページ" disabled={from === 1} onClick={() => onPage?.(-1)}><ChevronLeftIcon /></IconButton>
            <IconButton aria-label="次のページ" disabled={from + users.length > total} onClick={() => onPage?.(1)}><ChevronRightIcon /></IconButton>
          </UserListNav>
        )}
      </Box>
    </UserListContainer>
  );
}

const RolesStack = styled(Stack)({
  minWidth: 0,
});

// 表の行を高くしないよう、役割の札は22pxにする
const RoleChip = styled(Chip)({
  '&&': { height: 22, fontSize: '0.75rem' },
  '&& .MuiChip-label': { paddingLeft: 6, paddingRight: 6 },
});

const RolesChip = styled(RoleChip)({
  flexShrink: 0,
});

const UserListContainer = styled('div')(({ theme }) => ({
  containerType: 'inline-size',
  backgroundColor: (theme.vars || theme).palette.background.default,
}));

const UserListRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
}));

const UserListTypographyContainer = styled('div')({
  minWidth: 0,
});

const UserListButton = styled(Button)({
  flexShrink: 0,
});

const UserListTable = styled(Table)({
  tableLayout: 'fixed',
});

const UserListItemLink = styled(Link)({
  fontWeight: 600,
});

const UserListItemTableCell = styled(TableCell)({
  overflow: 'hidden',
});

const UserListCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2),
}));

const UserListItemCardActionArea = styled(CardActionArea)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: theme.spacing(0.5),
})) as typeof CardActionArea;

const UserListItemRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(1),
  marginTop: theme.spacing(0.5),
}));

const UserListItemText = styled(Typography)({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  flex: '1 1 0',
  minWidth: 72,
}) as typeof Typography;

const UserListNav = styled('nav')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: theme.spacing(1),
}));

const HeadCell = styled(TableCell)({
  whiteSpace: 'nowrap',
});

const EllipsisCell = styled(TableCell)(ellipsis);
