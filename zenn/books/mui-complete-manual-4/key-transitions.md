---
title: "テーマのキー：transitions"
---

`transitions`は部品の動き（CSSの`transition`）の速さの変わり方と長さを決めるキーです。4つのイージング（`easing`）、7つの長さ（`duration`）と、その2つから`transition`の値を作る関数`create`、高さから長さを計算する関数`getAutoHeightDuration`を持ちます。動きを減らす設定の`motion.reducedMotion`も、この章で説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `transitions.getAutoHeightDuration` | 関数 | 関数 | なし |
| `transitions.create` | 関数 | 関数 | なし |
| `transitions.easing.easeInOut` | `cubic-bezier(0.4, 0, 0.2, 1)` | ライトと同じ | なし |
| `transitions.easing.easeOut` | `cubic-bezier(0.0, 0, 0.2, 1)` | ライトと同じ | なし |
| `transitions.easing.easeIn` | `cubic-bezier(0.4, 0, 1, 1)` | ライトと同じ | なし |
| `transitions.easing.sharp` | `cubic-bezier(0.4, 0, 0.6, 1)` | ライトと同じ | なし |
| `transitions.duration.shortest` | `150` | ライトと同じ | なし |
| `transitions.duration.shorter` | `200` | ライトと同じ | なし |
| `transitions.duration.short` | `250` | ライトと同じ | なし |
| `transitions.duration.standard` | `300` | ライトと同じ | なし |
| `transitions.duration.complex` | `375` | ライトと同じ | なし |
| `transitions.duration.enteringScreen` | `225` | ライトと同じ | なし |
| `transitions.duration.leavingScreen` | `195` | ライトと同じ | なし |
| `motion.reducedMotion` | `never` | ライトと同じ | なし |

既定値はライトとダークで同じです。

## イージング

イージングは、動きの始めから終わりまでの速さの変わり方です。値はCSSの`cubic-bezier()`で、`transition-timing-function`にそのまま使えます。

次の見本の左は、横を時間、縦を進み具合にした曲線です。点線は一定の速さ（`linear`）です。右は、同じ間隔の時刻ごとに、動くものがどこまで進んでいるかを点で並べたものです。点の間が広いところは速く、狭いところは遅く動いています。

![見本「EasingCurves」の画面](/images/mui-complete-manual/book/key-transitions/EasingCurves.png =700x)

