import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type Note = { id: string; text: string; urgent: boolean };

const NOTES: Note[] = [
  { id: 'a', text: 'Ask for the budget numbers', urgent: true },
  { id: 'b', text: 'Share the meeting notes', urgent: false },
];

// メモの一覧を囲む面
const NotesPanel = styled('section')(({ theme }) => ({
  padding: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
}));

// メモの1行。ポインターを乗せると地の色が変わる
const NoteRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  paddingBlock: theme.spacing(1),
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

// メモの文。残りの幅を取る
const NoteText = styled(Typography)({
  flex: 1,
});

// 急ぎのメモだけ、文字の色を変えるChip
const UrgencyChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'urgent' })<{ urgent: boolean }>(({ theme }) => ({
  color: theme.palette.success.main,
  variants: [{ props: { urgent: true }, style: { color: theme.palette.error.main } }],
}));

export function Notes() {
  return (
    <NotesPanel>
      <Typography variant="h6" component="h2">
        Notes
      </Typography>
      {NOTES.map((note) => (
        <NoteRow key={note.id}>
          <NoteText variant="body2">{note.text}</NoteText>
          <UrgencyChip label={note.urgent ? 'Urgent' : 'Normal'} urgent={note.urgent} />
        </NoteRow>
      ))}
    </NotesPanel>
  );
}
