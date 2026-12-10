import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 色のキーと濃さのキーは互いに計算されないので、同じ状態の2つを合わせて変える
const theme = createTheme({
  palette: {
    action: {
      hover: 'rgba(0, 0, 0, 0.06)',
      hoverOpacity: 0.06,
      selected: 'rgba(0, 0, 0, 0.12)',
      selectedOpacity: 0.12,
      focus: 'rgba(0, 0, 0, 0.16)',
      focusOpacity: 0.16,
      disabledOpacity: 0.5,
    },
  },
});

// 入れ子のテーマの地の色と文字の色で描く面。読んでいる画面がダークでも、中はこのテーマの色になる。
// 入れ子のテーマはCSSテーマ変数を使わないので、varsが無いときはテーマの値をそのまま読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function CustomAction() {
  return (
    <ThemeProvider theme={theme}>
      <Surface sx={{ width: '100%', maxWidth: 560 }}>
        <Paper variant="outlined">
          <List disablePadding aria-label="Task states">
            <ListItemButton>
              <ListItemText primary="Default" />
            </ListItemButton>
            <ListItemButton sx={{ bgcolor: 'action.hover' }}>
              <ListItemText primary="Hover" secondary={theme.palette.action.hover} />
            </ListItemButton>
            <ListItemButton className="Mui-focusVisible">
              <ListItemText primary="Focus" secondary={theme.palette.action.focus} />
            </ListItemButton>
            <ListItemButton selected>
              <ListItemText primary="Selected" secondary={`selectedOpacity: ${theme.palette.action.selectedOpacity}`} />
            </ListItemButton>
            <ListItemButton disabled>
              <ListItemText primary="Disabled" secondary={`disabledOpacity: ${theme.palette.action.disabledOpacity}`} />
            </ListItemButton>
          </List>
        </Paper>
        <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" disabled>
            Save
          </Button>
          <Button variant="outlined" disabled>
            Cancel
          </Button>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
