import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

type Note = { id: string; text: string; urgent: boolean };

const NOTES: Note[] = [
  { id: 'a', text: 'Ask for the budget numbers', urgent: true },
  { id: 'b', text: 'Share the meeting notes', urgent: false },
];

export function Notes() {
  return (
    <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: '4px' }}>
      <Typography sx={{ fontSize: 20, fontWeight: 500 }}>Notes</Typography>
      {NOTES.map((note) => (
        <Box key={note.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 1, '&:hover': { backgroundColor: '#f5f5f5' } }}>
          <Typography sx={{ flex: 1, fontSize: 14 }}>{note.text}</Typography>
          <Chip label={note.urgent ? 'Urgent' : 'Normal'} sx={{ color: note.urgent ? '#d32f2f' : '#2e7d32' }} />
        </Box>
      ))}
    </Box>
  );
}
