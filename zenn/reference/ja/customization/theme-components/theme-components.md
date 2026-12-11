---
title: "テーマでのコンポーネントの設定（Themed components）"
original: "Themed components"
---

# テーマでのコンポーネントの設定（Themed components）

<p class="description">テーマの中でコンポーネントのキーを使うと、そのコンポーネントのスタイルや既定のpropsなどをカスタマイズできます。</p>

テーマの`components`のキーは、アプリ全体でスタイルの一貫性を保つのに役立ちます。ただし、テーマはツリーシェイキングできないため、大きくカスタマイズするときは新しいコンポーネントを作るほうを選んでください。

:::annot
このページの要点
- テーマの`components`の`defaultProps`で、コンポーネントのpropsの既定値をアプリ全体で変えられます
- `styleOverrides`はスロットの名前をキーにして、既定のスタイルを上書きします
- 特定のpropsのときだけスタイルを当てるには、スロットの中の`variants`に`props`と`style`を書きます。`props`はコールバックにもできます
- スロットのコールバックで`ownerState`を読む書き方は非推奨で、`variants`に移します
- テーマで当てたスタイルは、詳細度の高い`sx`のpropで上書きできます
:::

## テーマの既定のprops（Theme default props）

Material UIのすべてのコンポーネントは、propsごとに既定値を持っています。これらの既定値を変えるには、テーマの`components`のキーの中にある`defaultProps`のキーを使います。

```js
const theme = createTheme({
  components: {
    // Name of the component
    MuiButtonBase: {
      defaultProps: {
        // The props to change the default for.
        disableRipple: true, // No more ripple, on the whole application 💣!
      },
    },
  },
});
```

{{"demo": "DefaultProps.js"}}

TypeScriptと[ラボのコンポーネント](/material-ui/about-the-lab/)を使っているときは、[それらのスタイルを上書きする方法についてのこの記事](/material-ui/about-the-lab/#typescript)を確かめてください。

## テーマのスタイルの上書き（Theme style overrides）

テーマの`styleOverrides`のキーを使うと、Material UIのどのコンポーネントでも既定のスタイルを変えられます。

`styleOverrides`には、キーとしてスロットの名前（いちばん外側の要素を対象にするときは`root`）を、値としてCSSのプロパティを持つオブジェクトを渡す必要があります。値には入れ子のCSSセレクターも使えます。

```js
const theme = createTheme({
  components: {
    // Name of the component
    MuiButton: {
      styleOverrides: {
        // Name of the slot
        root: {
          // Some CSS
          fontSize: '1rem',
        },
      },
    },
  },
});
```

{{"demo": "GlobalThemeOverride.js"}}

:::annot
補足：コンポーネントごとのスロットの名前は、各コンポーネントのAPIドキュメントのスロットの節で確かめられます。スロットの考え方は、公式の「コンポーネントの構造の上書き」のページで説明されています（根拠：公式のOverriding component structureのページ）。
:::

### バリアント（Variants）

ほとんどのコンポーネントには、見た目に影響するデザインに関わるpropsがあります。たとえば、Cardコンポーネントには`variant`のpropがあり、値に`outlined`を選ぶと枠線が付きます。

特定のpropに応じてスタイルを上書きしたいときは、対象のスロットの中で`variants`のキーを使い、`props`と`style`のキーを持つものを書きます。コンポーネントの`props`が一致すると、その`style`が当たります。

上書きの定義は配列で書きます。また、優先させたいスタイルは必ず後ろに並べてください。

#### 既存のpropsに応じてスタイルを上書きする（Overriding styles based on existing props）

次の例は、`outlined`のCardの枠線を太くするものです。

```js
const theme = createTheme({
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: {
                borderWidth: '3px',
              },
            },
          ],
        },
      },
    },
  },
});
```

#### 新しい値に応じてスタイルを足す（Adding styles based on new values）

次の例は、Buttonコンポーネントに新しいバリアント`dashed`を足すものです。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              // `dashed` is an example value, it can be any name.
              props: { variant: 'dashed' },
              style: {
                textTransform: 'none',
                border: `2px dashed ${blue[500]}`,
              },
            },
          ],
        },
      },
    },
  },
});
```

#### 既存のpropsと新しいpropsに応じてスタイルを上書きする（Overriding styles based on existing and new props）

次の例は、Buttonのバリアントが`dashed`（新しいバリアント）で、色が`secondary`（既存の色）のときにスタイルを上書きするものです。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'dashed', color: 'secondary' },
              style: {
                border: `4px dashed ${red[500]}`,
              },
            },
          ],
        },
      },
    },
  },
});
```

