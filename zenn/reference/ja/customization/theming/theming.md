---
title: "Theming（テーマ設定）"
original: "Theming"
---

# テーマ設定（Theming）

<p class="description">テーマでMaterial UIをカスタマイズします。色やタイポグラフィなど、多くの項目を変えられます。</p>

テーマは、コンポーネントの色、面の暗さ、影の強さ、インク要素の適切な不透明度などを決めます。

テーマを使うと、アプリ全体の雰囲気をそろえられます。事業やブランドの具体的な要件に合わせて、プロジェクトのデザインのあらゆる面をカスタマイズできます。

アプリの間の一貫性を高めるため、ライトとダークの2種類のテーマを選べます。既定では、コンポーネントはライトのテーマを使います。

:::annot
このページの要点
- `createTheme()`で作ったテーマを`ThemeProvider`に渡すと、その下のコンポーネントに適用されます
- テーマには独自の変数を足せます。TypeScriptでは`Theme`と`ThemeOptions`をモジュール拡張で広げます。`vars`は自動で作られる欄なので使えません
- `ThemeProvider`は入れ子にでき、内側のテーマが外側を上書きします。関数を渡すと外側のテーマを広げられます
- `cssVariables: true`でテーマの値をCSS変数として出力し、コンポーネントはその変数を参照します
- APIとして`createTheme`、`responsiveFontSizes`、`enhanceHighContrast`、`unstable_createMuiStrictModeTheme`、`ThemeProvider`があります
:::

:::success
[Material UIのテーマ設定のエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-theming)を使うと、AIのコーディングアシスタントに`createTheme`、パレット、カラースキーム、CSS変数、TypeScriptの型の拡張についての文脈をすべて渡せます。
:::

## テーマプロバイダー（Theme provider）

Material UIのコンポーネントは、何も設定しなくてもライブラリの既定のテーマに従います。アプリに独自のテーマを入れるには`ThemeProvider`を使います。

`ThemeProvider`は[Reactのコンテキストの機能](https://react.dev/learn/passing-data-deeply-with-context)を使ってテーマをコンポーネントへ渡します。そのため、`ThemeProvider`がカスタマイズしたいコンポーネントの親になっている必要があります。詳しくは[APIの節](#themeprovider)を参照してください。

## テーマの設定の変数（Theme configuration variables）

テーマの設定の変数を変えることが、Material UIを要件に合わせるもっとも効果的な方法です。次の節で、主なテーマの変数を説明しています。

- [`.palette`](/material-ui/customization/palette/)
- [`.typography`](/material-ui/customization/typography/)
- [`.spacing`](/material-ui/customization/spacing/)
- [`.breakpoints`](/material-ui/customization/breakpoints/)
- [`.zIndex`](/material-ui/customization/z-index/)
- [`.transitions`](/material-ui/customization/transitions/)
- [`.components`](/material-ui/customization/theme-components/)

既定のテーマの全体は、[既定のテーマの節](/material-ui/customization/default-theme/)で確かめられます。

:::warning
テーマの値は、そのままスタイルシートに書き込まれます。利用者の入力からテーマを作る場合は、先に値を検証してください。[`sx`の動的な値](/system/getting-started/the-sx-prop/#dynamic-values)を参照してください。
:::

### 独自の変数（Custom variables）

Material UIのテーマを[MUI System](/system/getting-started/)や[ほかのスタイルの手段](/material-ui/integrations/interoperability/)と一緒に使う場合、テーマに変数を足しておくと、どこからでも使えて便利です。例を示します。

```jsx
const theme = createTheme({
  status: {
    danger: orange[500],
  },
});
```

:::warning
`vars`は[CSSテーマ変数](/material-ui/customization/css-theme-variables/overview/)のために自動で作られる欄です。値を渡そうとするとエラーになります。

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

{{"demo": "CustomStyles.js"}}

`theme.palette`に変数を足す方法は、[パレットのカスタマイズ](/material-ui/customization/palette/)を参照してください。

## テーマビルダー（Theme builder）

<video style="width: 320px;" autoplay muted loop playsinline width="640" height="360">
  <source src="/static/material-ui/studies.mp4" type="video/mp4" >
</video>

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

{{"demo": "ThemeNesting.js"}}

内側のテーマが外側のテーマを上書きします。関数を渡すと、外側のテーマを広げられます。

{{"demo": "ThemeNestingExtend.js"}}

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

```diff title="Button styles"
- color: #1976d2;
+ color: var(--mui-palette-primary-main);
```

この機能について詳しくは、[CSSテーマ変数のガイド](/material-ui/customization/css-theme-variables/overview/)を参照してください。

## API

### `createTheme(options, ...args) => theme`

受け取ったオプションをもとにテーマを作ります。作ったテーマは、[`ThemeProvider`](#themeprovider)にpropとして渡します。

#### 引数（Arguments）

1. `options`（_object_）：不完全なテーマのオブジェクトを受け取り、足りない部分を補います。
2. `...args`（_object[]_）：これらの引数を、返す予定のテーマに深くマージします。

:::warning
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

- `breakpoints`（_array\<string\>_ [省略可]）：既定は`['sm', 'md', 'lg']`です。[ブレークポイント](/material-ui/customization/breakpoints/)（の識別子）の配列です。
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
| theme&nbsp;\*    | union:&nbsp;object&nbsp;&#124;&nbsp;func | テーマのオブジェクトで、ふつうは[`createTheme()`](#createtheme-options-args-theme)の結果です。渡したテーマは既定のテーマとマージされます。関数を渡すと、外側のテーマを広げられます。 |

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
