import { StrictMode, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import manifest from './generated/manifest.json';
import './app.css';

type DiffOp = { type: 'same' | 'add' | 'del'; text: string };
type Step = { step: number; code: string; diff: DiffOp[]; site: { line: number; tag: string; name: string; loopDepth: number } | null };
type Entry = { component: string; steps: Step[]; skipped: { line: number; tag: string; reasons: string[] }[] };
type Scheme = 'light' | 'dark';
type CaseResult = { scheme: Scheme; width: number; state: 'normal' | 'hover'; diffPixels: number; diffImage: string };
type Report = { generatedAt: string; results: Record<string, Record<string, CaseResult[]>> };

const ENTRIES = manifest as Entry[];
const stepModules = import.meta.glob('./generated/*/step-*.tsx');

// 見本に渡すデータ。実在の名前は使わない
const SAMPLE_PROPS: Record<string, Record<string, unknown>> = {
  TaskList: {
    tasks: [
      { id: 'a', name: 'サンプルタスク 1', progress: 82, active: true },
      { id: 'b', name: 'サンプルタスク 2', progress: 15, active: true },
      { id: 'c', name: 'サンプルタスク 3', progress: 54, active: false },
      { id: 'd', name: 'サンプルタスク 4', progress: 9, active: true },
    ],
    selectedId: 'a',
  },
  StatusPanel: {
    metrics: [
      { label: '進行中', value: '3' },
      { label: '未着手', value: '5' },
      { label: '確認待ち', value: '2' },
      { label: '警告', value: '1', warn: true },
    ],
  },
};

// sandboxのテーマと同じ設定。配色をOSの設定でなく引数で決められるよう、切り替えだけdata属性にする
const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: { light: true, dark: true },
});

const params = new URLSearchParams(location.search);

// iframeの中で1つの手順だけを描く。検査のスクリーンショットもこの表示を撮る
function RenderView() {
  const component = params.get('component') ?? '';
  const step = params.get('step') ?? '0';
  const scheme = (params.get('scheme') as Scheme) ?? 'light';
  const [Comp, setComp] = useState<ComponentType<Record<string, unknown>> | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = stepModules[`./generated/${component}/step-${step}.tsx`];
    if (!load) {
      setError(`手順が見つかりません: ${component} ${step}`);
      return;
    }
    load()
      .then((mod) => setComp(() => (mod as Record<string, ComponentType<Record<string, unknown>>>)[component]))
      .catch((e: unknown) => setError(String(e)));
  }, [component, step]);

  return (
    <ThemeProvider theme={theme} defaultMode={scheme} storageManager={null}>
      <CssBaseline />
      <div data-ready={Comp ? 'true' : 'false'} style={{ padding: 16 }}>
        {error && <pre className="render-error">{error}</pre>}
        {Comp && <Comp {...SAMPLE_PROPS[component]} />}
      </div>
    </ThemeProvider>
  );
}

function CodeView({ step }: { step: Step }) {
  const ref = useRef<HTMLPreElement>(null);
  useEffect(() => {
    // 手順ごとに変わった最初の行まで送る
    ref.current?.querySelector('.line-add, .line-del')?.scrollIntoView({ block: 'center' });
  }, [step]);
  return (
    <pre className="code" ref={ref}>
      {step.diff.map((op, i) => (
        <div key={i} className={`line line-${op.type}`}>
          <span className="mark">{op.type === 'add' ? '+' : op.type === 'del' ? '-' : ' '}</span>
          {op.text || ' '}
        </div>
      ))}
    </pre>
  );
}

function ResultBadge({ results }: { results?: CaseResult[] }) {
  if (!results) return <span className="badge badge-none">未検査</span>;
  const failed = results.filter((r) => r.diffPixels > 0);
  if (!failed.length) return <span className="badge badge-ok">一致 {results.length}件</span>;
  return <span className="badge badge-ng">差あり {failed.length}/{results.length}件</span>;
}

