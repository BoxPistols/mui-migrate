import type { CSSProperties } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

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

const SURFACE_MAX_WIDTH = 560;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: SURFACE_MAX_WIDTH,
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function CustomVariant() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Stack spacing={1.5}>
          {TASKS.map((task) => (
            <div key={task.title}>
              <Typography>{task.title}</Typography>
              <Typography variant="taskMeta" color="textSecondary">
                {task.meta}
              </Typography>
            </div>
          ))}
          {/* sxのtypographyでも同じスタイルを当てられる。sxのキーの説明なので、ここだけsxで書く */}
          <Box component="span" sx={{ typography: 'taskMeta', color: 'primary.main' }}>
            2 tasks
          </Box>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
