import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// mainだけを渡す。入力欄の枠とラベルと補足の文字、Alertの色がまとめて変わる
const theme = createTheme({
  palette: {
    error: { main: '#b3261e' },
  },
});

const SURFACE_MAX_WIDTH = 520;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  maxWidth: SURFACE_MAX_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 入力欄の上に置くラベル。大きさと下の余白は、ラベルを枠の外に置くテーマの設定と同じにする
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

export default function CustomError() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        {/* 入れ子のテーマには描く側のラベルの設定が届かないので、ラベルを入力欄の上に置く形を画面のコードで組む */}
        <FormControl error sx={{ maxWidth: 280 }}>
          <FieldLabel htmlFor="custom-error-title">Task title</FieldLabel>
          <OutlinedInput id="custom-error-title" aria-describedby="custom-error-title-help" />
          <FormHelperText id="custom-error-title-help" sx={{ mx: 0 }}>
            Enter a title.
          </FormHelperText>
        </FormControl>
        <Alert severity="error">The task could not be saved.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" color="error">
            Delete
          </Button>
          <Typography variant="body2" color="textSecondary" sx={{ alignSelf: 'center' }}>
            light: {theme.palette.error.light} / dark: {theme.palette.error.dark}
          </Typography>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
