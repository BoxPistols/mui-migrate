// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type HoverColorKind = 'raw' | 'token';

// 見本は動かないので、2行めはポインターを乗せたときの面の色を最初から当てて描く
const ROWS = [
  { id: '1', name: 'Write the release notes', hovered: false },
  { id: '2', name: 'Review the pull request (hover)', hovered: true },
  { id: '3', name: 'Fix the login bug', hovered: false },
];

const COLUMNS: { label: string; hoverColor: HoverColorKind }[] = [
  { label: "Anti-pattern: bgcolor: '#f5f7fa'", hoverColor: 'raw' },
  { label: "Correct: bgcolor: 'action.hover'", hoverColor: 'token' },
];

// 書き方と配色の組み合わせを、2列で並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// data-themeを付けて、中をその配色の変数で描く面
const SchemeCard = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// ポインターを乗せた行の面の色を、2つの書き方で当てる
const TaskRow = styled(ListItem, { shouldForwardProp: (prop) => prop !== 'hoverColor' })<{ hoverColor?: HoverColorKind }>(({ theme }) => ({
  variants: [
    // 直す前の書き方。色を直接書いているので、ダークでも明るい色のままになる
    { props: { hoverColor: 'raw' }, style: { backgroundColor: '#f5f7fa' } },
    // 正解例の書き方。テーマの色なので、配色に合わせて変わる
    { props: { hoverColor: 'token' }, style: { backgroundColor: theme.vars.palette.action.hover } },
  ],
}));

// この見本の外側のテーマはcssVariables: { colorSchemeSelector: 'data-theme' }。
// data-theme="light"とdata-theme="dark"を付けた箱の中は、それぞれの配色の変数で描かれる
export default function HoverColor() {
  return (
    <Columns>
      {(['light', 'dark'] as const).flatMap((scheme) =>
        COLUMNS.map((column) => (
          <SchemeCard key={`${scheme}-${column.label}`} data-theme={scheme}>
            <Caption variant="caption">
              {scheme} / {column.label}
            </Caption>
            <List disablePadding>
              {ROWS.map((row) => (
                <TaskRow key={row.id} hoverColor={row.hovered ? column.hoverColor : undefined}>
                  {row.name}
                </TaskRow>
              ))}
            </List>
          </SchemeCard>
        )),
      )}
    </Columns>
  );
}
