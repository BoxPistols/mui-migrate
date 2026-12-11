import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { Notes } from './Notes';
// 直す前のコード（sxに色と大きさを直接書いたもの）
import { Notes as NotesBefore } from './NotesBefore';

const light = createTheme();
const dark = createTheme({ palette: { mode: 'dark' } });

// ライトとダークの箱を縦に並べる
const Rows = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(1),
  width: '100%',
}));

// 見本の箱。読んでいるページの配色ではなく、このテーマの地の色と文字の色で描く
const Frame = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: theme.spacing(2),
  padding: theme.spacing(1.5),
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.default,
}));

const Caption = styled('p')(({ theme }) => ({
  ...theme.typography.caption,
  margin: 0,
  color: theme.palette.text.secondary,
}));

export default function Compare() {
  return (
    <Rows>
      <ThemeProvider theme={light}>
        <Frame>
          <div>
            <Caption>Before: values written in sx (light)</Caption>
            <NotesBefore />
          </div>
          <div>
            <Caption>After: styled and theme values (light)</Caption>
            <Notes />
          </div>
        </Frame>
      </ThemeProvider>
      <ThemeProvider theme={dark}>
        <Frame>
          <div>
            <Caption>Before: values written in sx (dark)</Caption>
            <NotesBefore />
          </div>
          <div>
            <Caption>After: styled and theme values (dark)</Caption>
            <Notes />
          </div>
        </Frame>
      </ThemeProvider>
    </Rows>
  );
}
