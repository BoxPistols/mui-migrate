---
title: "チュートリアル：sxに書いた値を、styledとテーマに移す"
---

この章は、手を動かして進めるチュートリアルです。`sx`に色や大きさを直接書いた部品を1つ用意し、3つの手順で、役目で名前を付けた`styled`の部品とテーマの値に移します。終えると、どの書き方をどこへ移すのかを、自分の手で1回通した状態になります。

「MUIリセット：新しいプロジェクトで通してやってみる」の章で作ったプロジェクトの続きとして書いています。その章を飛ばしても、Material UIを入れたReactとTypeScriptのプロジェクトがあれば進められます。所要時間の目安は15分です。

この章の手順は、2026年12月に、Vite 8.4、React 19.3、TypeScript 7.0、Material UI 9.6.0のプロジェクトで実行し、手順ごとに型の検査とビルドが通ることと、本文に書いた色と大きさを確かめています。

## 直す前と直した後

次の見本は、直す前（左）と直した後（右）を、ライト（上）とダーク（下）で並べたものです。ライトではほとんど同じに見えます。違いが出るのはダークです。直す前は、枠線が明るいまま残り、Chipの文字の色が暗い地の上で読みにくくなっています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><p class="x2">Before: values written in sx (light)</p><div class="x3"><p class="x4">Notes</p><div class="x5"><p class="x6">Ask for the budget numbers</p><div class="x7"><span class="x8">Urgent</span></div></div><div class="x5"><p class="x6">Share the meeting notes</p><div class="x9"><span class="x8">Normal</span></div></div></div></div><div><p class="x2">After: styled and theme values (light)</p><section class="xa"><h2 class="xb">Notes</h2><div class="xc"><p class="xd">Ask for the budget numbers</p><div class="xe"><span class="x8">Urgent</span></div></div><div class="xc"><p class="xd">Share the meeting notes</p><div class="xf"><span class="x8">Normal</span></div></div></section></div></div><div class="xg"><div><p class="xh">Before: values written in sx (dark)</p><div class="x3"><p class="x4">Notes</p><div class="x5"><p class="x6">Ask for the budget numbers</p><div class="xi"><span class="x8">Urgent</span></div></div><div class="x5"><p class="x6">Share the meeting notes</p><div class="xj"><span class="x8">Normal</span></div></div></div></div><div><p class="xh">After: styled and theme values (dark)</p><section class="xk"><h2 class="xb">Notes</h2><div class="xl"><p class="xd">Ask for the budget numbers</p><div class="xm"><span class="x8">Urgent</span></div></div><div class="xl"><p class="xd">Share the meeting notes</p><div class="xn"><span class="x8">Normal</span></div></div></section></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1,.xg{display:grid}.x0{gap:var(--mui-spacing);width:100%}.x1,.xg{grid-template-columns:1fr 1fr;gap:16px;padding:12px}.x1{color:rgba(0,0,0,0.87);background-color:#fff}.xg{color:#fff;background-color:#121212}.x2,.xh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;margin:0}.x2{color:rgba(0,0,0,0.6)}.xh{color:rgba(255,255,255,0.7)}.x3,.xa,.xk{padding:16px}.x3{border:1px solid #e0e0e0;border-radius:4px}.xa{border:1px solid rgba(0,0,0,0.12);border-radius:4px}.xk{border:1px solid rgba(255,255,255,0.12);border-radius:4px}.x4,.x6,.xd,.xb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x4,.x6,.xd{font-weight:400}.x4,.x6{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x4{font-size:20px;font-weight:500}.x6{flex:1;font-size:14px}.xd{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex:1}.xb{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x5,.xc,.xl{display:flex;align-items:center;gap:8px}.x5{padding-top:8px;padding-bottom:8px}.xc,.xl{padding-block:8px}.x7,.x9,.xf,.xe,.xi,.xj,.xn,.xm{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5}.x7,.x9,.xf,.xe{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x7{color:#d32f2f}.x9,.xf,.xe{color:#2e7d32}.xe{color:#d32f2f}.xi,.xj,.xn,.xm{color:#fff;background-color:rgba(255,255,255,0.16);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xi{color:#d32f2f}.xj{color:#2e7d32}.xn,.xm{color:#66bb6a}.xm{color:#f44336}.x8{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details Compare.tsx（コード、61行）
```tsx:Compare.tsx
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
```
:::

## 直す前のコードを足す

`src/Notes.tsx`を、次の内容で作ります。メモの一覧です。既存のプロジェクトでよく見る書き方として、`sx`に色と大きさを直接書いています。

```tsx:src/Notes.tsx（直す前）
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

type Note = { id: string; text: string; urgent: boolean };

const NOTES: Note[] = [
  { id: 'a', text: 'Ask for the budget numbers', urgent: true },
  { id: 'b', text: 'Share the meeting notes', urgent: false },
];

export function Notes() {
  return (
    <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: '4px' }}>
      <Typography sx={{ fontSize: 20, fontWeight: 500 }}>Notes</Typography>
      {NOTES.map((note) => (
        <Box key={note.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 1, '&:hover': { backgroundColor: '#f5f5f5' } }}>
          <Typography sx={{ flex: 1, fontSize: 14 }}>{note.text}</Typography>
          <Chip label={note.urgent ? 'Urgent' : 'Normal'} sx={{ color: note.urgent ? '#d32f2f' : '#2e7d32' }} />
        </Box>
      ))}
    </Box>
  );
}
```

`src/TaskBoard.tsx`に2行足して、表の下に出します。

```tsx
// ほかのimportの下に足す
import { Notes } from './Notes';
```

```tsx
        </TableContainer>
        <Notes />
```

## 何が起きるかを見る

ライトの画面では、問題は見えません。`src/theme.ts`の最後の1行を次のように変えて、ダークにします。

```ts
export const theme = createTheme({ ...reset, palette: { mode: 'dark' } });
```

この章から始めた人は、自分のテーマの`palette.mode`を`'dark'`にします。

メモの一覧だけ、次のようになります。

- 枠線が、明るい灰色（`#e0e0e0`）のまま残る。同じ画面の表やカードの輪郭より目立つ
- 行にポインターを乗せると、地がほぼ白（`#f5f5f5`）になる。文字はダークの白のままなので、読めなくなる
- Chipの「Normal」の文字（`#2e7d32`）が、暗いChipの地の上で読みにくい。コントラスト比は約2.3で、文字に求められる4.5に届かない

原因は3つとも同じです。`sx`に書いた`#e0e0e0`や`#f5f5f5`は、ライトの画面に合わせて選んだ値で、テーマが変わっても同じ値のままです。テーマの値を読んでいる表やカードは、ダークの色に切り替わります。

`sx`は5か所にあります。直すところと理由は、次のとおりです。

| 行 | 要素 | 書いてあること | 直すこと |
| --- | --- | --- | --- |
| 14 | Box | 枠線の色と角の丸みを直接書いている | 色と角をテーマの値にする |
| 15 | Typography | 文字の大きさと太さを直接書いている | Typographyの`variant`で指定する |
| 17 | Box | `.map()`の中。指定が5つあり、色を直接書いている | 名前の付いた`styled`の部品にし、色をテーマの値にする |
| 18 | Typography | `.map()`の中。文字の大きさを直接書いている | 名前の付いた`styled`の部品にし、`variant`で指定する |
| 19 | Chip | `.map()`の中。行のデータで色を切り替えている | propsと`variants`で切り替える |

## 手順1：ループの中のsxを、名前の付いた部品にする

`.map()`の中の2つ（17行めと18行め）を、`styled`の部品にします。値はまだ変えません。置き場所を移すだけです。

```tsx
import { styled } from '@mui/material/styles';

// メモの1行。ポインターを乗せると地の色が変わる
const NoteRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  paddingBlock: theme.spacing(1),
  '&:hover': {
    backgroundColor: '#f5f5f5',
  },
}));

// メモの文。残りの幅を取る
const NoteText = styled(Typography)({
  flex: 1,
  fontSize: 14,
});
```

```tsx
      {NOTES.map((note) => (
        <NoteRow key={note.id}>
          <NoteText>{note.text}</NoteText>
          <Chip label={note.urgent ? 'Urgent' : 'Normal'} sx={{ color: note.urgent ? '#d32f2f' : '#2e7d32' }} />
        </NoteRow>
      ))}
```

`sx`の短い書き方は、`styled`では次のように書き換えます。

- `gap: 1`は`theme.spacing(1)`（8px）。`sx`の中の数は`theme.spacing()`に渡されるが、`styled`の中の数はそのままpxになる
- `py: 1`は`paddingBlock: theme.spacing(1)`。`sx`の`py`は、上と下のpaddingの短い名前

画面は変わりません。変わるのはコードの読みやすさです。`.map()`の中が、何の行で何が入っているのかを名前で読める形になり、見た目の指定は1か所に集まります。ループの中の`sx`を部品にする理由は、「ループの中のsxは、名前の付いたstyledの部品にする」の章にあります。

## 手順2：直接書いた値を、テーマの値にする

色、角、文字の大きさを、テーマの値に置き換えます。置き換え先は次のとおりです。

| 書いてあった値 | テーマの値 | ライトの既定値 | ダークの既定値 |
| --- | --- | --- | --- |
| `#e0e0e0`（枠線） | `theme.palette.divider` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` |
| `#f5f5f5`（ポインターを乗せた行） | `theme.palette.action.hover` | `rgba(0, 0, 0, 0.04)` | `rgba(255, 255, 255, 0.08)` |
| `'4px'`（角） | `theme.shape.borderRadius` | 4 | 4 |
| `p: 2`（余白） | `theme.spacing(2)` | 16px | 16px |
| `fontSize: 20`と`fontWeight: 500` | `variant="h6"` | 1.25rem、太さ500 | 同じ |
| `fontSize: 14` | `variant="body2"` | 0.875rem | 同じ |

`divider`と`action.hover`は半透明の黒です。白い地の上では、それぞれ`#e0e0e0`と`#f5f5f5`と同じ色に見えるので、ライトの見た目は変わりません。

外側の箱と見出しは、次のようになります。

```tsx
// メモの一覧を囲む面
const NotesPanel = styled('section')(({ theme }) => ({
  padding: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
}));
```

```tsx
    <NotesPanel>
      <Typography variant="h6" component="h2">
        Notes
      </Typography>
```

手順1で作った`NoteRow`の色も置き換え、`NoteText`からは`fontSize`を外して、使う側で`variant="body2"`を渡します。

```tsx
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
```

```tsx
const NoteText = styled(Typography)({
  flex: 1,
});
```

```tsx
          <NoteText variant="body2">{note.text}</NoteText>
```

`variant`にすると、文字の大きさと一緒に、行の高さと字間もそのバリアントの値になります。見出しは`h6`の行の高さ（1.6）になるので、一覧の高さは2px増えます。`component="h2"`は、見た目を変えずにHTMLの要素を見出しにする指定です。直す前は、見出しが段落（`p`）として出ていました。

この章のテーマは、色をCSS変数で出す設定（`cssVariables: true`）にしていないので、`theme.palette.…`と書いています。CSS変数のテーマにしているプロジェクトでの書き方は、「Q&A」の章の「theme.varsとtheme.paletteは、どちらを使いますか」にあります。

## 手順3：行のデータで変わる見た目を、propsとvariantsで渡す

残りは19行めのChipです。`note.urgent`の値で色が変わるので、`styled`にそのまま移せません。部品に`urgent`というpropsを足し、`variants`で見た目を切り替えます。

```tsx
// 急ぎのメモだけ、文字の色を変えるChip
const UrgencyChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'urgent' })<{ urgent: boolean }>(({ theme }) => ({
  color: theme.palette.success.main,
  variants: [{ props: { urgent: true }, style: { color: theme.palette.error.main } }],
}));
```

```tsx
          <UrgencyChip label={note.urgent ? 'Urgent' : 'Normal'} urgent={note.urgent} />
```

- `variants`は、propsの値が`props`に書いた条件と合うときだけ、`style`を重ねる
- `shouldForwardProp`は、見た目のためだけに足した`urgent`を、元のChipとHTMLに渡さないための指定。渡すと、真偽値でない属性に`true`が渡されたという警告をReactが出す
- `#2e7d32`と`#d32f2f`は、既定のパレットの`success.main`と`error.main`のライトの値と同じ。テーマの値にすると、ダークでは`#66bb6a`と`#f44336`に切り替わる

これで`sx`は無くなりました。Boxも使わなくなったので、`Box`のimportを消します。直したあとのファイルの全体は、次のとおりです。

```tsx:src/Notes.tsx（直した後）
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type Note = { id: string; text: string; urgent: boolean };

const NOTES: Note[] = [
  { id: 'a', text: 'Ask for the budget numbers', urgent: true },
  { id: 'b', text: 'Share the meeting notes', urgent: false },
];

// メモの一覧を囲む面
const NotesPanel = styled('section')(({ theme }) => ({
  padding: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
}));

// メモの1行。ポインターを乗せると地の色が変わる
const NoteRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  paddingBlock: theme.spacing(1),
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

// メモの文。残りの幅を取る
const NoteText = styled(Typography)({
  flex: 1,
});

// 急ぎのメモだけ、文字の色を変えるChip
const UrgencyChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'urgent' })<{ urgent: boolean }>(({ theme }) => ({
  color: theme.palette.success.main,
  variants: [{ props: { urgent: true }, style: { color: theme.palette.error.main } }],
}));

export function Notes() {
  return (
    <NotesPanel>
      <Typography variant="h6" component="h2">
        Notes
      </Typography>
      {NOTES.map((note) => (
        <NoteRow key={note.id}>
          <NoteText variant="body2">{note.text}</NoteText>
          <UrgencyChip label={note.urgent ? 'Urgent' : 'Normal'} urgent={note.urgent} />
        </NoteRow>
      ))}
    </NotesPanel>
  );
}
```

## 確かめる

型の検査とビルドを実行します。

```bash
npm run build
```

画面では、ダークのまま次の3つを見ます。

- 枠線が、表やカードの輪郭と同じ薄さになっている
- 行にポインターを乗せても、文字が読める
- 「Normal」の文字が読める（コントラスト比は約2.3から約5.0になる）

「Urgent」の文字も約2.4から約3.2に上がりますが、通常の大きさの文字の基準の4.5には届きません。Chipの灰色の地の上では、`error.main`の赤は明るさが足りないためです。基準を満たしたいときは、Chipを`variant="outlined"`にして灰色の地を外します（ダークの地`#121212`の上で約5.1）。このチュートリアルは、直書きの色をテーマの値に移すところまでを扱います。

確かめたら、`src/theme.ts`の最後の1行を`createTheme(reset)`に戻します。ライトの画面が、直す前とほとんど同じ（一覧の高さが2px増えるだけ）であることも見ておきます。

## 道具を使うとき

道具`mui-migrate`は、この章で手でやったことの一部を代わりに行います。直す前の`src/Notes.tsx`に`audit`を実行すると、次の結果が出ます。「何が起きるかを見る」の表の5か所と同じ場所です。

```
sx: 5 か所（1 ファイル） HIGH 3 / MEDIUM 1 / LOW 1
直書きの色 4 / 直書きの長さ 1
```

| 優先度 | 場所 | 要素 | ループ | キー数 | 直書き |
|---|---|---|---|---|---|
| HIGH | src/Notes.tsx:17 | Box | 1 | 5 | 1 |
| HIGH | src/Notes.tsx:18 | Typography | 1 | 2 | 0 |
| HIGH | src/Notes.tsx:19 | Chip | 1 | 1 | 2 |
| MEDIUM | src/Notes.tsx:14 | Box | 0 | 3 | 2 |
| LOW | src/Notes.tsx:15 | Typography | 0 | 2 | 0 |

`convert`は、手順1に当たる書き換え（17行めと18行めを`styled`の部品にする）を行い、残りを次のように知らせます。

```
src/Notes.tsx: styledにした2か所（ドライラン。書き込むには --write）
  注意14行目 <Box>: border: '1px solid #e0e0e0' は直書きの色です（どのトークンに当てるかは人が決める）
  残した19行目 <Chip>: 変数 note を参照しています（props で受け取る形に直す必要があります）
```

道具がやるのは、機械的に決まる書き換えまでです。部品の名前は`NotesContainer`と`NotesTypography`のように機械的に付くので、役目の名前に変えます。どの色をテーマのどの値に当てるか（手順2）と、行のデータで変わる見た目をどんなpropsにするか（手順3）は、人が決めます。色の置き換え先をプロジェクトの設定に書いておくと、その色は道具が置き換えます。道具の入れ方と設定は、「mui-migrateで直す」の章にあります。