:::details EasingCurves.tsx（コード、139行）
```tsx:EasingCurves.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { Easing } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();
const NAMES: (keyof Easing)[] = ['easeInOut', 'easeOut', 'easeIn', 'sharp'];

// 'cubic-bezier(0.4, 0, 0.2, 1)' から4つの数を取り出す
function parse(value: string) {
  const [x1, y1, x2, y2] = value.match(/-?[\d.]+/g)!.map(Number);
  return { x1, y1, x2, y2 };
}

// 時間t（0〜1）のときの進み具合。ベジェ曲線のxがtになる点を二分法で探す
function progress(value: string, t: number) {
  const { x1, y1, x2, y2 } = parse(value);
  const at = (a: number, b: number, s: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s ** 2 * (1 - s) + s ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 30; i += 1) {
    const mid = (low + high) / 2;
    if (at(x1, x2, mid) < t) low = mid;
    else high = mid;
  }
  return at(y1, y2, (low + high) / 2);
}

const SIZE = 96;
const STEPS = Array.from({ length: 11 }, (_, index) => index / 10);
const DOT_SIZE = 14;
const RAIL_HEIGHT = 2;

const CurveGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(3),
  width: '100%',
}));

const EasingItem = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

// 線の色はcurrentColorで描くので、文字の色としてテーマの色を渡す
const CurveChart = styled('svg')(({ theme }) => ({
  width: SIZE,
  height: SIZE,
  flex: 'none',
  color: (theme.vars ?? theme).palette.primary.main,
}));

const EasingDetails = styled('div')({
  flex: '1 1 200px',
  minWidth: 0,
});

// 名前と値は等幅で見せる。等幅の13pxと12pxに当たるvariantが無いので、大きさをここで決める
const EasingName = styled(Typography)({
  display: 'block',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const EasingValue = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
})) as typeof Typography;

// 点の中心が両端に来られるよう、左右を点の半分だけ空ける
const DotTrack = styled('div')({
  position: 'relative',
  height: DOT_SIZE,
  marginLeft: DOT_SIZE / 2,
  marginRight: DOT_SIZE / 2,
});

const DotRail = styled('div')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: (DOT_SIZE - RAIL_HEIGHT) / 2,
  height: RAIL_HEIGHT,
  backgroundColor: (theme.vars ?? theme).palette.divider,
}));

// 点の位置（--progress）と濃さ（--opacity）は時刻ごとに違うので、CSS変数で受け取る
const Dot = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: `calc(var(--progress) - ${DOT_SIZE / 2}px)`,
  width: DOT_SIZE,
  height: DOT_SIZE,
  borderRadius: '50%',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  opacity: 'var(--opacity)',
}));

export default function EasingCurves() {
  return (
    <CurveGrid>
      {NAMES.map((name) => {
        const value = plain.transitions.easing[name];
        const { x1, y1, x2, y2 } = parse(value);
        return (
          <EasingItem key={name} direction="row" spacing={2} useFlexGap>
            {/* 横が時間、縦が進み具合の曲線。点線は一定の速さ（linear） */}
            <CurveChart viewBox={`-4 -4 ${SIZE + 8} ${SIZE + 8}`} aria-label={`${name} curve`}>
              <rect x={0} y={0} width={SIZE} height={SIZE} fill="none" stroke="currentColor" strokeOpacity={0.25} />
              <line x1={0} y1={SIZE} x2={SIZE} y2={0} stroke="currentColor" strokeOpacity={0.4} strokeDasharray="3 3" />
              <path
                d={`M0 ${SIZE} C ${x1 * SIZE} ${(1 - y1) * SIZE} ${x2 * SIZE} ${(1 - y2) * SIZE} ${SIZE} 0`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
              />
            </CurveChart>
            <EasingDetails>
              <EasingName component="code">easing.{name}</EasingName>
              <EasingValue component="code">{value}</EasingValue>
              {/* 同じ間隔の時刻（0.1ごと）に、点がどこまで進んでいるか */}
              <DotTrack>
                <DotRail />
                {STEPS.map((t) => (
                  <Dot key={t} style={{ '--progress': `${progress(value, t) * 100}%`, '--opacity': 0.35 + t * 0.65 } as CSSProperties} />
                ))}
              </DotTrack>
            </EasingDetails>
          </EasingItem>
        );
      })}
    </CurveGrid>
  );
}
```
:::

### `transitions.easing.easeInOut`

既定値は`cubic-bezier(0.4, 0, 0.2, 1)`です。ゆっくり始まり、速くなり、ゆっくり止まります。ソースのコメントでは、いちばんよく使う曲線とされています。

`create()`で`easing`を渡さなかったときは、この曲線になります。そのため、`easing`を指定していない部品の動き（Buttonの色や影の変化、Paperの影の変化など）は、すべてこの曲線です。名前で使っているのは、Badgeの表示と非表示、ButtonBaseのリップル（押したときに広がる波紋）です。リップルの長さは550msで、テーマではなくButtonBaseの中の定数です。

### `transitions.easing.easeOut`

既定値は`cubic-bezier(0.0, 0, 0.2, 1)`です。最初から速く動き、ゆっくり止まります。ソースのコメントでは、画面の外から入ってきて止まるものに使う曲線とされています。

Slideの入るとき、InputLabelが上に縮んで動くとき、InputとFilledInputの下線の変化、OutlinedInputの枠のラベルの部分の切れ目の幅の変化、Radioの丸が大きくなるときに使われます。

