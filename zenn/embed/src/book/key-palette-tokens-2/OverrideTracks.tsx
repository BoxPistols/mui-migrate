import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2">{title}</Typography>
      <LinearProgress variant="determinate" value={40} aria-label={`${title} progress`} />
      <Slider track="inverted" defaultValue={40} aria-label={`${title} remaining effort`} />
      <Table size="small" aria-label={`${title} tasks`}>
        <TableBody>
          <TableRow>
            <TableCell>Write release notes</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Review pull request</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Stack>
  );
}

export default function OverrideTracks() {
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Stack sx={{ flex: '1 1 220px' }}>
        <Sample title="Default" />
      </Stack>
      {/* 囲んだ要素でCSS変数を上書きすると、その中の部品の色だけが変わる */}
      <Stack
        sx={[
          {
            flex: '1 1 220px',
            '--mui-palette-LinearProgress-primaryBg': '#e0e0e0',
            '--mui-palette-Slider-primaryTrack': '#e0e0e0',
            '--mui-palette-TableCell-border': '#90caf9',
          },
          (theme) =>
            theme.applyStyles('dark', {
              '--mui-palette-LinearProgress-primaryBg': '#424242',
              '--mui-palette-Slider-primaryTrack': '#424242',
              '--mui-palette-TableCell-border': '#1565c0',
            }),
        ]}
      >
        <Sample title="Overridden" />
      </Stack>
    </Stack>
  );
}
