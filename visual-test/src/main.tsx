import { StrictMode, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import manifest from './generated/manifest.json';
import rulesData from './generated/rules.json';
import logoData from './generated/logo.json';
import { themeOptions } from './generated/theme';
import './fonts';
import './app.css';
import { highlightTsx, type TsxSegment } from '../../web/src/highlight.mjs';

type DiffOp = { type: 'same' | 'add' | 'del'; text: string };
type Action =
  | { kind: 'styled'; line: number; tag: string; name: string; loopDepth: number; rules: string[] }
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
type View = 'process' | 'guide' | 'bench';
type Scheme = 'light' | 'dark';
type CaseResult = { scheme: Scheme; width: number; state: 'normal' | 'hover'; diffPixels: number; diffImage: string; expected?: boolean };
type Report = { generatedAt: string; results: Record<string, Record<string, CaseResult[]>> };

const ENTRIES = manifest as Entry[];
const RULES = rulesData as Rule[];
const RULE_BY_ID = Object.fromEntries(RULES.map((r) => [r.id, r]));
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
      <div data-ready={Comp ? 'true' : 'false'} style={{ padding: 24 }}>
        {error && <pre className="render-error">{error}</pre>}
        {Comp && <Comp {...SAMPLE_PROPS[component]} />}
      </div>
    </ThemeProvider>
  );
}

