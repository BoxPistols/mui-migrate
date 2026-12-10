---
title: "移行：JSSからの移行"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Migrating from JSS (optional)](https://mui.com/material-ui/migration/migrating-from-jss/)
:::

# JSSからの移行（任意）（Migrating from JSS (optional)）

このガイドでは、Material UIをv4からv5に上げるときに、JSSからEmotionへ移行する方法を説明します。

:::message
【この本の注釈】このページの要点
- v5では、既定のスタイルの仕組みがJSSからEmotion（またはstyled-components）に替わりました。v5に上げたあとも、`makeStyles`や`withStyles`などのJSSは使い続けられます
- 移行の方法は2つあり、1つめの`styled`か`sx`のAPIを使う方法が勧められています。どちらにもcodemodがあります
- 2つめの方法は、`makeStyles`に近いAPIを持つtss-reactを使うものです。tss-reactはMUIが保守しているものではありません
- すべてのスタイルを移したら`@mui/styles`を外します。`@emotion/styled`は`@mui/material`のpeer dependencyなので残します
:::

## Material UI v5への移行（Material UI v5 migration）

1. [はじめに](https://mui.com/material-ui/migration/migration-v4/)
2. [破壊的変更その1：スタイルとテーマ](https://mui.com/material-ui/migration/v5-style-changes/)
3. [破壊的変更その2：コンポーネント](https://mui.com/material-ui/migration/v5-component-changes/)
4. JSSからの移行（このページ）
5. [トラブルシューティング](https://mui.com/material-ui/migration/troubleshooting/)

## JSSからEmotionへの移行（Migrating from JSS to Emotion）

v5での最も大きな変更の1つは、既定のスタイルの仕組みがJSSから[Emotion](https://emotion.sh/docs/introduction)（代わりに[styled-components](https://styled-components.com/)も使えます）に置き換わったことです。

v5に移行したあとも、コンポーネントの上書きを足すのにJSS（たとえば`makeStyles`、`withStyles`）を使い続けられます。そのうえで、新しいスタイルエンジンに移りたくなったら、いつでもコンポーネントを少しずつ書き換えられます。

:::message

Next.jsを使っていて、EmotionとJSSの両方でSSRが動くように設定する方法がわからない場合は、この[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-nextjs-ts-v4-v5-migration)を参照してください。
:::

この文書では、JSSから移行するのに必要な手順をすべて見ていきます。

次の2つの方法のどちらも使えますが、1つめのほうが望ましいとされています。

### 1. styledかsxのAPIを使う（1. Use styled or sx API）

#### codemod（Codemod）

JSSのスタイルを`styled` APIに移すのを助ける[codemod](https://github.com/mui/material-ui/blob/master/packages/mui-codemod/README.md#jss-to-styled)を用意しています。ただし、この方法ではCSSの詳細度が上がります。

:::message
ふつうは、このような書き方でスタイルを書くことはありません。ただ、これがcodemodで作れる最善の変換でした。

あとで整えたい場合は、下の節に示す例を参考にできます。
:::

```bash
npx @mui/codemod@latest v5.0.0/jss-to-styled <path>
```

変換の例です。

```diff
 import Typography from '@mui/material/Typography';
-import makeStyles from '@mui/styles/makeStyles';
+import { styled } from '@mui/material/styles';

-const useStyles = makeStyles((theme) => ({
-  root: {
-    display: 'flex',
-    alignItems: 'center',
-    backgroundColor: theme.palette.primary.main
-  },
-  cta: {
-    borderRadius: theme.shape.radius
-  },
-  content: {
-    color: theme.palette.common.white,
-    fontSize: 16,
-    lineHeight: 1.7
-  },
-}))
+const PREFIX = 'MyCard';
+const classes = {
+  root: `${PREFIX}-root`,
+  cta: `${PREFIX}-cta`,
+  content: `${PREFIX}-content`,
+}
+const Root = styled('div')(({ theme }) => ({
+  [`&.${classes.root}`]: {
+    display: 'flex',
+    alignItems: 'center',
+    backgroundColor: theme.palette.primary.main
+  },
+  [`& .${classes.cta}`]: {
+    borderRadius: theme.shape.radius
+  },
+  [`& .${classes.content}`]: {
+    color: theme.palette.common.white,
+    fontSize: 16,
+    lineHeight: 1.7
+  },
+}))

 export const MyCard = () => {
-  const classes = useStyles();
   return (
-    <div className={classes.root}>
+    <Root className={classes.root}>
       {/* The benefit of this approach is that the code inside Root stays the same. */}
       <Typography className={classes.content}>...</Typography>
       <Button className={classes.cta}>Go</Button>
-    </div>
+    </Root>
   )
 }
```

:::message
このcodemodは、少しのファイルに対して実行し、変更を確かめてから先へ進めてください。場合によっては変換のあとにコードを直す必要があり、このcodemodはすべての場合には対応していないためです。
:::

#### 手作業（Manual）

レスポンシブなスタイルを作るときや、CSSを少しだけ上書きするときは、`styled`よりも`sx` APIを勧めます。[`sx`についてはこちらで詳しく読めます](https://mui.com/system/getting-started/the-sx-prop/)。

```diff
 import Chip from '@mui/material/Chip';
-import makeStyles from '@mui/styles/makeStyles';
+import Box from '@mui/material/Box';

-const useStyles = makeStyles((theme) => ({
-  wrapper: {
-    display: 'flex',
-  },
-  chip: {
-    padding: theme.spacing(1, 1.5),
-    boxShadow: theme.shadows[1],
-  }
-}));

 function App() {
-  const classes = useStyles();
   return (
-    <div className={classes.wrapper}>
-      <Chip className={classes.chip} label="Chip" />
-    </div>
+    <Box sx={{ display: 'flex' }}>
+      <Chip label="Chip" sx={{ py: 1, px: 1.5, boxShadow: 1 }} />
+    </Box>
   );
 }
```

場合によっては、CSSの詳細度を上げる代わりに、1つのファイルの中にstyledコンポーネントを複数作りたいこともあります。

たとえば次のようにします。

```diff
-import makeStyles from '@mui/styles/makeStyles';
+import { styled } from '@mui/material/styles';

-const useStyles = makeStyles((theme) => ({
-  root: {
-    display: 'flex',
-    alignItems: 'center',
-    borderRadius: 20,
-    background: theme.palette.grey[50],
-  },
-  label: {
-    color: theme.palette.primary.main,
-  }
-}))
+const Root = styled('div')(({ theme }) => ({
+  display: 'flex',
+  alignItems: 'center',
+  borderRadius: 20,
+  background: theme.palette.grey[50],
+}))

+const Label = styled('span')(({ theme }) => ({
+  color: theme.palette.primary.main,
+}))

 function Status({ label }) {
-  const classes = useStyles();
   return (
-    <div className={classes.root}>
-      {icon}
-      <span className={classes.label}>{label}</span>
-    </div>
+    <Root>
+      {icon}
+      <Label>{label}</Label>
+    </Root>
   )
 }
```

:::message
[このjss-to-styledのツール](https://siriwatk.dev/tool/jss-to-styled)を使うと、CSSの詳細度を上げずに、JSSを複数のstyledコンポーネントに変換できます。

このツールはMUIが保守しているものではありません。
:::

### 2. tss-reactを使う（2. Use [tss-react](https://github.com/garronej/tss-react)）

:::message alert
[`@emotion`の代わりに`styled-components`を下で動くスタイルエンジンとして使っている](https://mui.com/material-ui/integrations/interoperability/#styled-components)場合、このAPIは動きません。
:::

APIはJSSの`makeStyles`に似ていますが、内部では`@emotion/react`を使っています。また、v4の`makeStyles`よりもTypeScriptへの対応がずっと優れています。

使うには、プロジェクトの依存関係に足す必要があります。

npmの場合は次のとおりです。

```bash
npm install tss-react
```

yarnの場合は次のとおりです。

```bash
yarn add tss-react
```

#### codemod（Codemod）

JSSのスタイルを`tss-react`のAPIに移すのを助ける[codemod](https://github.com/mui/material-ui/blob/master/packages/mui-codemod/README.md#jss-to-tss-react)を用意しています。

```bash
npx @mui/codemod@latest v5.0.0/jss-to-tss-react <path>
```

変換の例です。

```diff
 import * as React from 'react';
-import makeStyles from '@material-ui/styles/makeStyles';
+import { makeStyles } from 'tss-react/mui';
 import Button from '@mui/material/Button';
 import Link from '@mui/material/Link';

-const useStyles = makeStyles((theme) => {
+const useStyles = makeStyles()((theme) => {
   return {
     root: {
       color: theme.palette.primary.main,
     },
     apply: {
       marginRight: theme.spacing(2),
     },
   };
 });

 function Apply() {
-  const classes = useStyles();
+  const { classes } = useStyles();

   return (
     <div className={classes.root}>
       <Button component={Link} to="https://support.mui.com" className={classes.apply}>
         Apply now
       </Button>
     </div>
   );
 }

 export default Apply;
```

`$`の構文と`clsx`を使って複数のCSSのクラスを組み合わせていた場合、変換は次のようになります。

```diff
 import * as React from 'react';
-import { makeStyles } from '@material-ui/core/styles';
-import clsx from 'clsx';
+import { makeStyles } from 'tss-react/mui';

-const useStyles = makeStyles((theme) => ({
+const useStyles = makeStyles<void, 'child' | 'small'>()((theme, _params, classes) => ({
   parent: {
     padding: 30,
-    '&:hover $child': {
+    [`&:hover .${classes.child}`]: {
       backgroundColor: 'red',
     },
   },
   small: {},
   child: {
     backgroundColor: 'blue',
     height: 50,
-    '&$small': {
+    [`&.${classes.small}`]: {
       backgroundColor: 'lightblue',
       height: 30
     }
   },
 }));

 function App() {
-  const classes = useStyles();
+  const { classes, cx } = useStyles();
   return (
     <div className={classes.parent}>
       <div className={classes.child}>
         Background turns red when the mouse hovers over the parent.
       </div>
-      <div className={clsx(classes.child, classes.small)}>
+      <div className={cx(classes.child, classes.small)}>
         Background turns red when the mouse hovers over the parent.
         I am smaller than the other child.
       </div>
     </div>
   );
 }

 export default App;
```

:::message alert
（TypeScriptではなく）JavaScriptを使う場合は、`<void, 'child' | 'small'>`を取り除いてください。
:::

次は、`$`の構文、`useStyles()`の引数、`classes` propから渡されたクラスのマージ（[ドキュメントを参照](https://docs.tss-react.dev/your-own-classes-prop)）、[スタイルシートへの明示的な名前](https://docs.tss-react.dev/api/makestyles#naming-the-stylesheets-useful-for-debugging-and-theme-style-overrides)をすべて使った例です。

```diff
-import clsx from 'clsx';
-import { makeStyles, createStyles } from '@material-ui/core/styles';
+import { makeStyles } from 'tss-react/mui';

-const useStyles = makeStyles((theme) => createStyles<
-  'root' | 'small' | 'child', {color: 'primary' | 'secondary', padding: number}
->
-({
-  root: ({color, padding}) => ({
+const useStyles = makeStyles<{color: 'primary' | 'secondary', padding: number}, 'child' | 'small'>({name: 'App'})((theme, { color, padding }, classes) => ({
+  root: {
     padding: padding,
-    '&:hover $child': {
+    [`&:hover .${classes.child}`]: {
       backgroundColor: theme.palette[color].main,
     }
-  }),
+  },
   small: {},
   child: {
     border: '1px solid black',
     height: 50,
-    '&$small': {
+    [`&.${classes.small}`]: {
       height: 30
     }
   }
-}), {name: 'App'});
+}));

 function App({classes: classesProp}: {classes?: any}) {
-  const classes = useStyles({color: 'primary', padding: 30, classes: classesProp});
+  const { classes, cx } = useStyles({
+    color: 'primary',
+    padding: 30
+  }, {
+    props: {
+      classes: classesProp
+    }
+  });

   return (
     <div className={classes.root}>
       <div className={classes.child}>
         The Background take the primary theme color when the mouse hovers the parent.
       </div>
-      <div className={clsx(classes.child, classes.small)}>
+      <div className={cx(classes.child, classes.small)}>
         The Background take the primary theme color when the mouse hovers the parent.
         I am smaller than the other child.
       </div>
     </div>
   );
 }

 export default App;
```

codemodを実行したら、コードの中で「TODO jss-to-tss-react codemod」を検索し、codemodが確実には処理できなかった箇所を探してください。

TODOのコメントが付いた箇所のほかにも、codemodが完全には処理しない場合があります。特に、スタイルの一部を関数が返している場合です。

関数の中に入り込んだスタイルが`$`の構文や`useStyles`の引数を使っていると、そのスタイルは正しく移行されません。

:::message alert
[`clsx`](https://www.npmjs.com/package/clsx)はやめて、[`cx`](https://emotion.sh/docs/@emotion/css#cx)を使ってください。

`cx`の主な利点は、Emotionが生成したクラス名を見分け、スタイルが正しい順番で上書きされるようにすることです。

複数のCSSのクラスから来るスタイルの既定の優先順位はJSSとtss-reactで違うため、`cx`の引数を手で並べ替える必要が出ることがあります。詳しくは[このissueのコメント](https://github.com/mui/material-ui/pull/31802#issuecomment-1093478971)を参照してください。
:::

クラス名にいつもコンポーネントの実際の名前が入るようにするには、`name`を、名前が暗黙に決まるキー（`name: { App }`）として渡せます。

詳しくは[このtss-reactのドキュメント](https://docs.tss-react.dev/api/makestyles#naming-the-stylesheets-useful-for-debugging-and-theme-style-overrides)を参照してください。

複数の項目を分割代入すると、[このような](https://user-images.githubusercontent.com/6702424/148657837-eae48942-fb86-4516-abe4-5dc10f44f0be.png)ESLintの警告が出ることがあります。

ふつうのプロジェクトでは、[この例のように](https://github.com/thieryw/gitlanding/blob/b2b0c71d95cfd353979c86dfcfa1646ef1665043/.eslintrc.js#L17)`eslint(prefer-const)`を遠慮なく無効にしてかまいません。

#### withStyles()

`tss-react`には、[v4の`withStyles()`](https://v4.mui.com/styles/api/#withstyles-styles-options-higher-order-component)を[型安全に実装したもの](https://docs.tss-react.dev/api/withstyles)もあります。

:::message
tssの`withStyles()`でも、`$`の構文に当たるものが使えます。[ドキュメントを参照してください](https://docs.tss-react.dev/nested-selectors#withstyles)。
:::

```diff
-import Button from '@material-ui/core/Button';
+import Button from '@mui/material/Button';
-import withStyles from '@material-ui/styles/withStyles';
+import { withStyles } from 'tss-react/mui';

 const MyCustomButton = withStyles(
+  Button,
   (theme) => ({
     root: {
       minHeight: '30px',
     },
     textPrimary: {
       color: theme.palette.text.primary,
     },
     '@media (min-width: 960px)': {
       textPrimary: {
         fontWeight: 'bold',
       },
     },
   }),
-)(Button);
+);

 export default MyCustomButton;
```

#### テーマでのスタイルの上書き（Theme style overrides）

[テーマ全体での上書き](https://v4.mui.com/customization/components/#global-theme-override)には、TSSが追加の設定なしで対応しています。

[破壊的変更](https://mui.com/material-ui/migration/v5-style-changes/#restructure-component-definitions)の文書の該当する節の手順に従い、[`makeStyles`に`name`を渡して](https://docs.tss-react.dev/api/makestyles#naming-the-stylesheets-useful-for-debugging-and-theme-style-overrides)ください。

Material UI v5では、[スタイルの上書きにコールバックも渡せます](https://mui.com/material-ui/customization/theme-components/)。

既定では、TSSが渡せるのはテーマだけです。propsと`ownerState`も渡したい場合は、[こちらのドキュメントを参照してください](https://docs.tss-react.dev/mui-global-styleoverrides)。

:::message alert
tss-reactはMUIが保守しているものではありません。

SSR（Next.js）の設定方法に疑問がある場合や、`theme`オブジェクトをカスタマイズする方法を知りたい場合は、[tss-reactのドキュメント](https://github.com/garronej/tss-react#mui-integration)を参照してください。

不具合の報告や機能の要望は[issueを作って](https://github.com/garronej/tss-react/issues/new)送れます。助けが要る場合は[ディスカッションを始めて](https://github.com/garronej/tss-react/discussions)ください。
:::

## 移行を終える（Complete the migration）

すべてのスタイルを移したら、不要になった`@mui/styles`をアンインストールして外します。

npmの場合は次のとおりです。

```bash
npm uninstall @mui/styles
```

yarnの場合は次のとおりです。

```bash
yarn remove @mui/styles
```

:::message alert
`@emotion/styled`は`@mui/material`のpeer dependencyです。明示的に使っていなくても、依存関係に残しておく必要があります。
:::