InputLabelが縮む動きと枠の切れ目の変化は、既定のテーマの浮き上がるラベルの動きです。ラベルを枠の外の上に置く形（「MUIリセット：入力欄のラベルを枠の外に置く」）では、ラベルの位置と大きさが変わらず、切れ目も開かないので、この2つの動きは出ません。フォーカスしたときのInputLabelの色の変化には、同じ曲線が使われます。

### `transitions.easing.easeIn`

既定値は`cubic-bezier(0.4, 0, 1, 1)`です。ゆっくり動き始め、速いまま終わります。ソースのコメントでは、画面の外へ出ていくものに使う曲線とされています。

v9.6.0の部品では、選択を外したRadioの丸が小さくなるときだけに使われています。

### `transitions.easing.sharp`

既定値は`cubic-bezier(0.4, 0, 0.6, 1)`です。`easeInOut`より、止まる前の減速が短い曲線です。ソースのコメントでは、いつでも画面に戻ってくることがあるものに使う曲線とされています。

Slideの出ていくときに使われます。

## 長さ

長さはミリ秒の数です。次の見本は、7つの長さを棒の長さで比べたものです。

![見本「Durations」の画面](/images/mui-complete-manual/book/key-transitions/Durations.png =700x)

:::details Durations.tsx（コード、68行）
```tsx:Durations.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { Duration } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();
const NAMES: (keyof Duration)[] = ['shortest', 'shorter', 'leavingScreen', 'enteringScreen', 'short', 'standard', 'complex'];
const LONGEST = Math.max(...NAMES.map((name) => plain.transitions.duration[name]));

const NAME_WIDTH = 120;
const VALUE_WIDTH = 52;
const BAR_HEIGHT = 14;

const DurationRow = styled(Stack)({
  alignItems: 'center',
});

// 名前と値は等幅で見せる。等幅の13pxに当たるvariantが無いので、大きさをここで決める
const DurationName = styled(Typography)({
  width: NAME_WIDTH,
  flex: 'none',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const DurationValue = styled(Typography)({
  width: VALUE_WIDTH,
  flex: 'none',
  textAlign: 'right',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

// 棒が伸びられる幅。名前と値の間の残りをすべて使う
const BarTrack = styled('div')({
  flex: 1,
  minWidth: 0,
});

// 棒の長さは行ごとに違うので、CSS変数で受け取る
const DurationBar = styled('div')(({ theme }) => ({
  height: BAR_HEIGHT,
  width: 'var(--length)',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  // shape.borderRadiusは数か文字。数なら掛け、文字ならcalcにする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

export default function Durations() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 560 }}>
      {NAMES.map((name) => {
        const ms = plain.transitions.duration[name];
        return (
          <DurationRow key={name} direction="row" spacing={1.5}>
            <DurationName component="code">{name}</DurationName>
            {/* 棒の長さを時間に比例させる */}
            <BarTrack>
              <DurationBar style={{ '--length': `${(ms / LONGEST) * 100}%` } as CSSProperties} />
            </BarTrack>
            <DurationValue component="code">{ms}ms</DurationValue>
          </DurationRow>
        );
      })}
    </Stack>
  );
}
```
:::

### `transitions.duration.shortest`

既定値は`150`です。小さな部品の状態の変化に使われます。IconButton、ListItem、ListItemButtonの地の色、Switchのつまみ、Radioの丸、Sliderのつまみ、Ratingの星、Accordionの開いたときの外側の余白、AccordionSummaryの高さ・地の色・開閉のアイコンの回転、StepIcon、StepLabel、MobileStepperの点などです。Tooltipでは、動きの長さではなく、閉じたあとの内部の待ち時間として使われます。

### `transitions.duration.shorter`

既定値は`200`です。キーボードでフォーカスしたときに点滅するリップル（`focusRipple`）が現れるときの長さ（点滅の1周は2500msで固定）、Tooltipの吹き出しが出入りする長さ、InputLabelの動き（既定のテーマの浮き上がるラベルの位置と大きさの変化と、色の変化）、InputBaseのプレースホルダーの表示の変化、InputとFilledInputの下線と地の色の変化、TableSortLabelの矢印、SpeedDialActionなどに使われます。

