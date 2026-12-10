// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const TASKS = ['Write the release notes', 'Review the plan', 'Update the changelog'];

// 画面の地（background.default）で描く面。上に置くCardとPaperの面（background.paper）と見比べる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

export default function WhereItShows() {
  return (
    // 外側の面がbackground.default、CardとPaperがbackground.paper
    <Surface sx={{ width: '100%', maxWidth: 560 }}>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
        background.default
      </Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Card variant="outlined" sx={{ flex: '1 1 220px' }}>
          <CardContent>
            <Typography variant="subtitle2">Card (outlined)</Typography>
            <Typography variant="body2" color="textSecondary">
              background.paper with a divider border
            </Typography>
          </CardContent>
        </Card>
        <Paper elevation={3} sx={{ flex: '1 1 220px', p: 2 }}>
          <Typography variant="subtitle2">Paper (elevation 3)</Typography>
          <Typography variant="body2" color="textSecondary">
            background.paper with a shadow
          </Typography>
        </Paper>
      </Stack>
      <Paper variant="outlined" sx={{ mt: 2 }}>
        <List disablePadding>
          {TASKS.map((task, index) => (
            <ListItem key={task} divider={index < TASKS.length - 1}>
              <ListItemText primary={task} />
            </ListItem>
          ))}
        </List>
      </Paper>
      <Divider sx={{ my: 2 }}>Done</Divider>
      <Typography variant="body2" color="textSecondary">
        Ship the first draft
      </Typography>
    </Surface>
  );
}
