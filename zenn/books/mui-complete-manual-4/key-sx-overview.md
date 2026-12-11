---
title: "テーマのキー：unstable_sxConfigの仕組み"
---

`theme.unstable_sxConfig`は、`sx`のpropに書いたキーを、どのCSSのプロパティにし、テーマのどの値で読み替えるかを決める表です。`p: 2`が`padding: 16px`になり、`bgcolor: 'primary.main'`が`background-color: #1976d2`になるのは、この表に`p`と`bgcolor`の項目があるためです。この章では、表の項目の形と、`sx`が表を使う順番、独自の省略形の足し方を説明します。個々のキーは、下の「キーごとの章」に挙げた4つの章で説明します。値はMaterial UI v9.6.0のものです。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## どこで使われる表か

`sx`のpropを処理する関数（`@mui/system`の`styleFunctionSx`）が、`theme.unstable_sxConfig`を読みます。テーマにこのキーが無いときは、`@mui/system`の`unstable_defaultSxConfig`（既定の表）を使います。次の場所の`sx`が、この表を通ります。

- Material UIの部品と`Box`の`sx`のprop
- `styled()`で作った部品の`sx`のprop
- `theme.unstable_sx({ … })`の呼び出し。`styleOverrides`の中で`sx`と同じ書き方をするときに使います

v9では、`Box`、`Stack`、`Typography`、`Grid`、`Link`、`DialogContentText`から、`<Box mt={2} />`のように`sx`のキーをpropとして直接書く「System props」が削除されました。v9.6.0でも、表のキーをpropから`sx`に移す関数（`@mui/system`の`extendSxProp`）は表を読む形で残っていますが、Material UIの部品はこの関数を呼んでいません。表のキーは`sx`の中に書きます。

```tsx
// v9ではsxの中に書く
<Box sx={{ mt: 2, color: 'text.secondary' }} />
```

## 項目の形

表は、キーの名前から次の形のオブジェクトへの対応です。4つの値は、どれも書かなくてよいものです。

```ts
interface SxConfigRecord {
  cssProperty?: keyof React.CSSProperties | false | undefined;
  themeKey?: string | undefined;
  transform?: TransformFunction | undefined;
  style?: SimpleStyleFunction<any> | undefined;
}
```

### `themeKey`

テーマの中で、値を探す場所です。`'palette'`や`'shape.borderRadius'`のように、`.`で区切ってたどります。CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）では、`theme.vars`の中を先にたどるので、見つかった値が`var(--mui-…)`の変数になります。

`themeKey`の先の値（以下「テーマの値」）の形で、`sx`に書いた値の読み方が変わります。

- テーマの値が関数のときは、`sx`の値を渡して呼んだ結果になります
- 配列のときは、`sx`の値を番号として読みます（`shadows`）。配列に無い番号は、書いた値のままです
- オブジェクトのときは、`sx`の値が文字なら、それを`.`で区切ってたどります（`palette`、`zIndex`、`typography`）。見つからなければ、書いた値のままです
- `sx`の値が数で、テーマの値が関数でも配列でもないときは、書いた値のままです（`zIndex: 5`）

`themeKey`が`typography`の項目だけは、値が`'inherit'`のときにテーマを探しません。

### `cssProperty`

出すCSSのプロパティの名前です。書かなければ、キーの名前がそのままプロパティの名前になります。`bgcolor`は`cssProperty: 'backgroundColor'`なので`background-color`になります。

`false`にすると、キーの名前をプロパティにせず、読んだ値（オブジェクト）の中身をそのままスタイルに混ぜます。`typography: 'h6'`が5つのプロパティになり、`displayPrint`が`@media print`の中に`display`を出すのは、この値が`false`のためです。

### `transform`

テーマの値を探した後に呼ばれる関数です。`(テーマの値か書いた値, 書いた値, テーマの値の全体)`の3つを受け取り、CSSの値（または`cssProperty: false`のときはスタイルのオブジェクト）を返します。既定の表では、次の4つが使われています。

| 関数 | 使う項目 | すること |
| --- | --- | --- |
| `borderTransform` | `border`、`borderTop`など4辺、`outline` | 数を「数`px solid`」にする |
| `paletteTransform` | `color`、`bgcolor`、`backgroundColor` | 書いた値が`'grey'`のときだけ、`palette.grey`ではなく`grey`を返す |
| `sizingTransform` | `width`、`height`、`minWidth`、`maxHeight`、`minHeight` | 0より大きく1以下の数を割合にする |
| 無名の関数 | `displayPrint` | `{ '@media print': { display: 値 } }`を返す |

