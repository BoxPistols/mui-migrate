import type { ReactNode } from 'react';
import Button from '@mui/material/Button';
import Paper, { type PaperProps } from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

// 題と説明の列が折り返す幅。これより狭くなると、操作が下の行へ回る
const HEADER_TEXT_MIN_WIDTH = 240;

// Zennの埋め込みではinputが消えるので、入力欄と同じ見た目の箱で代わりに描く。
// 文字はInputBaseと同じくbody1で、行の高さも同じ1.4375emにする
const Field = styled('div')(({ theme }) => ({
  ...theme.typography.body1,
  lineHeight: '1.4375em',
  padding: theme.spacing(1, 1.75),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

// 幅が狭いときは、操作が下の行へ回る
const PageHeaderRoot = styled(Stack)({
  alignItems: 'flex-start',
  flexWrap: 'wrap',
});

const PageHeaderText = styled('div')({
  flex: `1 1 ${HEADER_TEXT_MIN_WIDTH}px`,
  minWidth: 0,
});

// 画面の見出し。題、説明、右端の操作の3つの場所を持つ
function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <PageHeaderRoot direction="row" spacing={2} useFlexGap>
      <PageHeaderText>
        <Typography variant="h6" component="h1">
          {title}
        </Typography>
        {description && (
          <Typography variant="body2" color="textSecondary">
            {description}
          </Typography>
        )}
      </PageHeaderText>
      {actions && (
        <Stack direction="row" spacing={1}>
          {actions}
        </Stack>
      )}
    </PageHeaderRoot>
  );
}

// 枠のある面。Paperのoutlinedを土台にし、内側の余白だけを決める
const Panel = styled((props: PaperProps) => <Paper variant="outlined" {...props} />)(({ theme }) => ({
  padding: theme.spacing(2),
}));

// 見出しつきの区切り
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      {/* 見出しの下の余白は、ここ1か所だけの調整なのでsxで書く */}
      <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </section>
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
                <Field>Write tests</Field>
              </FormRow>
              <FormRow>
                <Typography component="span" variant="body2">
                  Assignee
                </Typography>
                <Field>Alex</Field>
              </FormRow>
            </Stack>
          </Section>
          <Section title="Schedule">
            <FormRow>
              <Typography component="span" variant="body2">
                Due date
              </Typography>
              <Field>2026-12-14</Field>
            </FormRow>
          </Section>
        </Stack>
      </Panel>
    </Stack>
  );
}
