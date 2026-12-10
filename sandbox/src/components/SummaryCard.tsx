import { Box, Typography } from '@mui/material';

type Summary = { label: string; count: number };

export function SummaryCard({ items }: { items: Summary[] }) {
  return (
    <Box sx={{ p: '16px', bgcolor: 'background.paper', border: 1, borderColor: '#D5DBE2', borderRadius: '6px' }}>
      <Typography sx={{ fontSize: 14, fontWeight: 600, mb: '8px' }}>This week</Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {items.map((s) => (
          <Box key={s.label} sx={{ flex: '1 1 120px', p: '12px', bgcolor: '#EEF1F4', borderRadius: '6px' }}>
            <Typography sx={{ fontSize: 12, color: '#5B6470' }}>{s.label}</Typography>
            <Typography sx={{ fontSize: 20, fontWeight: 600 }}>{s.count}</Typography>
          </Box>
        ))}
      </Box>
      <Box sx={{ mt: '16px', pt: '8px', borderTop: 1, borderColor: '#D5DBE2', color: '#5B6470', fontSize: 12 }}>
        Updated a moment ago
      </Box>
    </Box>
  );
}
