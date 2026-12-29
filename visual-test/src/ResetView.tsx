// 「MUIリセット」の画面。同じ1つの見本に、テーマの設定（`mui-migrate modernize`のレシピ）を1段ずつ重ねて見せる
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ThemeProvider, createTheme, type ThemeOptions } from '@mui/material/styles';
// @ts-expect-error 型の宣言の無い.mjs（道具`mui-migrate modernize`のレシピ）
import { buildOptions, themeArgs } from '../../modern/recipes.mjs';
import { highlightTsx } from '../../web/src/highlight.mjs';
import resetSources from './generated/reset-sources.json';
import { ResetSample } from './ResetSample';
import { t } from './i18n';

type RecipeId = keyof typeof resetSources.recipes;
type Mode = 'light' | 'dark';
type ResetStep = { title: string; concern: string; change: string; tryIt?: string };

const optionsFor = buildOptions as (params: { recipes: RecipeId[] }) => ThemeOptions;
// 動きの長さ（transitions）は1つめの引数に入れないとtransitions.create()の既定の長さに効かないので、道具と同じ並びで渡す
const layered = themeArgs as (base: ThemeOptions, options: ThemeOptions) => [ThemeOptions, ThemeOptions];

// 段ごとに足すレシピ。動くラベルを止めることがリセットの前提なので最初に置く。影と角は部品の大きさをほとんど変えないので次に、
// 配置が変わる大きさはその後に、寸法にほとんど関わらない文字・余白・動き・色は最後に置く
const STEP_RECIPES: RecipeId[][] = [[], ['label'], ['flat'], ['corners'], ['compact'], ['text'], ['spacing'], ['ripple', 'motion'], ['color']];
const LAST = STEP_RECIPES.length - 1;
const recipesUpTo = (index: number) => STEP_RECIPES.slice(0, index + 1).flat();

