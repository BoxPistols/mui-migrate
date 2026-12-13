import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// Autocompleteを例に、rootと内側のslotと、それぞれを替えるprops
type Slot = { name: string; role: string };

const inner: Slot[] = [
  { name: 'popper', role: '候補の一覧を浮かせて出す' },
  { name: 'listbox', role: '候補を並べる' },
  { name: 'clearIndicator', role: '入力を消すボタン' },
];

const Root = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.25),
  width: '100%',
}));

const Inner = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: theme.spacing(1),
}));

const SlotCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1, 1.25),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
}));

const Header = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(0.75),
}));

const SlotName = styled('code')({ fontFamily: 'monospace', fontSize: 14, fontWeight: 700 });

const Role = styled(Typography)(({ theme }) => ({ fontSize: 13, color: theme.palette.text.secondary }));

const Caption = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary, marginTop: theme.spacing(1) }));

const Props = styled('div')(({ theme }) => ({ display: 'flex', flexWrap: 'wrap', gap: theme.spacing(0.5) }));

function PropChips({ names }: { names: string[] }) {
  return (
    <Props>
      {names.map((name) => (
        <Chip key={name} label={name} size="small" variant="outlined" />
      ))}
    </Props>
  );
}

// slotsは内側とrootを替え、slotPropsはどのslotにも届く。Autocompleteはcomponentを受け取らない
export default function SlotMap() {
  return (
    <Box sx={{ width: '100%' }}>
      <Root variant="outlined">
        <Header>
          <SlotName>root</SlotName>
          <Role>部品のいちばん外側の要素</Role>
        </Header>
        <PropChips names={['slots.root', 'slotProps.root']} />
        <Inner>
          {inner.map((slot) => (
            <SlotCard key={slot.name} variant="outlined">
              <SlotName>{slot.name}</SlotName>
              <Role>{slot.role}</Role>
              <PropChips names={[`slots.${slot.name}`, `slotProps.${slot.name}`]} />
            </SlotCard>
          ))}
        </Inner>
      </Root>
      <Caption>Autocompleteのslotの一部。Autocompleteにはcomponentが無く、rootはslots.rootで替える。Buttonのようにcomponentがあるならrootはcomponentでも替えられる</Caption>
    </Box>
  );
}
