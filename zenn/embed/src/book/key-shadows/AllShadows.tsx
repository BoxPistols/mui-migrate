import Box from '@mui/material/Box';

// shadowsの25段を、同じ大きさの箱に順に当てる。sxのboxShadow: nはtheme.shadows[n] になる
const LEVELS = Array.from({ length: 25 }, (_, index) => index);

export default function AllShadows() {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(64px, 1fr))',
        gap: 3,
        p: 2,
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      {LEVELS.map((level) => (
        <Box
          key={level}
          sx={{
            height: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 1,
            bgcolor: 'background.paper',
            color: 'text.primary',
            fontSize: 14,
            boxShadow: level,
          }}
        >
          {level}
        </Box>
      ))}
    </Box>
  );
}
