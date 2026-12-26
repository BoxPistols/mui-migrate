import { Fragment, StrictMode, Suspense, lazy, useEffect, useMemo, useRef, useState, type ComponentType, type LazyExoticComponent } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme, type ThemeOptions } from '@mui/material';
import manifest from './generated/manifest.json';
import rulesData from './generated/rules.json';
import rulesEnData from './generated/rules.en.json';
import ruleDemoData from './generated/rule-demos.json';
import logoData from './generated/logo.json';
import { themeOptions } from './generated/theme';
import './fonts';
import './app.css';
import { highlightTsx, type TsxSegment } from '../../web/src/highlight.mjs';
import { translateEngineMessage } from '../../web/src/engine-messages.mjs';
import { getLang, locale, setLang, t, useLang, type Lang } from './i18n';
import { ResetView } from './ResetView';
// @ts-expect-error 型の宣言の無い.mjs（道具`mui-migrate modernize`のレシピ）
import { RECIPES } from '../../modern/recipes.mjs';

type DiffOp = { type: 'same' | 'add' | 'del'; text: string };
type Action =
  | { kind: 'styled'; line: number; tag: string; name: string; loopDepth: number; changes: string[]; rules: string[] }
  | { kind: 'refine'; line: number; tag: string; changes: string[]; notes: string[]; rules: string[] };
type Step = { step: number; code: string; diff: DiffOp[]; action: Action | null };
type Entry = {
  component: string;
  steps: Step[];
  notes: { text: string; rule: string }[];
  skipped: { line: number; tag: string; reasons: string[]; rules: string[] }[];
};
type RuleSection = { heading: string; headingHtml: string; markdown: string; html: string };
type Rule = { id: string; title: string; summary: string; visible?: string; refs: { label: string; url: string }[]; sections: RuleSection[] };
type View = 'reset' | 'process' | 'guide' | 'bench';
type Scheme = 'light' | 'dark';
// 画面の配色。DraculaとMonokaiはダークの別の配色（背景を真っ黒にせず、コントラストを抑えたもの）で、見本はダークで描く
type Palette = Scheme | 'dracula' | 'monokai';
const PALETTES: Palette[] = ['light', 'dark', 'dracula', 'monokai'];
// 変換ページ（web/src/ui.js）と同じキーに保存し、どちらのページで選んでも揃うようにする
const THEME_KEY = 'sx2styled:theme';
const schemeOf = (palette: Palette): Scheme => (palette === 'light' ? 'light' : 'dark');

function savedPalette(): Palette {
  try {
    const v = localStorage.getItem(THEME_KEY) as Palette | null;
    if (v && PALETTES.includes(v)) return v;
  } catch {
    // 保存が使えない環境では、既定のダークにする
  }
  return 'dark';
}
// 文字の大きさ。解説を長く読む人が自分で選べるようにする。中がこれまでの大きさ
type TextSize = 's' | 'm' | 'l';
const TEXT_SIZES: TextSize[] = ['s', 'm', 'l'];
const TEXT_SIZE_KEY = 'sx2styled:text-size';

function savedTextSize(): TextSize {
  try {
    const v = localStorage.getItem(TEXT_SIZE_KEY) as TextSize | null;
    if (v && TEXT_SIZES.includes(v)) return v;
  } catch {
    // 保存が使えない環境では、中にする
  }
  return 'm';
}

// 選んだ大きさを<html>に書き、CSSの変数（--font-s・--font-m・--font-l）を切り替える
function useTextSize(): [TextSize, (size: TextSize) => void] {
  const [size, setSize] = useState<TextSize>(savedTextSize);
  useEffect(() => {
    const root = document.documentElement;
    if (size === 'm') delete root.dataset.textSize;
    else root.dataset.textSize = size;
    try {
      localStorage.setItem(TEXT_SIZE_KEY, size);
    } catch {
      // 保存できなくても、今の表示は切り替える
    }
  }, [size]);
  return [size, setSize];
}

type CaseResult = { scheme: Scheme; width: number; state: 'normal' | 'hover'; diffPixels: number; diffImage: string; expected?: boolean };
type Report = { generatedAt: string; results: Record<string, Record<string, CaseResult[]>> };

const ENTRIES = manifest as Entry[];
// 解説は言語ごとに持ち、idで引く。英語はrules/en/*.mdから作ったもの
const RULES_BY_LANG: Record<Lang, Rule[]> = { ja: rulesData as Rule[], en: rulesEnData as Rule[] };
const RULE_MAPS = Object.fromEntries(Object.entries(RULES_BY_LANG).map(([lang, list]) => [lang, Object.fromEntries(list.map((r) => [r.id, r]))])) as Record<Lang, Record<string, Rule>>;
const rulesList = () => RULES_BY_LANG[getLang()];
const ruleById = (id: string): Rule | undefined => RULE_MAPS[getLang()][id];
// 変換の処理の文言は日本語で記録してあるので、英語の表示のときだけ置き換える
const msg = (text: string) => (getLang() === 'en' ? translateEngineMessage(text) : text);
// 解説の決まった見出し。比べるコードと、手順の横で省く節を見分けるのに使う
const ANTI_HEADINGS = ['アンチパターン', 'Anti-pattern'];
const GOOD_HEADINGS = ['正解例', 'Correct example'];
const VERIFY_HEADINGS = ['確かめ方', 'How to verify'];
const stepModules = import.meta.glob('./generated/*/step-*.tsx');

// 見本に渡すデータ。実在の名前は使わない
const SAMPLE_PROPS: Record<string, Record<string, unknown>> = {
  TaskList: {
    tasks: [
      { id: 'a', name: 'Sample task 1', progress: 82, active: true },
      { id: 'b', name: 'Sample task 2', progress: 15, active: true },
      { id: 'c', name: 'Sample task 3', progress: 54, active: false },
      { id: 'd', name: 'Sample task 4', progress: 9, active: true },
    ],
    selectedId: 'a',
  },
  StatusPanel: {
    metrics: [
      { label: 'In progress', value: '3' },
      { label: 'Not started', value: '5' },
      { label: 'In review', value: '2' },
      { label: 'Warnings', value: '1', warn: true },
    ],
  },
  SummaryCard: {
    items: [
      { label: 'Open', count: 12 },
      { label: 'Due this week', count: 5 },
      { label: 'Done', count: 31 },
    ],
  },
};

// sandboxのテーマと同じ設定。配色をOSの設定でなく引数で決められるよう、切り替えだけdata属性にする
const theme = createTheme({ ...themeOptions, cssVariables: { colorSchemeSelector: 'data' } });

const params = new URLSearchParams(location.search);

// iframeの中で1つの手順だけを描く。検査のスクリーンショットもこの表示を撮る
// 名前の文字が並ぶので、読み上げではマークを飛ばす
function Logo() {
  return (
    <svg className="brand-logo" viewBox="0 0 32 32" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={logoData.path} />
    </svg>
  );
}

function RenderView() {
  const component = params.get('component') ?? '';
  const step = params.get('step') ?? '0';
  const scheme = (params.get('scheme') as Scheme) ?? 'light';
  const [Comp, setComp] = useState<ComponentType<Record<string, unknown>> | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = stepModules[`./generated/${component}/step-${step}.tsx`];
    if (!load) {
      setError(`Step not found: ${component} ${step}`);
      return;
    }
    load()
      .then((mod) => setComp(() => (mod as Record<string, ComponentType<Record<string, unknown>>>)[component]))
      .catch((e: unknown) => setError(String(e)));
  }, [component, step]);

  return (
    <ThemeProvider theme={theme} defaultMode={scheme} storageManager={null}>
      <CssBaseline />
      <div data-ready={Comp ? 'true' : 'false'} style={{ padding: 24 }}>
        {error && <pre className="render-error">{error}</pre>}
        {Comp && <Comp {...SAMPLE_PROPS[component]} />}
      </div>
    </ThemeProvider>
  );
}

