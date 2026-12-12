---
title: "移行：v5の破壊的変更（スタイルとテーマ）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Breaking changes in v5, part one: styles and themes](https://mui.com/material-ui/migration/v5-style-changes/)
:::

# v5の破壊的変更 その1：スタイルとテーマ（Breaking changes in v5, part one: styles and themes）

このページは、Material UI v5で入った破壊的変更と、v4からの移行の方法をまとめた参照用のガイドです。このパートでは、スタイルとテーマに関わる変更を扱います。

:::message
【この本の注釈】このページの要点
- テーマの`styleOverrides`では、JSSの`$`の構文が使えないので、`.Mui-focused`のような状態のクラス名や、グローバルなクラス名に置き換えます
- v5の既定のスタイルのライブラリはEmotionで、JSSと併用するときは`StyledEngineProvider`の`injectFirst`でCSSの挿入順を整えます
- テーマの構造が変わり、`props`と`overrides`は`components`の下の`defaultProps`と`styleOverrides`に移りました。`adaptV4Theme`で段階的に移せます
- `makeStyles`や`withStyles`などのJSSの道具は`@mui/material/styles`から外れ、非推奨の`@mui/styles`から読み込みます
- 見出しに［codemod対応］と付いた変更はcodemodで自動的に直せます（原文では✅の印）
:::

## Material UI v5への移行（Material UI v5 migration）