TypeScriptを使っているときは、[モジュール拡張](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation)を使って新しいバリアントや色を宣言する必要があります。

<!-- Tested with packages/mui-material/test/typescript/augmentation/themeComponents.spec.ts -->

```tsx
declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
  }
}
```

{{"demo": "GlobalThemeVariants.js"}}

バリアントの`props`はコールバックとしても書けます。これを使うと、条件に応じてスタイルを当てられます。プロパティが特定の値を持たないときにスタイルを当てるのに役立ちます。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: (props) =>
                props.variant === 'dashed' && props.color !== 'secondary',
              style: {
                textTransform: 'none',
                border: `2px dashed ${blue[500]}`,
              },
            },
          ],
        },
      },
    },
  },
});
```

### スロットのownerStateのコールバック（非推奨）（Slot ownerState callback (deprecated)）

コールバックを使ってスロットの`ownerState`を参照する書き方は非推奨になりました。代わりに[バリアント](#variants)を使ってください。

```diff
 const theme = createTheme({
   components: {
     MuiButton: {
       styleOverrides: {
-        root: ({ ownerState, theme }) => ({ ... }),
+        root: {
+          variants: [...],
         },
       },
     },
   },
 });
```

### `sx`の構文（実験的）（The `sx` syntax (experimental)）

`sx`のpropは、テーマのオブジェクトを参照する独自のスタイルを書くための近道として働きます。このpropを使うと、CSSを拡張した書き方でインラインのスタイルを書けます。詳しくは、[`sx`のpropの考え方](/system/getting-started/the-sx-prop/)と、[`sx`と`styled`のユーティリティの違い](/system/styled/#difference-with-the-sx-prop)を参照してください。

`styleOverrides`のキーの中で`sx`のpropを使うと、CSSの短縮の書き方で、テーマの中のスタイルを変えられます。コンポーネントですでに`sx`のpropを使っているときは特に便利です。テーマでも同じ構文を使えるので、両者の間でスタイルをすばやく移せます。

:::info
`sx`のpropは、Material UI v5からコンポーネントをカスタマイズするための安定した機能ですが、テーマのオブジェクトの中で直接使う場合は、まだ「実験的」とみなされています。
:::

{{"demo": "GlobalThemeOverrideSx.js", "defaultCodeOpen": false}}

```tsx
const finalTheme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) =>
          theme.unstable_sx({
            px: 1,
            py: 0.25,
            borderRadius: 1,
          }),
        label: {
          padding: 'initial',
        },
        icon: ({ theme }) =>
          theme.unstable_sx({
            mr: 0.5,
            ml: '-2px',
          }),
      },
    },
  },
});
```

### 詳細度（Specificity）

テーマでコンポーネントをカスタマイズした場合でも、`sx`のpropでさらに上書きできます。`sx`のpropのほうがCSSの詳細度が高いためです。テーマの中で実験的な`sx`の構文を使っている場合も同じです。

:::annot
補足：v9.6.0では、`sx`のスタイルと`styleOverrides`のスタイルは同じ1つのクラスに書き出され、`sx`のほうが後ろに置かれます。`styleOverrides`の側で`&.Mui-disabled`のように詳細度を上げた指定には、`sx`の同じプロパティは勝ちません（根拠：MUI v9.6.0で描いたCSS）。
:::

## テーマの変数（Theme variables）

すべてのコンポーネントのインスタンスの見た目を上書きするもう1つの方法は、[テーマの設定の変数](/material-ui/customization/theming/#theme-configuration-variables)を調整することです。

```js
const theme = createTheme({
  typography: {
    button: {
      fontSize: '1rem',
    },
  },
});
```

{{"demo": "ThemeVariables.js"}}
