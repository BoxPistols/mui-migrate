import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    status: true;
  }
}

// すべてのChipに当てる
const overridesTheme = createTheme({
  components: {
    MuiChip: {
      // sxのborderRadius: 1はtheme.shape.borderRadius（既定は4px）の1倍。テーマではpxの数値で書くので4になる
      styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } },
    },
  },
});

// variant="status"のChipだけに当てる
const variantsTheme = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'status' }, style: { borderRadius: 4, fontWeight: 600 } }],
    },
  },
});

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 200;

// 3つの書き方を並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${COLUMN_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(2),
}));

// 1つの書き方を囲む枠。入れ子のテーマの中でも描くので、色は(theme.vars ?? theme)で読む
const ColumnCard = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <ColumnCard>
      <Caption variant="caption">{label}</Caption>
      <Stack direction="row" spacing={1}>
        {children}
      </Stack>
    </ColumnCard>
  );
}

export default function ChipTheme() {
  return (
    <Columns>
      {/* 直す前の書き方。同じsxをChipごとにくり返している */}
      <Column label="sx on each Chip">
        <Chip label="Done" sx={{ borderRadius: 1, fontWeight: 600 }} />
        <Chip label="On hold" sx={{ borderRadius: 1, fontWeight: 600 }} />
      </Column>
      {/* 正解例の書き方。使う側は既定のChipのまま */}
      <ThemeProvider theme={overridesTheme}>
        <Column label="styleOverrides">
          <Chip label="Done" />
          <Chip label="On hold" />
        </Column>
      </ThemeProvider>
      {/* 一部のChipだけに当てるときは、variantで選ぶ */}
      <ThemeProvider theme={variantsTheme}>
        <Column label='variants: "status"'>
          <Chip variant="status" label="Done" />
          <Chip label="Default" />
        </Column>
      </ThemeProvider>
    </Columns>
  );
}
