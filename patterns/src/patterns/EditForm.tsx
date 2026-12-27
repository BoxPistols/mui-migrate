import { useId, type KeyboardEvent, type ReactNode } from 'react';
import { Alert, AlertTitle, Box, Button, Link, MenuItem, Paper, TextField, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export type FormValues = { name: string; email: string; department: string; role: string; memo: string };
export type EditFormProps = {
  status: 'idle' | 'submitting' | 'failed'; values: FormValues; errors: Partial<Record<keyof FormValues, string>>; departments: string[];
  onChange?: (k: keyof FormValues, v: string) => void; onSubmit?: () => void; onCancel?: () => void;
};
const LABEL: Record<keyof FormValues, string> = { name: '氏名', email: 'メールアドレス', department: '部署', role: '役割', memo: 'メモ' };
const MEMO_MAX = 200;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Paper component="section" sx={{ p: { '@': 2, '@720': 3 } }}>
      <SectionHeading variant="h6" component="h2">{title}</SectionHeading>
      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { '@': 'minmax(0,1fr)', '@720': 'repeat(2, minmax(0,1fr))' }, alignItems: 'start' }}>{children}</Box>
    </Paper>
  );
}

export function EditForm({ status, values, errors, departments, onChange, onSubmit, onCancel }: EditFormProps) {
  const id = useId();
  const busy = status === 'submitting';
  const over = values.memo.length - MEMO_MAX;
  const list = Object.entries(errors) as [keyof FormValues, string][];
  const noDept = departments.length === 0;
  const field = (k: keyof FormValues, helper = ' ') => ({
    id: `${id}-${k}`, label: LABEL[k], value: values[k], disabled: busy, fullWidth: true, error: !!errors[k], helperText: errors[k] ?? helper,
    onChange: (e: { target: { value: string } }) => onChange?.(k, e.target.value),
  });
  // Enterは日本語の変換確定に使うので送信しない。送信は Cmd/Ctrl + Enter
  const onKeyDown = (e: KeyboardEvent) => {
    // Safariは変換を確定したEnterでisComposingがfalseになるので、keyCodeも見る
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.metaKey || e.ctrlKey) { e.preventDefault(); if (!busy && over <= 0) onSubmit?.(); }
    else if ((e.target as HTMLElement).tagName === 'INPUT') e.preventDefault();
  };
  return (
    <EditFormContainer>
      <Box component="form" noValidate onKeyDown={onKeyDown} onSubmit={(e) => { e.preventDefault(); onSubmit?.(); }} sx={{ p: { '@': 2, '@720': 3 }, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant="h5" component="h1">ユーザーを編集</Typography>
        {status === 'failed' && <Alert severity="error"><AlertTitle>保存できませんでした</AlertTitle>通信が途切れた可能性があります。入力した内容は残っています。もう一度保存してください。</Alert>}
        {list.length > 0 && (
          <Alert severity="error"><AlertTitle>{list.length}か所を直してください</AlertTitle>
            <EditFormList>{list.map(([k, m]) => <li key={k}><Link href={`#${id}-${k}`} color="inherit" onClick={(e) => { e.preventDefault(); document.getElementById(`${id}-${k}`)?.focus(); }}>{LABEL[k]}</Link>：{m}</li>)}</EditFormList>
          </Alert>
        )}
        <Section title="基本情報"><TextField required {...field('name')} /><TextField required type="email" {...field('email')} /></Section>
        <Section title="所属">
          <Box>
            <TextField select {...field('department')} {...(noDept && { helperText: undefined, 'aria-describedby': `${id}-no-dept` })} disabled={busy || noDept}>
              {departments.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
            </TextField>
            {noDept && <NoDeptText id={`${id}-no-dept`} variant="body2">部署がまだ登録されていないため、選べません。<Link href="#" style={{ display: 'inline-block' }}>部署を登録する</Link></NoDeptText>}
          </Box>
          <TextField select {...field('role')}>{['閲覧者', '編集者', '管理者'].map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}</TextField>
          <EditFormTextField multiline minRows={3} {...field('memo', `${values.memo.length} / ${MEMO_MAX}文字`)} error={over > 0 || !!errors.memo} helperText={[errors.memo, over > 0 && `${over}文字多いです`, `${values.memo.length} / ${MEMO_MAX}文字`].filter(Boolean).join('　')} />
        </Section>
        <Box sx={{ display: 'flex', flexDirection: { '@': 'column-reverse', '@720': 'row' }, justifyContent: 'flex-end', alignItems: { '@': 'stretch', '@720': 'center' }, gap: 1.5 }}>
          <Typography variant="caption" color="textSecondary" sx={{ mr: { '@720': 'auto' }, textAlign: { '@': 'center', '@720': 'left' } }}>⌘ / Ctrl + Enter でも保存できます。Enterだけでは送信されません。</Typography>
          <Button onClick={onCancel} disabled={busy}>キャンセル</Button>
          <Button type="submit" variant="contained" disabled={busy || over > 0}>{busy ? '保存しています' : status === 'failed' ? 'もう一度保存する' : '保存する'}</Button>
        </Box>
      </Box>
    </EditFormContainer>
  );
}

const SectionHeading = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
})) as typeof Typography;

const EditFormContainer = styled('div')(({ theme }) => ({
  containerType: 'inline-size',
  backgroundColor: (theme.vars || theme).palette.background.default,
}));

const EditFormList = styled('ul')(({ theme }) => ({
  margin: theme.spacing(0),
  paddingLeft: theme.spacing(2.5),
}));

// 無効な欄の補足は薄い色になって読めないので、欄の外に普通の文字で書く
const NoDeptText = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(0.5, 1.75, 0),
}));

const EditFormTextField = styled(TextField)({
  gridColumn: '1 / -1',
});
