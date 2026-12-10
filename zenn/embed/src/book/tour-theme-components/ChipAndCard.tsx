import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

let theme = createTheme();

theme = createTheme(theme, {
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: theme.shape.borderRadius,
          fontWeight: 600,
          '&.Mui-disabled': { color: theme.palette.text.secondary },
        },
        label: { paddingInline: theme.spacing(1) },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: { borderWidth: 2, borderColor: theme.palette.primary.main },
            },
          ],
        },
      },
    },
  },
});

const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'styleOverrides + variants', theme },
];

function Sample() {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1}>
        <Chip label="Done" />
        <Chip label="On hold" disabled />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Card>
          <CardContent>Draft</CardContent>
        </Card>
        <Card variant="outlined">
          <CardContent>Review</CardContent>
        </Card>
      </Stack>
    </Stack>
  );
}

// 同じChipとCardを、componentsを書く前と書いた後のテーマで描く
export default function ChipAndCard() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {THEMES.map((item) => (
        <ThemeProvider key={item.label} theme={item.theme}>
          <Stack spacing={1.5} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {item.label}
            </Typography>
            <Sample />
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
