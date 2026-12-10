import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper, { type PaperProps } from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// Zennの埋め込みではinputが消えるので、入力欄と同じ見た目の箱で代わりに描く
function Field({ value }: { value: string }) {
  return (
    <Box
      sx={{ px: 1.75, py: 1, border: 1, borderColor: 'divider', borderRadius: 1, fontSize: 16, lineHeight: '23px' }}
    >
      {value}
    </Box>
  );
}

// 画面の見出し。題、説明、右端の操作の3つの場所を持つ
function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <Typography variant="h6" component="h1">
          {title}
        </Typography>
        {description && (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </Typography>
        )}
      </Box>
      {actions && (
        <Stack direction="row" spacing={1}>
          {actions}
        </Stack>
      )}
    </Stack>
  );
}

// 枠のある面。Paperのoutlinedを土台にし、内側の余白だけを決める
const Panel = styled((props: PaperProps) => <Paper variant="outlined" {...props} />)(({ theme }) => ({
  padding: theme.spacing(2),
}));

// 見出しつきの区切り
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="section">
      <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

// ラベルと入力欄を横に並べる1行。幅が狭いときは縦に積む
const FormRow = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(0.5),
  alignItems: 'center',
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: '120px minmax(0, 1fr)',
    gap: theme.spacing(2),
  },
}));

export default function Blocks() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 600 }}>
      <PageHeader
        title="Edit task"
        description="Change the assignee and the due date."
        actions={
          <>
            <Button variant="outlined">Cancel</Button>
            <Button variant="contained">Save</Button>
          </>
        }
      />
      <Panel>
        <Stack spacing={2}>
          <Section title="Details">
            <Stack spacing={1.5}>
              <FormRow>
                <Typography component="span" variant="body2">
                  Title
                </Typography>
                <Field value="Write tests" />
              </FormRow>
              <FormRow>
                <Typography component="span" variant="body2">
                  Assignee
                </Typography>
                <Field value="Alex" />
              </FormRow>
            </Stack>
          </Section>
          <Section title="Schedule">
            <FormRow>
              <Typography component="span" variant="body2">
                Due date
              </Typography>
              <Field value="2026-12-14" />
            </FormRow>
          </Section>
        </Stack>
      </Panel>
    </Stack>
  );
}
