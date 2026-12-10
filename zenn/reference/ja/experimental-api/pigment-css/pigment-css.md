---
title: "Pigment CSSを使い始める（Getting started with Pigment CSS）"
original: "Getting started with Pigment CSS"
---

# Pigment CSSを使い始める（Getting started with Pigment CSS）

<p class="description">Pigment CSSを使ってコンポーネントのカスタマイズを始める方法を説明します。</p>

:::annot
このページの要点
- Pigment CSSは、ビルド時に事前にコンパイルするランタイムの無いCSS-in-JSのライブラリで、React Server Componentsで使えます
- Next.jsとViteで使え、それぞれのプラグインを入れてスタイルシートを読み込みます
- `css`・`globalCss`・`keyframes`・`styled`でスタイルを作り、テーマは設定のファイルに書きます
- `extendTheme`でテーマの値からCSS変数を作り、`colorSchemes`でライトとダークを切り替えます
- `sx` propはビルド時に`className`と`style`に置き換わります
:::

:::warning
Pigment CSSは、現在、開発の初期のアルファの段階にあります。性能と安定性の改善を進めています。問題を見つけたら、[GitHubのissue](https://github.com/mui/pigment-css/issues)を作ってください。
:::

<iframe height="400" style="aspect-ratio: 16 / 9; width: 100% !important; border: 0" src="https://www.youtube.com/embed/UVeDpUey5Es?si=w8OtdStXHtWWIODa" title="YouTube video player: Getting Started with Pigment CSS" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

[Pigment CSS](https://github.com/mui/pigment-css)は、ビルド時に事前にコンパイルする、ランタイムの無いCSS-in-JSのライブラリです。そのためReact Server Componentsで使え、ほかのスタイルのエンジンと比べて性能が大きく上がります。

Pigment CSSはどのReactのコンポーネントのライブラリとも組み合わせられ、ViteとNext.jsで使えます。

既存のMaterial UIのプロジェクトがある場合は、[Pigment CSSへの移行](/material-ui/migration/migrating-to-pigment-css/)のガイドを見てください。

## 前提（Prerequisites）

- Node.js
- パッケージマネージャー
- Next.jsまたはViteのプロジェクト

次のコマンドで、Pigment CSSの導入とプロジェクトの作成を手早く済ませられます。

<codeblock storageKey="framework">

```bash Next.js
curl https://codeload.github.com/mui/pigment-css/tar.gz/master | tar -xz --strip=2  pigment-css-master/examples/pigment-css-nextjs-ts
cd pigment-css-nextjs-ts
```

```bash Vite
curl https://codeload.github.com/mui/pigment-css/tar.gz/master | tar -xz --strip=2 pigment-css-master/examples/pigment-css-vite-ts
cd pigment-css-vite-ts
```

</codeblock>

## 手動での導入（Manual installation）

既存のプロジェクトで始めるには、次のコマンドでPigment CSSを入れます。

<codeblock storageKey="framework">

```bash Next.js
npm install @pigment-css/react
npm install --save-dev @pigment-css/nextjs-plugin
```

```bash Vite
npm install @pigment-css/react
npm install --save-dev @pigment-css/vite-plugin
```

</codeblock>

次に、設定のファイルを開き、`withPigment`のプラグインをimportします。

<codeblock storageKey="framework">

```js Next.js
// next.config.js
import { withPigment } from '@pigment-css/nextjs-plugin';

export default withPigment(nextConfig);
```

```ts Vite
// main.tsx
import { pigment } from '@pigment-css/vite-plugin';

export default defineConfig({
  plugins: [
    pigment(),
    // ... Your other plugins.
  ],
});
```

</codeblock>

最後に、`layout.tsx`（Next.js）または`main.tsx`（Vite）のファイルで、Pigment CSSのスタイルシートを読み込みます。

```js
import '@pigment-css/react/styles.css';
```

## 使い方（Usage）

Pigment CSSは、いまのReactの開発に求められることに応えます。React Server Componentsで使え、CSS-in-JSの利点を、ランタイムの性能の負担なしに得られます。

Pigment CSSでは、ローカルなスコープの再利用できるスタイル、テーマ、CSS変数などを作れます。

### スタイルを当てる（Styling）

Pigment CSSは、いくつかのAPIで、スタイルの作成と定義を簡単にします。

- `css`：再利用できるスタイル用
- `globalCss`：グローバルなスタイル用
- `keyframes`：再利用できるアニメーションのキーフレーム用
- `styled`：スタイル付きのコンポーネント用

#### 再利用できるスタイルを作る（Creating reusable styles）

再利用できるスタイルを作るには、`css`のAPIを使います。

```js
import { css } from '@pigment-css/react';
```

テンプレートの構文とオブジェクトの構文のどちらでも書けます。

テンプレートの構文

```js
const bodyBackground = css`
  background-color: #000;
  color: #fff;
`;
```

オブジェクトの構文

```js
const mainClass = css({
  display: '#000',
  color: '#fff',
});
```

#### グローバルなスタイルを作る（Creating global styles）

アプリ全体で読み込むグローバルなスタイルを定義するには、`globalCss`のAPIを使います。

これは、JavaScriptのファイルの最上位で定義してください。

```js
import { globalCss } from '@pigment-css/react';

globalCss`
  body {
    margin: 0;
    padding: 0;
  }
`;
```

#### スタイル付きのコンポーネントを作る（Creating styled components）

スタイルをコンポーネントのスコープに閉じておくと、必要なCSSだけが読み込まれ、モジュール性・読みやすさ・保守しやすさが上がります。propsやランタイムの値に応じて、コンポーネントに条件付きのスタイルを当てられます。

スタイル付きのコンポーネントを作るには、`styled`のAPIを使います。

```js
import { styled } from '@pigment-css/react';

const Heading = styled('div')({
  fontSize: '2rem',
  color: '#9FADBC',
  fontWeight: 'bold',
  margin: '1rem',
});
```

propsに応じたスタイル

propsに応じて異なるスタイルの選択肢を定義するには、`variants`のキーを使います。propの値がビルド時にわかる場合は、この方法をおすすめします。

`variants`の各要素は、`props`と`style`のキーを持つオブジェクトです。

```js
import { styled } from '@pigment-css/react';

const Heading = styled('div')({
  fontSize: '2rem',
  color: '#9FADBC',
  fontWeight: 'bold',
  margin: '1rem',
  variants: [
    {
      props: { variant: 'success' },
      style: { color: '#23AD79' },
    },
    {
      props: { size: 'small' },
      style: { fontSize: '1.5rem' },
    },
  ],
});
```

ランタイムの値に応じたスタイル

propの値が前もってわからない場合は、ランタイムの値に応じてコンポーネントにスタイルを当てられます。

```js
const Heading = styled('h1')({
  color: ({ isError }) => (isError ? 'red' : 'black'),
});
```

### テーマ（Themes）

Pigment CSSは、アプリケーション全体に一貫したスタイルと値を当てるためのテーマに対応しています。テーマは、設定のファイルに定義して作ります。

```js
import { withPigment } from '@pigment-css/nextjs-plugin';

export default withPigment(nextConfig, {
  theme: {
    colors: {
      primary: 'tomato',
      secondary: 'cyan',
    },
    spacing: {
      unit: 8,
    },
    typography: {
      fontFamily: 'Inter, sans-serif',
    },
    // ...more keys and values, it's free style!
  },
});
```

テーマを参照するには、`styled()`と`css()`のAPIでコールバックを使います。

```js
const Heading = styled('h1')(({ theme }) => ({
  color: theme.colors.primary,
  fontSize: theme.spacing.unit * 4,
  fontFamily: theme.typography.fontFamily,
}));
```

#### CSS変数への対応（CSS variables support）

テーマの値を`extendTheme`のユーティリティで包むと、Pigment CSSはそこからCSS変数を生成し、`vars`のオブジェクトを作ります。

```js
import { withPigment, extendTheme } from '@pigment-css/nextjs-plugin';

export default withPigment(nextConfig, {
  theme: extendTheme({
    colors: {
      primary: 'tomato',
      secondary: 'cyan',
    },
    spacing: {
      unit: 8,
    },
    typography: {
      fontFamily: 'Inter, sans-serif',
    },
  }),
});
```

#### カラースキーム（Color schemes）

`extendTheme`のユーティリティの中で`colorSchemes`のキーを使うと、ダークモードとライトモードの切り替えのように、条件ごとに異なる値を割り当てられます。

```js
extendTheme({
  colorSchemes: {
    light: {
      colors: {
        background: '#f9f9f9',
        foreground: '#121212',
      },
    },
    dark: {
      colors: {
        background: '#212121',
        foreground: '#fff',
      },
    },
  },
});
```

Pigment CSSは、既定では`prefers-color-scheme`のメディアクエリーでカラースキームを切り替えます。

```js
const colorScheme = css`
  background-color: ${({ theme }) => theme.colorSchemes.dark.colors.background};
  color: ${({ theme }) => theme.colorSchemes.dark.colors.foreground};

  @media (prefers-color-scheme: light) {
    background-color: ${({ theme }) => theme.colorSchemes.light.colors.background};
    color: ${({ theme }) => theme.colorSchemes.light.colors.foreground};
  }
`;
```

`getSelector`の関数を渡して、この動きをカスタマイズすることもできます。

```diff
 extendTheme({
   colorSchemes: {
     light: { ... },
     dark: { ... },
   },
+  getSelector: (colorScheme) => colorScheme ? `.theme-${colorScheme}` : ':root',
 });
```

### sx prop（The sx prop）

Pigment CSSには[`sx` prop](/system/getting-started/the-sx-prop/)があり、どの要素にも、その場限りのインラインのカスタムのスタイルを指定できます。

ビルド時に、Pigment CSSは`sx` propを`className`と`style`のpropsに置き換えます。`sx` propは、Material UIのすべてのコンポーネントのほか、HTMLの要素やサードパーティのJSXのコンポーネントでも使えます。

```js
<div sx={{ display: 'flex', flexDirection: 'column' }}>

<AnyComponent sx={{ fontSize: 12, color: 'red' }} />;
```

HTMLの要素で`sx` propを使う場合は、`HTMLAttributes`のインターフェースを拡張する必要があります。

```ts
type Theme = {
  // your theme type
};

declare global {
  namespace React {
    interface HTMLAttributes<T> {
      sx?:
        | React.CSSProperties
        | ((theme: Theme) => React.CSSProperties)
        | ReadonlyArray<
            React.CSSProperties | ((theme: Theme) => React.CSSProperties)
          >;
    }
  }
}
```

### ランタイムのテーマ（Runtime theme）

:::info

注意点

- はっきりした理由が無いかぎり、ランタイムのテーマは使わないでください。
- ランタイムのテーマには[シリアライズできる値だけ](https://developer.mozilla.org/en-US/docs/Glossary/Serializable_object)が入っています（コンポーネントの内部の処理のために`breakpoints`と`transitions`にはまだ関数が残っていますが、今後取り除かれるかもしれません）。
- ランタイムのテーマはビルド時に事前にコンパイルされるので、モード（ライトとダーク）を切り替えても変わりません。テーマの構造と値に応じて何かをレンダーするには、代わりに`theme.vars.*`でCSS変数を参照してください。

:::

ランタイムのテーマを参照するには、`useTheme`のフックを使います。

```js
import { useTheme } from '@mui/material-pigment-css';

function MyComponent() {
  const theme = useTheme();

  return (
    <div>
      {Object.entries(theme.vars.palette.primary).map(([key, value]) => (
        <div key={key} style={{ width: 40, height: 40, background: value }}>
          {key}: {value}
        </div>
      ))}
    </div>
  );
}
```