function actionTitle(action: Action | null) {
  if (!action) return '変換前（sx）';
  if (action.kind === 'styled') return `${action.line}行目 <${action.tag}> → ${action.name}`;
  return `${action.line}行目 <${action.tag}>のsxを直す`;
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

const formatPixels = (n: number) => n.toLocaleString('ja-JP');

// 検査の結果を測定器の表示のように出す。Δ は1つ前の手順との差の画素数
function Readout({ results, baseline }: { results?: CaseResult[]; baseline?: boolean }) {
  if (baseline) return <span className="readout readout-muted">基準</span>;
  if (!results) return <span className="readout readout-muted">未検査</span>;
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
        Δ 意図した差 · {results.length - intended.length}/{results.length}一致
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

// 画面の切り替えはURLの#で持つ（#guide/loop-sx-to-styledのように解説を直接開ける）
function useHashRoute(): [View, string | undefined] {
  const read = () => {
    const [view, id] = location.hash.replace(/^#/, '').split('/');
    return [(['guide', 'bench'].includes(view) ? view : 'process') as View, id] as [View, string | undefined];
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

function TopNav({ view }: { view: View }) {
  const items: { view: View; href: string; label: string }[] = [
    { view: 'process', href: '#', label: '変換の過程' },
    { view: 'guide', href: '#guide', label: '解説とQ&A' },
    { view: 'bench', href: '#bench', label: '速さの測定' },
  ];
  return (
    <nav className="segmented" aria-label="表示">
      {items.map((i) => (
        <a key={i.view} href={i.href} aria-current={i.view === view ? 'page' : undefined}>
          {i.label}
        </a>
      ))}
      {/* 変換ツールは別のページ（dist/site/converter/）。変換ツールの上のバーにも同じ並びを置いて行き来できるようにする */}
      <a href="/converter/">変換ツール</a>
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
      <span className="refs-label">MUI公式</span>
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

// 1つの解説を出す。compactは手順の横に出すとき（「確かめ方」を省き、全文へのリンクを付ける）。
// 読む量を減らすため、アンチパターンと正解例のコードを先に見せ、説明の文は「説明を読む」で開いたときだけ出す。
// 検索中は当たった語が畳んだ中にあっても見えるよう、開いておく（expanded）
function RuleArticle({ rule, compact, expanded }: { rule: Rule; compact?: boolean; expanded?: boolean }) {
  const part = (heading: string) => rule.sections.find((s) => s.heading === heading);
  const anti = part('アンチパターン');
  const good = part('正解例');
  const prose = rule.sections.filter((s) => !['アンチパターン', '正解例'].includes(s.heading) && !(compact && s.heading === '確かめ方'));
  // 比べるコードの無い解説（はじめになど）は、文が本体なので畳まない
  const sections = prose.map((s) => (
    <section key={s.heading} className="rule-section">
      <h4>{s.heading}</h4>
      <Html html={s.html} />
    </section>
  ));
  return (
    <article className="rule" id={`rule-${rule.id}`}>
      <h3 className="rule-title">{rule.title}</h3>
      <p className="rule-summary">{rule.summary}</p>
      {anti && good && (
        <div className="compare">
          <section className="compare-bad">
            <h4>アンチパターン</h4>
            <Html html={anti.html} />
          </section>
          <section className="compare-good">
            <h4>正解例</h4>
            <Html html={good.html} />
          </section>
        </div>
      )}
      {anti && good ? (
        <details className="rule-more-text" open={expanded}>
          <summary>説明を読む（{prose.map((s) => s.heading).join('・')}）</summary>
          {sections}
        </details>
      ) : (
        sections
      )}
      <RefLinks refs={rule.refs} />
      {compact && (
        <a className="rule-more" href={`#guide/${rule.id}`}>
          この解説を単独で開く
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
        <h3 className="explain-head">この見本で直すこと</h3>
        <ul className="rule-index">
          {ids.map((id) => RULE_BY_ID[id] && (
            <li key={id}>
              <a href={`#guide/${id}`}>{RULE_BY_ID[id].title}</a>
              <span>{RULE_BY_ID[id].summary}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return (
    <section className="explain">
      <h3 className="explain-head">なぜ直すか</h3>
      {step.action.rules.map((id) => RULE_BY_ID[id] && <RuleArticle key={id} rule={RULE_BY_ID[id]} compact />)}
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
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent?.toLowerCase() ?? '';
      for (const term of terms) {
        for (let i = text.indexOf(term); i !== -1; i = text.indexOf(term, i + term.length)) {
          const range = new Range();
          range.setStart(node, i);
          range.setEnd(node, i + term.length);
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
  const rules = RULES.filter((r) => r.id !== 'qa');
  const qa = RULE_BY_ID.qa;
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
      <nav className="guide-nav" aria-label="解説の一覧">
        <div className="guide-search" role="search">
          <label htmlFor="guide-search-input">解説とQ&Aを探す</label>
          <input
            ref={inputRef}
            id="guide-search-input"
            type="search"
            value={query}
            placeholder="例: applyStyles、ダーク、余白"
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
          <p id="guide-search-count" className="guide-search-count" aria-live="polite">
            {searching ? `${total}件が当たりました` : '「/」キーでここに移れます'}
          </p>
          {found.length > 0 && (
            <div className="guide-search-jump">
              <span>
                {cursor + 1}/{found.length}か所目
              </span>
              <button type="button" onClick={() => move(-1)} aria-label="前の当たった位置へ">
                前へ
              </button>
              <button type="button" onClick={() => move(1)} aria-label="次の当たった位置へ（Enter）">
                次へ
              </button>
            </div>
          )}
        </div>
        {shownRules.length > 0 && (
          <>
            <h2>書き方の解説</h2>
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
              <a href="#guide/qa">よくある疑問</a>
            </h2>
            <ul>
              {shownQa.map(({ section: s, index }) => (
                <li key={s.heading}>
                  <a href={`#guide/qa-${index}`} dangerouslySetInnerHTML={{ __html: s.headingHtml }} />
                </li>
              ))}
            </ul>
          </>
        )}
      </nav>
      <div className="guide-body" ref={bodyRef}>
        {!searching && (
          <p className="guide-lead">
            mui-migrateが直す・指摘する書き方ごとに、何が問題か、どう直すかを、アンチパターンと正解例で説明します。根拠はMUI公式のドキュメントです。同じ解説が、CLIの出力とClaude Codeのsx-explainスキルからも引かれます。
          </p>
        )}
        {searching && total === 0 && (
          <div className="guide-empty">
            <p>「{query.trim()}」を含む解説とQ&Aはありません。</p>
            <p>
              語を減らすか、別の言い方（英語の名前なら<code>sx</code>、<code>styled</code>、<code>theme</code>など）で探してください。
            </p>
            <button type="button" onClick={() => setQuery('')}>
              検索をやめてすべて表示する
            </button>
          </div>
        )}
        {bodyRules.map(({ rule: r }) => (
          <RuleArticle key={r.id} rule={r} expanded={searching} />
        ))}
        {qa && shownQa.length > 0 && (searching || showingQa) && (
          <section className="qa" id="qa">
            <h2>よくある疑問</h2>
            {shownQa.map(({ section: s, index }) => (
              // 質問だけを並べ、答えは開いたときに出す。検索中と、一覧から選んだ質問は開いておく
              <details key={s.heading} id={`qa-${index}`} open={searching || selected === `qa-${index}` || undefined}>
                <summary dangerouslySetInnerHTML={{ __html: s.headingHtml }} />
                <Html html={s.html} />
              </details>
            ))}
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

// 比べる組。左がsx、右が置き換えた書き方
const BENCH_PAIRS: { a: string; b: string; label: string; note: string }[] = [
  { a: 'box-sx', b: 'div-styled', label: "「Boxにsx」と「styled('div')」", note: 'MUI公式の「Performance tradeoffs」と同じ組です' },
  { a: 'box-sx', b: 'parent-sx', label: '「Boxにsx」と「親の1つのsxに子セレクタ」', note: 'MUI公式が挙げる回避策。各行は素のdivにします' },
  { a: 'sx-inline', b: 'styled', label: '「ListItemにsx」と「styled(ListItem)」', note: 'MUIの部品の行。部品そのものの描画が時間の大半を占めます' },
  { a: 'sx-dynamic', b: 'styled-dynamic', label: '行ごとに変わる幅：sxとCSS変数', note: '値が行ごとに違うとき' },
  { a: 'tasklist-before', b: 'tasklist-after', label: 'TaskList：変換前と変換後', note: 'mui-migrateで実際に変換した見本' },
];

function BenchView() {
  const [bench, setBench] = useState<Bench | null>(null);
  useEffect(() => {
    fetch('/report/bench.json')
      .then((r) => (r.ok ? r.json() : null))
      .then(setBench)
      .catch(() => setBench(null));
  }, []);
  if (!bench) return <p className="bench-empty">測定の結果がありません。visual-testフォルダでnr benchを実行してください。</p>;
  const sizes = [...new Set(bench.render.map((r) => r.n))];
  const find = (c: string, n: number) => bench.render.find((r) => r.case === c && r.n === n);
  const pct = (a: number, b: number) => `${b <= a ? '−' : '+'}${Math.abs(((b - a) / a) * 100).toFixed(0)}%`;
  return (
    <div className="bench">
      <p className="guide-lead">
        sxと置き換えた書き方の、初回の描画と再描画にかかった時間の中央値です。本番ビルドをChromiumで開き、{bench.environment.iterations}回ずつ測りました。括弧の中は、中央の半分の回が入った範囲です。比べる前に、両方の見た目が画素単位で同じであることを確かめています。結果の読み方は、解説とQ&Aの「
        <a href="#guide/qa-0">styledにすると速くなりますか</a>」にあります。
      </p>
      {BENCH_PAIRS.map((p) => (
        <section key={p.a} className="bench-pair">
          <h3>{p.label}</h3>
          <p className="bench-note">{p.note}</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">行の数</th>
                  <th scope="col">初回（sx）</th>
                  <th scope="col">初回（置き換え後）</th>
                  <th scope="col">差</th>
                  <th scope="col">再描画（sx）</th>
                  <th scope="col">再描画（置き換え後）</th>
                  <th scope="col">差</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((n) => {
                  const a = find(p.a, n);
                  const b = find(p.b, n);
                  if (!a || !b) return null;
                  const cell = (s: BenchStat) => (
                    <td>
                      {s.median.toFixed(1)}ms<span className="iqr">（{s.p25.toFixed(1)}〜{s.p75.toFixed(1)}）</span>
                    </td>
                  );
                  return (
                    <tr key={n}>
                      <th scope="row">{n.toLocaleString('ja-JP')}</th>
                      {cell(a.mount)}
                      {cell(b.mount)}
                      <td className="delta">{pct(a.mount.median, b.mount.median)}</td>
                      {cell(a.update)}
                      {cell(b.update)}
                      <td className="delta">{pct(a.update.median, b.update.median)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <p className="bench-env">
        測定: {new Date(bench.environment.date).toLocaleString('ja-JP')} · {bench.environment.cpu} · Chromium {bench.environment.chromium}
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
    (step.action?.rules ?? []).map((id) => RULE_BY_ID[id]?.visible).find(Boolean) ?? 'この手順で、見本の見た目が変わります。直すつもりで変えた箇所です。';
  const schemeName = (s: Scheme) => (s === 'dark' ? 'ダーク' : 'ライト');
  return (
    <section className="spotlight" aria-label="この手順で変わる見た目">
      <div className="spotlight-head">
        <h2>この手順で見た目が変わります</h2>
        <p>{sentence}</p>
        {!visible && (
          <p className="spotlight-hint">
            この違いは{schemes.map(schemeName).join('と')}で表示したときに見えます。
            <button onClick={() => setScheme(schemes[0])}>{schemeName(schemes[0])}で見る</button>
          </p>
        )}
      </div>
      {/* 違いが見えている配色のときだけ、崩れている例と直った状態だと見出しで示す。白いカードがサイトの表示の不具合に見えないように */}
      <div className="spotlight-frames">
        <figure className="preview">
          <figcaption>
            <span>
              変換前（手順{step.step - 1}）{visible && `：${schemeName(scheme)}で崩れている`}
            </span>
            <span className="mono">{schemeName(scheme)} · {width}px</span>
          </figcaption>
          <ScaledFrame key={`spot-${entry.component}-${step.step - 1}-${scheme}`} title="変換前" src={src(step.step - 1)} width={width} fit />
        </figure>
        <figure className="preview">
          <figcaption>
            <span>
              変換後（手順{step.step}）{visible && '：直った状態'}
            </span>
            <span className="mono">{schemeName(scheme)} · {width}px</span>
          </figcaption>
          <ScaledFrame key={`spot-${entry.component}-${step.step}-${scheme}`} title="変換後" src={src(step.step)} width={width} fit />
        </figure>
      </div>
    </section>
  );
}

function ProcessView({ scheme, setScheme }: { scheme: Scheme; setScheme: (s: Scheme) => void }) {
  const [componentIndex, setComponentIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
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
        <div className="brand">
          <Logo />
          <span className="brand-name">mui-migrate</span>
        </div>
        <TopNav view="process" />
        <Segmented
          label="見本"
          value={componentIndex}
          options={ENTRIES.map((e, i) => ({ value: i, label: e.component }))}
          onChange={(i) => {
            setComponentIndex(i);
            setStepIndex(0);
            setPlaying(false);
          }}
        />
        <Segmented<Scheme>
          label="配色"
          value={scheme}
          options={[
            { value: 'light', label: 'ライト' },
            { value: 'dark', label: 'ダーク' },
          ]}
          onChange={setScheme}
        />
        <Segmented<number>
          label="画面の幅"
          value={width}
          options={[
            { value: 375, label: '375' },
            { value: 1280, label: '1280' },
          ]}
          onChange={setWidth}
        />
        <div className="summary" title={report ? `検査: ${new Date(report.generatedAt).toLocaleString('ja-JP')}` : undefined}>
          {report ? (
            <>
              <span className="summary-label">直すつもりのない見た目の変化</span>
              <span className={`summary-value ${total.unexpected ? 'is-ng' : ''}`}>{total.unexpected}件</span>
              <span className="summary-label">（{total.cases}枚を比較）</span>
            </>
          ) : (
            <span className="summary-label">検査の結果なし（nr compare）</span>
          )}
        </div>
      </header>

      <Spotlight entry={entry} step={step} results={results} scheme={scheme} setScheme={setScheme} width={width} src={src} />

      <div className="body">
        <aside className="steps">
          <div className="controls">
            <button onClick={() => setStepIndex((i) => Math.max(0, i - 1))} disabled={stepIndex === 0}>
              前へ
            </button>
            <button
              className="primary"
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
              <h3>人が決める箇所</h3>
              <ul>
                {entry.notes.map((n) => (
                  <li key={n.text}>
                    {n.text}
                    {RULE_BY_ID[n.rule] && (
                      <a className="inline-rule" href={`#guide/${n.rule}`}>
                        解説: {RULE_BY_ID[n.rule].title}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {entry.skipped.length > 0 && (
            <section className="aside-block">
              <h3>変換しないで残す箇所</h3>
              <ul>
                {entry.skipped.map((s) => (
                  <li key={s.line}>
                    {s.line}行目 &lt;{s.tag}&gt;：{s.reasons.join(' / ')}
                    {s.rules.map((id) => RULE_BY_ID[id] && (
                      <a key={id} className="inline-rule" href={`#guide/${id}`}>
                        解説: {RULE_BY_ID[id].title}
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
              手順 {step.step} / {last}
            </h2>
            {step.action?.kind === 'styled' && <span className="tag">ループ内 → styled</span>}
            {step.action?.kind === 'refine' && <span className="tag">sxのまま直す</span>}
          </div>
          {step.action?.kind === 'refine' && (
            <ul className="changes">
              {step.action.changes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
          <StepExplain entry={entry} step={step} />
          <h3 className="explain-head">コードの差分</h3>
          <CodeView step={step} />
        </section>

        <section className="preview-pane">
          <figure className="preview">
            <figcaption>
              <span>1つ前の手順</span>
              <span className="mono">step {Math.max(0, step.step - 1)} · {width}px</span>
            </figcaption>
            <ScaledFrame
              key={`${entry.component}-${Math.max(0, step.step - 1)}-${scheme}`}
              title="1つ前の手順"
              src={src(Math.max(0, step.step - 1))}
              width={width}
            />
          </figure>
          <figure className="preview">
            <figcaption>
              <span>この手順の結果</span>
              <span className="mono">step {step.step} · {width}px</span>
            </figcaption>
            <ScaledFrame key={`${entry.component}-${step.step}-${scheme}`} title={`手順${step.step}`} src={src(step.step)} width={width} />
          </figure>
          {diffs.length > 0 && (
            <section className="diffs">
              <h2>1つ前の手順との差（赤が変わった画素）</h2>
              {diffs.map((r) => (
                <figure key={`${r.scheme}-${r.width}-${r.state}`}>
                  <figcaption>
                    {r.expected ? '意図した差 · ' : ''}
                    {r.scheme === 'light' ? 'ライト' : 'ダーク'} · {r.width}px · {r.state === 'hover' ? 'hover' : '通常'} · {formatPixels(r.diffPixels)} px
                  </figcaption>
                  <img src={r.diffImage} alt="1つ前の手順との差を赤で示した画像" />
                </figure>
              ))}
            </section>
          )}
        </section>
      </div>
    </div>
  );
}

// 検査の画面は既定でダーク。上のバーの切り替えは3つの表示で共通にする
function App() {
  const [view, selected] = useHashRoute();
  const [scheme, setScheme] = useState<Scheme>('dark');
  useEffect(() => {
    document.documentElement.dataset.theme = scheme;
  }, [scheme]);
  if (view === 'process') return <ProcessView scheme={scheme} setScheme={setScheme} />;
  return (
    <div className="app">
      <header className="toolbar">
        <div className="brand">
          <Logo />
          <span className="brand-name">mui-migrate</span>
        </div>
        <TopNav view={view} />
        <Segmented<Scheme>
          label="配色"
          value={scheme}
          options={[
            { value: 'light', label: 'ライト' },
            { value: 'dark', label: 'ダーク' },
          ]}
          onChange={setScheme}
        />
      </header>
      {view === 'guide' ? <GuideView selected={selected} /> : <BenchView />}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>{params.get('view') === 'render' ? <RenderView /> : <App />}</StrictMode>,
);