function ProcessView() {
  const [componentIndex, setComponentIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scheme, setScheme] = useState<Scheme>('light');
  const [width, setWidth] = useState(1280);
  const [report, setReport] = useState<Report | null>(null);

  const entry = ENTRIES[componentIndex];
  const step = entry.steps[stepIndex];
  const last = entry.steps.length - 1;

  useEffect(() => {
    fetch('/report/result.json')
      .then((r) => (r.ok ? r.json() : null))
      .then(setReport)
      .catch(() => setReport(null));
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (stepIndex >= last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStepIndex((i) => i + 1), 1600);
    return () => clearTimeout(timer);
  }, [playing, stepIndex, last]);

  const results = report?.results[entry.component]?.[String(step.step)];
  const failed = useMemo(() => results?.filter((r) => r.diffPixels > 0) ?? [], [results]);
  const src = (k: number) => `/?view=render&component=${entry.component}&step=${k}&scheme=${scheme}`;

  return (
    <div className="app">
      <header className="toolbar">
        <strong>mui-migrate 変換の過程</strong>
        <div className="tabs">
          {ENTRIES.map((e, i) => (
            <button
              key={e.component}
              className={i === componentIndex ? 'active' : ''}
              onClick={() => {
                setComponentIndex(i);
                setStepIndex(0);
                setPlaying(false);
              }}
            >
              {e.component}
            </button>
          ))}
        </div>
        <label>
          配色{' '}
          <select value={scheme} onChange={(e) => setScheme(e.target.value as Scheme)}>
            <option value="light">ライト</option>
            <option value="dark">ダーク</option>
          </select>
        </label>
        <label>
          幅{' '}
          <select value={width} onChange={(e) => setWidth(Number(e.target.value))}>
            <option value={375}>375px（xs）</option>
            <option value={1280}>1280px（lg）</option>
          </select>
        </label>
        <span className="report-time">{report ? `検査: ${new Date(report.generatedAt).toLocaleString('ja-JP')}` : '検査の結果なし（nr compare）'}</span>
      </header>

      <div className="body">
        <aside className="steps">
          <div className="controls">
            <button onClick={() => setStepIndex((i) => Math.max(0, i - 1))} disabled={stepIndex === 0}>
              前へ
            </button>
            <button
              onClick={() => {
                if (stepIndex >= last) setStepIndex(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? '一時停止' : '再生'}
            </button>
            <button onClick={() => setStepIndex((i) => Math.min(last, i + 1))} disabled={stepIndex === last}>
              次へ
            </button>
          </div>
          <ol>
            {entry.steps.map((s, i) => (
              <li key={s.step}>
                <button className={i === stepIndex ? 'active' : ''} onClick={() => setStepIndex(i)}>
                  <span className="step-title">
                    {s.site ? `${s.site.line}行目 <${s.site.tag}> → ${s.site.name}` : '変換前（sx）'}
                  </span>
                  {s.step === 0 ? (
                    <span className="badge badge-none">比べる基準</span>
                  ) : (
                    <ResultBadge results={report?.results[entry.component]?.[String(s.step)]} />
                  )}
                </button>
              </li>
            ))}
          </ol>
          {entry.skipped.length > 0 && (
            <div className="skipped">
              <h3>変換しないで残す箇所</h3>
              <ul>
                {entry.skipped.map((s) => (
                  <li key={s.line}>
                    {s.line}行目 &lt;{s.tag}&gt;：{s.reasons.join(' / ')}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <section className="code-pane">
          <h2>
            手順 {step.step} / {last}
            {step.site && step.site.loopDepth > 0 && <span className="badge badge-loop">ループ内</span>}
          </h2>
          <CodeView step={step} />
        </section>

        <section className="preview-pane">
          <div className="preview">
            <h2>変換前</h2>
            <iframe key={`${entry.component}-0-${scheme}`} title="変換前" src={src(0)} style={{ width }} />
          </div>
          <div className="preview">
            <h2>手順 {step.step} の結果</h2>
            <iframe key={`${entry.component}-${step.step}-${scheme}`} title={`手順 ${step.step}`} src={src(step.step)} style={{ width }} />
          </div>
          {failed.length > 0 && (
            <div className="diffs">
              <h2>見た目の差（赤が変わった画素）</h2>
              {failed.map((r) => (
                <figure key={`${r.scheme}-${r.width}-${r.state}`}>
                  <figcaption>
                    {r.scheme === 'light' ? 'ライト' : 'ダーク'} / {r.width}px / {r.state === 'hover' ? 'hover' : '通常'}：{r.diffPixels}画素
                  </figcaption>
                  <img src={r.diffImage} alt="差分" />
                </figure>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>{params.get('view') === 'render' ? <RenderView /> : <ProcessView />}</StrictMode>,
);