### `style`

項目の処理をすべて任せる関数です。`style`があると、`themeKey`・`cssProperty`・`transform`は使われず、`{ [キー]: 書いた値, theme }`を渡して呼んだ結果がスタイルに混ざります。画面の幅ごとの値の扱いも、関数の中で行います。既定の表では、余白のキー（`theme.spacing`を読む）、`gap`・`rowGap`・`columnGap`、`borderRadius`（`shape.borderRadius`の倍にする）、`maxWidth`（`breakpoints.values`の名前を読む）が`style`を持ちます。

## `sx`が表を使う順番

`sx`のオブジェクトのキーを1つずつ、次の順で処理します。値が関数なら、先にテーマを渡して呼びます。値が`null`か`undefined`のキーは飛ばします。

1. キーが表に無く、値が文字か数なら、そのままCSSにします（`borderWidth: 2`は`border-width: 2px`）
2. キーが表に無く、値がオブジェクトなら、`xs`・`sm`などの`breakpoints`のキーを持つものは画面の幅ごとの値として、それ以外は`'&:hover'`のような入れ子のセレクターとして扱います
3. キーが表にあり、項目に`style`があれば、`style`を呼びます
4. キーが表にあれば、値が`{ xs: …, md: … }`のオブジェクトか配列のときは画面の幅ごとに分けたうえで、`themeKey`でテーマの値を探し、`transform`を通し、`cssProperty`の名前で出します

表にあっても項目が空（`{}`）のキーは、4の処理を通りますが、`themeKey`も`transform`も無いので、書いた値がそのままCSSになります。

次の見本は、表で読み替えるキー（`ml`、`bgcolor`）と、項目が空のキー（`left`）、表に無いキー（`background`）を並べたものです。`left: 2`は`2px`で、`background: 'primary.main'`は無効なCSSになり色が付きません。

```html-embed
<div class="mui-demo"><div class="x0"><div><div class="x1">sx: ml: 2  →  margin-left: 16px (theme.spacing)</div><div class="x2"><div class="x3">Review PR</div></div></div><div><div class="x1">sx: position: 'relative', left: 2  →  left: 2px (written as is)</div><div class="x2"><div class="x4">Review PR</div></div></div><div><div class="x1">sx: bgcolor: 'primary.main'  →  background-color: palette.primary.main</div><div class="x2"><div class="x5">Review PR</div></div></div><div><div class="x1">sx: background: 'primary.main'  →  background: primary.main (invalid CSS)</div><div class="x2"><div class="x6">Review PR</div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0,0,0,0.04);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255,255,255,0.08);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;overflow-wrap:anywhere}.x2{border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-action-hover);max-width:320px}.x3,.x4,.x5,.x6{width:200px;padding:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x3{margin-left:calc(2 * var(--mui-spacing))}.x4{position:relative;left:2px}.x5{background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.x6{background:primary.main}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

:::details InTableOrNot.tsx（コード、61行）
```tsx:InTableOrNot.tsx
// このデモはsxのキーの読み替えの説明なので、内側の箱に足す指定だけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const FRAME_MAX_WIDTH = 320;
const SAMPLE_WIDTH = 200;

const ResultCode = styled(Typography)({
  fontFamily: 'monospace',
  overflowWrap: 'anywhere',
}) as typeof Typography;

// 内側の箱がどれだけ動いたかが分かるように、外側に枠と地の色を付ける
const Frame = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
  maxWidth: FRAME_MAX_WIDTH,
}));

// 試すキーを足す前の箱。足すキーはsxで書く
const TaskSample = styled('div')(({ theme }) => ({
  width: SAMPLE_WIDTH,
  padding: theme.spacing(1),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.text.secondary,
  ...theme.typography.body2,
}));

function Example({ sxCode, result, children }: { sxCode: string; result: string; children: ReactNode }) {
  return (
    <div>
      <ResultCode variant="caption" component="div">
        {`sx: ${sxCode}  →  ${result}`}
      </ResultCode>
      <Frame>{children}</Frame>
    </div>
  );
}

