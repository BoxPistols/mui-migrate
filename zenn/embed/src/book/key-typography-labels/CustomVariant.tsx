import type { CSSProperties } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 独自のバリアントを、テーマの型とTypographyのvariantの型に足す
declare module '@mui/material/styles' {
  interface TypographyVariants {
    taskMeta: CSSProperties;
  }
  interface TypographyVariantsOptions {
    taskMeta?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    taskMeta: true;
  }
}

const theme = createTheme({
  typography: {
    taskMeta: {
      fontSize: '0.8125rem',
      fontWeight: 500,
      lineHeight: 1.5,
      fontVariantNumeric: 'tabular-nums',
    },
  },
  components: {
    MuiTypography: {
      defaultProps: {
        // variantMappingに無いバリアントは<span>になる。ここでは<p>にする
        variantMapping: { taskMeta: 'p' },
      },
    },
  },
});

const TASKS = [
  { title: 'Write tests', meta: 'Due 12/14 · 2 comments' },
  { title: 'Review the release notes', meta: 'Due 12/18 · 0 comments' },
];

export default function CustomVariant() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary', width: '100%', maxWidth: 560 }}>
        <Stack spacing={1.5}>
          {TASKS.map((task) => (
            <Box key={task.title}>
              <Typography>{task.title}</Typography>
              <Typography variant="taskMeta" color="textSecondary">
                {task.meta}
              </Typography>
            </Box>
          ))}
          {/* sxのtypographyでも同じスタイルを当てられる */}
          <Box component="span" sx={{ typography: 'taskMeta', color: 'primary.main' }}>
            2 tasks
          </Box>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