1. [はじめに](https://mui.com/material-ui/migration/migration-v4/)
2. 破壊的変更 その1：スタイルとテーマ（このページ）
3. [破壊的変更 その2：コンポーネント](https://mui.com/material-ui/migration/v5-component-changes/)
4. [JSSからの移行](https://mui.com/material-ui/migration/migrating-from-jss/)
5. [トラブルシューティング](https://mui.com/material-ui/migration/troubleshooting/)

## 破壊的変更 その1（Breaking changes, part one）

Material UI v5には、v4からの破壊的変更がいくつもあります。その多くは、[移行の主なガイド](https://mui.com/material-ui/migration/migration-v4/)で説明している[codemod](https://mui.com/material-ui/migration/migration-v4/#run-codemods)で自動的に解決できます。

このドキュメントでは、v5でのスタイルとテーマに関わる破壊的変更をすべて挙げ、それぞれへの対処の仕方を説明します。

ここを終えたら、[v5の破壊的変更 その2：コンポーネント](https://mui.com/material-ui/migration/v5-component-changes/)に進んで、移行を続けてください。

:::message alert
codemodで処理される破壊的変更には、画面の右側の目次で✅の印が付いています。

移行の主なガイドの手順に従ってすでにcodemodを実行していれば、これらの項目についてはそれ以上の対応は要りません。

それ以外の変更は、すべて手で対応する必要があります。
:::

## テーマのstyleOverridesをEmotionに移す（Migrate theme styleOverrides to Emotion）

### ローカルのルールへの参照を書き換える（Refactor local rule references）

テーマで定義したスタイルの上書きは部分的には動くかもしれませんが、入れ子の要素へのスタイルの当て方には大事な違いがあります。

JSSで使っていた`$`の構文（ローカルのルールへの参照）は、Emotionでは動きません。これらのセレクターは、正しいクラスのセレクターに置き換える必要があります。

#### 状態のクラス名を置き換える（Replace state class names）

```diff
 const theme = createTheme({
   components: {
     MuiOutlinedInput: {
       styleOverrides: {
         root: {
-          '&$focused': {
+          '&.Mui-focused': {
             borderWidth: 1,
           }
         }
       }
     }
   }
 });
```

#### 入れ子のクラスのセレクターをグローバルなクラス名に置き換える（Replace nested classes selectors with global class names）

```diff
 const theme = createTheme({
   components: {
     MuiOutlinedInput: {
       styleOverrides: {
         root: {
-          '& $notchedOutline': {
+          '& .MuiOutlinedInput-notchedOutline': {
             borderWidth: 1,
           }
         }
       }
     }
   }
 });
```

:::message
コンポーネントごとに、そのコンポーネントの入れ子のクラスをすべて持つ`[component]Classes`という定数をエクスポートしています。

クラス名を直接書く代わりに、これを使えます。
:::

```diff
+import { outlinedInputClasses } from '@mui/material/OutlinedInput';

 const theme = createTheme({
   components: {
     MuiOutlinedInput: {
       styleOverrides: {
         root: {
-          '& $notchedOutline': {
+          [`& .${outlinedInputClasses.notchedOutline}`]: {
             borderWidth: 1,
           }
         }
       }
     }
   }
 });
```

使えるものの一覧は、[グローバルな状態のクラス名の一覧](https://mui.com/material-ui/customization/how-to-customize/#state-classes)を参照してください。

### 空白とカンマで区切る値の別の書き方を書き換える（Refactor alternative syntax for space- and comma-separated values）

JSSが対応している、空白やカンマで区切る値を配列で書く別の構文は、Emotionでは使えません。

#### 配列の値を文字列の値に置き換える（Replace array-based values with string-based values）

変更前

```jsx
const theme = createTheme({
  overrides: {
    MuiBox: {
      root: {
        background: [
          ['url(image1.png)', 'no-repeat', 'top'],
          ['url(image2.png)', 'no-repeat', 'center'],
          '!important',
        ],
      },
    },
  },
});
```

変更後

```jsx
const theme = createTheme({
  components: {
    MuiBox: {
      styleOverrides: {
        root: {
          background:
            'url(image1.png) no-repeat top, url(image2.png) no-repeat center !important',
        },
      },
    },
  },
});
```

数値には、必要に応じて単位を付けてください。

変更前

```jsx
const theme = createTheme({
  overrides: {
    MuiOutlinedInput: {
      root: {
        padding: [[5, 8, 6]],
      },
    },
  },
});
```

変更後

```jsx
const theme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          padding: '5px 8px 6px',
        },
      },
    },
  },
});
```

## ref

### refを転送しないクラスコンポーネントを書き換える（Refactor non-ref-forwarding class components）

`component` propや、直接の`children`に、refを転送しないクラスコンポーネントを渡すことには対応しなくなりました。

`unstable_createStrictModeTheme`を使っていた場合や、`React.StrictMode`で`findDOMNode`に関わる警告が出ていなかった場合は、これ以上の対応は要りません。

そうでない場合は、Compositionのガイドの[refの注意点](https://mui.com/material-ui/guides/composition/#caveat-with-refs)の節で移行の仕方を確かめてください。この変更は、`component` propを使っている場合や、`children`が要素であることを求めるコンポーネントに`children`を渡している場合（たとえば`<MenuList><CustomMenuItem /></MenuList>`）の、ほぼすべてのコンポーネントに関わります。

### refの型を具体的にする（Fix ref type specificity）

一部のコンポーネントでは、`ref`を渡すと型のエラーが出ることがあります。エラーを避けるには、具体的な要素の型を使います。たとえば`Card`は`ref`の型として`HTMLDivElement`を、`ListItem`は`HTMLLIElement`を求めます。

例を示します。

```diff
 import * as React from 'react';
 import Card from '@mui/material/Card';
 import ListItem from '@mui/material/ListItem';

 export default function SpecificRefType() {
-  const cardRef = React.useRef<HTMLElement>(null);
+  const cardRef = React.useRef<HTMLDivElement>(null);

-  const listItemRef = React.useRef<HTMLElement>(null);
+  const listItemRef = React.useRef<HTMLLIElement>(null);
   return (
     <div>
       <Card ref={cardRef}></Card>
       <ListItem ref={listItemRef}></ListItem>
     </div>
   );
 }
```

各コンポーネントが求める具体的な要素の型は次のとおりです。

#### @mui/material

- [Accordion](https://mui.com/material-ui/api/accordion/) - `HTMLDivElement`
- [Alert](https://mui.com/material-ui/api/alert/) - `HTMLDivElement`
- [Avatar](https://mui.com/material-ui/api/avatar/) - `HTMLDivElement`
- [ButtonGroup](https://mui.com/material-ui/api/button-group/) - `HTMLDivElement`
- [Card](https://mui.com/material-ui/api/card/) - `HTMLDivElement`
- [Dialog](https://mui.com/material-ui/api/dialog/) - `HTMLDivElement`
- [ImageList](https://mui.com/material-ui/api/image-list/) - `HTMLUListElement`
- [List](https://mui.com/material-ui/api/list/) - `HTMLUListElement`
- [Tab](https://mui.com/material-ui/api/tab/) - `HTMLDivElement`
- [Tabs](https://mui.com/material-ui/api/tabs/) - `HTMLDivElement`
- [ToggleButton](https://mui.com/material-ui/api/toggle-button/) - `HTMLButtonElement`

#### @mui/lab

- [Timeline](https://mui.com/material-ui/api/timeline/) - `HTMLUListElement`

## スタイルのライブラリ（Style library）

### CSSの挿入順を調整する［codemod対応］（Adjust CSS injection order）

v5で既定で使うスタイルのライブラリは[Emotion](https://emotion.sh/docs/introduction)です。

Material UIのコンポーネントのスタイルの上書きにJSSを使っていた場合（たとえば`makeStyles`で作ったもの）は、CSSの挿入順に気を付ける必要があります。JSSの`<style`>要素は、`<head>`の中で、Emotionの`<style>`要素のあとに挿入する必要があります。

そのためには、次のように、コンポーネントのツリーの最上位に、`injectFirst`のオプションを付けた`StyledEngineProvider`を置きます。

```jsx
import * as React from 'react';
import { StyledEngineProvider } from '@mui/material/styles';

export default function GlobalCssPriority() {
  return (
    {/* Inject Emotion before JSS */}
    <StyledEngineProvider injectFirst>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </StyledEngineProvider>
  );
}
```

:::message
【この本の注釈】補足：原文の「JSS `<style`>' elements」は、バッククォートの位置がずれていて、`<style>`要素のことを指しています。訳でもインラインコードの区切りは原文のままにしています（根拠：公式のBreaking changes in v5, part oneのページの原文）。
:::

### createCacheにprependを足す［codemod対応］（Add prepend to createCache）

独自のキャッシュを持ち、アプリのスタイルにEmotionを使っている場合、そのキャッシュはMaterial UIが用意するキャッシュを上書きします。

挿入順を正しくするには、次のように`createCache`に`prepend`のオプションを足します。

```diff
 import * as React from 'react';
 import { CacheProvider } from '@emotion/react';
 import createCache from '@emotion/cache';

 const cache = createCache({
   key: 'css',
+  prepend: true,
 });

 export default function PlainCssPriority() {
   return (
     <CacheProvider value={cache}>
       {/* Your component tree. Now you can override Material UI's styles. */}
     </CacheProvider>
   );
 }
```

:::message alert
styled-componentsを使い、独自の`target`を持つ`StyleSheetManager`を置いている場合は、そのtargetがHTMLの`<head>`の最初の要素になるようにしてください。

その方法は、`@mui/styled-engine-sc`パッケージの[`StyledEngineProvider`の実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.ts)で確かめられます。
:::

## テーマの構造（Theme structure）

### adaptV4Themeヘルパーを足す［codemod対応］（Add adaptV4Theme helper）

v5でテーマの構造が変わりました。テーマの形を更新する必要があります。移行を滑らかにするために、`adaptV4Theme`ヘルパーを使うと、テーマの変更の一部を新しいテーマの構造へ少しずつ移せます。

```diff
-import { createMuiTheme } from '@mui/material/styles';
+import { createTheme, adaptV4Theme } from '@mui/material/styles';

-const theme = createMuiTheme({
+const theme = createTheme(adaptV4Theme({
   // v4 theme
-});
+}));
```

:::message alert
このアダプターが扱うのは、`createTheme()`の入力の引数だけです。テーマを作ったあとでその形を変えている場合は、構造を手で移す必要があります。
:::

アダプターは次の変更に対応しています。

### guttersを外す（Remove gutters）

「gutters」という抽象化は、価値があると言えるほど頻繁には使われていませんでした。

```diff
-theme.mixins.gutters(),
+paddingLeft: theme.spacing(2),
+paddingRight: theme.spacing(2),
+[theme.breakpoints.up('sm')]: {
+  paddingLeft: theme.spacing(3),
+  paddingRight: theme.spacing(3),
+},
```

### pxの接尾辞を外す［codemod対応］（Remove px suffix）

`theme.spacing`は、既定で、px単位の付いた1つの値を返すようになりました。この変更で、styled-componentsやEmotionとの組み合わせがよくなります。

変更前：

```js
theme.spacing(2) => 16
```

変更後：

```js
theme.spacing(2) => '16px'
```

### theme.palette.typeの名前を変える［codemod対応］（Rename theme.palette.type）

`theme.palette.type`のキーは、この機能を表すときによく使われる「ダークモード」という用語に合わせるために、`theme.palette.mode`に名前が変わりました。

```diff
 import { createTheme } from '@mui/material/styles';
-const theme = createTheme({ palette: { type: 'dark' } }),
+const theme = createTheme({ palette: { mode: 'dark' } }),
```

### theme.palette.infoの既定の色が変わった（Change default theme.palette.info colors）

`theme.palette.info`の既定の色は、ライトとダークの両方のモードで、アクセシビリティの基準AAのコントラスト比を満たすように変わりました。

```diff
  info = {
-  main: cyan[500],
+  main: lightBlue[700], // lightBlue[400] in "dark" mode

-  light: cyan[300],
+  light: lightBlue[500], // lightBlue[300] in "dark" mode

-  dark: cyan[700],
+  dark: lightBlue[900], // lightBlue[700] in "dark" mode
  }
```

### theme.palette.successの既定の色が変わった（Change default theme.palette.success colors）

`theme.palette.success`の既定の色は、ライトとダークの両方のモードで、アクセシビリティの基準AAのコントラスト比を満たすように変わりました。

```diff
  success = {
-  main: green[500],
+  main: green[800], // green[400] in "dark" mode

-  light: green[300],
+  light: green[500], // green[300] in "dark" mode

-  dark: green[700],
+  dark: green[900], // green[700] in "dark" mode
  }
```

### theme.palette.warningの既定の色が変わった（Change default theme.palette.warning colors）

`theme.palette.warning`の既定の色は、ライトとダークの両方のモードで、アクセシビリティの基準AAのコントラスト比を満たすように変わりました。

```diff
  warning = {
-  main: orange[500],
+  main: '#ED6C02', // orange[400] in "dark" mode

-  light: orange[300],
+  light: orange[500], // orange[300] in "dark" mode

-  dark: orange[700],
+  dark: orange[900], // orange[700] in "dark" mode
  }
```

### theme.palette.text.hintのキーを戻す（必要な場合）（Restore theme.palette.text.hint key (if needed)）

`theme.palette.text.hint`のキーはMaterial UIのコンポーネントで使われていなかったので、削除しました。このキーに頼っている場合は、次のように足し直せます。

```diff
  import { createTheme } from '@mui/material/styles';

-const theme = createTheme(),
+const theme = createTheme({
+  palette: { text: { hint: 'rgba(0, 0, 0, 0.38)' } },
+});
```

### コンポーネントの定義の構造を変える（Restructure component definitions）

テーマの中のコンポーネントの定義は、見つけやすくするために、`components`キーの下にまとめる構造に変わりました。

#### 1. props

```diff
 import { createTheme } from '@mui/material/styles';

 const theme = createTheme({
-  props: {
-    MuiButton: {
-      disableRipple: true,
-    },
-  },
+  components: {
+    MuiButton: {
+      defaultProps: {
+        disableRipple: true,
+      },
+    },
+  },
 });
```

#### 2. overrides

```diff
 import { createTheme } from '@mui/material/styles';

 const theme = createTheme({
-  overrides: {
-    MuiButton: {
-      root: { padding: 0 },
-    },
-  },
+  components: {
+    MuiButton: {
+      styleOverrides: {
+        root: { padding: 0 },
+      },
+    },
+  },
 });
```

## @mui/styles

### ThemeProviderのインポートを更新する（Update ThemeProvider import）

`@mui/styles`のユーティリティを`@mui/material`と一緒に使っている場合は、`@mui/styles`の`ThemeProvider`を、`@mui/material/styles`からエクスポートされているものに置き換えてください。

こうすると、コンテキストで渡した`theme`を、`makeStyles`や`withStyles`などの`@mui/styles`からエクスポートされているスタイルのユーティリティと、Material UIのコンポーネントの両方で使えます。

```diff
-import { ThemeProvider } from '@mui/styles';
+import { ThemeProvider } from '@mui/material/styles';
```

`@mui/styles`のユーティリティでは`defaultTheme`が使えなくなったので、アプリのルートに必ず`ThemeProvider`を置いてください。

### DefaultThemeのモジュール拡張を足す（TypeScript）［codemod対応］（Add module augmentation for DefaultTheme (TypeScript)）

`@mui/styles`パッケージは、`@mui/material/styles`の一部ではなくなりました。

`@mui/styles`を`@mui/material`と一緒に使っている場合は、`DefaultTheme`のモジュール拡張を足す必要があります。

```ts
// in the file where you are creating the theme (invoking the function `createTheme()`)
import { Theme } from '@mui/material/styles';

declare module '@mui/styles' {
  interface DefaultTheme extends Theme {}
}
```

## @mui/material/colors

### 色のインポートを変える［codemod対応］（Change color imports）

2階層以上の入れ子のインポートは非公開です。たとえば、`@mui/material/colors/red`から`red`をインポートすることはできなくなりました。

```diff
-import red from '@mui/material/colors/red';
+import { red } from '@mui/material/colors';
```

## @mui/material/styles

### fadeの名前をalphaに変える［codemod対応］（Rename fade to alpha）

`fade()`は、働きをより正確に表すために、`alpha()`に名前が変わりました。

以前の名前は、入力の色がすでにアルファ値を持っているときに混乱を招いていました。このヘルパーは、色のアルファ値を上書きします。

```diff
-import { fade } from '@mui/material/styles';
+import { alpha } from '@mui/material/styles';

  const classes = makeStyles(theme => ({
-  backgroundColor: fade(theme.palette.primary.main, theme.palette.action.selectedOpacity),
+  backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
  }));
```

### createStylesのインポートを更新する［codemod対応］（Update createStyles import）

`@mui/material/styles`の`createStyles`関数は、`@mui/styles`からエクスポートされているものに移りました。これは、Material UIのnpmパッケージから`@mui/styles`への依存をなくすために必要な変更です。

```diff
-import { createStyles } from '@mui/material/styles';
+import { createStyles } from '@mui/styles';
```

### createGenerateClassNameのインポートを更新する［codemod対応］（Update createGenerateClassName import）

`createGenerateClassName`関数は、`@mui/material/styles`からエクスポートされなくなりました。使い続ける必要がある場合は、非推奨の`@mui/styles`パッケージからインポートできます。

```diff
-import { createGenerateClassName } from '@mui/material/styles';
+import { createGenerateClassName } from '@mui/styles';
```

`@mui/styles`を使わずに独自のクラス名を作る方法は、[ClassName Generator](https://mui.com/material-ui/experimental-api/classname-generator/)で詳しく確かめてください。

### createMuiThemeの名前を変える［codemod対応］（Rename createMuiTheme）

`createMuiTheme`関数は、`ThemeProvider`と組み合わせて使うときにわかりやすくするために、`createTheme()`に名前が変わりました。

```diff
-import { createMuiTheme } from '@mui/material/styles';
+import { createTheme } from '@mui/material/styles';

-const theme = createMuiTheme({
+const theme = createTheme({
```

### MuiThemeProviderのインポートを更新する［codemod対応］（Update MuiThemeProvider import）

`MuiThemeProvider`コンポーネントは、`@mui/material/styles`からエクスポートされなくなりました。代わりに`ThemeProvider`を使ってください。

```diff
-import { MuiThemeProvider } from '@mui/material/styles';
+import { ThemeProvider } from '@mui/material/styles';
```

### jssPresetのインポートを更新する［codemod対応］（Update jssPreset import）

`jssPreset`オブジェクトは、`@mui/material/styles`からエクスポートされなくなりました。使い続ける必要がある場合は、非推奨の`@mui/styles`パッケージからインポートできます。

```diff
-import { jssPreset } from '@mui/material/styles';
+import { jssPreset } from '@mui/styles';
```

### makeStylesのインポートを更新する［codemod対応］（Update `makeStyles` import）

Material UI v5はJSSを使わないので、JSSに基づく`makeStyles`ユーティリティは`@mui/material/styles`からエクスポートされなくなりました。アプリをJSSから移している間は、コンポーネントをさらに書き換える前の一時的な手段として、この非推奨のユーティリティを`@mui/styles/makeStyles`からインポートできます。

`defaultTheme`が使えなくなったので、アプリのルートに必ず`ThemeProvider`を置いてください。

このユーティリティを`@mui/material`と一緒に使っている場合は、代わりに`@mui/material/styles`の`ThemeProvider`コンポーネントを使うことをおすすめします。

```diff
-import { makeStyles } from '@mui/material/styles';
+import { makeStyles } from '@mui/styles';
+import { createTheme, ThemeProvider } from '@mui/material/styles';

+const theme = createTheme();
  const useStyles = makeStyles((theme) => ({
    background: theme.palette.primary.main,
  }));
  function Component() {
    const classes = useStyles();
    return <div className={classes.root} />
  }

  // In the root of your app
  function App(props) {
-  return <Component />;
+  return <ThemeProvider theme={theme}><Component {...props} /></ThemeProvider>;
  }
```

### ServerStyleSheetsのインポートを更新する［codemod対応］（Update ServerStyleSheets import）

`ServerStyleSheets`コンポーネントは、`@mui/material/styles`からエクスポートされなくなりました。使い続ける必要がある場合は、非推奨の`@mui/styles`パッケージからインポートできます。

```diff
-import { ServerStyleSheets } from '@mui/material/styles';
+import { ServerStyleSheets } from '@mui/styles';
```

### styled

Material UI v5はJSSを使わないので、`@mui/material/styles`がエクスポートしていたJSSに基づく`styled`ユーティリティは、Emotionに基づく同等のユーティリティに置き換わりました。こちらは後方互換性がありません。アプリをJSSから移している間は、コンポーネントをさらに書き換える前の一時的な手段として、JSSに基づくユーティリティを非推奨の`@mui/styles`パッケージからインポートできます。

`defaultTheme`が使えなくなったので、アプリのルートに必ず`ThemeProvider`を置いてください。

このユーティリティを`@mui/material`と一緒に使っている場合は、代わりに`@mui/material/styles`の`ThemeProvider`コンポーネントを使うことをおすすめします。

```diff
-import { styled } from '@mui/material/styles';
+import { styled } from '@mui/styles';
+import { createTheme, ThemeProvider } from '@mui/material/styles';

+const theme = createTheme();
  const MyComponent = styled('div')(({ theme }) => ({ background: theme.palette.primary.main }));

  function App(props) {
-  return <MyComponent />;
+  return <ThemeProvider theme={theme}><MyComponent {...props} /></ThemeProvider>;
  }
```

### StylesProviderのインポートを更新する［codemod対応］（Update StylesProvider import）

`StylesProvider`コンポーネントは、`@mui/material/styles`からエクスポートされなくなりました。使い続ける必要がある場合は、非推奨の`@mui/styles`パッケージからインポートできます。

```diff
-import { StylesProvider } from '@mui/material/styles';
+import { StylesProvider } from '@mui/styles';
```

### useThemeVariantsのインポートを更新する［codemod対応］（Update useThemeVariants import）

`useThemeVariants`フックは、`@mui/material/styles`からエクスポートされなくなりました。使い続ける必要がある場合は、非推奨の`@mui/styles`パッケージからインポートできます。

```diff
-import { useThemeVariants } from '@mui/material/styles';
+import { useThemeVariants } from '@mui/styles';
```

### withStylesのインポートを更新する［codemod対応］（Update withStyles import）

Material UI v5はJSSを使わないので、JSSに基づく`withStyles`ユーティリティは`@mui/material/styles`からエクスポートされなくなりました。アプリをJSSから移している間は、コンポーネントをさらに書き換える前の一時的な手段として、この非推奨のユーティリティを`@mui/styles/withStyles`からインポートできます。

`defaultTheme`が使えなくなったので、アプリのルートに必ず`ThemeProvider`を置いてください。

このユーティリティを`@mui/material`と一緒に使っている場合は、代わりに`@mui/material/styles`の`ThemeProvider`コンポーネントを使ってください。

```diff
-import { withStyles } from '@mui/material/styles';
+import { withStyles } from '@mui/styles';
+import { createTheme, ThemeProvider } from '@mui/material/styles';

+const defaultTheme = createTheme();
  const MyComponent = withStyles((props) => {
    const { classes, className, ...other } = props;
    return <div className={clsx(className, classes.root)} {...other} />
  })(({ theme }) => ({ root: { background: theme.palette.primary.main }}));

  function App() {
-  return <MyComponent />;
+  return <ThemeProvider theme={defaultTheme}><MyComponent /></ThemeProvider>;
  }
```

### innerRefをrefに置き換える［codemod対応］（Replace innerRef with ref）

`innerRef` propを`ref` propに置き換えてください。refは内側のコンポーネントへ自動的に転送されるようになりました。

```diff
  import * as React from 'react';
  import { withStyles } from '@mui/styles';

  const MyComponent = withStyles({
    root: {
      backgroundColor: 'red',
    },
  })(({ classes }) => <div className={classes.root} />);

  function MyOtherComponent(props) {
    const ref = React.useRef();
-  return <MyComponent innerRef={ref} />;
+  return <MyComponent ref={ref} />;
  }
```

### withThemeのインポートを更新する（Update withTheme import）

`withTheme`というHOCのユーティリティは、`@mui/material/styles`パッケージから削除されました。代わりに`@mui/styles/withTheme`を使えます。

`defaultTheme`が使えなくなったので、アプリのルートに必ず`ThemeProvider`を置いてください。

このユーティリティを`@mui/material`と一緒に使っている場合は、代わりに`@mui/material/styles`の`ThemeProvider`コンポーネントを使うことをおすすめします。

```diff
-import { withTheme } from '@mui/material/styles';
+import { withTheme } from '@mui/styles';
+import { createTheme, ThemeProvider } from '@mui/material/styles';

+const theme = createTheme();
  const MyComponent = withTheme(({ theme }) => <div>{theme.direction}</div>);

  function App(props) {
-  return <MyComponent />;
+  return <ThemeProvider theme={theme}><MyComponent {...props} /></ThemeProvider>;
  }
```

### withWidthを外す［codemod対応］（Remove withWidth）

このHOCは削除されました。この機能が必要な場合は、[`useMediaQuery`フックを使う代わりの方法](https://mui.com/material-ui/react-use-media-query/#migrating-from-withwidth)を試してください。

## @mui/icons-material

### GitHubのアイコンを小さくした（Reduce GitHub icon size）

GitHubのアイコンは、ほかのアイコンの大きさに合わせるために、幅が24pxから22pxに小さくなりました。

## @material-ui/pickers

`@material-ui/pickers`からv5への移行には、[専用のページ](https://mui.com/material-ui/migration/pickers-migration/)があります。

## System

### gapのpropsの名前を変える［codemod対応］（Rename gap props）

次のシステムの関数とプロパティは、非推奨のCSSとみなされているため、名前が変わりました。

- `gridGap`は`gap`に変わります
- `gridRowGap`は`rowGap`に変わります
- `gridColumnGap`は`columnGap`に変わります

### gapのpropsにスペーシングの単位を付ける［codemod対応］（Add spacing units to gap props）

`gap`、`rowGap`、`columnGap`には、スペーシングの単位を使います。以前に数値を使っていた場合は、`theme.spacing`による新しい変換を通さないように、pxを明示する必要があります。

```diff
  <Box
-  gap={2}
+  gap="2px"
  >
```

styled-componentsやEmotionの`css` propとぶつからないように、`css` propを`sx`に置き換えてください。

```diff
-<Box css={{ color: 'primary.main' }} />
+<Box sx={{ color: 'primary.main' }} />
```

:::message alert
システムのgridの関数は、v4ではドキュメントに書かれていませんでした。
:::
