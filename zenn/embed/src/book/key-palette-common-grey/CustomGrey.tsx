import AddIcon from '@mui/icons-material/Add';
import LabelIcon from '@mui/icons-material/Label';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 部品が読む段だけを、青みのある灰色に置き換える
const theme = createTheme({
  palette: {
    grey: {
      100: '#f1f3f6',
      300: '#d9dee5',
      400: '#b4bcc8',
      600: '#6b7584',
      700: '#4a5565',
      A100: '#e7eaef',
    },
  },
});

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function CustomGrey() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
        <AppBar position="static" color="default" elevation={0}>
          <Toolbar variant="dense">
            <Typography variant="subtitle1">Tasks</Typography>
          </Toolbar>
        </AppBar>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Fab size="small" aria-label="Add task">
            <AddIcon />
          </Fab>
          <Avatar />
          <Chip label="Backlog" variant="outlined" icon={<LabelIcon />} />
        </Stack>
        <Breadcrumbs maxItems={2} aria-label="Location">
          <Link href="#home" underline="hover" color="inherit">
            Home
          </Link>
          <Link href="#projects" underline="hover" color="inherit">
            Projects
          </Link>
          <Typography color="textPrimary">Release notes</Typography>
        </Breadcrumbs>
        <Box sx={{ pt: 3 }}>
          <Slider defaultValue={60} valueLabelDisplay="on" aria-label="Progress" />
        </Box>
      </Surface>
    </ThemeProvider>
  );
}
