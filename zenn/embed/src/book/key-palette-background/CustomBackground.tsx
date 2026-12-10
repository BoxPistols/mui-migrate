import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 地と面を別の色にし、区切りの線を少し濃くする
const theme = createTheme({
  palette: {
    background: {
      default: '#f4f6f8',
      paper: '#ffffff',
    },
    divider: 'rgba(28, 36, 48, 0.16)',
  },
});

const TASKS = ['Write the release notes', 'Review the plan', 'Update the changelog'];

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function CustomBackground() {
  return (
    <ThemeProvider theme={theme}>
      <Surface sx={{ width: '100%', maxWidth: 560 }}>
        <Stack spacing={0.5} sx={{ mb: 2 }}>
          <Typography variant="body2">background.default: {theme.palette.background.default}</Typography>
          <Typography variant="body2">background.paper: {theme.palette.background.paper}</Typography>
          <Typography variant="body2">divider: {theme.palette.divider}</Typography>
        </Stack>
        <Card variant="outlined">
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="subtitle2">This week</Typography>
          </CardContent>
          <Divider />
          <List disablePadding>
            {TASKS.map((task, index) => (
              <ListItem key={task} divider={index < TASKS.length - 1}>
                <ListItemText primary={task} />
              </ListItem>
            ))}
          </List>
        </Card>
      </Surface>
    </ThemeProvider>
  );
}
