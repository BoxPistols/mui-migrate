import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { purple } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';

// 同じpurpleを渡しても、primaryとsecondaryでは使われる段が違う
const theme = createTheme({
  palette: {
    primary: purple,
    secondary: purple,
  },
});

const INTENTS = ['primary', 'secondary'] as const;
const SHADES = ['light', 'main', 'dark'] as const;

export default function ColorObject() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {INTENTS.map((intent) => (
        <Stack key={intent} spacing={1}>
          <Typography variant="body2">{intent}: purple</Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {SHADES.map((shade) => (
              <Box
                key={shade}
                sx={{
                  width: 150,
                  px: 2,
                  py: 1,
                  borderRadius: 1,
                  fontSize: 14,
                  bgcolor: theme.palette[intent][shade],
                  color: theme.palette[intent].contrastText,
                }}
              >
                {shade}: {theme.palette[intent][shade]}
              </Box>
            ))}
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
