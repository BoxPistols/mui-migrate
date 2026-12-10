import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

// 3つの入力欄を、同じ幅で左右に並べる
const Fields = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// この本のテーマ（labelのレシピ）で描く。空の欄でも値の入った欄でも、ラベルは入力欄の上の同じ場所に出る
export default function LabelAbove() {
  return (
    <Fields>
      <TextField id="label-above-empty" label="Name" placeholder="e.g. Write docs" helperText="Empty, with a placeholder" />
      <TextField id="label-above-value" label="Name" defaultValue="Write docs" helperText="With a value" />
      <TextField id="label-above-error" label="Name" required error helperText="Enter a task name" />
    </Fields>
  );
}
