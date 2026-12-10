---
title: "カスタマイズ：テーマと既定のテーマ"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Theming](https://mui.com/material-ui/customization/theming/)
- [Default theme viewer](https://mui.com/material-ui/customization/default-theme/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# テーマ設定（Theming）

テーマでMaterial UIをカスタマイズします。色やタイポグラフィなど、多くの項目を変えられます。

テーマは、コンポーネントの色、面の暗さ、影の強さ、インク要素の適切な不透明度などを決めます。

テーマを使うと、アプリ全体の雰囲気をそろえられます。事業やブランドの具体的な要件に合わせて、プロジェクトのデザインのあらゆる面をカスタマイズできます。

アプリの間の一貫性を高めるため、ライトとダークの2種類のテーマを選べます。既定では、コンポーネントはライトのテーマを使います。

:::message
【この本の注釈】このページの要点
- `createTheme()`で作ったテーマを`ThemeProvider`に渡すと、その下のコンポーネントに適用されます
- テーマには独自の変数を足せます。TypeScriptでは`Theme`と`ThemeOptions`をモジュール拡張で広げます。`vars`は自動で作られる欄なので使えません
- `ThemeProvider`は入れ子にでき、内側のテーマが外側を上書きします。関数を渡すと外側のテーマを広げられます
- `cssVariables: true`でテーマの値をCSS変数として出力し、コンポーネントはその変数を参照します
- APIとして`createTheme`、`responsiveFontSizes`、`enhanceHighContrast`、`unstable_createMuiStrictModeTheme`、`ThemeProvider`があります
:::

:::message
[Material UIのテーマ設定のエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-theming)を使うと、AIのコーディングアシスタントに`createTheme`、パレット、カラースキーム、CSS変数、TypeScriptの型の拡張についての文脈をすべて渡せます。
:::

## テーマプロバイダー（Theme provider）

Material UIのコンポーネントは、何も設定しなくてもライブラリの既定のテーマに従います。アプリに独自のテーマを入れるには`ThemeProvider`を使います。

`ThemeProvider`は[Reactのコンテキストの機能](https://react.dev/learn/passing-data-deeply-with-context)を使ってテーマをコンポーネントへ渡します。そのため、`ThemeProvider`がカスタマイズしたいコンポーネントの親になっている必要があります。詳しくは[APIの節](#themeprovider)を参照してください。

## テーマの設定の変数（Theme configuration variables）

テーマの設定の変数を変えることが、Material UIを要件に合わせるもっとも効果的な方法です。次の節で、主なテーマの変数を説明しています。

- [`.palette`](https://mui.com/material-ui/customization/palette/)
- [`.typography`](https://mui.com/material-ui/customization/typography/)
- [`.spacing`](https://mui.com/material-ui/customization/spacing/)
- [`.breakpoints`](https://mui.com/material-ui/customization/breakpoints/)
- [`.zIndex`](https://mui.com/material-ui/customization/z-index/)
- [`.transitions`](https://mui.com/material-ui/customization/transitions/)
- [`.components`](https://mui.com/material-ui/customization/theme-components/)

既定のテーマの全体は、[既定のテーマの節](#%E6%97%A2%E5%AE%9A%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%83%93%E3%83%A5%E3%83%BC%E3%82%A2%E3%83%BC%EF%BC%88default-theme-viewer%EF%BC%89)で確かめられます。

:::message alert
テーマの値は、そのままスタイルシートに書き込まれます。利用者の入力からテーマを作る場合は、先に値を検証してください。[`sx`の動的な値](https://mui.com/system/getting-started/the-sx-prop/#dynamic-values)を参照してください。
:::

### 独自の変数（Custom variables）

Material UIのテーマを[MUI System](https://mui.com/system/getting-started/)や[ほかのスタイルの手段](https://mui.com/material-ui/integrations/interoperability/)と一緒に使う場合、テーマに変数を足しておくと、どこからでも使えて便利です。例を示します。

```jsx
const theme = createTheme({
  status: {
    danger: orange[500],
  },
});
```

:::message alert
`vars`は[CSSテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)のために自動で作られる欄です。値を渡そうとするとエラーになります。

```jsx
createTheme({
  vars: { ... }, // ❌ error
})
```

:::

### TypeScript

`Theme`と`ThemeOptions`に新しい変数を足すには、[モジュール拡張（module augmentation）](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation)を使う必要があります。

```tsx
declare module '@mui/material/styles' {
  interface Theme {
    status: {
      danger: string;
    };
  }
  // allow configuration using `createTheme()`
  interface ThemeOptions {
    status?: {
      danger?: string;
    };
  }
}
```

デモ「CustomStyles」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theming/#typescript)）

```html-embed
<div class="mui-demo"><span class="Mui-checked x0"><input data-indeterminate="false" class="x1" type="checkbox" checked="" style=""><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6);color:#ff9800}.x1{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0.Mui-checked{color:#1976d2}.x0.Mui-checked{color:#ff9800}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <CustomCheckbox defaultChecked />
</ThemeProvider>
```

:::details CustomStyles.tsx（コードの全体、38行）
```tsx:CustomStyles.tsx
import Checkbox from '@mui/material/Checkbox';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import { orange } from '@mui/material/colors';

declare module '@mui/material/styles' {
  interface Theme {
    status: {
      danger: string;
    };
  }
  // allow configuration using `createTheme()`
  interface ThemeOptions {
    status?: {
      danger?: string;
    };
  }
}

const CustomCheckbox = styled(Checkbox)(({ theme }) => ({
  color: theme.status.danger,
  '&.Mui-checked': {
    color: theme.status.danger,
  },
}));

const theme = createTheme({
  status: {
    danger: orange[500],
  },
});

export default function CustomStyles() {
  return (
    <ThemeProvider theme={theme}>
      <CustomCheckbox defaultChecked />
    </ThemeProvider>
  );
}
```
:::

`theme.palette`に変数を足す方法は、[パレットのカスタマイズ](https://mui.com/material-ui/customization/palette/)を参照してください。

## テーマビルダー（Theme builder）

[動画を公式サイトで見る](https://mui.com/static/material-ui/studies.mp4)

コミュニティが、テーマを作るための優れたツールを作っています。

- [mui-theme-creator](https://zenoo.github.io/mui-theme-creator/)：Material UIのコンポーネントライブラリのテーマを設計し、カスタマイズするためのツールです。基本的なサイトのテンプレートが入っていて、さまざまなコンポーネントと、テーマがそれらにどう影響するかを確かめられます
- [MUI Theme Builder](https://petertyliu.github.io/mui-theme-builder/)：Material UIのテーマを作り、プレビューし、編集するツールです
- [Material palette generator](https://m2.material.io/inline-tools/color/)：入力した任意の色からパレットを作れます。

## コンポーネントの中でテーマを使う（Accessing the theme in a component）

Reactの関数コンポーネントの中では、`useTheme`フックでテーマの変数を参照できます。

```jsx
import { useTheme } from '@mui/material/styles';

function DeepChild() {
  const theme = useTheme();
  return <span>{`spacing ${theme.spacing}`}</span>;
}
```

## テーマの入れ子（Nesting the theme）

テーマプロバイダーは[入れ子にできます](https://v6.mui.com/system/styles/advanced/#theme-nesting)。

デモ「ThemeNesting」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theming/#nesting-the-theme)）

```html-embed
<div class="mui-demo"><span class="Mui-checked x0"><input data-indeterminate="false" class="x1" type="checkbox" checked="" style=""><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="Mui-checked x3"><input data-indeterminate="false" class="x1" type="checkbox" checked="" style=""><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x1{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0.Mui-checked{color:#ff9800}.x3.Mui-checked{color:#4caf50}</style>
```

```tsx
<ThemeProvider theme={outerTheme}>
  <Checkbox defaultChecked />
  <ThemeProvider theme={innerTheme}>
    <Checkbox defaultChecked />
  </ThemeProvider>
</ThemeProvider>
```

:::details ThemeNesting.tsx（コードの全体、30行）
```tsx:ThemeNesting.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Checkbox from '@mui/material/Checkbox';
import { green, orange } from '@mui/material/colors';

const outerTheme = createTheme({
  palette: {
    primary: {
      main: orange[500],
    },
  },
});

const innerTheme = createTheme({
  palette: {
    primary: {
      main: green[500],
    },
  },
});

export default function ThemeNesting() {
  return (
    <ThemeProvider theme={outerTheme}>
      <Checkbox defaultChecked />
      <ThemeProvider theme={innerTheme}>
        <Checkbox defaultChecked />
      </ThemeProvider>
    </ThemeProvider>
  );
}
```
:::

内側のテーマが外側のテーマを上書きします。関数を渡すと、外側のテーマを広げられます。

デモ「ThemeNestingExtend」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theming/#nesting-the-theme)）

```html-embed
<div class="mui-demo"><span class="Mui-checked x0"><input data-indeterminate="false" class="x1" type="checkbox" checked="" style=""><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="Mui-checked x3"><input data-indeterminate="false" class="x1" type="checkbox" checked="" style=""><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="Mui-checked x0"><input data-indeterminate="false" class="x1" type="checkbox" checked="" style=""><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x1{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0.Mui-checked{color:#ff9800}.x3.Mui-checked{color:#4caf50}</style>
```

```tsx:ThemeNestingExtend.tsx
import type { Theme } from '@mui/material/styles';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Checkbox from '@mui/material/Checkbox';
import { green, orange } from '@mui/material/colors';

const outerTheme = createTheme({
  palette: {
    secondary: {
      main: orange[500],
    },
  },
});

export default function ThemeNestingExtend() {
  return (
    <ThemeProvider theme={outerTheme}>
      <Checkbox defaultChecked color="secondary" />
      <ThemeProvider
        theme={(theme: Theme) =>
          createTheme({
            ...theme,
            palette: {
              ...theme.palette,
              primary: {
                main: green[500],
              },
            },
          })
        }
      >
        <Checkbox defaultChecked />
        <Checkbox defaultChecked color="secondary" />
      </ThemeProvider>
    </ThemeProvider>
  );
}
```

## CSSテーマ変数（CSS theme variables）

テーマからCSS変数を作るには、テーマの設定で`cssVariables`を`true`にし、そのテーマを`ThemeProvider`に渡します。

```jsx
const theme = createTheme({
  cssVariables: true,
});

function App() {
  return <ThemeProvider theme={theme}>...</ThemeProvider>;
}
```

これで、CSSテーマ変数を含むグローバルなスタイルシートが作られます。

```css
:root {
  --mui-palette-primary-main: #1976d2;
  /* ...other variables */
}
```

`ThemeProvider`の下にあるすべてのコンポーネントは、生の値の代わりにこのCSSテーマ変数を使います。

```diff:Button styles
- color: #1976d2;
+ color: var(--mui-palette-primary-main);
```

この機能について詳しくは、[CSSテーマ変数のガイド](https://mui.com/material-ui/customization/css-theme-variables/overview/)を参照してください。

## API

### `createTheme(options, ...args) => theme`

受け取ったオプションをもとにテーマを作ります。作ったテーマは、[`ThemeProvider`](#themeprovider)にpropとして渡します。

#### 引数（Arguments）

1. `options`（_object_）：不完全なテーマのオブジェクトを受け取り、足りない部分を補います。
2. `...args`（_object[]_）：これらの引数を、返す予定のテーマに深くマージします。

:::message alert
`createTheme()`関数が処理するのは最初の引数（`options`）だけです。複数の引数を渡しても、後方互換のためにいまは動きますが、この挙動は今後のバージョンでなくなるかもしれません。今後のバージョンでも動くようにするには、テーマのオブジェクトを自分で深くマージし、その結果を1つのオブジェクトとして`createTheme()`に渡してください。
:::

```js
import { deepmerge } from '@mui/utils';
import { createTheme } from '@mui/material/styles';

const theme = createTheme(deepmerge(options1, options2));
```

#### 戻り値（Returns）

`theme`（_object_）：完全で、そのまま使えるテーマのオブジェクトです。

#### 例（Examples）

```js
import { createTheme } from '@mui/material/styles';
import { green, purple } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: purple[500],
    },
    secondary: {
      main: green[500],
    },
  },
});
```

#### テーマの組み立て：テーマのオプションでほかのオプションを決める（Theme composition: using theme options to define other options）

あるテーマのオプションの値がほかのオプションに依存する場合は、テーマを段階的に組み立ててください。

```js
import { createTheme } from '@mui/material/styles';

let theme = createTheme({
  palette: {
    primary: {
      main: '#0052cc',
    },
    secondary: {
      main: '#edf2ff',
    },
  },
});

theme = createTheme(theme, {
  palette: {
    info: {
      main: theme.palette.secondary.main,
    },
  },
});
```

テーマの作成は2段階の組み立てと考えてください。まず基本のデザインのオプションを決め、次にそのオプションを使ってほかのオプションを組み立てます。

警告：`theme.vars`はCSS変数に対応するための非公開の欄です。独自のオブジェクトにはほかの名前を使ってください。

### defaultPropsでclassNameとstyleのpropsをマージする（Merging className and style props in defaultProps）

既定では、テーマでコンポーネントに`defaultProps`を決めていても、コンポーネントに渡したpropsが既定のpropsを完全に上書きします。

```jsx
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: {
        className: 'default-button-class',
        style: { marginTop: 8 },
      },
    },
  },
});

// className will be: "custom-button-class" (default ignored)
// style will be: { color: 'blue' } (default ignored)
<Button className="custom-button-class" style={{ color: 'blue' }}>
  Click me
</Button>;
```

テーマを設定すれば、`className`と`style`のpropsを置き換えずにマージするように変えられます。

そのためには、`theme.components.mergeClassNameAndStyle`を`true`にします。

```jsx
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    mergeClassNameAndStyle: true,
    MuiButton: {
      defaultProps: {
        className: 'default-button-class',
        style: { marginTop: 8 },
      },
    },
  },
});
```

この設定にすると、上の例は次のようになります。

```jsx
// className will be: "default-button-class custom-button-class"
// style will be: { marginTop: 8, color: 'blue' }
<Button className="custom-button-class" style={{ color: 'blue' }}>
  Click me
</Button>
```

### `responsiveFontSizes(theme, options) => theme`

受け取ったオプションをもとに、レスポンシブなタイポグラフィの設定を作ります。

#### 引数（Arguments）

1. `theme`（_object_）：拡張するテーマのオブジェクトです。
2. `options`（_object_ [省略可]）：

- `breakpoints`（_array\<string\>_ [省略可]）：既定は`['sm', 'md', 'lg']`です。[ブレークポイント](https://mui.com/material-ui/customization/breakpoints/)（の識別子）の配列です。
- `disableAlign`（_bool_ [省略可]）：既定は`false`です。行の高さを保ってMaterial Designの4pxの行の高さのグリッドにそろえるために、フォントサイズを少し変えるかどうかを決めます。これにはテーマのスタイルで単位の無い行の高さを使う必要があります。
- `factor`（_number_ [省略可]）：既定は`2`です。フォントサイズの変え方の強さを決める値です。値が大きいほど、小さい画面でのフォントサイズの差が小さくなります。値が小さいほど、小さい画面でのフォントサイズが大きくなります。値は1より大きくなければなりません。
- `variants`（_array\<string\>_ [省略可]）：既定はすべてです。対象にするタイポグラフィのバリアントです。

#### 戻り値（Returns）

`theme`（_object_）：レスポンシブなタイポグラフィを持つ新しいテーマです。

#### 例（Examples）

```js
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme();
theme = responsiveFontSizes(theme);
```

### `enhanceHighContrast(theme, tokens) => theme`

テーマに`@media (forced-colors: active)`の上書きを当て、[Windowsのハイコントラスト / 強制カラーモード](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)でのコンポーネントの見やすさを高めます。v9.1.0から使えます。作り終えたテーマを受け取り、それを拡張したテーマを返します。

#### 引数（Arguments）

1. `theme`（_object_）：拡張するテーマのオブジェクトです。
2. `tokens`（_object_ [省略可]）：個々の既定値を上書きする、[CSSのシステムカラーのキーワード](https://www.w3.org/TR/css-color-4/#css-system-colors)のオブジェクトです。

| トークン（Token）    | 既定値（Default）  | 説明（Description）                          |
| :------------------- | :----------------- | :------------------------------------------- |
| `disabled`           | `GrayText`         | 無効な要素の色                               |
| `error`              | `ActiveText`       | エラーの状態の色                             |
| `selectedBackground` | `SelectedItem`     | 選択された項目の背景色                       |
| `selectedText`       | `SelectedItemText` | 選択された項目の文字の色                     |
| `activeBackground`   | `Highlight`        | アクティブな、またはオンに切り替えたコントロールの背景色 |
| `activeText`         | `HighlightText`    | アクティブな、またはオンに切り替えたコントロールの文字の色 |
| `buttonBorder`       | `ButtonBorder`     | 操作できるコントロールの枠線の色             |
| `buttonText`         | `ButtonText`       | ボタンの文字やアイコンの色                   |
| `canvas`             | `Canvas`           | ページやキャンバスの背景色                   |

#### 戻り値（Returns）

`theme`（_object_）：影響を受けるコンポーネントに強制カラーの上書きを当てた、新しいテーマです。

#### 例（Examples）

```js
import { createTheme, enhanceHighContrast } from '@mui/material/styles';

// Use defaults
let theme = createTheme();
theme = enhanceHighContrast(theme);
```

```js
// Override individual tokens
let theme = createTheme();
theme = enhanceHighContrast(theme, {
  activeBackground: 'SelectedItem',
  activeText: 'SelectedItemText',
});
```

### `unstable_createMuiStrictModeTheme(options, ...args) => theme`

警告：本番ではこのメソッドを使わないでください。

[`React.StrictMode`](https://react.dev/reference/react/StrictMode)の中で出る`Warning: findDOMNode is deprecated in StrictMode`のような警告を減らすテーマを作ります。

#### 必要なもの（Requirements）

いまのところ、`unstable_createMuiStrictModeTheme`に追加の必要条件はありません。

#### 引数（Arguments）

1. `options`（_object_）：不完全なテーマのオブジェクトを受け取り、足りない部分を補います。
2. `...args`（_object[]_）：これらの引数を、返す予定のテーマに深くマージします。

#### 戻り値（Returns）

`theme`（_object_）：完全で、そのまま使えるテーマのオブジェクトです。

#### 例（Examples）

```js
import { unstable_createMuiStrictModeTheme } from '@mui/material/styles';

const theme = unstable_createMuiStrictModeTheme();

function App() {
  return (
    <React.StrictMode>
      <ThemeProvider theme={theme}>
        <LandingPage />
      </ThemeProvider>
    </React.StrictMode>
  );
}
```

### `ThemeProvider`

このコンポーネントは`theme`のpropを受け取り、それで包んだReactのツリー全体にテーマを当てます。なるべくコンポーネントのツリーのルートで使ってください。

#### Props

| 名前（Name）     | 型（Type）                               | 説明（Description）                                                                                                                                                                                       |
| :--------------- | :--------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| children&nbsp;\* | node                                     | コンポーネントのツリーです。                                                                                                                                                                              |
| theme&nbsp;\*    | union:&nbsp;object&nbsp;&#124;&nbsp;func | テーマのオブジェクトで、ふつうは[`createTheme()`](#createtheme(options%2C-...args)-%3D%3E-theme)の結果です。渡したテーマは既定のテーマとマージされます。関数を渡すと、外側のテーマを広げられます。 |

#### 例（Examples）

```jsx
import * as React from 'react';
import { red } from '@mui/material/colors';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: red[500],
    },
  },
});

function App() {
  return <ThemeProvider theme={theme}>...</ThemeProvider>;
}
```

# 既定のテーマのビューアー（Default theme viewer）

このツリー表示で、既定値でのテーマのオブジェクトがどのような形かを調べられます。

テーマがどのように組み立てられるかを詳しく知りたい場合は、[`material-ui/style/createTheme.ts`](https://github.com/mui/material-ui/blob/-/packages/mui-material/src/styles/createTheme.ts)と、`createTheme()`が使っている関連の読み込み先を見てください。

ドキュメントのすべてのページで`theme`変数が公開されているので、ブラウザのコンソールでドキュメントのテーマのオブジェクトを試せます。

:::message
【この本の注釈】このページの要点
- 既定値で作ったテーマのオブジェクトを、ツリー表示で調べられます
- テーマの組み立ては`createTheme.ts`と、そこから読み込むファイルで行われます
- ドキュメントの各ページでは、ブラウザのコンソールから`theme`変数でテーマを参照できます
- ドキュメントのサイト自体は独自のテーマを使っているため、コンソールの`theme`は既定のテーマと異なります
:::

:::message alert
ドキュメントのサイトは独自のテーマ（MUIという組織のブランド）を使っていることに注意してください。
:::

---

デモ「DefaultTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/default-theme/)）

:::details DefaultTheme.jsx（コード、198行）
```jsx:DefaultTheme.jsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import { createTheme, styled } from '@mui/material/styles';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { useTranslate } from '@mui/internal-core-docs/i18n';
import ThemeViewer, {
  useItemIdsLazy,
} from 'docs/src/modules/components/ThemeViewer';
import { blue, grey } from '@mui/internal-core-docs/branding';

const StyledSwitch = styled(Switch)(({ theme }) => [
  {
    display: 'flex',
    padding: 0,
    width: 32,
    height: 20,
    borderRadius: 99,
    '&:active': {
      '& .MuiSwitch-thumb': {
        width: 16,
      },
      '& .MuiSwitch-switchBase.Mui-checked': {
        transform: 'translateX(9px)',
      },
    },
    '& .MuiSwitch-switchBase': {
      padding: 2,
      '&.Mui-checked': {
        transform: 'translateX(12px)',
        color: '#FFF',
        '& + .MuiSwitch-track': {
          opacity: 1,
          backgroundColor: blue[500],
        },
      },
    },
    '& .MuiSwitch-thumb': {
      width: 16,
      height: 16,
      borderRadius: 99,
      transition: theme.transitions.create(['width'], {
        duration: 200,
      }),
    },
    '& .MuiSwitch-track': {
      borderRadius: 16 / 2,
      opacity: 1,
      backgroundColor: grey[400],
      boxSizing: 'border-box',
    },
    [`*:where(${theme.vars ? '[data-mui-color-scheme="dark"]' : '.mode-dark'}) &`]: {
      '& .MuiSwitch-switchBase': {
        '&.Mui-checked': {
          '& + .MuiSwitch-track': {
            backgroundColor: blue[500],
          },
        },
      },
      '& .MuiSwitch-track': {
        backgroundColor: grey[700],
      },
    },
  },
]);

function DefaultTheme() {
  const [checked, setChecked] = React.useState(false);
  const [expandPaths, setExpandPaths] = React.useState(null);
  const t = useTranslate();
  const [darkTheme, setDarkTheme] = React.useState(false);

  React.useEffect(() => {
    let expandPath;
    decodeURI(document.location.search.slice(1))
      .split('&')
      .forEach((param) => {
        const [name, value] = param.split('=');
        if (name === 'expand-path') {
          expandPath = value;
        }
      });

    if (!expandPath) {
      return;
    }

    setExpandPaths(
      expandPath
        .replace('$.', '')
        .split('.')
        .reduce((acc, path) => {
          const last = acc.length > 0 ? `${acc[acc.length - 1]}.` : '';
          acc.push(last + path);
          return acc;
        }, []),
    );
  }, []);

  const data = React.useMemo(() => {
    const themeData = createTheme({
      palette: { mode: darkTheme ? 'dark' : 'light' },
    });

    const {
      unstable_sxConfig: unstableSxConfig,
      unstable_sx: unstableSx,
      ...rest
    } = themeData;

    return rest;
  }, [darkTheme]);

  const allNodeIds = useItemIdsLazy(data);
  React.useDebugValue(allNodeIds);

  const currentExpandPaths = React.useMemo(() => {
    if (expandPaths !== null) {
      return expandPaths;
    }
    return checked ? allNodeIds : [];
  }, [checked, allNodeIds, expandPaths]);

  const collapsedThemeViewer = React.useMemo(
    () => <ThemeViewer data={data} expandPaths={[]} />,
    [data],
  );

  const expandedThemeViewer = React.useMemo(
    () => <ThemeViewer data={data} expandPaths={allNodeIds} />,
    [data, allNodeIds],
  );

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <FormControlLabel
          label={t('expandAll')}
          sx={{
            m: 0,
            flexDirection: 'row-reverse',
            gap: 1,
            '& .MuiFormControlLabel-label': {
              fontFamily: 'IBM Plex Sans',
              color: 'text.secondary',
            },
          }}
          control={
            <StyledSwitch
              size="small"
              checked={checked}
              onChange={(event) => {
                setChecked(event.target.checked);
              }}
            />
          }
        />
        <Divider orientation="vertical" flexItem />
        <FormControlLabel
          label={t('useDarkTheme')}
          sx={{
            m: 0,
            flexDirection: 'row-reverse',
            gap: 1,
            '& .MuiFormControlLabel-label': {
              fontFamily: 'IBM Plex Sans',
              color: 'text.secondary',
            },
          }}
          control={
            <StyledSwitch
              size="small"
              checked={darkTheme}
              onChange={(event) => {
                setDarkTheme(event.target.checked);
              }}
            />
          }
        />
      </Box>
      {expandPaths !== null ? (
        <ThemeViewer data={data} expandPaths={currentExpandPaths} />
      ) : (
        <React.Fragment>
          <Box sx={{ display: checked ? 'none' : 'block' }}>
            {collapsedThemeViewer}
          </Box>
          <Box sx={{ display: checked ? 'block' : 'none' }}>
            {expandedThemeViewer}
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}

export default DefaultTheme;
```
:::