function actionTitle(action: Action | null) {
  if (!action) return t('変換前（sx）', 'Before (sx)');
  if (action.kind === 'styled') return t(`${action.line}行目 <${action.tag}> → ${action.name}`, `Line ${action.line} <${action.tag}> → ${action.name}`);
  return t(`${action.line}行目 <${action.tag}>のsxを直す`, `Line ${action.line} <${action.tag}>: fix the sx`);
}

function CodeView({ step }: { step: Step }) {
  const ref = useRef<HTMLPreElement>(null);
  useEffect(() => {
    // 手順ごとに変わった最初の行まで送る
    // コードの枠の中だけを送る（scrollIntoViewはページ全体も動かし、上の解説が見えなくなる）
    const pre = ref.current;
    const line = pre?.querySelector<HTMLElement>('.line-add, .line-del');
    if (pre && line) pre.scrollTop = line.offsetTop - pre.offsetTop - pre.clientHeight / 2;
  }, [step]);
  // 行をまたぐコメントや文字列を正しく色分けするため、変換前と変換後のコード全体を1度ずつ色分けしてから行に当てる
  const rows = useMemo(() => {
    const before = highlightTsx(step.diff.filter((op) => op.type !== 'add').map((op) => op.text).join('\n'));
    const after = highlightTsx(step.diff.filter((op) => op.type !== 'del').map((op) => op.text).join('\n'));
    let a = 0;
    let b = 0;
    return step.diff.map((op) => {
      if (op.type !== 'add') a++;
      if (op.type !== 'del') b++;
      return op.type === 'del' ? before[a - 1] : after[b - 1];
    });
  }, [step]);
  return (
    <pre className="code" ref={ref}>
      {step.diff.map((op, i) => (
        <div key={i} className={`line line-${op.type}`}>
          <span className="mark">{op.type === 'add' ? '+' : op.type === 'del' ? '-' : ' '}</span>
          <CodeSegments segments={rows[i]} />
        </div>
      ))}
    </pre>
  );
}

function CodeSegments({ segments }: { segments?: TsxSegment[] }) {
  if (!segments?.length) return <>{' '}</>;
  return (
    <>
      {segments.map((g, i) => (g.cls ? <span key={i} className={`tk-${g.cls}`}>{g.text}</span> : g.text))}
    </>
  );
}

const formatPixels = (n: number) => n.toLocaleString(locale());

// 検査の結果を測定器の表示のように出す。Δ は1つ前の手順との差の画素数
function Readout({ results, baseline }: { results?: CaseResult[]; baseline?: boolean }) {
  if (baseline) return <span className="readout readout-muted">{t('基準', 'Baseline')}</span>;
  if (!results) return <span className="readout readout-muted">{t('未検査', 'Not checked')}</span>;
  const failed = results.filter((r) => r.diffPixels > 0 && !r.expected);
  const intended = results.filter((r) => r.expected);
  if (failed.length) {
    const worst = Math.max(...failed.map((r) => r.diffPixels));
    return (
      <span className="readout readout-ng">
        Δ {formatPixels(worst)} px · {results.length - failed.length}/{results.length}
      </span>
    );
  }
  if (intended.length) {
    return (
      <span className="readout readout-intended">
        {t(`Δ 意図した差 · ${results.length - intended.length}/${results.length}一致`, `Δ intended · ${results.length - intended.length}/${results.length} match`)}
      </span>
    );
  }
  return (
    <span className="readout readout-ok">
      Δ 0 px · {results.length}/{results.length}
    </span>
  );
}

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={String(o.value)} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function TextSizeSwitch({ value, onChange }: { value: TextSize; onChange: (size: TextSize) => void }) {
  return (
    <Segmented<TextSize>
      label={t('文字の大きさ', 'Text size')}
      value={value}
      options={[
        { value: 's', label: t('小', 'S') },
        { value: 'm', label: t('中', 'M') },
        { value: 'l', label: t('大', 'L') },
      ]}
      onChange={onChange}
    />
  );
}

// 配色の名前のうち、DraculaとMonokaiは固有の名前なので訳さない
function PaletteSwitch({ value, onChange }: { value: Palette; onChange: (palette: Palette) => void }) {
  return (
    <Segmented<Palette>
      label={t('配色', 'Color scheme')}
      value={value}
      options={[
        { value: 'light', label: t('ライト', 'Light') },
        { value: 'dark', label: t('ダーク', 'Dark') },
        { value: 'dracula', label: 'Dracula' },
        { value: 'monokai', label: 'Monokai' },
      ]}
      onChange={onChange}
    />
  );
}

// 見出しと操作の種類を示すアイコン。隣に必ず文言があるので、読み上げからは隠す
const ICON_PATHS = {
  search: 'M14.5 9a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0ZM13 13l4 4',
  guide: 'M5 3.5h7.5L16 7v9.5H5zM12.5 3.5V7H16M7.5 10.5h6M7.5 13.5h6',
  question: 'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM7.9 8.1a2.2 2.2 0 1 1 3.3 1.9c-.8.5-1.2 1-1.2 1.8M10 14.4v.1',
  chevron: 'M7.5 5l5 5-5 5',
};

