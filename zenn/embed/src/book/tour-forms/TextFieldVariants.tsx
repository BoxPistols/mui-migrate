import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const defaultTheme = createTheme();

const VARIANTS = ['outlined', 'filled', 'standard'] as const;

// 1つのテーマで描く段
const Section = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く段
const Surface = styled(Section)(({ theme }) => ({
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

// 3つのvariantを、同じ幅で左右に並べる
const Fields = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

function VariantFields({ id, caption }: { id: string; caption: string }) {
  return (
    <>
      <Caption variant="caption">{caption}</Caption>
      <Fields>
        {VARIANTS.map((variant) => (
          <TextField key={variant} id={`${id}-${variant}`} variant={variant} label="Name" defaultValue="Write docs" helperText={`variant="${variant}"`} />
        ))}
      </Fields>
    </>
  );
}

// 上の段は既定のテーマ、下の段はこの本のテーマ（labelのレシピ）。画面のコードは同じ。
// filledとstandardは、ラベルのための余白を入力欄の側に持つので、ラベルを上に出すと余白が残る
export default function TextFieldVariants() {
  return (
    <Stack spacing={1} sx={{ width: '100%' }}>
      <ThemeProvider theme={defaultTheme}>
        <Surface>
          <VariantFields id="variants-default" caption="Default theme" />
        </Surface>
      </ThemeProvider>
      <Section>
        <VariantFields id="variants-label-above" caption="Theme of this chapter (label above the field)" />
      </Section>
    </Stack>
  );
}
