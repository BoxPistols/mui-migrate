---
title: Next.jsで使う
---

## 何を扱うか

Material UIをNext.jsのApp Routerで使う手順を、公式の「Next.js integration」に沿って説明します。入れるパッケージ、`AppRouterCacheProvider`を置く場所、テーマのファイルと`'use client'`、フォントの指定、URLを読む部品と`Suspense`の関係を順に扱います。Pages Routerは要点だけを書きます。

## サーバーで描画するときに起きること

公式の「Server rendering」は、サーバーで描画するときにページが必要とするCSSもいっしょに渡すよう求めています。CSSを渡さないと、ブラウザはまずHTMLだけを描き、クライアントでCSSが差し込まれてから見た目が整います。このあいだ、見た目が崩れた画面が一瞬出ます（FOUC）。

Expressなどで自分で組むときは、リクエストごとにEmotionのキャッシュを作り、描画中に使われたCSSを取り出してHTMLに埋め込みます。Next.jsでは、この取り出しを`@mui/material-nextjs`の部品が受け持ちます。

## App Routerに入れる

`@mui/material`と`next`が入っている状態で、次の2つを足します。

```bash
npm install @mui/material-nextjs @emotion/cache
```

`app/layout.tsx`で、`<body>`の中身をすべて`AppRouterCacheProvider`で包みます。この部品は、Next.jsがHTMLを少しずつ送るあいだにMUIが作ったCSSを集め、`<head>`に入れます。使わなくても動きますが、公式は、CSSが`<body>`の中に出ないよう使うことを勧めています。

importの`v15-appRouter`は公式の例の書き方で、使っているNext.jsのバージョンに合わせて`v1X-appRouter`の数字を替えます。

テーマは`'use client'`を先頭に書いた別のファイルに置き、`layout.tsx`から読み込んで`ThemeProvider`に渡します。

```tsx
// src/theme.ts
'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
});

export default theme;
```

```tsx
// src/app/layout.tsx
import type { ReactNode } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import { Roboto } from 'next/font/google';
import theme from '../theme';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>{children}</ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
```

`cssVariables: true`はCSS変数のテーマを使うときの指定です。ダークとライトの切り替えと、最初の表示でダークがちらつくのを防ぐ`InitColorSchemeScript`は、[ダークモードとCSS変数のテーマ](dark-mode-css-variables.md)で扱います。App Routerでは、`InitColorSchemeScript`をこの`layout.tsx`の`<body>`の最初の子に置きます。

`AppRouterCacheProvider`の`options`には、Emotionのキャッシュの設定を渡せます。たとえば`options={{ key: 'css' }}`でCSSのクラス名の接頭辞を変えられます（既定は`mui`）。

## フォントの指定

Robotoを使うときは、`next/font/google`で読み込み、その`className`を`<html>`に付けます。テーマの`fontFamily`は既定のままにします。上の`layout.tsx`がこの形です。

公式は、テーマの`typography.fontFamily`を`var(--font-roboto)`にしないよう書いています。MUIは、`fontFamily`が既定のフォントの指定と完全に一致するときだけ、Roboto向けの字間を当てます。CSS変数にするとこの判定から外れ、すべての文字の種類で字間の指定が消えます。

Roboto以外のフォントを使うときは、`next/font/google`の`variable`でCSS変数として読み込み、`<html>`に`className={inter.variable}`を付け、テーマの`typography.fontFamily`に`'var(--font-inter)'`を書きます。

## サーバーの部品とクライアントの部品

{{demo tour-nextjs/AppRouterFiles}}

公式のページに書かれているのは次の3点です。

- テーマを作るファイルには`'use client'`を書きます
- Next.js v16で、Next.jsの`Link`をMUIの部品の`component`に渡すと「Functions cannot be passed directly to Client Components」というエラーになることがあります。`'use client'`を書いたファイルで`next/link`を読み込んでそのまま書き出し、それを使います
- `next/navigation`の`useSearchParams()`のようにURLを読むフックを使う部品は、`<Suspense>`で包みます。`page.tsx`はできるだけサーバーの部品のままにし、`useSearchParams`を呼ぶ部品だけを包みます

```tsx
// src/components/Link.tsx
'use client';
import Link from 'next/link';

export default Link;
```

`Button`などに渡す書き方と、ほかのルーティングのライブラリとの組み合わせは、[部品を組み合わせる](composition.md)で扱います。

`Suspense`の`fallback`には、読み込んだあとの部品と同じくらいの大きさのものを置きます。公式は`fallback={null}`を避けるよう書いています。サーバーが送る最初のHTMLにその部分が入らず、クライアントで描かれたときに配置がずれるためです。

```tsx
// src/app/tasks/page.tsx
import { Suspense } from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import TaskToolbar from './TaskToolbar';

function TaskToolbarFallback() {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center', minHeight: 56 }}>
      <Skeleton variant="rounded" width={200} height={40} />
      <Skeleton variant="rounded" width={120} height={40} />
    </Stack>
  );
}

export default function TasksPage() {
  return (
    <Suspense fallback={<TaskToolbarFallback />}>
      <TaskToolbar />
    </Suspense>
  );
}
```

`TaskToolbar`は`'use client'`を書いたファイルで、`useSearchParams()`で絞り込みの条件を読み、`TextField`や`Tabs`を描く部品です。

## Pages Routerに入れる

Pages Routerでは`@emotion/server`も足します。

```bash
npm install @mui/material-nextjs @emotion/cache @emotion/server
```

- `pages/_document.tsx`で、`documentGetInitialProps`を`getInitialProps`に使い、`DocumentHeadTags`を`<Head>`の中に置きます。TypeScriptでは、propsの型に`DocumentHeadTagsProps`を足します
- `pages/_app.tsx`で、`AppCacheProvider`をいちばん外側に置きます
- importは`@mui/material-nextjs/v15-pagesRouter`の形で、数字はNext.jsのバージョンに合わせます
- フォントは、`pages/_app.tsx`で`<Component>`を包む要素に`className`を付けます

## つまずきやすい点

- `typography.fontFamily`を`var(--font-roboto)`にすると、エラーは出ず、字間だけが変わります。Robotoのときは`<html>`の`className`で指定します
- Next.js v16で`<Button component={Link}>`と書いてエラーになるときは、`next/link`をそのまま使っています。`'use client'`のファイルを通した`Link`に替えます
- `useSearchParams`を使う部品を`Suspense`で包まないと、ビルドが失敗したり、実行時にSuspenseの境界が無いという表示が出たりします。どちらになるかはNext.jsのバージョンと、静的に描くかどうかで変わります
- MUIのほかにCSS ModulesやTailwind CSSを使うときは、`AppRouterCacheProvider`の`options`に`enableCssLayer: true`を渡します。MUIのCSSが`@layer mui`に入り、層を持たないほかのCSSのほうが優先されます

## 確かめ方

- 本番のビルドを動かし、ページを読み込み直したときに、見た目の崩れた画面が一瞬出ないかを見ます
- ブラウザの開発者ツールで、MUIのCSSの`<style>`要素が`<head>`に入っているかを見ます
- ブラウザの開発者ツールで通信を遅くして、`Suspense`の`fallback`から本来の部品に替わるときに配置がずれないかを見ます

## MUI公式のページ

- [Next.js integration](https://mui.com/material-ui/integrations/nextjs/)
- [Server rendering](https://mui.com/material-ui/guides/server-rendering/)
- [Routing libraries](https://mui.com/material-ui/integrations/routing/)
- [InitColorSchemeScript](https://mui.com/material-ui/react-init-color-scheme-script/)
