import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InboxIcon from '@mui/icons-material/Inbox';
import TodayIcon from '@mui/icons-material/Today';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// spacing: 4にしたうえで、theme.spacing()を使う部品の余白を、数を倍にして元の大きさへ戻す
const restored = createTheme({
  spacing: 4,
  components: {
    MuiToolbar: {
      styleOverrides: {
        gutters: ({ theme }) => ({
          paddingLeft: theme.spacing(4),
          paddingRight: theme.spacing(4),
          [theme.breakpoints.up('sm')]: {
            paddingLeft: theme.spacing(6),
            paddingRight: theme.spacing(6),
          },
        }),
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: ({ theme }) => ({ minWidth: theme.spacing(9) }),
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'middle', orientation: 'horizontal' },
              style: { marginLeft: theme.spacing(4), marginRight: theme.spacing(4) },
            },
            {
              props: { variant: 'middle', orientation: 'vertical' },
              style: { marginTop: theme.spacing(2), marginBottom: theme.spacing(2) },
            },
          ],
        }),
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: ({ theme }) => ({ padding: theme.spacing(0, 4) }),
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: ({ theme }) => ({ padding: theme.spacing(2, 4, 4) }),
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'spacing: 4', theme: createTheme({ spacing: 4 }) },
  { label: 'spacing: 4 + styleOverrides', theme: restored },
];

// 左右の列で枠の寸法をそろえる。列ごとにテーマのspacingが違うので、theme.spacing()を通さずpxで決める
const FRAME_PADDING = 12;
const FRAME_RADIUS = 4;
const LABEL_GAP = 8;

const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地と文字の色で描く枠。入れ子のテーマにはtheme.varsが無い
const Surface = styled('div')(({ theme }) => ({
  padding: FRAME_PADDING,
  borderRadius: FRAME_RADIUS,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列のテーマの設定を見せるラベル
const ThemeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'block',
  marginBottom: LABEL_GAP,
  fontFamily: 'monospace',
}));

function Sample() {
  return (
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Toolbar variant="dense" sx={{ bgcolor: 'action.hover' }}>
        <Typography sx={{ fontWeight: 'medium' }}>Tasks</Typography>
      </Toolbar>
      <List dense>
        <ListItem>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="Inbox" />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <TodayIcon />
          </ListItemIcon>
          <ListItemText primary="Due today" />
        </ListItem>
      </List>
      <Divider variant="middle" />
      <Accordion defaultExpanded disableGutters elevation={0}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>Write tests</AccordionSummary>
        <AccordionDetails>
          <Typography variant="body2">Assignee: Alex. Due 12/14.</Typography>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

export default function Spacing4Restored() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel>{label}</ThemeLabel>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
