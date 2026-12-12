import { Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

// コメントが変換後も残ることを確かめる
export const Legend = ({ items }: { items: string[] }) => (
  <LegendStack
  >
    {items.map((i) => (
      <LegendItemContainer key={i}>
        {i}
      </LegendItemContainer>
    ))}
  </LegendStack>
);

const LegendStack = styled(Stack)(({ theme }) => ({
  // 余白は 8px 単位
  padding: theme.spacing(2), // 上下左右
  /* 幅は親に合わせる */
  width: '100%',
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1), // 画面幅で変える
  '&:hover': {
    opacity: 0.8, // 触ったとき
  },
  [theme.breakpoints.up('md')]: {
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
}));

const LegendItemContainer = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(1), /* 上だけ */
}));
