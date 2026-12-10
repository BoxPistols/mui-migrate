---
title: "Pigment CSSへの移行（Migrating to Pigment CSS）"
original: "Migrating to Pigment CSS"
---

# Pigment CSSへの移行（Migrating to Pigment CSS）

<p class="description">このガイドでは、Pigment CSSをMaterial UIに組み込む方法を説明します。</p>

:::annot
このページの要点
- Pigment CSSはビルド時にスタイルを取り出す仕組みで、Next.jsのApp Router（webpack v5）とViteで使えます
- `@mui/material-pigment-css`と各フレームワーク用のプラグインを入れ、プラグインの設定に`createTheme`で作ったテーマを渡します
- 実行時の値に頼るスタイル（stateやownerStateのコールバック）は取り出せないため、`variants`やCSS変数とインラインのスタイルに書き換えます
- `styled`と`useTheme`の読み込み元を替え、Container・Grid・Stack・Hidden・Boxは移行用のパッケージのものに替えます
- テーマの`defaultProps`は`DefaultPropsProvider`へ、`theme.direction`は`RtlProvider`と`useRtl`へ移します
:::

:::warning
Pigment CSSは、現在、開発の初期のアルファの段階にあります。性能と安定性の改善を進めています。問題を見つけたら、[GitHubのissue](https://github.com/mui/pigment-css/issues)を作ってください。
:::

このガイドを読む前に、[Material UI v7へのアップグレード](/material-ui/migration/upgrade-to-v7/)（または[v6へのアップグレード](/material-ui/migration/upgrade-to-v6/)）を済ませておいてください。

## はじめに（Introduction）

Material UIの既定のスタイルのエンジンは[Emotion](https://emotion.sh/docs/introduction)です。Emotionでは、CSS-in-JSの形でスタイルを書けます。これは、状態やpropsによって変わる動的なスタイルに向いています。ただし、スタイルの再計算をクライアント側で行うため、再レンダーが頻繁に起こると性能が落ちます。また、コンポーネントを前もってサーバーでレンダーする新しいレンダーの方式である[React Server Components](https://react.dev/reference/rsc/server-components)にも、完全には対応していません。

Pigment CSSは、CSS-in-JSの形でスタイルを書く開発の体験はそのままに、これらの問題を解くことを目指しています。移行を進めやすくするためにEmotionと併用できますが、最終的にはPigment CSSへ完全に移行することを勧めます。

## 対応するフレームワーク（Supported frameworks）

Pigment CSSは、次のどちらかのフレームワークで使えます。

- webpack v5を使う[Next.js App Router](https://nextjs.org/docs/app)（Turbopackにはまだ対応していません）
- [Vite](https://vite.dev/)

## インストール（Installation）

まず、Pigment CSS用のMaterial UIのラッパーのパッケージを入れます。

<codeblock storageKey="package-manager">

```bash npm
npm install @mui/material-pigment-css @pigment-css/react
```

```bash pnpm
pnpm add @mui/material-pigment-css @pigment-css/react
```

```bash yarn
yarn add @mui/material-pigment-css @pigment-css/react
```

</codeblock>

次に、使っているフレームワークに合わせて、以下の手順に従います。

### Next.js

Next.jsのプラグインを開発用の依存として入れます。

<codeblock storageKey="package-manager">

```bash npm
npm install --save-dev @pigment-css/nextjs-plugin
```

```bash pnpm
pnpm add -D @pigment-css/nextjs-plugin
```

```bash yarn
yarn add -D @pigment-css/nextjs-plugin
```

</codeblock>

次に、Next.jsの設定のファイルを開き、プラグインを足します。

<codeblock>

```js next.config.mjs
import { withPigment } from '@pigment-css/nextjs-plugin';

const nextConfig = {
  // ...Your nextjs config.
};

/**
 * @type {import('@pigment-css/nextjs-plugin').PigmentOptions}
 */
const pigmentConfig = {
  transformLibraries: ['@mui/material'],
};

export default withPigment(nextConfig, pigmentConfig);
```

```js next.config.js
const { withPigment } = require('@pigment-css/nextjs-plugin');

const nextConfig = {
  // ...Your nextjs config.
};

/**
 * @type {import('@pigment-css/nextjs-plugin').PigmentOptions}
 */
const pigmentConfig = {
  transformLibraries: ['@mui/material'],
};

module.exports = withPigment(nextConfig, pigmentConfig);
```

</codeblock>

最後に、レイアウトのファイルの先頭でスタイルシートを読み込みます。

```diff title="app/layout.(js|tsx)"
 import type { Metadata } from 'next';
 import { Inter } from 'next/font/google';

+import '@mui/material-pigment-css/styles.css';

 export default function RootLayout(props) {
   return (
     <html lang="en">
       <body className={`${inter.className}`}>
         {props.children}
       </body>
     </html>
   );
 }
```

### Vite

Viteのプラグインを開発用の依存として入れます。

<codeblock storageKey="package-manager">

```bash npm
npm install --save-dev @pigment-css/vite-plugin
```

```bash yarn
yarn add -D @pigment-css/vite-plugin
```

</codeblock>

次に、Viteの設定のファイル（ふつうは`vite.config.mjs`か`vite.config.js`という名前）を開き、プラグインを足します。

```js
import { defineConfig } from 'vite';
import { pigment } from '@pigment-css/vite-plugin';

/**
 * @type {import('@pigment-css/vite-plugin').PigmentOptions}
 */
const pigmentConfig = {
  transformLibraries: ['@mui/material'],
};

export default defineConfig({
  plugins: [
    pigment(pigmentConfig),
    // ... Your other plugins.
  ],
});
```

:::warning
[pnpmには既知の問題](https://github.com/mui/pigment-css/issues/176)があり、現在、このパッケージマネージャーではプラグインが正しく動きません。解決するまでは、npmかyarnを使う必要があります。
:::

最後に、メインのファイルの先頭にPigment CSSのスタイルシートを足します。

```diff title="src/main.(js|tsx)"
 import * as React from 'react';
+import '@mui/material-pigment-css/styles.css';
 import App from './App';

 ReactDOM.createRoot(document.getElementById('root')).render(
   <React.StrictMode>
     <App />
   </React.StrictMode>,
 );
```

## テーマの設定（Configuring the theme）

Pigment CSSをMaterial UIに組み込むには、プラグインにテーマを設定する必要があります。[Next.js](#next-js)または[Vite](#vite)の設定のファイルに、次のコードを足します。

```diff
+import { createTheme } from '@mui/material';

 const pigmentConfig = {
   transformLibraries: ['@mui/material'],
+  theme: createTheme({
+    cssVariables: true,
+    /* other parameters, if any */
+  }),
 };
```

独自のテーマがある場合は、続けて[テーマの移行の手順](#migrating-custom-theme)に従ってください。無い場合は、これで開発サーバーを起動できます。

<codeblock storageKey="package-manager">

```bash npm
npm run dev
```

```bash pnpm
pnpm dev
```

```bash yarn
yarn dev
```

</codeblock>

ブラウザを開いてlocalhostのURLに移動すると、Pigment CSSで動くアプリが表示されます。

### Next.jsのフォントの最適化（Next.js font optimization）

`next/font`でフォントの読み込みを最適化している場合は、フォントの設定の`variable`プロパティにCSS変数の名前を渡し、それをbodyのclassNameに使います。

```diff title="app/layout.tsx"
 import { Roboto } from 'next/font/google';

 const roboto = Roboto({
   weight: ['300', '400', '500', '700'],
   subsets: ['latin'],
   display: 'swap',
+  variable: '--my-font-family',
 });

 export default function RootLayout(props) {
   const { children } = props;
   return (
     <html lang="en">
+      <body className={roboto.variable}>
          {children}
       </body>
     </html>
   );
 }
```

最後に、`typography.fontFamily`の値を、前の手順で作った変数に変えます。

```diff title="next.config.mjs"
 const pigmentConfig = {
   transformLibraries: ['@mui/material'],
   theme: createTheme({
+    typography: {
+      fontFamily: 'var(--my-font-family)',
+    },
   }),
 };
```

### TypeScript

TypeScriptを使っている場合は、Pigment CSSのテーマの型をMaterial UIの`Theme`で広げる必要があります。`tsconfig.json`の対象に含まれるファイルに、次のコードを足します。

```ts
// e.g. App.tsx
import { Theme } from '@mui/material/styles';

declare module '@mui/material-pigment-css' {
  interface ThemeArgs {
    theme: Theme;
  }
}
```

次に、Pigment CSSが型を正しく読み取っているかを、次のコードで確かめます。

```ts
// e.g. App.tsx
import { styled } from '@mui/material-pigment-css';

const TestThemeTypes = styled('div')(({ theme }) => ({
  color: theme.palette.primary.main,
}));
```

エディターにTypeScriptのエラーが出なければ正しく設定できています。最後に、この確かめるためのコードを消します。

## 仕組み（How it works）

フレームワークのバンドラーを通してPigment CSSのプラグインを設定すると、プラグインはMaterial UIが使うスタイルのAPIを横取りし、Pigment CSSのAPIに置き換えます。そのうえでPigment CSSは、ビルド時にスタイルを取り出し、スタイルシートに入れます。

Material UI v5から移行する場合、Pigment CSSを使うと、スタイルの書き方の考え方が大きく変わります。Pigment CSSはビルド時にスタイルを取り出す道具なので、実行時の変数に頼る動的なスタイルには対応していません。たとえば、次のように状態に頼るスタイルでは、Pigment CSSはエラーを出します。

```js
import Card from '@mui/material/Card';

function App() {
  const [color, setColor] = useState('#000000');

  return (
    <Card
      sx={{
        color, // ❌ Pigment CSS cannot extract this style.
      }}
    />
  );
}
```

新しいスタイルの考え方と、動的なスタイルを作るためのパターンを知るために、このガイドの残りを読むことを勧めます。

## 独自のテーマの移行（Migrating custom theme）

### ownerStateをなくす（Removing owner state）

Pigment CSSはビルド時にスタイルを取り出す道具なので、コールバックを通したownerStateには対応していません。次の例は、ビルド時にエラーになります。

```js
const theme = createTheme({
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          color: ({ ownerState }) => ({
            // ❌ Pigment CSS cannot extract this style.
            ...(ownerState.variant === 'outlined' && {
              borderWidth: 3,
            }),
          }),
        },
      },
    },
  },
});
```

次のcodemodを実行して、テーマからownerStateをなくします。

```bash
npx @mui/codemod@latest v6.0.0/theme-v6 next.config.mjs
```

codemodでownerStateをなくせない場合もあります。その場合は、ownerStateを手で`variants`に置き換える必要があります。

#### パレットによって変わる色（Dynamic color based on palette）

テーマのパレットによって色が変わる場合は、`variants`プロパティを使い、パレットごとのスタイルを定めます。

<codeblock>

```js before
const theme = createTheme({
  components: {
    MuiCard: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          color: theme.palette[ownerState.palette]?.main,
        }),
      },
    },
  },
});
```

```js after
const theme = createTheme({
  components: {
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            ...Object.entries(theme.palette)
              .filter(([, palette]) => palette && palette.main)
              .map(([palette, { main }]) => ({
                props: { palette },
                style: {
                  color: main,
                },
              })),
          ],
        }),
      },
    },
  },
});
```

</codeblock>

### 既定のpropsのプロバイダー（Default props provider）

アプリのメインのファイルで`DefaultPropsProvider`を使い、コンポーネントの既定のpropsをすべてそこへ移します。

<codeblock>

```diff next.config|vite.config
 import { createTheme } from '@mui/material';

 const customTheme = createTheme({
   // ...other tokens.
   components: {
     MuiButtonBase: {
-      defaultProps: {
-        disableRipple: true,
-      },
     },
     MuiSelect: {
-      defaultProps: {
-        IconComponent: DropdownIcon,
-      },
     }
   }
 });
```

```diff App.tsx
+ import DefaultPropsProvider from '@mui/material/DefaultPropsProvider';

  function App() {
    return (
+     <DefaultPropsProvider value={{
+       MuiButtonBase: {
+         disableRipple: true,
+       },
+       MuiSelect: {
+         IconComponent: DropdownIcon,
+       },
+     }}>
        {/* Your app */}
+     </DefaultPropsProvider>
    );
  }
```

</codeblock>

## 動的なスタイルの移行（Migrating dynamic styles）

### sx prop

次のcodemodを実行します。

```bash
npx @mui/codemod@latest v6.0.0/sx-prop path/to/folder
```

次の場合はcodemodが扱わないため、手で書き換える必要があります。

<!-- Add manual case -->

#### 動的な値（Dynamic values）

値が変数によって変わる場合は、その値をインラインのスタイルの中のCSS変数に移す必要があります。

<codeblock>

```js before
<div>
  {items.map((item, index) => (
    <Box
      key={index}
      sx={{
        borderRadius: '50%',
        width: `max(${6 - index}px, 3px)`,
        height: `max(${6 - index}px, 3px)`,
        bgcolor: index === 0 ? 'primary.solidBg' : 'background.level3',
      }}
    />
  ))}
</div>
```

```js after
<div>
  {items.map((item, index) => (
    <Box
      key={index}
      sx={{
        borderRadius: '50%',
        width: `max(6px - var(--offset), 3px)`,
        height: `max(6px - var(--offset), 3px)`,
        bgcolor: `var(--bg)`,
      }}
      style={{
        '--offset': `${index}px`,
        '--bg':
          index === 0
            ? 'var(--mui-palette-primary-solidBg)'
            : 'var(--mui-palette-background-level3)',
      }}
    />
  ))}
</div>
```

</codeblock>

#### 独自のコンポーネント（Custom components）

Pigment CSSでは、どのJSXの要素でも`sx` propを受け取れます。そのため、`sx` propをMaterial UIのコンポーネントへ受け渡す必要はもうありません。

```diff
 import ButtonBase from '@mui/material/ButtonBase';

 function ActiveButton({ sx, ...props }) {
   return (
     <ButtonBase
       sx={[
         {
           '&:active': {
             opacity: 0.5,
           },
         },
-        ...Array.isArray(sx) ? sx : [sx],
       ]}
       {...props}
     />
   );
 }
```

### styled

`@mui/material/styles`の`styled`を使う独自のコンポーネントがある場合は、読み込み元を`@mui/material-pigment-css`に変えます。

```diff
-import { styled } from '@mui/material/styles';
+import { styled } from '@mui/material-pigment-css';
```

次に、次のcodemodを実行します。

```bash
npx @mui/codemod@latest v6.0.0/styled path/to/folder
```

次の場合はcodemodが扱わないため、手で書き換える必要があります。

#### propsによって変わるスタイル（Dynamic styles based on props）

propsによって変わる動的なスタイルがある場合は、それをCSS変数に移す必要があります。CSS変数を使ったインラインのスタイルを設定するために、ラッパーのコンポーネントを作る必要があります。

<codeblock>

```js before
const FlashCode = styled('div')(
  ({ theme, startLine = 0, endLine = startLine, lineHeight = '0.75rem' }) => ({
    top: `calc(${lineHeight} * 1.5 * ${startLine})`,
    height: `calc(${lineHeight} * 1.5 * ${endLine - startLine + 1})`,
    ...theme.typography.caption,
  }),
);

export default FlashCode;
```

```js after
const FlashCodeRoot = styled('div')(({ theme }) => ({
  top: `calc(var(--Flashcode-lineHeight) * 1.5 * var(--Flashcode-startLine))`,
  height: `calc(var(--Flashcode-lineHeight) * 1.5 * (var(--Flashcode-endLine) - var(--Flashcode-startLine) + 1))`,
  ...theme.typography.caption,
}));

const FlashCode = React.forwardRef(function FlashCode(props, ref) {
  const {
    children,
    startLine = 0,
    endLine = startLine,
    lineHeight = '0.75rem',
    ...other
  } = props;

  return (
    <FlashCodeRoot
      ref={ref}
      {...other}
      style={{
        '--Flashcode-lineHeight': lineHeight,
        '--Flashcode-startLine': startLine,
        '--Flashcode-endLine': endLine,
        ...other.style,
      }}
    >
      {children}
    </FlashCodeRoot>
  );
});

export default FlashCode;
```

</codeblock>

## レイアウトのコンポーネントの移行（Migrating layout components）

Pigment CSSに対応したレイアウトのコンポーネントを使うには、次のコンポーネントを移行用のパッケージ（アダプター）のものに置き換えます。

```diff
-import Container from '@mui/material/Container';
+import Container from '@mui/material-pigment-css/Container';

-import Grid from '@mui/material/Grid';
+import Grid from '@mui/material-pigment-css/Grid';

-import Stack from '@mui/material/Stack';
+import Stack from '@mui/material-pigment-css/Stack';

-import Hidden from '@mui/material/Hidden';
+import Hidden from '@mui/material-pigment-css/Hidden';
```

:::info
`@mui/material-pigment-css/Grid`の`Grid`コンポーネントは、既定の`Grid`コンポーネントと動きが異なります。項目の間のスペーシングに、`margin`ではなくCSSの`gap`を使います。
:::

## Boxコンポーネントの移行（Migrating Box component）

次のどちらかの方法を選びます。

### Boxを使い続ける（Continue using Box）

`Box`コンポーネントを、移行用のパッケージのものに置き換えます。

```diff
-import Box from '@mui/material/Box';
+import Box from '@mui/material-pigment-css/Box';
```

### HTMLの要素を使う（Use HTML element）

Pigment CSSはどのJSXの要素からも`sx` propを取り出せるので、Boxコンポーネントを使う必要はありません。

```diff
-import Box from '@mui/material/Box';

 function CustomCard() {
   return (
-    <Box sx={{ display: 'flex' }}>
-      <Box component="img" src="..." sx={{ width: 24, height: 24 }}>
-      ...
-    </Box>
+    <div sx={{ display: 'flex' }}>
+      <img src="..." sx={{ width: 24, height: 24 }}>
+      ...
+    </div>
   );
 }
```

TypeScriptを使っている場合は、`sx` propを受け取れるように`HTMLAttributes`インターフェースを広げる必要があります。`tsconfig.json`の対象に含まれるファイルに、次のコードを足します。

```ts
import type { Theme, SxProps } from '@mui/material/styles';

declare global {
  namespace React {
    interface HTMLAttributes<T> {
      sx?: SxProps<Theme>;
    }
    interface SVGProps<T> {
      sx?: SxProps<Theme>;
    }
  }
}
```

## useThemeフックの移行（Migrate useTheme hook）

`useTheme`フックを使っている場合は、読み込み元を置き換えます。

```diff
-import { useTheme } from '@mui/material/styles';
+import { useTheme } from '@mui/material-pigment-css';
```

:::info
Next.jsのApp Routerでは、`useTheme`フックはReactのクライアントコンポーネントでだけ動きます。フックを使うコンポーネントに`'use client'`ディレクティブを足す必要があります。
:::

## 右から左への書字の対応（Right-to-left support）

右から左への書字に対応するには、設定のファイルを次のコードのように変えます。

```diff
 const pigmentConfig = {
   theme: createTheme(),
+  css: {
+    // Specify your default CSS authoring direction
+    defaultDirection: 'ltr',
+    // Generate CSS for the opposite of the `defaultDirection`
+    // This is set to `false` by default
+    generateForBothDir: true,
+  },
 }
```

### テーマのdirectionからの移行（Migrating from theme direction）

コンポーネントで`theme.direction`を使っている場合は、アプリを`RtlProvider`で包み、代わりに`useRtl`フックで向きを得ます。

<codeblock>

```diff app.tsx
+ import RtlProvider from '@mui/material-pigment-css/RtlProvider';

 function App() {
+  const [rtl, setRtl] = React.useState(false);
   return (
+    <RtlProvider value={rtl}>
       {/* Your app */}
+    </RtlProvider>
   )
 }
```

```diff component.tsx
- import { useTheme } from '@mui/material/styles';
+ import { useRtl } from '@mui/material-pigment-css/RtlProvider';

 function App() {
-  const theme = useTheme();
+  const isRtl = useRtl();

   return (
     <Box sx={{ display: 'flex', alignItems: 'center', pl: 1, pb: 1 }}>
       <IconButton aria-label="previous">
-        {theme.direction === 'rtl' ? <SkipNextIcon /> : <SkipPreviousIcon />}
+        {isRtl ? <SkipNextIcon /> : <SkipPreviousIcon />}
       </IconButton>
       <IconButton aria-label="play/pause">
         <PlayArrowIcon sx={{ height: 38, width: 38 }} />
       </IconButton>
       <IconButton aria-label="next">
-        {theme.direction === 'rtl' ? <SkipPreviousIcon /> : <SkipNextIcon />}
+        {isRtl ? <SkipPreviousIcon /> : <SkipNextIcon />}
       </IconButton>
     </Box>
   );
 }

```

</codeblock>