function Icon({ name }: { name: keyof typeof ICON_PATHS }) {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

// 指定した幅の画面として描き、列の幅に収まるように縮めて見せる。ブレークポイントは指定した幅で効く
// fit を付けると、高さを固定せず見本の中身の高さに合わせる（大きく見せるときに下の空白を出さない）
function ScaledFrame({ src, title, width, fit = false }: { src: string; title: string; width: number; fit?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(width);
  const [contentHeight, setContentHeight] = useState<number | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  // 見本はiframeの読み込み後に非同期で描かれ、読み込みの通知の時点では中身が無いことがある。
  // そのため一定の間隔で中身の高さを読み、変わったときだけ反映する
  useEffect(() => {
    if (!fit) return;
    const timer = setInterval(() => {
      const content = frameRef.current?.contentDocument?.querySelector('[data-ready="true"]');
      if (content) setContentHeight(Math.ceil(content.getBoundingClientRect().height));
    }, 250);
    return () => clearInterval(timer);
  }, [fit, src]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([e]) => setAvailable(e.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, available / width);
  const height = fit && contentHeight ? contentHeight : 460;
  return (
    <div className="frame" ref={ref} style={{ height: height * scale, maxWidth: width }}>
      <iframe
        title={title}
        src={src}
        ref={frameRef}
        style={{ width, height, transform: `scale(${scale})` }}
      />
      {scale < 1 && <span className="frame-scale">{Math.round(scale * 100)}%</span>}
    </div>
  );
}

// 画面の切り替えはURLの#で持つ（#guide/loop-sx-to-styledのように解説を、#reset/3のように段を直接開ける）。
// #が無いときは、最初に見せる「MUIリセット」を開く
function useHashRoute(): [View, string | undefined] {
  const read = () => {
    const [view, id] = location.hash.replace(/^#/, '').split('/');
    return [(['process', 'guide', 'bench'].includes(view) ? view : 'reset') as View, id] as [View, string | undefined];
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

// ロゴは入口のページへのリンクにする。入口にいるときは、押すと読み込み直す
// 狭い幅では、表示の設定（言語・見本・配色・文字の大きさ・画面の幅）をボタン1つにたたむ。
// 広い幅では、ボタンを出さず、設定はこれまでどおりバーに並ぶ（.toolbar-settingsはdisplay: contents）
function SettingsToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button className="toolbar-toggle" aria-expanded={open} onClick={onToggle}>
      {t('設定', 'Settings')}
    </button>
  );
}

function Brand() {
  return (
    <a className="brand" href="/" aria-label={t('mui-migrateのトップへ', 'Go to the mui-migrate home page')}>
      <Logo />
      <span className="brand-name">mui-migrate</span>
    </a>
  );
}

// 画面の題。タブの題と、読み上げに伝える見出し（h1）に使う
const viewTitle = (view: View) =>
  ({
    reset: t('MUIリセット：既定の見た目を、テーマだけで直す', 'MUI reset: fix the default look with the theme alone'),
    process: t('変換の過程：sxをstyledとテーマの値に移す', 'Conversion steps: moving sx to styled and theme values'),
    guide: t('解説とQ&A', 'Guide & Q&A'),
    bench: t('速さの測定：変換前と変換後', 'Benchmarks: before and after conversion'),
  })[view];

function TopNav({ view }: { view: View }) {
  const items: { view: View; href: string; label: string }[] = [
    { view: 'reset', href: '#reset', label: t('MUIリセット', 'MUI reset') },
    { view: 'process', href: '#process', label: t('変換の過程', 'Conversion steps') },
    { view: 'guide', href: '#guide', label: t('解説とQ&A', 'Guide & Q&A') },
    { view: 'bench', href: '#bench', label: t('速さの測定', 'Benchmarks') },
  ];
  // 狭い幅ではナビを横に送る形にするので、選択中の項目が隠れていたら見える位置へ送る
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !current || nav.scrollWidth <= nav.clientWidth) return;
    // 隣の項目が少し見える位置で止め、続きがあると分かるようにする
    const PEEK = 24;
    const left = current.offsetLeft - nav.offsetLeft;
    const right = left + current.offsetWidth;
    if (right > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = right - nav.clientWidth + PEEK;
    else if (left < nav.scrollLeft) nav.scrollLeft = Math.max(0, left - PEEK);
  }, [view]);
  return (
    <nav className="segmented top-nav" ref={navRef} aria-label={t('ページ', 'Pages')}>
      {items.map((i) => (
        <a key={i.view} href={i.href} aria-current={i.view === view ? 'page' : undefined}>
          {i.label}
        </a>
      ))}
      {/* 変換ツールは別のページ（dist/site/converter/）。変換ツールの上のバーにも同じ並びを置いて行き来できるようにする */}
      <a href="/converter/">{t('変換ツール', 'Converter')}</a>
    </nav>
  );
}

const Html = ({ html, className }: { html: string; className?: string }) => (
  // 解説はrules/*.mdからprepare.mjsがHTMLにしたもの（文字はescape済み）
  <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

function RefLinks({ refs }: { refs: Rule['refs'] }) {
  if (!refs.length) return null;
  return (
    <div className="refs">
      <span className="refs-label">{t('MUI公式', 'MUI docs')}</span>
      <ul>
        {refs.map((r) => (
          <li key={r.url}>
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 解説の図。本の見本と同じ部品（prepare.mjsが写したもの）を、本と同じ見出しの後ろに描く
type RuleDemoEntry = { index: number; demos: { id: string; japanese: boolean }[] };
const RULE_DEMOS = ruleDemoData as Record<string, RuleDemoEntry[]>;
const DEMO_MODULES = import.meta.glob<{ default: ComponentType }>('./generated/book/**/*.tsx');
const lazyDemos = new Map<string, LazyExoticComponent<ComponentType>>();
function demoComponent(id: string) {
  const load = DEMO_MODULES[`./generated/book/${id}.tsx`];
  if (!load) return null;
  if (!lazyDemos.has(id)) lazyDemos.set(id, lazy(load));
  return lazyDemos.get(id)!;
}

// 解説の画面はMUIのテーマの外にあるので、図を本の見本と同じテーマ（zenn/embed/src/main.tsxのbookTheme）で包む。
// 見本には自分でcreateTheme()を入れ子にするもの（ライトになる）があるので、画面がダークでも図はライトで描き、
// 本の画像と同じ見た目にそろえる。ダークを見せる見本は、自分でdata-theme="dark"を付けた中だけがダークになる
// colorSchemeNodeをnullにして、MUIが<html>のdata-theme（この画面の配色）を書き換えないようにする。明暗は枠のdata-themeで決める
const labelRecipe = (RECIPES as { id: string; build: () => ThemeOptions }[]).find((recipe) => recipe.id === 'label');
const demoTheme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-theme' },
  colorSchemes: { light: true, dark: true },
  ...labelRecipe?.build(),
});

function RuleDemos({ ruleId, index }: { ruleId: string; index: number }) {
  const lang = useLang();
  const demos = (RULE_DEMOS[ruleId] ?? []).filter((entry) => entry.index === index).flatMap((entry) => entry.demos).filter((demo) => lang === 'ja' || !demo.japanese);
  if (!demos.length) return null;
  return (
    <>
      {demos.map((demo) => {
        const Demo = demoComponent(demo.id);
        if (!Demo) return null;
        return (
          <figure key={demo.id} className="rule-demo">
            <figcaption>{t('描いた結果', 'Rendered result')}</figcaption>
            <div className="rule-demo-canvas" data-theme="light">
              <ThemeProvider theme={demoTheme} defaultMode="light" storageManager={null} colorSchemeNode={null}>
                <Suspense fallback={null}>
                  <Demo />
                </Suspense>
              </ThemeProvider>
            </div>
          </figure>
        );
      })}
    </>
  );
}

// 1つの解説を出す。compactは手順の横に出すとき（「確かめ方」を省き、全文へのリンクを付ける）。
// 読む量を減らすため、アンチパターンと正解例のコードを先に見せ、説明の文は「説明を読む」で開いたときだけ出す。
// 検索中は当たった語が畳んだ中にあっても見えるよう、開いておく（expanded）
function RuleArticle({ rule, compact, expanded }: { rule: Rule; compact?: boolean; expanded?: boolean }) {
  const part = (headings: string[]) => rule.sections.find((s) => headings.includes(s.heading));
  const anti = part(ANTI_HEADINGS);
  const good = part(GOOD_HEADINGS);
  const prose = rule.sections.filter((s) => ![...ANTI_HEADINGS, ...GOOD_HEADINGS].includes(s.heading) && !(compact && VERIFY_HEADINGS.includes(s.heading)));
  // 比べるコードの無い解説（はじめになど）は、文が本体なので畳まない
  const sections = prose.map((s) => (
    <section key={s.heading} className="rule-section">
      <h4>{s.heading}</h4>
      <Html html={s.html} />
      <RuleDemos ruleId={rule.id} index={rule.sections.indexOf(s)} />
    </section>
  ));
  return (
    <article className="rule" id={`rule-${rule.id}`}>
      <h3 className="rule-title">{rule.title}</h3>
      <p className="rule-summary">{rule.summary}</p>
      {anti && good && (
        <div className="compare">
          <section className="compare-bad">
            <h4>{anti.heading}</h4>
            <Html html={anti.html} />
          </section>
          <section className="compare-good">
            <h4>{good.heading}</h4>
            <Html html={good.html} />
          </section>
        </div>
      )}
      {anti && good && <RuleDemos ruleId={rule.id} index={rule.sections.indexOf(good)} />}
      {anti && good ? (
        <details className="rule-more-text" open={expanded}>
          <summary>{t(`説明を読む（${prose.map((s) => s.heading).join('・')}）`, `Read more (${prose.map((s) => s.heading).join(', ')})`)}</summary>
          {sections}
        </details>
      ) : (
        sections
      )}
      <RefLinks refs={rule.refs} />
      {compact && (
        <a className="rule-more" href={`#guide/${rule.id}`}>
          {t('この解説を単独で開く', 'Open this guide on its own')}
        </a>
      )}
    </article>
  );
}

// 手順ごとの「なぜ直すか」。手順0では、この見本で出てくる解説の一覧を出す
function StepExplain({ entry, step }: { entry: Entry; step: Step }) {
  if (!step.action) {
    const ids = [...new Set([...entry.steps.flatMap((s) => s.action?.rules ?? []), ...entry.notes.map((n) => n.rule), ...entry.skipped.flatMap((s) => s.rules)])];
    return (
      <section className="explain">
        <h3 className="explain-head">{t('この見本で直すこと', 'What this sample fixes')}</h3>
        <ul className="rule-index">
          {ids.map((id) => ruleById(id) && (
            <li key={id}>
              <a href={`#guide/${id}`}>{ruleById(id)?.title}</a>
              <span>{ruleById(id)?.summary}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return (
    <section className="explain">
      <h3 className="explain-head">{t('なぜ直すか', 'Why fix it')}</h3>
      {step.action.rules.map((id) => {
        const rule = ruleById(id);
        return rule && <RuleArticle key={id} rule={rule} compact />;
      })}
    </section>
  );
}

// 検索の語は空白で区切り、すべての語を含むものを残す。大文字と小文字は区別しない
const termsOf = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean);
const matches = (text: string, terms: string[]) => {
  const t = text.toLowerCase();
  return terms.every((term) => t.includes(term));
};
const ruleText = (r: Rule) => [r.title, r.summary, ...r.sections.map((s) => `${s.heading}\n${s.markdown}`)].join('\n');
const pad2 = (n: number) => String(n).padStart(2, '0');

// 当たった語に色を付ける。DOMを書き換えずに済むCSS Custom Highlight APIを使い、無いブラウザでは色を付けない
function useSearchHighlight(rootRef: React.RefObject<HTMLElement | null>, terms: string[]): Range[] {
  // 表示される内容は検索の語だけで決まるので、語が変わったときだけ数え直す
  const key = terms.join(' ');
  const [found, setFound] = useState<Range[]>([]);
  useEffect(() => {
    const highlights = (CSS as unknown as { highlights?: Map<string, unknown> }).highlights;
    const HighlightCtor = (window as unknown as { Highlight?: new (...ranges: Range[]) => unknown }).Highlight;
    const root = rootRef.current;
    if (!root || terms.length === 0) {
      highlights?.delete('guide-search');
      setFound([]);
      return;
    }
    const ranges: Range[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    // コードの例は色分けで文字が細かい要素に分かれるので、1つの囲みの文字をつないでから探す
    const groups: { nodes: Node[]; pre: Element | null }[] = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      // 読み上げ用の見出しは画面に出ないので、当たった箇所に数えない
      if (node.parentElement?.closest('.visually-hidden')) continue;
      const pre = node.parentElement?.closest('pre') ?? null;
      const last = groups[groups.length - 1];
      if (pre && last && last.pre === pre) last.nodes.push(node);
      else groups.push({ nodes: [node], pre });
    }
    for (const { nodes } of groups) {
      const starts: number[] = [];
      let text = '';
      for (const n of nodes) {
        starts.push(text.length);
        text += n.textContent?.toLowerCase() ?? '';
      }
      // つないだ文字の位置を、元のノードとその中の位置に戻す
      const locate = (pos: number, isEnd: boolean): [Node, number] => {
        let k = nodes.length - 1;
        while (k > 0 && (isEnd ? starts[k] >= pos : starts[k] > pos)) k--;
        return [nodes[k], pos - starts[k]];
      };
      for (const term of terms) {
        for (let i = text.indexOf(term); i !== -1; i = text.indexOf(term, i + term.length)) {
          const range = new Range();
          range.setStart(...locate(i, false));
          range.setEnd(...locate(i + term.length, true));
          ranges.push(range);
        }
      }
    }
    // 文書の順に並べ、当たった位置へ順に送れるようにする
    ranges.sort((a, b) => a.compareBoundaryPoints(Range.START_TO_START, b));
    setFound(ranges);
    if (!highlights || !HighlightCtor) return;
    highlights.set('guide-search', new HighlightCtor(...ranges));
    return () => {
      highlights.delete('guide-search');
    };
    // terms は key と同じ内容なので、依存には key を置く
  }, [key, rootRef]);
  return found;
}

// 当たった位置の1つを今の位置として濃く示し、上のバーに隠れない位置まで送る
function useSearchCursor(found: Range[]) {
  const [cursor, setCursor] = useState(0);
  // 打つたびに送ると画面が揺れるので、入力が止まってから最初の位置へ送る
  useEffect(() => {
    setCursor(0);
    if (!found.length) return;
    const t = window.setTimeout(() => scrollToRange(found[0]), 250);
    return () => window.clearTimeout(t);
  }, [found]);
  useEffect(() => {
    const highlights = (CSS as unknown as { highlights?: Map<string, unknown> }).highlights;
    const HighlightCtor = (window as unknown as { Highlight?: new (...ranges: Range[]) => unknown }).Highlight;
    if (!highlights || !HighlightCtor) return;
    const current = found[cursor];
    if (current) highlights.set('guide-search-current', new HighlightCtor(current));
    else highlights.delete('guide-search-current');
    return () => {
      highlights.delete('guide-search-current');
    };
  }, [found, cursor]);
  const move = (step: number) => {
    if (!found.length) return;
    const next = (cursor + step + found.length) % found.length;
    setCursor(next);
    scrollToRange(found[next]);
  };
  return { cursor, move };
}

function scrollToRange(range: Range) {
  const rect = range.getBoundingClientRect();
  const header = document.querySelector('.toolbar')?.getBoundingClientRect().height ?? 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: window.scrollY + rect.top - header - window.innerHeight / 4, behavior: reduce ? 'auto' : 'smooth' });
}

function GuideView({ selected }: { selected?: string }) {
  const rules = rulesList().filter((r) => r.id !== 'qa');
  const qa = ruleById('qa');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const terms = termsOf(query);
  const searching = terms.length > 0;
  const shownRules = rules.map((r, i) => ({ rule: r, index: i })).filter(({ rule }) => !searching || matches(ruleText(rule), terms));
  const shownQa = (qa?.sections ?? []).map((s, i) => ({ section: s, index: i })).filter(({ section }) => !searching || matches(`${section.heading}\n${section.markdown}`, terms));
  const total = shownRules.length + shownQa.length;
  // 探していないときは、一覧で選んだ解説を1つだけ出す。縦に全部並べると読む量が多すぎるため。何も選んでいなければ最初の解説
  const showingQa = !searching && !!selected && /^qa/.test(selected);
  const currentId = !searching && !showingQa ? (rules.some((r) => r.id === selected) ? selected : rules[0]?.id) : undefined;
  const bodyRules = searching ? shownRules : shownRules.filter(({ rule }) => rule.id === currentId);
  const found = useSearchHighlight(bodyRef, terms);
  const { cursor, move } = useSearchCursor(found);
  useEffect(() => {
    if (selected) document.getElementById(/^qa/.test(selected) ? selected : `rule-${selected}`)?.scrollIntoView({ block: 'start' });
  }, [selected]);
  // 「/」で検索欄へ移る。文字を入力している最中は奪わない
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key !== '/' || e.metaKey || e.ctrlKey || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div className="guide">
      <nav className="guide-nav" aria-label={t('解説の一覧', 'Guides')}>
        <div className="guide-search" role="search">
          <label htmlFor="guide-search-input">{t('解説とQ&Aを探す', 'Search guides and Q&A')}</label>
          <div className="guide-search-field">
            <Icon name="search" />
            <input
              ref={inputRef}
              id="guide-search-input"
              type="search"
              value={query}
              placeholder={t('例: applyStyles、余白', 'e.g. applyStyles, dark')}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setQuery('');
                // Enterで次、Shift+Enterで前の当たった位置へ送る
                if (e.key === 'Enter') {
                  e.preventDefault();
                  move(e.shiftKey ? -1 : 1);
                }
              }}
              aria-describedby="guide-search-count"
            />
          </div>
          <p id="guide-search-count" className="guide-search-count" aria-live="polite">
            {searching ? t(`${total}件が当たりました`, `${total} ${total === 1 ? 'match' : 'matches'}`) : t('「/」キーでここに移れます', 'Press “/” to jump here')}
          </p>
          {found.length > 0 && (
            <div className="guide-search-jump">
              <span>
                {t(`${cursor + 1}/${found.length}か所目`, `${cursor + 1} of ${found.length}`)}
              </span>
              <button type="button" onClick={() => move(-1)} aria-label={t('前の当たった位置へ', 'Previous match')}>
                {t('前へ', 'Previous')}
              </button>
              <button type="button" onClick={() => move(1)} aria-label={t('次の当たった位置へ（Enter）', 'Next match (Enter)')}>
                {t('次へ', 'Next')}
              </button>
            </div>
          )}
        </div>
        {shownRules.length > 0 && (
          <>
            <h2>
              <Icon name="guide" />
              {t('書き方の解説', 'Guides')}
              <span className="guide-nav-count">{shownRules.length}</span>
            </h2>
            <ol>
              {shownRules.map(({ rule: r, index }) => (
                <li key={r.id}>
                  <a href={`#guide/${r.id}`} data-index={pad2(index + 1)} aria-current={(currentId ?? selected) === r.id ? 'true' : undefined}>
                    {r.title}
                  </a>
                </li>
              ))}
            </ol>
          </>
        )}
        {qa && shownQa.length > 0 && (
          <>
            <h2>
              <a href="#guide/qa">
                <Icon name="question" />
                {t('よくある疑問', 'Questions')}
                <span className="guide-nav-count">{shownQa.length}</span>
              </a>
            </h2>
            <ul>
              {shownQa.map(({ section: s, index }) => (
                <li key={s.heading}>
                  {/* 題にコードが混じっても1つのまとまりとして折り返すよう、spanに入れる（aの直下に置くと列に分かれる） */}
                  <a href={`#guide/qa-${index}`} aria-current={!searching && selected === `qa-${index}` ? 'true' : undefined}>
                    <span dangerouslySetInnerHTML={{ __html: s.headingHtml }} />
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </nav>
      <div className="guide-body" ref={bodyRef}>
        <h1 className="visually-hidden">{viewTitle('guide')}</h1>
        {!searching && (
          <p className="guide-lead">
            {t(
              'mui-migrateが直す・指摘する書き方ごとに、何が問題か、どう直すかを、アンチパターンと正解例で説明します。根拠はMUI公式のドキュメントです。同じ解説が、CLIの出力とClaude Codeのsx-explainスキルからも引かれます。',
              'For each pattern that mui-migrate fixes or flags, these guides explain what goes wrong and how to fix it, with an anti-pattern and a correct example. They are based on the official MUI documentation. The CLI output and the sx-explain skill for Claude Code link to the same guides.',
            )}
          </p>
        )}
        {searching && total === 0 && (
          <div className="guide-empty">
            <p>{t(`「${query.trim()}」を含む解説とQ&Aはありません。`, `No guides or questions contain “${query.trim()}”.`)}</p>
            <p>
              {t('語を減らすか、別の言い方（英語の名前なら', 'Try fewer words or other terms (for example ')}<code>sx</code>, <code>styled</code>, <code>theme</code>
              {t('など）で探してください。', ').')}
            </p>
            <button type="button" onClick={() => setQuery('')}>
              {t('検索をやめてすべて表示する', 'Clear the search and show everything')}
            </button>
          </div>
        )}
        {bodyRules.map(({ rule: r }) => (
          <RuleArticle key={r.id} rule={r} expanded={searching} />
        ))}
        {qa && shownQa.length > 0 && (searching || showingQa) && (
          <section className="qa" id="qa">
            <h2>
              {t('よくある疑問', 'Questions')}
              <span className="qa-count">{t(`${shownQa.length}問`, `${shownQa.length} ${shownQa.length === 1 ? 'question' : 'questions'}`)}</span>
            </h2>
            <div className="qa-list">
              {shownQa.map(({ section: s, index }) => (
                // 質問だけを並べ、答えは開いたときに出す。検索中と、一覧から選んだ質問は開いておく
                <details key={s.heading} id={`qa-${index}`} open={searching || selected === `qa-${index}` || undefined}>
                  <summary>
                    <Icon name="chevron" />
                    <span dangerouslySetInnerHTML={{ __html: s.headingHtml }} />
                  </summary>
                  <Html html={s.html} />
                  <RuleDemos ruleId="qa" index={index} />
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

type BenchStat = { median: number; p25: number; p75: number };
type Bench = {
  environment: { date: string; cpu: string; chromium: string; iterations: number };
  render: { case: string; n: number; mount: BenchStat; update: BenchStat }[];
};

// 比べる組。左がsx（変換前）、右が置き換えた書き方（変換後）。after は右の列の見出しに出す書き方の名前
const BENCH_PAIRS = (): { a: string; b: string; after: string; label: string; note: string }[] => [
  { a: 'box-sx', b: 'div-styled', after: "styled('div')", label: t("「Boxにsx」と「styled('div')」", "Box with sx vs styled('div')"), note: t('MUI公式の「Performance tradeoffs」と同じ組です', 'The same pair as “Performance tradeoffs” in the MUI docs') },
  { a: 'box-sx', b: 'parent-sx', after: t('親の1つのsx', 'One parent sx'), label: t('「Boxにsx」と「親の1つのsxに子セレクタ」', 'Box with sx vs child selectors in one parent sx'), note: t('MUI公式が挙げる回避策。各行は素のdivにします', 'The workaround the MUI docs suggest. Each row is a plain div') },
  { a: 'sx-inline', b: 'styled', after: 'styled(ListItem)', label: t('「ListItemにsx」と「styled(ListItem)」', 'ListItem with sx vs styled(ListItem)'), note: t('MUIの部品の行。部品そのものの描画が時間の大半を占めます', 'Rows of MUI components. Rendering the components themselves takes most of the time') },
  { a: 'sx-dynamic', b: 'styled-dynamic', after: t('CSS変数', 'CSS variable'), label: t('行ごとに変わる幅：sxとCSS変数', 'A width that differs per row: sx vs a CSS variable'), note: t('値が行ごとに違うとき', 'When the value differs on every row') },
  { a: 'tasklist-before', b: 'tasklist-after', after: 'styled', label: t('TaskList：変換前と変換後', 'TaskList: before and after'), note: t('mui-migrateで実際に変換した見本', 'A sample actually converted with mui-migrate') },
];

// 変換前を基準にした変化。中央の半分の範囲が重なるときは、ばらつきの内として色を付けない
function benchChange(before: BenchStat, after: BenchStat) {
  // 測定が途中で止まった結果などで基準が0のときは、割合を出さない
  if (!(before.median > 0)) return { tone: 'same', mark: '–', text: t('比べられません', 'Not comparable') };
  const ratio = (after.median - before.median) / before.median;
  const pct = Math.abs(ratio * 100).toFixed(0);
  const overlaps = after.p25 <= before.p75 && before.p25 <= after.p75;
  if (overlaps) return { tone: 'same', mark: '≈', text: t(`ほぼ同じ（${ratio <= 0 ? '−' : '+'}${pct}%）`, `About the same (${ratio <= 0 ? '−' : '+'}${pct}%)`) };
  return ratio < 0
    ? { tone: 'good', mark: '↓', text: t(`${pct}%短い`, `${pct}% shorter`) }
    : { tone: 'bad', mark: '↑', text: t(`${pct}%長い`, `${pct}% longer`) };
}

function BenchView() {
  const [bench, setBench] = useState<Bench | null>(null);
  useEffect(() => {
    fetch('/report/bench.json')
      .then((r) => (r.ok ? r.json() : null))
      .then(setBench)
      .catch(() => setBench(null));
  }, []);
  if (!bench) {
    return (
      <>
        <h1 className="visually-hidden">{viewTitle('bench')}</h1>
        <p className="bench-empty">{t('測定の結果がありません。visual-testフォルダでnr benchを実行してください。', 'No benchmark results. Run nr bench in the visual-test folder.')}</p>
      </>
    );
  }
  const sizes = [...new Set(bench.render.map((r) => r.n))];
  const find = (c: string, n: number) => bench.render.find((r) => r.case === c && r.n === n);
  // 値と、同じ行の2つの値のうち長いほうを物差しにした横棒と、中央の半分の範囲
  const cell = (s: BenchStat, scale: number, side: 'before' | 'after') => (
    <td className={`bench-${side}`}>
      <span className="bench-value">{s.median.toFixed(1)}ms</span>
      <span className="bench-bar" aria-hidden="true">
        <span style={{ width: `${scale > 0 ? (s.median / scale) * 100 : 0}%` }} />
      </span>
      <span className="iqr">{t(`${s.p25.toFixed(1)}〜${s.p75.toFixed(1)}`, `${s.p25.toFixed(1)}–${s.p75.toFixed(1)}`)}</span>
    </td>
  );
  const change = (before: BenchStat, after: BenchStat) => {
    const c = benchChange(before, after);
    return (
      <td className={`bench-change ${c.tone}`}>
        <span aria-hidden="true">{c.mark} </span>
        {c.text}
      </td>
    );
  };
  return (
    <div className="bench">
      <h1 className="visually-hidden">{viewTitle('bench')}</h1>
      <p className="guide-lead">
        {t(
          `sx（変換前）と置き換えた書き方（変換後）の、初回の描画と再描画にかかった時間の中央値です。本番ビルドをChromiumで開き、${bench.environment.iterations}回ずつ測りました。値の下の数字は、中央の半分の回が入った範囲です。比べる前に、両方の見た目が画素単位で同じであることを確かめています。結果の読み方は、解説とQ&Aの「`,
          `Median time for the first render and for re-renders, sx (before) versus the replacement (after). Each was measured ${bench.environment.iterations} times on a production build in Chromium. The numbers under each value give the range of the middle half of the runs. Before comparing, both were checked to look identical pixel for pixel. How to read the results is explained in the Q&A “`,
        )}
        <a href="#guide/qa-0">{t('styledにすると速くなりますか', 'Does styled make it faster?')}</a>
        {t('」にあります。', '”.')}
      </p>
      <p className="bench-legend">
        {t(
          '変化は、変換前の時間を基準にした増減です。短くなったものを緑、長くなったものを赤で示します。中央の半分の範囲が重なるものは、ばらつきの内として「ほぼ同じ」にします。',
          'The change is relative to the time before conversion. Shorter times are green and longer times are red. When the middle-half ranges overlap, the difference is within the noise and is shown as “about the same”.',
        )}
      </p>
      {BENCH_PAIRS().map((p) => (
        <section key={p.a + p.b} className="bench-pair">
          <h3>{p.label}</h3>
          <p className="bench-note">{p.note}</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col" rowSpan={2} className="bench-rows">
                    {t('行の数', 'Rows')}
                  </th>
                  <th scope="colgroup" colSpan={3} className="bench-group">
                    {t('初回の描画', 'First render')}
                  </th>
                  <th scope="colgroup" colSpan={3} className="bench-group">
                    {t('再描画', 'Re-render')}
                  </th>
                </tr>
                <tr>
                  {[0, 1].map((i) => (
                    <Fragment key={i}>
                      <th scope="col" className="bench-before">
                        sx<span className="bench-side">{t('変換前', 'before')}</span>
                      </th>
                      <th scope="col" className="bench-after">
                        {p.after}
                        <span className="bench-side">{t('変換後', 'after')}</span>
                      </th>
                      <th scope="col">{t('変化', 'Change')}</th>
                    </Fragment>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.map((n) => {
                  const a = find(p.a, n);
                  const b = find(p.b, n);
                  if (!a || !b) return null;
                  const mount = Math.max(a.mount.median, b.mount.median);
                  const update = Math.max(a.update.median, b.update.median);
                  return (
                    <tr key={n}>
                      <th scope="row">{n.toLocaleString(locale())}</th>
                      {cell(a.mount, mount, 'before')}
                      {cell(b.mount, mount, 'after')}
                      {change(a.mount, b.mount)}
                      {cell(a.update, update, 'before')}
                      {cell(b.update, update, 'after')}
                      {change(a.update, b.update)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <p className="bench-env">
        {t('測定', 'Measured')}: {new Date(bench.environment.date).toLocaleString(locale())} · {bench.environment.cpu} · Chromium {bench.environment.chromium}
      </p>
    </div>
  );
}

// 見た目が変わる手順だけ、変換前と変換後を上下に並べて大きく見せる。何が直ったかを1文で添える
function Spotlight({
  entry,
  step,
  results,
  scheme,
  setScheme,
  width,
  src,
}: {
  entry: Entry;
  step: Step;
  results: CaseResult[] | undefined;
  scheme: Scheme;
  setScheme: (s: Scheme) => void;
  width: number;
  src: (k: number) => string;
}) {
  const intended = (results ?? []).filter((r) => r.expected && r.diffPixels > 0);
  if (step.step === 0 || intended.length === 0) return null;
  const schemes = [...new Set(intended.map((r) => r.scheme))];
  const visible = schemes.includes(scheme);
  const sentence =
    (step.action?.rules ?? []).map((id) => ruleById(id)?.visible).find(Boolean) ??
    t('この手順で、見本の見た目が変わります。直すつもりで変えた箇所です。', 'This step changes how the sample looks. The change is intended.');
  const schemeName = (s: Scheme) => (s === 'dark' ? t('ダーク', 'dark') : t('ライト', 'light'));
  return (
    <section className="spotlight" aria-label={t('この手順で変わる見た目', 'What this step changes visually')}>
      <div className="spotlight-head">
        <h2>{t('この手順で見た目が変わります', 'This step changes how it looks')}</h2>
        <p>{sentence}</p>
        {!visible && (
          <p className="spotlight-hint">
            {t(`この違いは${schemes.map(schemeName).join('と')}で表示したときに見えます。`, `The difference shows in the ${schemes.map(schemeName).join(' and ')} scheme. `)}
            <button onClick={() => setScheme(schemes[0])}>{t(`${schemeName(schemes[0])}で見る`, `View in ${schemeName(schemes[0])}`)}</button>
          </p>
        )}
      </div>
      {/* 違いが見えている配色のときだけ、崩れている例と直った状態だと見出しで示す。白いカードがサイトの表示の不具合に見えないように */}
      <div className="spotlight-frames">
        <figure className="preview">
          <figcaption>
            <span>
              {t(`変換前（手順${step.step - 1}）`, `Before (step ${step.step - 1})`)}
              {visible && t(`：${schemeName(scheme)}で崩れている`, `: broken in ${schemeName(scheme)}`)}
            </span>
            <span className="mono">{schemeName(scheme)} · {width}px</span>
          </figcaption>
          <ScaledFrame key={`spot-${entry.component}-${step.step - 1}-${scheme}`} title={t('変換前', 'Before')} src={src(step.step - 1)} width={width} fit />
        </figure>
        <figure className="preview">
          <figcaption>
            <span>
              {t(`変換後（手順${step.step}）`, `After (step ${step.step})`)}
              {visible && t('：直った状態', ': fixed')}
            </span>
            <span className="mono">{schemeName(scheme)} · {width}px</span>
          </figcaption>
          <ScaledFrame key={`spot-${entry.component}-${step.step}-${scheme}`} title={t('変換後', 'After')} src={src(step.step)} width={width} fit />
        </figure>
      </div>
    </section>
  );
}

function ProcessView({
  palette,
  setPalette,
  textSize,
  setTextSize,
}: {
  palette: Palette;
  setPalette: (p: Palette) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
}) {
  const scheme = schemeOf(palette);
  const setScheme: (s: Scheme) => void = setPalette;
  const [componentIndex, setComponentIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [width, setWidth] = useState(1280);
  const [settingsOpen, setSettingsOpen] = useState(false);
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
  const diffs = useMemo(() => results?.filter((r) => r.diffPixels > 0) ?? [], [results]);
  const src = (k: number) => `/?view=render&component=${entry.component}&step=${k}&scheme=${scheme}`;

  // 見本ごとの、意図しない差の件数と検査した件数
  const total = useMemo(() => {
    const all = Object.values(report?.results[entry.component] ?? {}).flat();
    return { cases: all.length, unexpected: all.filter((r) => r.diffPixels > 0 && !r.expected).length };
  }, [report, entry.component]);

  return (
    <div className="app">
      <header className="toolbar">
        <Brand />
        <TopNav view="process" />
        <SettingsToggle open={settingsOpen} onToggle={() => setSettingsOpen((v) => !v)} />
        <div className="toolbar-settings" data-open={settingsOpen}>
          <LangSwitch />
        </div>
        <GithubLink />
        <div className="toolbar-settings" data-open={settingsOpen}>
        <Segmented
          label={t('見本', 'Sample')}
          value={componentIndex}
          options={ENTRIES.map((e, i) => ({ value: i, label: e.component }))}
          onChange={(i) => {
            setComponentIndex(i);
            setStepIndex(0);
            setPlaying(false);
          }}
        />
        <PaletteSwitch value={palette} onChange={setPalette} />
        <TextSizeSwitch value={textSize} onChange={setTextSize} />
        <Segmented<number>
          label={t('画面の幅', 'Screen width')}
          value={width}
          options={[
            { value: 375, label: '375' },
            { value: 1280, label: '1280' },
          ]}
          onChange={setWidth}
        />
        </div>
        <div className="summary" title={report ? `${t('検査', 'Checked')}: ${new Date(report.generatedAt).toLocaleString(locale())}` : undefined}>
          {report ? (
            <>
              <span className="summary-label">{t('直すつもりのない見た目の変化', 'Unintended visual changes')}</span>
              <span className={`summary-value ${total.unexpected ? 'is-ng' : ''}`}>{t(`${total.unexpected}件`, String(total.unexpected))}</span>
              <span className="summary-label">{t(`（${total.cases}枚を比較）`, `(${total.cases} screenshots compared)`)}</span>
            </>
          ) : (
            <span className="summary-label">{t('検査の結果なし（nr compare）', 'No check results (nr compare)')}</span>
          )}
        </div>
      </header>
      <h1 className="visually-hidden">{viewTitle('process')}</h1>

      <Spotlight entry={entry} step={step} results={results} scheme={scheme} setScheme={setScheme} width={width} src={src} />

      <div className="body">
        <aside className="steps">
          <div className="controls">
            <button onClick={() => setStepIndex((i) => Math.max(0, i - 1))} disabled={stepIndex === 0}>
              {t('前へ', 'Previous')}
            </button>
            <button
              className="primary"
              onClick={() => {
                if (stepIndex >= last) setStepIndex(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? t('一時停止', 'Pause') : t('再生', 'Play')}
            </button>
            <button onClick={() => setStepIndex((i) => Math.min(last, i + 1))} disabled={stepIndex === last}>
              {t('次へ', 'Next')}
            </button>
          </div>
          <ol className="timeline">
            {entry.steps.map((s, i) => (
              <li key={s.step} className={i === stepIndex ? 'is-current' : i < stepIndex ? 'is-done' : ''}>
                <button aria-current={i === stepIndex ? 'step' : undefined} onClick={() => setStepIndex(i)}>
                  <span className="step-index">{String(s.step).padStart(2, '0')}</span>
                  <span className="step-body">
                    <span className="step-title">{actionTitle(s.action)}</span>
                    <Readout baseline={s.step === 0} results={report?.results[entry.component]?.[String(s.step)]} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
          {entry.notes.length > 0 && (
            <section className="aside-block">
              <h3>{t('人が決める箇所', 'Needs a decision')}</h3>
              <ul>
                {entry.notes.map((n) => (
                  <li key={n.text}>
                    {msg(n.text)}
                    {ruleById(n.rule) && (
                      <a className="inline-rule" href={`#guide/${n.rule}`}>
                        {t('解説', 'Guide')}: {ruleById(n.rule)?.title}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {entry.skipped.length > 0 && (
            <section className="aside-block">
              <h3>{t('変換しないで残す箇所', 'Left unconverted')}</h3>
              <ul>
                {entry.skipped.map((s) => (
                  <li key={s.line}>
                    {t(`${s.line}行目 <${s.tag}>：`, `Line ${s.line} <${s.tag}>: `)}
                    {s.reasons.map(msg).join(' / ')}
                    {s.rules.map((id) => ruleById(id) && (
                      <a key={id} className="inline-rule" href={`#guide/${id}`}>
                        {t('解説', 'Guide')}: {ruleById(id)?.title}
                      </a>
                    ))}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>

        <section className="code-pane">
          <div className="pane-head">
            <h2>
              {t('手順', 'Step')} {step.step} / {last}
            </h2>
            {step.action?.kind === 'styled' && <span className="tag">{t('ループ内 → styled', 'In a loop → styled')}</span>}
            {step.action?.kind === 'refine' && <span className="tag">{t('sxのまま直す', 'Fix within sx')}</span>}
          </div>
          {step.action && step.action.changes.length > 0 && (
            <ul className="changes">
              {step.action.changes.map((c) => (
                <li key={c}>{msg(c)}</li>
              ))}
            </ul>
          )}
          <StepExplain entry={entry} step={step} />
          <h3 className="explain-head">{t('コードの差分', 'Code diff')}</h3>
          <CodeView step={step} />
        </section>

        <section className="preview-pane">
          <figure className="preview">
            <figcaption>
              <span>{t('1つ前の手順', 'Previous step')}</span>
              <span className="mono">step {Math.max(0, step.step - 1)} · {width}px</span>
            </figcaption>
            <ScaledFrame
              key={`${entry.component}-${Math.max(0, step.step - 1)}-${scheme}`}
              title={t('1つ前の手順', 'Previous step')}
              src={src(Math.max(0, step.step - 1))}
              width={width}
            />
          </figure>
          <figure className="preview">
            <figcaption>
              <span>{t('この手順の結果', 'Result of this step')}</span>
              <span className="mono">step {step.step} · {width}px</span>
            </figcaption>
            <ScaledFrame key={`${entry.component}-${step.step}-${scheme}`} title={t(`手順${step.step}`, `Step ${step.step}`)} src={src(step.step)} width={width} />
          </figure>
          {diffs.length > 0 && (
            <section className="diffs">
              <h2>{t('1つ前の手順との差（赤が変わった画素）', 'Difference from the previous step (changed pixels in red)')}</h2>
              {diffs.map((r) => (
                <figure key={`${r.scheme}-${r.width}-${r.state}`}>
                  <figcaption>
                    {r.expected ? t('意図した差 · ', 'Intended · ') : ''}
                    {r.scheme === 'light' ? t('ライト', 'Light') : t('ダーク', 'Dark')} · {r.width}px · {r.state === 'hover' ? 'hover' : t('通常', 'normal')} · {formatPixels(r.diffPixels)} px
                  </figcaption>
                  <img src={r.diffImage} alt={t('1つ前の手順との差を赤で示した画像', 'Image showing the difference from the previous step in red')} />
                </figure>
              ))}
            </section>
          )}
        </section>
      </div>
    </div>
  );
}

// 言語名はその言語で書く。今の表示が読めない人でも自分の言語を見つけられるように
function LangSwitch() {
  const lang = useLang();
  return (
    <div className="segmented" role="group" aria-label={t('表示言語', 'Language')}>
      <button lang="ja" aria-pressed={lang === 'ja'} onClick={() => setLang('ja')}>
        日本語
      </button>
      <button lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        English
      </button>
    </div>
  );
}

// リポジトリへのリンク。マークだけを置き、名前はツールチップと読み上げで示す（バーの幅を取らないため）
const REPOSITORY_URL = 'https://github.com/BoxPistols/mui-migrate';

function GithubLink() {
  const label = t('GitHubのリポジトリ', 'GitHub repository');
  return (
    <a className="icon-link" href={REPOSITORY_URL} aria-label={label} data-tip={label}>
      <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
        />
      </svg>
    </a>
  );
}

const SCROLL_AREAS = '.app pre, .app .table-scroll, .app .rule-demo';

// 中身がはみ出してスクロールする表・コード・図だけを、Tabキーで選んで矢印キーで動かせるようにする。
// はみ出すかは幅と文字の大きさで変わるので、収まっているものはTabの順番に入れない
function useKeyboardScroll(lang: Lang) {
  useEffect(() => {
    const update = (el: HTMLElement) => {
      const style = getComputedStyle(el);
      const scrolls = (overflow: string) => overflow === 'auto' || overflow === 'scroll';
      const active = (scrolls(style.overflowX) && el.scrollWidth > el.clientWidth) || (scrolls(style.overflowY) && el.scrollHeight > el.clientHeight);
      if (active) {
        el.tabIndex = 0;
        el.dataset.scrollFocus = '';
        // figureはfigcaptionが名前になるので、役割と名前を足さない
        if (el.tagName !== 'FIGURE') {
          el.setAttribute('role', 'group');
          el.setAttribute('aria-label', el.tagName === 'PRE' ? t('スクロールできるコード', 'Scrollable code') : t('スクロールできる表', 'Scrollable table'));
        }
      } else if (el.dataset.scrollFocus !== undefined) {
        for (const name of ['tabindex', 'data-scroll-focus', 'role', 'aria-label']) el.removeAttribute(name);
      }
    };
    const updateAll = () => document.querySelectorAll<HTMLElement>(SCROLL_AREAS).forEach(update);
    const sizes = new ResizeObserver((entries) => entries.forEach((entry) => update(entry.target as HTMLElement)));
    const scan = () => {
      sizes.disconnect();
      document.querySelectorAll<HTMLElement>(SCROLL_AREAS).forEach((el) => sizes.observe(el));
    };
    const nodes = new MutationObserver(scan);
    nodes.observe(document.getElementById('root')!, { childList: true, subtree: true });
    scan();
    document.fonts.ready.then(updateAll);
    return () => {
      sizes.disconnect();
      nodes.disconnect();
    };
  }, [lang]);
}

// 検査の画面は既定でダーク。上のバーの切り替えは4つの表示で共通にする
function App() {
  const [view, selected] = useHashRoute();
  const [palette, setPalette] = useState<Palette>(savedPalette);
  const [textSize, setTextSize] = useTextSize();
  const [settingsOpen, setSettingsOpen] = useState(false);
  // 言語が変わったら全体を描き直す（文言はt()が描くたびに今の言語で返す）
  const lang = useLang();
  useKeyboardScroll(lang);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = schemeOf(palette);
    if (palette === 'dracula' || palette === 'monokai') root.dataset.palette = palette;
    else delete root.dataset.palette;
    try {
      localStorage.setItem(THEME_KEY, palette);
    } catch {
      // 保存できなくても、今の表示は切り替える
    }
  }, [palette]);
  // 上のバーは幅によって1行にも2行にもなる。左の一覧を留める位置と、見出しへ移ったときの空きを、実際の高さに合わせる
  useEffect(() => {
    const toolbar = document.querySelector('.toolbar');
    if (!toolbar) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => root.style.setProperty('--toolbar-height', `${Math.ceil(toolbar.getBoundingClientRect().height)}px`));
    observer.observe(toolbar);
    return () => observer.disconnect();
  }, [view, lang]);
  // タブや履歴で画面を見分けられるように、題に画面の名前（解説を開いているときは解説の題）を入れる
  useEffect(() => {
    document.documentElement.lang = lang;
    const rule = view === 'guide' && selected ? ruleById(selected) : undefined;
    document.title = `${rule?.title ?? viewTitle(view)} | mui-migrate`;
  }, [lang, view, selected]);
  if (view === 'process') return <ProcessView palette={palette} setPalette={setPalette} textSize={textSize} setTextSize={setTextSize} />;
  return (
    <div className="app">
      <header className="toolbar">
        <Brand />
        <TopNav view={view} />
        <SettingsToggle open={settingsOpen} onToggle={() => setSettingsOpen((v) => !v)} />
        <div className="toolbar-settings" data-open={settingsOpen}>
          <LangSwitch />
        </div>
        <GithubLink />
        <div className="toolbar-settings" data-open={settingsOpen}>
          <PaletteSwitch value={palette} onChange={setPalette} />
          <TextSizeSwitch value={textSize} onChange={setTextSize} />
        </div>
      </header>
      {view === 'reset' ? <ResetView step={selected} mode={schemeOf(palette)} /> : view === 'guide' ? <GuideView key={lang} selected={selected} /> : <BenchView />}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>{params.get('view') === 'render' ? <RenderView /> : <App />}</StrictMode>,
);
