import { useId } from 'react';
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, List, ListItem, ListItemText, Typography, type DialogProps } from '@mui/material';
import { styled } from '@mui/material/styles';

export type DeleteDialogProps = {
  open: boolean; targets: { id: string; name: string; email: string }[]; status: 'idle' | 'submitting' | 'failed';
  onConfirm?: () => void; onClose?: () => void; dialogProps?: Partial<DialogProps>;
};
const SHOWN = 5;

/** 取り消せない操作の確認だけに使う。入力欄や詳細表示は置かない */
export function DeleteDialog({ open, targets, status, onConfirm, onClose, dialogProps }: DeleteDialogProps) {
  const id = useId();
  const busy = status === 'submitting', gone = targets.length === 0, many = targets.length > 1;
  const title = gone ? 'このユーザーはすでに削除されています' : many ? `${targets.length.toLocaleString('ja-JP')}人を削除しますか？` : `${targets[0].name}さんを削除しますか？`;
  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} maxWidth="xs" fullWidth aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} {...dialogProps}>
      <DeleteDialogTitle id={`${id}-t`}>{title}</DeleteDialogTitle>
      <DialogContent id={`${id}-d`}>
        {status === 'failed' && <DeleteDialogAlert severity="error">削除できませんでした。まだ何も消えていません。</DeleteDialogAlert>}
        <Typography variant="body2" color="textSecondary">{gone ? 'ほかの管理者が先に削除しました。一覧を開き直すと最新の状態になります。' : 'ログインできなくなり、個人設定も消えます。この操作は取り消せません。作成した資料は残ります。'}</Typography>
        {many && (
          <DeleteDialogList dense disablePadding>
            {targets.slice(0, SHOWN).map((t) => <DeleteDialogListItem key={t.id} disableGutters><ListItemText primary={t.name} title={t.email} slotProps={{ primary: { noWrap: true } }} /></DeleteDialogListItem>)}
            {targets.length > SHOWN && <ListItem disableGutters><ListItemText primary={`ほか${(targets.length - SHOWN).toLocaleString('ja-JP')}人`} /></ListItem>}
          </DeleteDialogList>
        )}
      </DialogContent>
      <DeleteDialogActions>
        {gone ? <Button variant="contained" onClick={onClose} disabled={busy}>一覧に戻る</Button> : <>
          <Button onClick={onClose} disabled={busy}>キャンセル</Button>
          <Button variant="contained" color="error" onClick={onConfirm} disabled={busy}>{busy ? '削除しています' : status === 'failed' ? 'もう一度削除する' : many ? `${targets.length.toLocaleString('ja-JP')}人を削除する` : '削除する'}</Button>
        </>}
      </DeleteDialogActions>
    </Dialog>
  );
}

const DeleteDialogTitle = styled(DialogTitle)({
  overflowWrap: 'anywhere',
});

const DeleteDialogAlert = styled(Alert)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

const DeleteDialogList = styled(List)(({ theme }) => ({
  marginTop: theme.spacing(1.5),
}));

const DeleteDialogListItem = styled(ListItem)(({ theme }) => ({
  paddingTop: theme.spacing(0),
  paddingBottom: theme.spacing(0),
}));

const DeleteDialogActions = styled(DialogActions)(({ theme }) => ({
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  // 狭い画面で入りきらないときは、文字ではなくボタンごと折り返す
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  '& > .MuiButton-root': { whiteSpace: 'nowrap', marginLeft: 0 },
}));