// 表で読み替えるキーと、表に中身が無い・表に無いキーを並べる
export default function InTableOrNot() {
  return (
    <Stack spacing={2}>
      <Example sxCode="ml: 2" result="margin-left: 16px (theme.spacing)">
        <TaskSample sx={{ ml: 2 }}>Review PR</TaskSample>
      </Example>
      <Example sxCode="position: 'relative', left: 2" result="left: 2px (written as is)">
        <TaskSample sx={{ position: 'relative', left: 2 }}>Review PR</TaskSample>
      </Example>
      <Example sxCode="bgcolor: 'primary.main'" result="background-color: palette.primary.main">
        <TaskSample sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>Review PR</TaskSample>
      </Example>
      <Example sxCode="background: 'primary.main'" result="background: primary.main (invalid CSS)">
        <TaskSample sx={{ background: 'primary.main' }}>Review PR</TaskSample>
      </Example>
    </Stack>
  );
}
```
:::

## キーごとの章

v9.6.0の既定の表には111個の項目があり、そのうち74個が設定を持ち、37個は空です。設定を持つ項目は、次の4つの章で1つずつ説明します。

- 「テーマのキー：sxの余白（m・p・gap）」: `m`・`p`で始まる省略形、`margin`・`padding`で始まる名前、`gap`・`rowGap`・`columnGap`。`theme.spacing`を読みます
- 「テーマのキー：sxの色と枠」: `color`・`bgcolor`・`backgroundColor`、`border`で始まるキー、`outline`・`outlineColor`、`borderRadius`、`boxShadow`。`palette`、`shape.borderRadius`、`shadows`を読みます
- 「テーマのキー：sxの大きさと表示」: `width`・`height`とその`min`・`max`、`displayPrint`、`zIndex`。`breakpoints.values`と`zIndex`を読みます
- 「テーマのキー：sxの文字」: `typography`・`font`・`fontFamily`・`fontSize`・`fontStyle`・`fontWeight`。`typography`と`font`を読みます

空の項目は次の37個です。テーマの値を読まないので、CSSを直接書いたのと同じ結果になります。

- 表示: `display`、`overflow`、`textOverflow`、`visibility`、`whiteSpace`
- flexbox: `flexBasis`、`flexDirection`、`flexWrap`、`justifyContent`、`alignItems`、`alignContent`、`order`、`flex`、`flexGrow`、`flexShrink`、`alignSelf`、`justifyItems`、`justifySelf`
- グリッド: `gridColumn`、`gridRow`、`gridAutoFlow`、`gridAutoColumns`、`gridAutoRows`、`gridTemplateColumns`、`gridTemplateRows`、`gridTemplateAreas`、`gridArea`
- 位置: `position`、`top`、`right`、`bottom`、`left`
- 大きさ: `boxSizing`
- 文字: `letterSpacing`、`textTransform`、`lineHeight`、`textAlign`

このほかのCSSのプロパティ（`background`、`borderWidth`、`inset`、`transform`、`transition`など）は表に無く、これも書いた値がそのままCSSになります。

## 独自の省略形を足す

`createTheme()`の`unstable_sxConfig`に項目を書くと、表に足せます。`createTheme()`は既定の表に、渡した項目を上書きで混ぜます（`{ ...既定の表, ...渡した表 }`）。

次の例は、`palette`の色の名前1つで、地の色と文字の色を決める`tone`を足します。`themeKey: 'palette'`で`'success'`を`theme.palette.success`のオブジェクトに読み替え、`cssProperty: false`で`transform`が返した2つのプロパティを混ぜます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  unstable_sxConfig: {
    tone: {
      themeKey: 'palette',
      cssProperty: false,
      transform: (value) => {
        // paletteに無い名前ではvalueが文字のままになる
        if (typeof value !== 'object' || value === null) return {};
        const color = value as { main: string; contrastText: string };
        return { backgroundColor: color.main, color: color.contrastText };
      },
    },
  },
});
```