// 題と「何が気になるか」は`modern/recipes.mjs`の`title`と`complaint`、数値は本の「MUIリセット」の章（MUI v9.6.0の値）に合わせる
const STEPS = (): ResetStep[] => [
  {
    title: t('既定のまま', 'Defaults as they are'),
    concern: t(
      'MUIの既定の見た目は、Material Design 2がもとです。面に影が付き、ボタンの文字は大文字で、入力欄のラベルは枠の中から浮き上がり、押すと波紋が広がります。',
      'MUI’s defaults follow Material Design 2. Surfaces cast shadows, button text is uppercase, field labels float out of the field, and a ripple spreads on every press.',
    ),
    change: t(
      'まだ何も足していません。ここから、画面のコード（JSX）は変えずに、テーマの設定を1つずつ足していきます。',
      'Nothing has been added yet. From here on the screen code (JSX) stays the same, and theme settings are added one at a time.',
    ),
  },
  {
    title: t('入力欄のラベルを枠の外の上に置き、動かさない', 'Put field labels above the field and keep them still'),
    concern: t(
      '入力欄のラベルが枠の中から浮き上がり、空の欄と値の入った欄で見た目が変わります。見本では、空のAssigneeとDue dateだけ、ラベルが枠の中にあります。',
      'Field labels float out of the field, so an empty field and a filled field look different. In the sample, only the empty Assignee and Due date fields have the label inside the field.',
    ),
    change: t(
      'ラベルを枠の外の上に置き、どの欄でも同じ位置に14pxで出します。空の欄でもplaceholderが見えるようになり、そのぶん1欄あたりの高さは25px増えます。',
      'Labels sit above the field, in the same place for every field, at 14px. The placeholder shows even when the field is empty; in exchange, each field becomes 25px taller.',
    ),
  },
  {
    title: t('影を輪郭に替える', 'Replace shadows with outlines'),
    concern: t(
      'PaperやCardの影が重く、画面が古く見えます。ダークでは、影の付いた面ほど地の色が明るくなります。',
      'The shadows on Paper and Card are heavy and make the screen look dated. In dark mode, a surface with a deeper shadow also gets a lighter background.',
    ),
    change: t(
      '影を、1pxの輪郭とごく薄い落ち影に替えます。上のバーは下の線、件数のカードは枠線になり、Add taskのボタンの影は無くなります。',
      'Shadows become a 1px outline with a very faint drop shadow. The top bar gets a bottom line, the count cards get a border, and the Add task button loses its shadow.',
    ),
  },
  {
    title: t('角の丸みをそろえる', 'Make the corners consistent'),
    concern: t(
      'Chipだけ丸みが強いなど、部品ごとに角が違います。既定では、ボタンと入力欄の角が4px、Chipの角が16pxです。',
      'Corners differ from one component to the next, with Chip much rounder than the rest. By default buttons and fields have 4px corners and Chip has 16px.',
    ),
    change: t(
      'Chipの角を、ボタンや入力欄と同じテーマの値（shape.borderRadius）にします。見本では、Labelsの行のChipと、表の状態のChipが変わります。',
      'Chip takes the same theme value (shape.borderRadius) as buttons and fields. In the sample, the chips in the Labels row and the status chips in the table change.',
    ),
  },
  {
    title: t('大きさを1段階小さくする', 'Make everything one size smaller'),
    concern: t(
      'ボタンも入力欄も表も大きく、1画面に入る情報が少なくなります。',
      'Buttons, fields and tables are all large, so less information fits on one screen.',
    ),
    change: t(
      '部品の大きさの既定値を、1段階小さいもの（small、dense）にします。入力欄は56pxから40px、Chipは32pxから24pxになり、ボタン、チェックボックス、スイッチ、表の行、上のバーも小さくなります。',
      'The default size of each component becomes one step smaller (small, dense). Fields go from 56px to 40px and Chip from 32px to 24px, and buttons, checkboxes, the switch, table rows and the top bar shrink as well.',
    ),
  },
  {
    title: t('文字を読みやすくする', 'Make the text easier to read'),
    concern: t('ボタンの文字が大文字になり、ツールチップの文字は11pxで小さく出ます。', 'Button text is uppercased, and tooltip text is small at 11px.'),
    change: t(
      'ボタンとタブの文字を、書いたとおりの大文字と小文字で出し、字間を0にします。ツールチップの文字は12pxにします。',
      'Buttons and tabs show their text in the case it was written in, with letter spacing set to 0. Tooltip text becomes 12px.',
    ),
    tryIt: t('Exportにポインターを乗せると、ツールチップが出ます。', 'Hover over Export to see the tooltip.'),
  },
  {
    title: t('余白の偏りを直す', 'Even out the padding'),
    concern: t('Cardの最後の要素だけ、下の余白が24pxと広くなっています。', 'Only the last element in a Card gets a wider bottom padding of 24px.'),
    change: t(
      '下の余白を、ほかの辺と同じ16pxにします。見本では、件数の3つのカードの高さが8pxずつ減ります。',
      'The bottom padding becomes 16px, the same as the other sides. In the sample, each of the three count cards becomes 8px shorter.',
    ),
  },
  {
    title: t('リップルを止め、動きを短くする', 'Turn off ripples and shorten motion'),
    concern: t(
      '押すたびに広がる波紋が目立ち、操作が遅く感じられます。メニューの開閉や色の変化の動きも長く、操作のあとに待たされます。',
      'The ripple that spreads on every press stands out and makes the UI feel slow. Menus and color changes also animate for long enough that you wait after each action.',
    ),
    change: t(
      'リップルを止め、代わりにキーボードのフォーカスを輪郭で示します。開閉と色の変化の動きは短くし、OSで動きを減らす設定にしている人には動きを止めます。',
      'Ripples are turned off and keyboard focus is shown with an outline instead. Open, close and color transitions are shortened, and are turned off for people who have asked their OS to reduce motion.',
    ),
    tryIt: t(
      '見本のボタンを押す、Tabキーで見本の中を移動する、Statusの一覧を開く、の3つで確かめられます。',
      'Press a button in the sample, move through it with the Tab key, and open the Status list.',
    ),
  },
  {
    title: t('上のバーとChipの色を落ち着かせる', 'Quieten the app bar and chips'),
    concern: t(
      '上のバーの塗りと濃い色のChipが、画面の中身より先に目に入ります。',
      'The filled top bar and saturated chips draw the eye before the content does.',
    ),
    change: t(
      '上のバーは、面と同じ地の色にして下の線だけで区切ります。色の付いたChipは、淡い地と濃い文字にします。塗りのある部品は、押してほしいAdd taskのボタンだけになります。',
      'The top bar takes the surface color and is set off by its bottom line alone. Colored chips get a pale background and dark text. The only filled control left is the Add task button, the one you want people to press.',
    ),
  },
];

// hashの「reset/3」の3を段の番号にする。範囲の外や数でないものは最初の段にする
function parseStep(value?: string) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= LAST ? n : 0;
}

// 今の段はURLに持つ。リロードやリンクで同じ段が開く
const stepHref = (index: number) => `#reset/${index}`;
const go = (index: number) => {
  location.hash = stepHref(index);
};

// 見本の中の入力欄・タブ・一覧と、スクロールするコードは、左右の矢印のキーを自分の操作に使う。そこにフォーカスがあるときは段を切り替えない
const ARROW_KEY_USERS = 'input, textarea, select, [contenteditable="true"], [role="tablist"], [role="combobox"], [role="listbox"], [role="menu"], [data-scroll-focus]';

