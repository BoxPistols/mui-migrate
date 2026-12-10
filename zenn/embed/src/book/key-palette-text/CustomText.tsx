import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 文字の3つの値だけを変える。ほかのキーは既定値のまま
const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});

const KEYS = ['primary', 'secondary', 'disabled'] as const;

type TextKey = (typeof KEYS)[number];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 行ごとに違うのは文字の色だけなので、キーをpropsで受け取り、variantsで色を切り替える
const TextSample = styled('div', { shouldForwardProp: (prop) => prop !== 'textKey' })<{ textKey: TextKey }>(({ theme }) => ({
  variants: KEYS.map((key) => ({
    props: { textKey: key },
    style: { color: (theme.vars ?? theme).palette.text[key] },
  })),
}));

// 入力欄の上に置くラベル。文字を14pxにし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

export default function CustomText() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <Stack spacing={0.5}>
          {KEYS.map((key) => (
            <TextSample key={key} textKey={key}>
              text.{key}: {theme.palette.text[key]}
            </TextSample>
          ))}
        </Stack>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {/* 入れ子のテーマには描く側のラベルの設定が届かないので、ラベルを入力欄の上に置く形を画面のコードで組む */}
          <FormControl>
            <FieldLabel htmlFor="custom-text-title">Title</FieldLabel>
            <OutlinedInput id="custom-text-title" defaultValue="Review the plan" aria-describedby="custom-text-title-help" />
            <FormHelperText id="custom-text-title-help" sx={{ mx: 0 }}>
              Shown in the list
            </FormHelperText>
          </FormControl>
          <FormControl disabled>
            <FieldLabel htmlFor="custom-text-owner">Owner</FieldLabel>
            <OutlinedInput id="custom-text-owner" defaultValue="Unassigned" />
          </FormControl>
        </Stack>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
      </Surface>
    </ThemeProvider>
  );
}
