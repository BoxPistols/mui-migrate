// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// この見本の外側のテーマは cssVariables: { colorSchemeSelector: 'data-theme' }。
// 要素に data-theme="dark" を付けると、その中の部品はダークの変数で描かれる
// （'.mode-%s' にしているなら className="mode-dark" を付ける）
const PARTS = ['light', 'dark'] as const;

// 2つの配色を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 色はCSS変数で参照する。data-themeを付けた要素の中では、その配色の値になる
const SchemeCard = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// ボタンとChipの並び
const Actions = styled(Stack)({ alignItems: 'center' });

export default function PartDark() {
  return (
    <Columns>
      {PARTS.map((scheme) => (
        <SchemeCard key={scheme} data-theme={scheme} spacing={1.5}>
          <Caption variant="caption">data-theme=&quot;{scheme}&quot;</Caption>
          <Typography variant="body1">Review the pull request</Typography>
          <Actions direction="row" spacing={1}>
            <Button variant="contained">Add task</Button>
            <Chip label="In progress" color="primary" variant="outlined" />
          </Actions>
        </SchemeCard>
      ))}
    </Columns>
  );
}
