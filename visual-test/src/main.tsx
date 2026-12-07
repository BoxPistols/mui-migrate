import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, useColorScheme, createTheme } from '@mui/material';
import { theme as sandboxTheme } from './theme';
import { TaskList as TaskListBefore } from './before/TaskList';
import { TaskList as TaskListAfter } from './after/TaskList';
import { StatusPanel as StatusPanelBefore } from './before/StatusPanel';
import { StatusPanel as StatusPanelAfter } from './after/StatusPanel';

// sandboxのテーマは配色をOSの設定(media)で切り替える。画面のボタンで切り替えられるよう、ここだけ data 属性で切り替える形にする
const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: { light: true, dark: true },
});
void sandboxTheme;

const TASKS = [
  { id: 'a', name: 'サンプルタスク 1', progress: 82, active: true },
  { id: 'b', name: 'サンプルタスク 2', progress: 15, active: true },
  { id: 'c', name: 'サンプルタスク 3', progress: 54, active: false },
  { id: 'd', name: 'サンプルタスク 4', progress: 9, active: true },
];
const METRICS = [
  { label: '進行中', value: '3' },
  { label: '未着手', value: '5' },
  { label: '確認待ち', value: '2' },
  { label: '警告', value: '1', warn: true },
];

const params = new URLSearchParams(location.search);
// 比較の検査は ?side=before のように片側だけを表示して撮る
const sideParam = params.get('side');

function Samples({ side, selected }: { side: 'before' | 'after'; selected: boolean }) {
  const TaskList = side === 'before' ? TaskListBefore : TaskListAfter;
  const StatusPanel = side === 'before' ? StatusPanelBefore : StatusPanelAfter;
  return (
    <div data-side={side}>
      <StatusPanel metrics={METRICS} />
      <TaskList tasks={TASKS} selectedId={selected ? 'a' : undefined} />
    </div>
  );
}

function App() {
  const { mode, setMode } = useColorScheme();
  const [selected, setSelected] = useState(params.get('selected') === '1');
  useEffect(() => {
    const scheme = params.get('scheme');
    if (scheme === 'light' || scheme === 'dark') setMode(scheme);
  }, [setMode]);

  if (sideParam === 'before' || sideParam === 'after') {
    return <Samples side={sideParam} selected={selected} />;
  }

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <strong>変換前と変換後の比較</strong>
        <label>
          配色{' '}
          <select value={mode ?? 'system'} onChange={(e) => setMode(e.target.value as 'light' | 'dark' | 'system')}>
            <option value="light">ライト</option>
            <option value="dark">ダーク</option>
            <option value="system">OSに合わせる</option>
          </select>
        </label>
        <label>
          <input type="checkbox" checked={selected} onChange={(e) => setSelected(e.target.checked)} /> 選択中のタスクあり
        </label>
        <a href="/report/index.html">検査の結果</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
        <section>
          <h2 style={{ fontSize: 14, margin: '0 0 8px' }}>変換前（sx）</h2>
          <Samples side="before" selected={selected} />
        </section>
        <section>
          <h2 style={{ fontSize: 14, margin: '0 0 8px' }}>変換後（styled）</h2>
          <Samples side="after" selected={selected} />
        </section>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
