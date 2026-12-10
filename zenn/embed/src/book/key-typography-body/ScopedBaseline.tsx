import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    body1: { fontSize: '0.9375rem', lineHeight: 1.7 },
  },
});

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// 地の色と文字の色はScopedCssBaselineが当てるので、ここでは余白と枠だけを足す
const BaselineScope = styled(ScopedCssBaseline)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// MUIの部品を通さない素のHTML。CssBaselineのスタイルが届くかどうかを見るために、styleだけで書く
function PlainText() {
  return (
    <>
      <p style={{ margin: 0 }}>Plain HTML paragraph with no MUI component.</p>
      <ul style={{ margin: '8px 0 0' }}>
        <li>Write tests</li>
        <li>Review the release notes</li>
      </ul>
    </>
  );
}

export default function ScopedBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
        <Surface>
          <Typography variant="overline" component="p" color="textSecondary">
            Without CssBaseline
          </Typography>
          <PlainText />
        </Surface>
        {/* ScopedCssBaselineはCssBaselineのbodyのスタイル（body1を含む）を、自分の要素にだけ当てる */}
        <BaselineScope>
          <Typography variant="overline" component="p" color="textSecondary">
            Inside ScopedCssBaseline (body1: 15px / 1.7)
          </Typography>
          <PlainText />
        </BaselineScope>
      </Stack>
    </ThemeProvider>
  );
}
