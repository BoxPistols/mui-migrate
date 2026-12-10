import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// テーマの型にbrandを足し、colorのpropでbrandを選べる部品にも足す
declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Badge' {
  interface BadgePropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Checkbox' {
  interface CheckboxPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/Switch' {
  interface SwitchPropsColorOverrides {
    brand: true;
  }
}
declare module '@mui/material/LinearProgress' {
  interface LinearProgressPropsColorOverrides {
    brand: true;
  }
}

// 1回めのテーマのaugmentColorで、mainからlight・dark・contrastTextを作る
const base = createTheme();
const theme = createTheme(base, {
  palette: {
    brand: base.palette.augmentColor({ color: { main: '#5b3cc4' }, name: 'brand' }),
  },
});

const COLORS = ['primary', 'brand'] as const;

export default function BrandColor() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 2,
          p: 2,
          borderRadius: 1,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        {COLORS.map((color) => (
          <Stack key={color} spacing={1.5}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              color=&quot;{color}&quot;
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained" color={color}>
                Save
              </Button>
              <Button variant="outlined" color={color}>
                Cancel
              </Button>
              <Button color={color}>Details</Button>
            </Stack>
            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Chip label="In progress" color={color} />
              <Chip label="Todo" color={color} variant="outlined" />
              <Badge badgeContent={4} color={color}>
                <MailIcon color="action" />
              </Badge>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Checkbox defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Switch defaultChecked color={color} slotProps={{ input: { 'aria-label': 'Notify me' } }} />
            </Stack>
            <LinearProgress variant="determinate" value={60} color={color} aria-label="Completed tasks" />
            <Typography color={color}>3 tasks due today</Typography>
          </Stack>
        ))}
      </Box>
    </ThemeProvider>
  );
}
