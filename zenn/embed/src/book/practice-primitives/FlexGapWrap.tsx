import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const TAGS = ['backend', 'frontend', 'docs', 'ci', 'design', 'release', 'bug', 'research'];

// 左はStackの既定（子のmarginで間をあける）、右はuseFlexGap（CSSのgapで間をあける）。
// 折り返したとき、左は2行めの先頭に左の余白が残り、行の間があかない
const CASES = [
  { label: '<Stack spacing={1}>', useFlexGap: false },
  { label: '<Stack spacing={1} useFlexGap>', useFlexGap: true },
];

export default function FlexGapWrap() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {CASES.map(({ label, useFlexGap }) => (
        <Box key={label}>
          <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 13 }}>
            {label}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap={useFlexGap}
            sx={{ flexWrap: 'wrap', width: 240, p: 1, border: 1, borderColor: 'divider', borderRadius: 1 }}
          >
            {TAGS.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </Stack>
        </Box>
      ))}
    </Box>
  );
}