`sx={{ tone: 'warning' }}`は`background-color: #ed6c02; color: #fff`になります。表の項目なので、`tone: { xs: 'info', md: 'error' }`のように画面の幅ごとにも書けます。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="x2">Write report</p><div class="x3">Done</div><span class="x4">tone: 'success'</span></div><div class="x1"><p class="x2">Review PR</p><div class="x5">Waiting</div><span class="x4">tone: 'warning'</span></div><div class="x1"><p class="x2">Fix login bug</p><div class="x6">Blocked</div><span class="x4">tone: 'error'</span></div><div class="x1"><p class="x2">Plan sprint</p><div class="x7">Next</div><span class="x4">tone: 'info'</span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x1{flex-direction:row;gap:16px;flex-wrap:wrap;align-items:center}.x2,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;width:120px}.x4{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x3,.x5,.x6,.x7{padding-left:8px;padding-right:8px;border-radius:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x3{background-color:#2e7d32;color:#fff}.x5{background-color:#ed6c02;color:#fff}.x6{background-color:#d32f2f;color:#fff}.x7{background-color:#0288d1;color:#fff}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:8px}</style>
```

:::details CustomShorthand.tsx（コード、83行）
```tsx:CustomShorthand.tsx
// このデモはsxに足した省略形toneの説明なので、toneだけはsxで書いている
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// paletteの色の名前1つで、地の色と文字の色を決める省略形toneを足す
const theme = createTheme({
  unstable_sxConfig: {
    tone: {
      themeKey: 'palette',
      cssProperty: false,
      transform: (value) => {
        // paletteに無い名前ではvalueが文字のままになるので、何も出さない
        if (typeof value !== 'object' || value === null) return {};
        const color = value as { main: string; contrastText: string };
        return { backgroundColor: color.main, color: color.contrastText };
      },
    },
  },
});

const TITLE_WIDTH = 120;

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

const TaskRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

const TaskTitle = styled(Typography)({
  width: TITLE_WIDTH,
});

// 状態のラベルの形。地の色と文字の色は、sxのtoneで決める
const StatusBadge = styled('div')(({ theme }) => ({
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  ...theme.typography.body2,
}));

const ToneCode = styled(Typography)({
  fontFamily: 'monospace',
});

function TaskLine({ title, code, children }: { title: string; code: string; children: ReactNode }) {
  return (
    <TaskRow direction="row" spacing={2} useFlexGap>
      <TaskTitle variant="body2">{title}</TaskTitle>
      {children}
      <ToneCode variant="caption">{code}</ToneCode>
    </TaskRow>
  );
}

export default function CustomShorthand() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={1}>
        <TaskLine title="Write report" code="tone: 'success'">
          <StatusBadge sx={{ tone: 'success' }}>Done</StatusBadge>
        </TaskLine>
        <TaskLine title="Review PR" code="tone: 'warning'">
          <StatusBadge sx={{ tone: 'warning' }}>Waiting</StatusBadge>
        </TaskLine>
        <TaskLine title="Fix login bug" code="tone: 'error'">
          <StatusBadge sx={{ tone: 'error' }}>Blocked</StatusBadge>
        </TaskLine>
        <TaskLine title="Plan sprint" code="tone: 'info'">
          <StatusBadge sx={{ tone: 'info' }}>Next</StatusBadge>
        </TaskLine>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

既定の表にあるキーの名前で項目を書くと、既定の項目は丸ごと入れ替わり、中身は混ざりません。たとえば`borderRadius: { themeKey: 'shape.borderRadius' }`と書くと、`style`が無くなるので、`borderRadius: 2`は`shape.borderRadius`の倍ではなく`2px`になります。

入れ替わることを使って、読み替えをやめることもできます。次の例では`width`の項目を空にするので、`width: 1`が`100%`ではなく`1px`になります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  unstable_sxConfig: {
    // 0〜1を割合にするsizingTransformを外す
    width: {},
  },
});
```

既定の項目の一部だけを変えるときは、`@mui/system`の`unstable_defaultSxConfig`から項目を写して（`{ ...unstable_defaultSxConfig.width, … }`）、変えたい値だけを書きます。

## TypeScriptの宣言

`createTheme()`に渡す`unstable_sxConfig`の型は`SxConfig`（`Record<string, SxConfigRecord>`）で、どのキーの名前でも書けます。

`sx`の型（`SxProps`）は、入れ子のセレクターとCSS変数を書けるように、どの名前のキーにも文字、数、オブジェクトを受け取ります。そのため、宣言を足さなくても`sx={{ tone: 'warning' }}`は型の検査を通ります。ただし、入力の補完には出ません。

補完に出すには、`@mui/system`の`AliasesCSSProperties`に宣言を足します。

```ts
declare module '@mui/system' {
  interface AliasesCSSProperties {
    tone?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success' | undefined;
  }
}
```

この宣言で、`SystemCssProperties`に`tone`が加わります。ただし`sx`は上のとおりどの名前のキーにも文字を受け取るので、`tone: 'blue'`のように宣言に無い値を書いても、`sx`の中では型の誤りになりません。