### `transitions.duration.short`

既定値は`250`です。ButtonとFabの地の色・影・枠の色の変化、CardActionArea、BottomNavigationAction、PaginationItem、SpeedDialIconに使われます。

### `transitions.duration.standard`

既定値は`300`です。ソースのコメントでは、いちばん基本の長さとされています。`create()`で`duration`を渡さなかったときは、この長さになります。Tabsの下線が動くときにも使われます。

Collapseの`timeout`の既定値も300msですが、これはテーマではなく`createTransitions`のモジュールの定数から読んでいます。テーマの`duration.standard`を変えても、Collapseの既定の長さは変わりません。

### `transitions.duration.complex`

既定値は`375`です。ソースのコメントでは、複雑なアニメーションに使う長さとされています。v9.6.0の部品のソースでは使われていません。

### `transitions.duration.enteringScreen`

既定値は`225`です。画面に入ってくるものの長さです。Fade、Slide、Zoomの入るときの既定の長さで、これらを使うDialog、Drawer、SwipeableDrawer、SpeedDialの表示も、この長さになります。SnackbarはGrowにこの長さを渡し、Badgeは自分の`transition`にこの長さを書いています。

### `transitions.duration.leavingScreen`

既定値は`195`です。画面から出ていくものの長さです。`enteringScreen`と同じ部品の、出ていくときの既定の長さです。

## `transitions.create`

`create(props, options)`は、CSSの`transition`の値の文字を作る関数です。

- `props`：動かすCSSのプロパティの名前。文字1つか、文字の配列。既定は`['all']`
- `options.duration`：長さ。数はミリ秒として扱い、整数に丸めて`ms`を付ける。文字はそのまま使う。既定は`duration.standard`
- `options.easing`：イージング。既定は`easing.easeInOut`
- `options.delay`：遅れ。数か文字。既定は`0`

| 呼び方 | 戻り値 |
| --- | --- |
| `create()` | `'all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'` |
| `create(['color', 'background-color'], { duration: 150, delay: 100 })` | `'color 150ms cubic-bezier(0.4, 0, 0.2, 1) 100ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 100ms'` |
| `create('opacity', { duration: '1s', easing: theme.transitions.easing.sharp })` | `'opacity 1s cubic-bezier(0.4, 0, 0.6, 1) 0ms'` |

開発用のビルドでは、`options`に知らないキーを渡すと`MUI: Unrecognized argument(s)`という誤りが出ます。

自分で書くスタイルの動きも、`create()`を使うと部品の動きとそろいます。

```ts
import { styled } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  transition: theme.transitions.create(['background-color', 'transform'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    backgroundColor: (theme.vars || theme).palette.action.hover,
  },
}));
```

`createTheme()`の`transitions.create`に関数を渡すと、`create`をその関数に置き換えられます。`create()`を使う部品の動きがすべて変わります。

## `transitions.getAutoHeightDuration`

`getAutoHeightDuration(height)`は、要素の高さ（px）から、動きの長さ（ミリ秒）を計算する関数です。高いものほど長くなりますが、増え方は高さに比例しません。上限は3000msです。高さが`0`のときは`0`を返します。

| 高さ | 戻り値 |
| --- | --- |
| 36 | `192` |
| 100 | `239` |
| 200 | `281` |
| 500 | `357` |
| 1000 | `440` |
| 5000 | `833` |

`timeout="auto"`を渡したCollapseとGrowが、この関数で長さを決めます。Accordionの開閉（Collapseに`timeout="auto"`を渡している）と、PopoverとMenuの開閉（Growの`timeout`の既定が`'auto'`）がこれに当たります。Collapseは、横に開くときも、幅をこの関数に渡します。

`createTheme()`の`transitions.getAutoHeightDuration`に関数を渡すと、置き換えられます。

## `motion.reducedMotion`

