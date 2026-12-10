// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 外のテーマ（接頭辞mui）の中に置くので、接頭辞を変える。
// 同じ接頭辞のままだと、中のThemeProviderはCSS変数を書き出さない
const theme = createTheme({
  cssVariables: { cssVarPrefix: 'task', colorSchemeSelector: 'data-theme' },
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});

// 接頭辞の名前の幅をそろえて、上下の行で部品の始まりを合わせる
const PREFIX_NAME_WIDTH = 64;

// 部品を横に並べる行。幅が足りないときは折り返し、縦の中心をそろえる
const ControlRow = styled(Stack)({ flexWrap: 'wrap', alignItems: 'center' });

const PrefixName = styled(Typography)({ width: PREFIX_NAME_WIDTH });

// 入れ子のテーマの地の色と文字の色で描く面。中のテーマが書き出した変数（--task-…）を読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 中のテーマの変数の名前を、そのままの文字で見せる。桁が読みやすいように等幅にする
const VarName = styled('code')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'block',
  marginTop: theme.spacing(1),
  fontFamily: 'monospace',
}));

export default function PrefixTheme() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <PrefixName variant="body2">mui</PrefixName>
        <Button variant="contained">Save</Button>
        <Chip label="In progress" color="primary" />
      </ControlRow>
      <ThemeProvider theme={theme}>
        <Surface>
          <ControlRow direction="row" spacing={2} useFlexGap>
            <PrefixName variant="body2">task</PrefixName>
            <Button variant="contained">Save</Button>
            <Chip label="In progress" color="primary" />
          </ControlRow>
          <VarName>{theme.vars?.palette.primary.main}</VarName>
        </Surface>
      </ThemeProvider>
    </Stack>
  );
}
