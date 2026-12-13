import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// App Routerで、どのファイルがサーバーの部品で、どれに'use client'を書くか
type Side = 'server' | 'client';

const Layout = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  width: '100%',
}));

const FileCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.25, 1.5),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
}));

const Nested = styled('div')(({ theme }) => ({
  marginLeft: theme.spacing(3),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
}));

const Header = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const FileName = styled('code')({ fontFamily: 'monospace', fontSize: 14, fontWeight: 700 });

const Note = styled(Typography)(({ theme }) => ({ fontSize: 13, color: theme.palette.text.secondary }));

function SideChip({ side }: { side: Side }) {
  return side === 'client' ? (
    <Chip label="'use client'" size="small" color="primary" />
  ) : (
    <Chip label="サーバーの部品" size="small" variant="outlined" />
  );
}

function File({ name, side, note, children }: { name: string; side: Side; note: string; children?: ReactNode }) {
  return (
    <>
      <FileCard variant="outlined">
        <Header>
          <FileName>{name}</FileName>
          <SideChip side={side} />
        </Header>
        <Note>{note}</Note>
      </FileCard>
      {children ? <Nested>{children}</Nested> : null}
    </>
  );
}

export default function AppRouterFiles() {
  return (
    <Box sx={{ width: '100%' }}>
      <Layout>
        <File name="src/app/layout.tsx" side="server" note="<body>の中をAppRouterCacheProviderで包み、ThemeProviderにテーマを渡す">
          <File name="src/theme.ts" side="client" note="createThemeでテーマを作る。layout.tsxから読み込む" />
          <File name="src/app/tasks/page.tsx" side="server" note="できるだけサーバーの部品のままにする">
            <File name="src/app/tasks/TaskToolbar.tsx" side="client" note="useSearchParams()で条件を読む。page.tsxの側で<Suspense>に包む" />
          </File>
          <File name="src/components/Link.tsx" side="client" note="next/linkを読み込んでそのまま書き出す。Buttonのcomponentにはこちらを渡す" />
        </File>
      </Layout>
    </Box>
  );
}