部品の動きを減らすかどうかを決める値です。v9.1.0で足されました。既定値は`'never'`です。

| 値 | 挙動 |
| --- | --- |
| `'never'` | 動きを減らさない |
| `'system'` | OSの設定で動きを減らすように求められているとき（`prefers-reduced-motion: reduce`）だけ減らす |
| `'always'` | いつも減らす |

動きを減らすとき、部品は次のように変わります。

- Fade、Grow、Slide、Zoom、Collapseは、長さと遅れを0にして、すぐに表示と非表示を切り替える。DialogやMenuのように、これらを使う部品も同じ
- Tabsの下線は動かずに移る
- ButtonBaseのリップルのアニメーションが止まる
- Skeletonの`pulse`と`wave`のアニメーション、LinearProgressとCircularProgressの`indeterminate`のアニメーションが止まる
- `getTransitionStyles`で`transition`を書いている部品（Button、Paper、Switch、Sliderなど）は、`transition: none`になる

`'system'`のとき、CSSで書く部品の動きは`@media (prefers-reduced-motion: reduce)`の中に`transition: none`などを書いて止めます。Fadeなどのように時間をJavaScriptで決める部品は、`window.matchMedia()`でOSの設定を読みます。サーバーで描くときは、OSの設定が分からないので、動きを減らした状態で描きます。

Fade、Grow、Slide、Zoom、Collapseに`disablePrefersReducedMotion`を付けると、その部品だけ`motion.reducedMotion`を無視して、通常の長さで動きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  motion: {
    reducedMotion: 'system',
  },
});
```

`theme.transitions.create()`で自分で書いた動きは、`motion.reducedMotion`では止まりません。同じ値を読んで、自分で止めます。

```ts
import { styled } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  transition: theme.transitions.create('background-color'),
  ...(theme.motion.reducedMotion === 'always' && {
    transition: 'none',
  }),
  ...(theme.motion.reducedMotion === 'system' && {
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  }),
}));
```

`createTheme()`の`transitions`の下に`reducedMotion`を書いても、使われません。`transitions`を作るときに消されます。

## 変え方

`easing`と`duration`は、変えたいキーだけを渡します。渡さなかったキーは既定値のままです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  transitions: {
    duration: {
      shortest: 100,
      enteringScreen: 300,
    },
    easing: {
      sharp: 'cubic-bezier(0.2, 0, 0, 1)',
    },
  },
});

theme.transitions.duration.shortest; // 100
theme.transitions.duration.short; // 250
```

部品は`theme.transitions.duration`と`theme.transitions.easing`の値を読むので、ここを変えると、上の各キーの節に挙げた部品の動きが変わります。`transitions`のキーはCSSテーマ変数にはなりません。`cssVariables: true`にしても、`theme.vars.transitions`はありません。

## 型

```ts
interface Easing {
  easeInOut: string;
  easeOut: string;
  easeIn: string;
  sharp: string;
}

interface Duration {
  shortest: number;
  shorter: number;
  short: number;
  standard: number;
  complex: number;
  enteringScreen: number;
  leavingScreen: number;
}

interface Transitions {
  easing: Easing;
  duration: Duration;
  create: (
    props?: string | string[],
    options?: Partial<{ duration: number | string; easing: string; delay: number | string }>,
  ) => string;
  getAutoHeightDuration: (height: number) => number;
}

interface TransitionsOptions {
  easing?: Partial<Easing> | undefined;
  duration?: Partial<Duration> | undefined;
  create?: Transitions['create'] | undefined;
  getAutoHeightDuration?: ((height: number) => number) | undefined;
}

type ReducedMotionMode = 'never' | 'system' | 'always';

interface Motion {
  reducedMotion: ReducedMotionMode;
}

interface MotionOptions {
  reducedMotion?: ReducedMotionMode | undefined;
}
```

`TransitionsOptions`の`create`は、実際の宣言では、`props`を省略できる関数と省略できない関数のどちらも受け付ける形で書かれています。