// 上のバーは幅によって1行にも2行にもなる。段の一覧を留める位置を、実際の高さに合わせる
function useToolbarHeight() {
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const toolbar = document.querySelector('.toolbar');
    if (!toolbar) return;
    const observer = new ResizeObserver(() => setHeight(Math.ceil(toolbar.getBoundingClientRect().height)));
    observer.observe(toolbar);
    return () => observer.disconnect();
  }, []);
  return height;
}

const recipeNames = (ids: RecipeId[]) => (ids.length ? ids.join(' + ') : 'createTheme()');

function Code({ code }: { code: string }) {
  const lines = useMemo(() => highlightTsx(code.trimEnd()), [code]);
  return (
    <pre className="snippet reset-snippet">
      <code>
        {lines.map((segments, i) => (
          <span key={i}>
            {segments.map((g, j) => (g.cls ? <span key={j} className={`tk-${g.cls}`}>{g.text}</span> : g.text))}
            {'\n'}
          </span>
        ))}
      </code>
    </pre>
  );
}

// 最後の段のあとに出す、次の行き先。コマンドの書き方はREADMEの「最初にやること」と同じ
function NextSteps() {
  const commands = [
    `npx github:BoxPistols/mui-migrate modernize --list                      # ${t('レシピの一覧', 'show the recipes')}`,
    `npx github:BoxPistols/mui-migrate modernize                             # ${t('テーマのファイルの中身を表示する（書き込まない）', 'print the theme file (nothing is written)')}`,
    `npx github:BoxPistols/mui-migrate modernize --out src/theme/modern.ts   # ${t('ファイルに書く', 'write it')}`,
  ].join('\n');
  const usage = [
    "import { createModernTheme } from './theme/modern';",
    '',
    `// ${t('自分の色やフォントを渡すと、その上に見た目の設定を重ねたテーマを返す', 'Your own palette and fonts go in; the reset is layered on top')}`,
    "const theme = createModernTheme({ palette: { primary: { main: '#3346D3' } } });",
  ].join('\n');
  return (
    <section className="reset-next" aria-labelledby="reset-next-title">
      <h2 id="reset-next-title">{t('ここから先', 'Where to go next')}</h2>
      <div className="reset-next-list">
        <section>
          <h3>{t('この設定を自分のプロジェクトに入れる', 'Use these settings in your own project')}</h3>
          <p>
            <code>mui-migrate modernize</code>
            {t(
              'は、ここまでの設定をテーマのファイル1つにまとめて書き出します。画面のコード（JSX）は書き換えません。',
              ' writes all of these settings into one theme file. It does not touch your JSX.',
            )}
          </p>
          <pre className="snippet reset-snippet">
            <code>{commands}</code>
          </pre>
          <Code code={usage} />
          <p>
            <code>--recipes flat,compact</code>
            {t('のように1つずつ足し、そのたびに画面を確かめます。', ' adds recipes one at a time; check the screens after each.')}
          </p>
          <details className="reset-code">
            <summary>{t('書き出されるファイルの中身を見る（9つのレシピすべて）', 'Show the file it writes (all nine recipes)')}</summary>
            <p className="reset-code-note">
              {t(
                'MUI v9.6.0のプロジェクトでの出力です。フォーカスの輪郭と動きを減らす設定は、入っているMUIのバージョンで使える書き方で出力します。',
                'This is the output for a project on MUI v9.6.0. The focus outline and reduced-motion settings are written in the form your installed MUI version supports.',
              )}
            </p>
            <Code code={resetSources.all} />
          </details>
        </section>
        <section>
          <h3>{t('次に、書き方を直す', 'Next, fix how styles are written')}</h3>
          <p>
            {t(
              'テーマで見た目が決まったら、既定の見た目を打ち消すためだけに書かれていたsxを減らしていきます。「変換の過程」では、sxをstyledとテーマの値に移す手順を、1か所ずつ見られます。',
              'Once the theme carries the look, remove the sx that only existed to fight the defaults. “Conversion steps” shows, one place at a time, how sx moves to styled and theme values.',
            )}
          </p>
          <a className="reset-next-link" href="#process">
            {t('変換の過程を見る', 'See the conversion steps')}
          </a>
        </section>
      </div>
    </section>
  );
}

