---
title: "ガイド：TypeScriptと、拡張できるテーマの作り方"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [TypeScript](https://mui.com/material-ui/guides/typescript/)
- [Building extensible themes](https://mui.com/material-ui/guides/building-extensible-themes/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# TypeScript

TypeScriptを使うと、JavaScriptに静的な型を付けて、開発の生産性とコードの品質を上げられます。

:::message
【この本の注釈】このページの要点
- Material UIはTypeScript 5以降に対応し、`tsconfig.json`では`"strict": true`を推奨しています
- 子要素によって型が決まる`value`（`Select`や`RadioGroup`など）は`unknown`として型付けされ、絞り込みは利用者が行います
- `DataAttributesOverrides`のインターフェイスを拡張すると、`slotProps`に`data-*`属性を書けるようになります
- `styled()`で作ったコンポーネントで`component` propを使うには、`as typeof Button`のように型をキャストします
:::

## 最小限の設定（Minimum configuration）

Material UIはTypeScript 5以降に対応しています。

[Vite.js with TypeScript](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-vite-ts)の例を参照してください。

型が働くように、`tsconfig.json`で少なくとも次のオプションを有効にすることを推奨します。

```json
{
  "compilerOptions": {
    "lib": ["es6", "dom"],
    "noImplicitAny": true,
    "noImplicitThis": true,
    "strictNullChecks": true,
    "allowSyntheticDefaultImports": true
  }
}
```

これらのstrictモードのオプションは、`@types/`の名前空間で公開されているすべての型のパッケージに求められるものと同じです。より緩い`tsconfig.json`を使ったり、ライブラリの一部を省いたりすると、エラーが起きることがあります。型の恩恵を最大限に受けるには、`"strict": true`を設定することを推奨します。

## `value`とイベントハンドラーの扱い（Handling `value` and event handlers）

ユーザーの入力に関わる多くのコンポーネントは、`value` propや、現在の`value`を含むイベントハンドラーを持っています。ほとんどの場合、その`value`はReactの中だけで扱われるため、オブジェクトや配列など、どんな型でもかまいません。

しかし、`Select`や`RadioGroup`のように、その型がコンポーネントの子要素によって決まる場合は、コンパイル時に型を検証できません。そのため、最も堅実な選択は`unknown`として型付けし、型をどう絞り込むかを開発者に任せることです。こうした場合にジェネリック型を使えるようにはしていません。理由は、[Reactで`event.target`がジェネリックでないのと同じ理由](https://github.com/DefinitelyTyped/DefinitelyTyped/issues/11508#issuecomment-256045682)です。

デモには、型キャストを使って型を付けたものもあります。型がすべて1つのファイルにまとまっていて、とても単純なので、これは受け入れられるトレードオフです。同じトレードオフを受け入れられるかは、各自で判断してください。ライブラリの型は、既定では厳密で、オプトインで緩くできます。

## `slotProps`で`data-*`属性を許可する（Allowing `data-*` attributes on `slotProps`）

既定では、スロットのpropsの型は任意の`data-*`属性を受け付けません。実行時にはDOMへ渡されるにもかかわらずです。これにより、型の範囲を狭く保ち、打ち間違いを検出できます。`slotProps`で`data-*`属性（`data-testid`のようなテスト用のロケーターなど）を許可するには、`DataAttributesOverrides`インターフェイスを拡張します。

```ts
// Accept any data-* attribute on every slot.
declare module '@mui/material/utils' {
  interface DataAttributesOverrides {
    [key: `data-${string}`]: string | number | boolean | undefined;
  }
}
```

すると、どのコンポーネントの`slotProps`でも、`data-*`属性が型検査を通ります。

```tsx
<Badge slotProps={{ badge: { 'data-testid': 'badge' } }} />
```

より厳密な取り決めにしたい場合は、使うキーだけを宣言します。キーを1つずつ列挙する手間はかかりますが、それらのキーで補完と打ち間違いの検査が効くようになります。

```ts
declare module '@mui/material/utils' {
  interface DataAttributesOverrides {
    'data-testid'?: string;
  }
}
```

:::message
【この本の注釈】補足：ここでの`declare module`はTypeScriptのモジュール拡張（module augmentation）という仕組みで、ライブラリが公開しているインターフェイスに自分の宣言を足します。`DataAttributesOverrides`は、MUI v9.6.0の型では`@mui/material/utils`から書き出されています（根拠：MUI v9.6.0の型`@mui/material/utils/index.d.ts`）。
:::

## `Theme`のカスタマイズ（Customization of `Theme`）

[テーマのカスタマイズのページ](https://mui.com/material-ui/customization/theming/#custom-variables)に移りました。

:::message
【この本の注釈】補足：移った先では、`Theme`と`ThemeOptions`にモジュール拡張で独自の変数を足す方法が説明されています（根拠：公式のThemingのページ）。
:::

## `component` propで起きる問題（Complications with the `component` prop）

TypeScriptのいくつかの制約のため、Material UIのコンポーネントをもとに独自のコンポーネントを作る場合、`component` propを使うと問題が起きることがあります。コンポーネントを組み合わせるには、おそらく次の2つの方法のどちらかを使う必要があります。

1. Material UIのコンポーネントをラップして拡張する
2. `styled()`ユーティリティを使ってコンポーネントのスタイルをカスタマイズする

1つめの方法を使う場合は、詳しくは[組み合わせのガイド](https://mui.com/material-ui/guides/composition/#with-typescript)を参照してください。

`styled()`ユーティリティを使う場合（`@mui/material`のものでも`@emotion/styled`のものでも同じです）は、次のように、できたコンポーネントの型をキャストする必要があります。

```tsx
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

const CustomButton = styled(Button)({
  // your custom styles go here
}) as typeof Button;
```

# 拡張できるテーマの作り方（Building extensible themes）

Material UIで拡張できるテーマを作る方法を説明します。

:::message
【この本の注釈】このページの要点
- ブランドのテーマのファイルから、トークン、コンポーネントの設定、テーマそのものを別々にexportします
- コンポーネントの設定は複数のファイルに分けると、使う側が必要なものだけをimportできます
- アプリのテーマでは、パレットなどのトークンはオブジェクトのスプレッド構文で、コンポーネントの`styleOverrides`は配列の構文で合わせます
- 2つのテーマを深くマージする関数は、最初のレンダーが遅くなるので勧められていません
:::

## はじめに（Introduction）

このガイドでは、Material UIでブランド固有のテーマを作り、それを使う複数のアプリで簡単に拡張やカスタマイズができるようにするための推奨事項を説明します。

## ブランドのテーマ（Branded theme）

ブランド固有のテーマの、信頼できる唯一の元になるものです。色、タイポグラフィ、スペーシングなどを通じて、ブランドの視覚的なアイデンティティを表します。

一般に、次のように、トークン、コンポーネント、ブランドのテーマを1つのファイルからexportすることを勧めます。

```js:brandedTheme.ts
import { createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';

export const brandedTokens: ThemeOptions = {
  palette: {
    primary: {
      main: '#000000',
    },
    secondary: {
      main: 'rgb(229, 229, 234)',
    },
  },
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily:
      'var(--font-primary, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif)',
  },
};

export const brandedComponents: ThemeOptions['components'] = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        minWidth: 'unset',
        textTransform: 'capitalize',
        '&:hover': {
          textDecoration: 'underline',
        },
      },
    },
  },
};

const brandedTheme = createTheme({
  ...brandedTokens,
  components: brandedComponents,
});

export default brandedTheme;
```

さらに最適化するなら、ブランドのコンポーネントを複数のファイルに分けられます。そうすると、テーマを使う側は、アプリで必要なものだけをimportできます。

```js:brandedButtons.ts
import type { ThemeOptions } from "@mui/material/styles";

export const buttonTheme: ThemeOptions["components"] = {
  MuiButtonBase: {},
  MuiButton: {},
  MuiIconButton: {},
};
```

```js:brandedTheme.ts
import { buttonTheme } from './brandedButtons';
// import other branded components as needed

export const brandedTokens: ThemeOptions = {}

export default createTheme({
  ...brandedTokens,
  components: {
    ...buttonTheme,
    // other branded components
  },
});
```

## アプリのテーマ（Application theme）

ブランドのテーマを使う側は、それをアプリでそのまま使うこともできますし、自分の用途に合うように拡張することもできます。ブランドのボタンを例にすると、使う側は次のようにホバーのスタイルをカスタマイズできます。

```js:appTheme.ts
import { createTheme } from '@mui/material/styles';
import { brandedTokens, brandedComponents } from './brandedTheme'; // or from an npm package.

const appTheme = createTheme({
  ...brandedTokens,
  palette: {
    ...brandedTokens.palette,
    primary: {
      main: '#1976d2',
    },
  },
  components: {
    ...brandedComponents,
    MuiButton: {
      styleOverrides: {
        root: [
          // Use array syntax to preserve the branded theme styles.
          brandedComponents?.MuiButton?.styleOverrides?.root,
          {
            '&:hover': {
              transform: 'translateY(-2px)',
            },
          },
        ],
      },
    },
  },
});
```

### ブランドのテーマをマージする（Merging branded theme）

ブランドのテーマをアプリのテーマとマージするときは、パレット、タイポグラフィ、shapeのようなトークンにはオブジェクトのスプレッド構文を使うことを勧めます。

コンポーネントには配列の構文を使い、ブランドのテーマにある[バリアント](https://mui.com/material-ui/customization/theme-components/#variants)、状態、疑似クラスのスタイルが残るようにします。

:::message alert
ブランドのテーマとアプリのテーマを深くマージするためのJavaScriptの関数やユーティリティは勧めません。

そうすると、アプリの最初のレンダーで性能の負担が増えます。影響の大きさはテーマの大きさによります。
:::

## 全体の例（Full example）

デモ「ExtensibleThemes」（[公式サイトで動きを見る](https://mui.com/material-ui/guides/building-extensible-themes/#full-example)）

```html-embed
<div class="mui-demo"><div class="x3"><span class="x0" role="button" style="letter-spacing: normal; text-align: center;">Branded Button</span><span class="x1" role="button" style="letter-spacing: normal; text-align: center;">App Button</span><span class="x2" role="button" style="letter-spacing: normal; text-align: center;">App 2 Button</span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}.x0{--variant-textColor:#000000;--variant-outlinedBorder:rgba(0,0,0,0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:var(--font-primary,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif);font-weight:500;line-height:1.75;border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);box-shadow:none;min-width:unset;text-transform:capitalize;font-size:1rem}.x1{--variant-textColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:var(--font-primary,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif);font-weight:500;line-height:1.75;border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);min-width:unset;text-transform:capitalize;font-size:1rem}.x2{--variant-textColor:#ffa726;--variant-outlinedBorder:rgba(255,167,38,0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:var(--font-primary,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif);font-weight:500;line-height:1.75;border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);box-shadow:none;min-width:unset;text-transform:capitalize;font-size:1rem;color:rgb(178,116,26)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{display:flex;flex-direction:column;gap:calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:900px){.x0{font-size:0.875rem}}@media (min-width:900px){.x1{font-size:0.875rem}}@media (min-width:900px){.x2{font-size:0.875rem}}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}</style>
```

```tsx
<ThemeProvider theme={brandedTheme}>
  <Button>Branded Button</Button>
</ThemeProvider>
<App1 />
<App2 />
```

:::details ExtensibleThemes.tsx（コードの全体、162行）
```tsx:ExtensibleThemes.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';

/**
 * Branded theme: you might want to export this as a separate file
 */
const brandedTokens: ThemeOptions = {
  palette: {
    primary: {
      main: '#000000',
    },
    secondary: {
      main: 'rgb(229, 229, 234)',
    },
  },
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily:
      'var(--font-primary, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif)',
  },
  shadows: [
    'none',
    '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    '0 2px 4px 0 rgb(0 0 0 / 0.06)',
    '0 2px 4px -1px rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
    '0 3px 5px -1px rgb(0 0 0 / 0.07), 0 1px 3px -1px rgb(0 0 0 / 0.05)',
    '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -1px rgb(0 0 0 / 0.05)',
    '0 5px 8px -2px rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.05)',
    '0 6px 10px -2px rgb(0 0 0 / 0.08), 0 3px 5px -2px rgb(0 0 0 / 0.06)',
    '0 8px 12px -3px rgb(0 0 0 / 0.09), 0 3px 6px -2px rgb(0 0 0 / 0.06)',
    '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 7px -3px rgb(0 0 0 / 0.07)',
    '0 12px 18px -4px rgb(0 0 0 / 0.11), 0 5px 9px -3px rgb(0 0 0 / 0.08)',
    '0 15px 22px -4px rgb(0 0 0 / 0.12), 0 6px 11px -4px rgb(0 0 0 / 0.09)',
    '0 18px 28px -5px rgb(0 0 0 / 0.13), 0 7px 13px -4px rgb(0 0 0 / 0.1)',
    '0 22px 34px -6px rgb(0 0 0 / 0.14), 0 8px 16px -5px rgb(0 0 0 / 0.11)',
    '0 26px 40px -7px rgb(0 0 0 / 0.15), 0 10px 19px -5px rgb(0 0 0 / 0.12)',
    '0 31px 47px -8px rgb(0 0 0 / 0.16), 0 12px 23px -6px rgb(0 0 0 / 0.13)',
    '0 36px 54px -9px rgb(0 0 0 / 0.17), 0 14px 27px -7px rgb(0 0 0 / 0.14)',
    '0 42px 62px -10px rgb(0 0 0 / 0.18), 0 16px 31px -8px rgb(0 0 0 / 0.15)',
    '0 48px 70px -11px rgb(0 0 0 / 0.2), 0 18px 36px -9px rgb(0 0 0 / 0.16)',
    '0 54px 78px -12px rgb(0 0 0 / 0.21), 0 20px 41px -10px rgb(0 0 0 / 0.17)',
    '0 60px 86px -13px rgb(0 0 0 / 0.22), 0 23px 46px -11px rgb(0 0 0 / 0.18)',
    '0 66px 94px -14px rgb(0 0 0 / 0.23), 0 26px 52px -12px rgb(0 0 0 / 0.19)',
    '0 72px 102px -15px rgb(0 0 0 / 0.24), 0 29px 58px -13px rgb(0 0 0 / 0.2)',
    '0 58px 82px -11px rgb(0 0 0 / 0.26), 0 21px 40px -11px rgb(0 0 0 / 0.22)',
  ],
};

const brandedComponents: ThemeOptions['components'] = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        minWidth: 'unset',
        textTransform: 'capitalize',
        fontSize: '1rem',
        '&:hover': {
          textDecoration: 'underline',
        },
        [theme.breakpoints.up('md')]: {
          fontSize: '0.875rem',
        },
      }),
    },
  },
};

const brandedTheme = createTheme({
  ...brandedTokens,
  components: brandedComponents,
});

/**
 * Application theme
 */
const appTheme = createTheme({
  ...brandedTokens,
  palette: {
    ...brandedTokens.palette,
    primary: {
      main: '#1976d2',
    },
  },
  components: {
    ...brandedComponents,
    MuiButton: {
      styleOverrides: {
        root: [
          brandedComponents?.MuiButton?.styleOverrides?.root,
          {
            transition: 'transform 0.2s ease-in-out',
            '&:hover': {
              transform: 'translateY(-2px)',
            },
          },
        ],
      },
    },
  },
});

function App1() {
  return (
    <ThemeProvider theme={appTheme}>
      <Button>App Button</Button>
    </ThemeProvider>
  );
}

const appTheme2 = createTheme({
  ...brandedTokens,
  palette: {
    ...brandedTokens.palette,
    primary: {
      main: '#ffa726',
    },
  },
  components: {
    ...brandedComponents,
    MuiButton: {
      defaultProps: {
        ...brandedComponents?.MuiButton?.defaultProps,
        variant: 'outlined',
      },
      styleOverrides: {
        root: [
          brandedComponents?.MuiButton?.styleOverrides?.root,
          ({ theme }) => ({
            color: theme.palette.primary.dark,
          }),
        ],
      },
    },
  },
});

function App2() {
  return (
    <ThemeProvider theme={appTheme2}>
      <Button>App 2 Button</Button>
    </ThemeProvider>
  );
}

export default function ExtensibleThemes() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <ThemeProvider theme={brandedTheme}>
        <Button>Branded Button</Button>
      </ThemeProvider>
      <App1 />
      <App2 />
    </Box>
  );
}
```
:::
