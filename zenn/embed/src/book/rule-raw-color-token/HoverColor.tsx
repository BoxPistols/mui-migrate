import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import type { SxProps, Theme } from '@mui/material/styles';

// 見本は動かないので、2行めはポインターを乗せたときの面の色を最初から当てて描く
const ROWS = [
  { id: '1', name: 'Write the release notes', hovered: false },
  { id: '2', name: 'Review the pull request (hover)', hovered: true },
  { id: '3', name: 'Fix the login bug', hovered: false },
];

const COLUMNS: { label: string; hover: SxProps<Theme> }[] = [
  { label: "Anti-pattern: bgcolor: '#f5f7fa'", hover: { bgcolor: '#f5f7fa' } },
  { label: "Correct: bgcolor: 'action.hover'", hover: { bgcolor: 'action.hover' } },
];

// この見本の外側のテーマはcssVariables: { colorSchemeSelector: 'data-theme' }。
// data-theme="light"とdata-theme="dark"を付けた箱の中は、それぞれの配色の変数で描かれる
export default function HoverColor() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {(['light', 'dark'] as const).flatMap((scheme) =>
        COLUMNS.map((column) => (
          <Box
            key={`${scheme}-${column.label}`}
            data-theme={scheme}
            sx={{ p: 1.5, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}
          >
            <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {scheme} / {column.label}
            </Typography>
            <List disablePadding>
              {ROWS.map((row) => (
                <ListItem key={row.id} sx={row.hovered ? column.hover : undefined}>
                  {row.name}
                </ListItem>
              ))}
            </List>
          </Box>
        )),
      )}
    </Box>
  );
}