export function ResetView({ step, mode }: { step?: string; mode: Mode }) {
  const index = parseStep(step);
  const steps = STEPS();
  const applied = recipesUpTo(index);
  const added = STEP_RECIPES[index];
  const toolbarHeight = useToolbarHeight();
  // 高さを測る前は、CSSに書いた既定の値を使う
  const layoutVars = toolbarHeight ? ({ '--toolbar-height': `${toolbarHeight}px` } as CSSProperties) : undefined;
  // 見本は、アプリの今の配色の明るさに合わせた既定のテーマに、その段までのレシピを重ねて描く
  const theme = useMemo(() => createTheme(...layered({ palette: { mode } }, optionsFor({ recipes: recipesUpTo(index) }))), [mode, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target instanceof Element && e.target.closest(ARROW_KEY_USERS)) return;
      const next = index + (e.key === 'ArrowRight' ? 1 : -1);
      if (next < 0 || next > LAST) return;
      e.preventDefault();
      go(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  return (
    <main className="reset" style={layoutVars}>
      <header className="reset-intro">
        <h1>{t('MUIリセット：既定の見た目を、テーマだけで直す', 'MUI reset: fix the default look with the theme alone')}</h1>
        <p>
          {t(
            '同じ1つの画面に、テーマの設定を1つずつ足していきます。画面のコード（JSX）は最後まで同じで、変えるのはcreateTheme()に渡す設定だけです。',
            'One screen, with theme settings added one at a time. The screen code (JSX) never changes; only the options passed to createTheme() do.',
          )}
        </p>
      </header>
      <div className="reset-layout">
        <nav className="reset-nav" aria-label={t('段の一覧', 'Steps')}>
          <div className="reset-controls">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0}>
              {t('前へ', 'Previous')}
            </button>
            <button type="button" className="primary" onClick={() => go(index + 1)} disabled={index === LAST}>
              {t('次へ', 'Next')}
            </button>
          </div>
          <p className="reset-keys">{t('キーボードの←と→でも切り替えられます', 'The ← and → keys also switch steps')}</p>
          <ol className="reset-steps">
            {steps.map((s, i) => (
              <li key={i} className={i < index ? 'is-done' : undefined}>
                <a href={stepHref(i)} aria-current={i === index ? 'step' : undefined} aria-label={`${i}. ${s.title}`}>
                  <span className="reset-step-index">{i}</span>
                  <span className="reset-step-body">
                    <span className="reset-step-title">{s.title}</span>
                    <span className="reset-step-id">{recipeNames(STEP_RECIPES[i])}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="reset-main">
          {/* 段を切り替えたことを読み上げに伝える。説明は下で全部の段を重ねて描くので、ここで今の段だけを知らせる */}
          <p className="reset-live" aria-live="polite">
            {t(`${index}の段：${steps[index].title}`, `Step ${index}: ${steps[index].title}`)}
          </p>
          {/* 説明の長さは段ごとに違う。全部の段を同じ場所に重ねて、いちばん長い段の高さを取り、
              段を切り替えても下の見本の位置が動かないようにする */}
          <div className="reset-explain-stack">
            {steps.map((s, i) => (
              <section key={i} className="reset-explain" aria-hidden={i === index ? undefined : true}>
                <div className="reset-head">
                  <span className="reset-count">
                    {i} / {LAST}
                  </span>
                  <h2>{s.title}</h2>
                  {STEP_RECIPES[i].map((id) => (
                    <span key={id} className="tag">
                      {id}
                    </span>
                  ))}
                </div>
                <dl className="reset-points">
                  <div>
                    <dt>{t('何が気になるか', 'What stands out')}</dt>
                    <dd>{s.concern}</dd>
                  </div>
                  <div>
                    <dt>{t('この段で変わること', 'What this step changes')}</dt>
                    <dd>{s.change}</dd>
                    {s.tryIt && <dd className="reset-try">{s.tryIt}</dd>}
                  </div>
                </dl>
              </section>
            ))}
          </div>
          <figure className="reset-stage">
            <figcaption>
              <span>{t('見本：タスクの管理の画面（どの段でも同じコード）', 'Sample: a task management screen (the same code at every step)')}</span>
              <span className="mono">{recipeNames(applied)}</span>
            </figcaption>
            <div className="reset-sample">
              <ThemeProvider theme={theme}>
                <ResetSample />
              </ThemeProvider>
            </div>
          </figure>
          {added.length > 0 && (
            <details className="reset-code">
              <summary>{t(`この段でテーマに足す設定を見る（${added.join('、')}）`, `Show the theme settings this step adds (${added.join(', ')})`)}</summary>
              {added.map((id) => (
                <div key={id} className="reset-code-part">
                  <p className="reset-code-note">
                    <code>mui-migrate modernize --recipes {id}</code>
                    {id === 'label'
                      ? t('が出すファイルです（MUI v9.6.0のプロジェクトでの出力）。', ' prints this file (output for a project on MUI v9.6.0).')
                      : t('が足す設定です（MUI v9.6.0のプロジェクトでの出力）。実際のファイルには、labelの設定も必ず入ります。', ' adds these settings (output for a project on MUI v9.6.0). The actual file always includes the label settings too.')}
                  </p>
                  <Code code={resetSources.recipes[id]} />
                </div>
              ))}
            </details>
          )}
          {index === LAST && <NextSteps />}
        </div>
      </div>
    </main>
  );
}
