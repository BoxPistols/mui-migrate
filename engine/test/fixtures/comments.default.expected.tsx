import { Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

// コメントが変換後も残ることを確かめる
export const Legend = ({ items }: { items: string[] }) => (
  <Stack
    sx={{
      // 余白は 8px 単位
      p: 2, // 上下左右
      /* 幅は親に合わせる */
      width: 1,
      px: { xs: 1, md: 2 }, // 画面幅で変える
      '&:hover': {
        opacity: 0.8, // 触ったとき
      },
    }}
  >
    {items.map((i) => (
      <LegendItemContainer key={i}>
        {i}
      </LegendItemContainer>
    ))}
  </Stack>
);

const LegendItemContainer = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(1), /* 上だけ */
}));
