import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

// flat レシピと同じ式の影
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

// リセットの一部を当てたテーマ。左の列は画面のコードに何も書かないもの、右の列は画面のコードに値を書いたもの
const theme = createTheme({
  shadows: softShadows(),
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
  },
});

const ROWS = [
  {
    code: '<Button variant="contained">',
    left: <Button variant="contained">Save</Button>,
    right: (
      <Button variant="contained" size="medium" disableElevation={false}>
        Save
      </Button>
    ),
    rightCode: 'size="medium" disableElevation={false}',
  },
  {
    code: '<TextField>',
    left: <TextField label="Title" defaultValue="Write report" />,
    right: <TextField label="Title" defaultValue="Write report" variant="filled" size="medium" />,
    rightCode: 'variant="filled" size="medium"',
  },
  {
    code: '<Paper elevation={3}>',
    left: <Paper elevation={3} sx={{ p: 1.5, fontSize: 14 }}>shadows[3] of the theme</Paper>,
    right: (
      <Paper elevation={3} sx={{ p: 1.5, fontSize: 14, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}>
        Raw boxShadow in sx
      </Paper>
    ),
    rightCode: "sx={{ boxShadow: '0 4px 12px …' }}",
  },
];

export default function PropsWin() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          columnGap: 3,
          rowGap: 1,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
          alignItems: 'start',
        }}
      >
        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>Theme only</Typography>
        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>Value written in JSX</Typography>
        {ROWS.map((row) => (
          <Box key={row.code} sx={{ display: 'contents' }}>
            <Box sx={{ minWidth: 0, pt: 1 }}>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {row.code}
              </Typography>
              {row.left}
            </Box>
            <Box sx={{ minWidth: 0, pt: 1 }}>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {row.rightCode}
              </Typography>
              {row.right}
            </Box>
          </Box>
        ))}
      </Box>
    </ThemeProvider>
  );
}
