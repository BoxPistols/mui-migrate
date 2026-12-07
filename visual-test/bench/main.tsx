import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { CASES } from './cases';
import { themeOptions } from '../src/generated/theme';
import '../src/fonts';

const theme = createTheme({ cssVariables: true, ...themeOptions });
const params = new URLSearchParams(location.search);
const Case = CASES[params.get('case') ?? ''];
const n = Number(params.get('n') ?? '100');
const container = document.getElementById('root')!;
const root = createRoot(container);

const render = (tick: number) => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    {/* 余白を置き、見本の縁がスクリーンショットの端にかからないようにする（端では描画が毎回わずかに揺らぐ） */}
    <div style={{ padding: 16 }}>
      <Case n={n} tick={tick} />
    </div>
  </ThemeProvider>
);

// 同期で描画し、レイアウトまで強制して終わりの時刻を取る。描画の後の塗り（paint）は含めない
function measure(fn: () => void) {
  const t0 = performance.now();
  flushSync(fn);
  container.getBoundingClientRect();
  document.body.offsetHeight;
  return performance.now() - t0;
}

declare global {
  interface Window {
    runBench: (updates: number) => { mount: number; updates: number[]; rows: number };
  }
}

window.runBench = (updates) => {
  const mount = measure(() => root.render(render(0)));
  const times: number[] = [];
  for (let i = 1; i <= updates; i++) times.push(measure(() => root.render(render(i))));
  // 行の数は、リストなら li、それ以外は一覧の直下の要素で数える
  const list = container.querySelector('ul') ?? container.firstElementChild?.firstElementChild;
  return { mount, updates: times, rows: list?.children.length ?? 0 };
};
