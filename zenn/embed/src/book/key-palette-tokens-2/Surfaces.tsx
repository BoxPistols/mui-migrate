import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

const TASKS = [
  { title: 'Write release notes', owner: 'Mina' },
  { title: 'Review pull request', owner: 'Ken' },
];

export default function Surfaces() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, alignItems: 'start' }}>
      <Stack spacing={3}>
        {/* 地がSkeleton.bg */}
        <Stack spacing={1}>
          <Skeleton variant="text" sx={{ fontSize: '1rem', maxWidth: 240 }} />
          <Skeleton variant="rounded" height={40} />
        </Stack>
        {/* 地がSnackbarContent.bg、文字がSnackbarContent.color */}
        <SnackbarContent
          message="Task archived."
          action={
            <Button color="secondary" size="small">
              Undo
            </Button>
          }
        />
        {/* セルの下の線がTableCell.border */}
        <Table size="small" aria-label="Tasks">
          <TableHead>
            <TableRow>
              <TableCell>Task</TableCell>
              <TableCell>Owner</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {TASKS.map((task) => (
              <TableRow key={task.title}>
                <TableCell>{task.title}</TableCell>
                <TableCell>{task.owner}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Stack>
      {/* ステップの間の線がStepConnector.border、縦のときの内容の左の線がStepContent.border */}
      <Stepper activeStep={1} orientation="vertical">
        <Step>
          <StepLabel>Draft</StepLabel>
          <StepContent>
            <Typography variant="body2">Write the first version.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Review</StepLabel>
          <StepContent>
            <Typography variant="body2">Ask a teammate to check the task.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Done</StepLabel>
        </Step>
      </Stepper>
    </Box>
  );
}
