---
title: "入門：よくある質問（FAQ）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Frequently Asked Questions](https://mui.com/material-ui/getting-started/faq/)
:::

# よくある質問（Frequently Asked Questions）

特定の問題で行き詰まっていますか。まず、このFAQにある、よくつまずく点を確かめてください。

それでも探しているものが見つからない場合は、[サポートのページ](https://mui.com/material-ui/getting-started/support/)を参照してください。

:::message
【この本の注釈】このページの要点
- モーダルを開いたときに固定位置の要素が動く場合は、`.mui-fixed`のクラス名を付けます
- リップルやトランジションは、テーマの設定でアプリ全体まとめて無効にできます
- Material UIのコンポーネントはrefをDOMの要素に転送するので、refからDOMの要素を取れます
- 見出しに「[legacy]」と付いた質問は、旧来のスタイルの方式`@mui/styles`についてのものです
:::

## MUIはすばらしい組織です。どうすれば支援できますか（MUI is an awesome organization. How can I support it?）

支援の方法はたくさんあります。

- 広める。自分のウェブサイトから[mui.comにリンクして](https://mui.com/)、MUIの製品を広めてください。被リンクは1つずつが力になります。[X](https://x.com/MUI_hq)でMUIをフォローし、重要なお知らせに「いいね」やリツイートをしてください。友人にMUIの話をするだけでもかまいません。
- フィードバックを送る。うまくいっていることや、改善の余地があることを教えてください。解決してほしいissueには賛成の票（👍）を入れてください。
- 新しい利用者を助ける。[Stack Overflow](https://stackoverflow.com/questions/tagged/material-ui)で質問に答えられます。
- 変化を起こす。
  - ドキュメントを直す。各ページの一番下に「Edit this page」のボタンがあります。
  - [issueを作って](https://github.com/mui/material-ui/issues/new)、バグや足りない機能を報告する。
  - 既存の[プルリクエスト](https://github.com/mui/material-ui/pulls?q=is%3Apr)と[issue](https://github.com/mui/material-ui/issues?q=is%3Aopen+is%3Aclosed)をレビューし、コメントする。
  - [プルリクエストを出して](https://github.com/mui/material-ui/pulls)、[ドキュメントを改善し](https://github.com/mui/material-ui/tree/HEAD/docs)、バグを直し、機能を加える。
- [Open Collective](https://opencollective.com/mui-org)で資金面から支援する。Material UIを商用のプロジェクトで使っていて、Sponsorとして開発の継続を支援したい場合や、副業や趣味のプロジェクトで使っていてBackerになりたい場合は、Open Collectiveから支援できます。寄付された資金はすべて透明性をもって管理され、SponsorはREADMEとホームページに名前が載ります。

## モーダルを開くと、固定位置の要素が動くのはなぜですか（Why do the fixed positioned elements move when a modal is opened?）

モーダルを開くと、すぐにスクロールが止められます。これは、モーダルだけを操作の対象にすべきときに、背景を操作できないようにするためです。しかし、スクロールバーが消えると、「固定位置の要素」（fixed positioned elements）が動くことがあります。この場合は、グローバルな`.mui-fixed`のクラス名を付けて、Material UIにそれらの要素を扱わせることができます。

## リップルの効果をアプリ全体で無効にするにはどうしますか（How can I disable the ripple effect globally?）

リップルの効果は、`BaseButton`コンポーネントだけから来ています。テーマに次の設定を与えると、リップルの効果をアプリ全体で無効にできます。

```js
import { createTheme } from '@mui/material';

const theme = createTheme({
  components: {
    // Name of the component ⚛️
    MuiButtonBase: {
      defaultProps: {
        // The props to apply
        disableRipple: true, // No more ripple, on the whole application 💣!
      },
    },
  },
});
```

:::message
【この本の注釈】補足：原文では`BaseButton`コンポーネントとありますが、Material UI v9.6.0で公開されているコンポーネントの名前は`ButtonBase`で、上のコードもテーマのキー`MuiButtonBase`を使っています（根拠：MUI v9.6.0の型の`@mui/material/ButtonBase`）。
:::

## トランジションをアプリ全体で無効にするにはどうしますか（How can I disable transitions globally?）

Material UIは、すべてのトランジションを同じテーマのヘルパーで作っています。そのため、テーマでこのヘルパーを上書きすると、すべてのトランジションを無効にできます。

```js
import { createTheme } from '@mui/material';

const theme = createTheme({
  transitions: {
    // So `transition: none;` gets applied everywhere
    create: () => 'none',
  },
});
```

トランジションを無効にすると、見た目の検査の間や、性能の低い端末で動きを軽くしたいときに役立ちます。

さらに進めて、すべてのトランジションとアニメーションの効果を無効にすることもできます。

```js
import { createTheme } from '@mui/material';

const theme = createTheme({
  components: {
    // Name of the component ⚛️
    MuiCssBaseline: {
      styleOverrides: {
        '*, *::before, *::after': {
          transition: 'none !important',
          animation: 'none !important',
        },
      },
    },
  },
});
```

上の方法が働くには、`CssBaseline`を使う必要があることに注意してください。使わない場合でも、次のCSSのルールを含めれば、トランジションとアニメーションを無効にできます。

```css
*,
*::before,
*::after {
  transition: 'none !important';
  animation: 'none !important';
}
```

## アプリのスタイルにEmotionを使う必要がありますか（Do I have to use Emotion to style my app?）

いいえ、必須ではありません。ただし、既定のスタイルのエンジン（`@mui/styled-engine`）を使っている場合は、Emotionへの依存が組み込まれているので、バンドルのサイズが余分に増えることはありません。

しかし、すでに別のスタイルの仕組みを使っているアプリにMaterial UIのコンポーネントを加えようとしている場合や、すでに別のAPIに慣れていて新しいものを覚えたくない場合もあるでしょう。その場合は、[スタイルのライブラリとの相互運用](https://mui.com/material-ui/integrations/interoperability/)の節で、ほかのスタイルのライブラリでMaterial UIのコンポーネントのスタイルを変える方法を見てください。

## インラインスタイルとCSSはどう使い分けますか（When should I use inline-style vs. CSS?）

目安として、インラインスタイルは動的なスタイルのプロパティにだけ使ってください。CSSで書くほうには、次のような利点があります。

- ベンダープレフィックスが自動で付く
- デバッグしやすい
- メディアクエリ
- キーフレーム

## react-routerはどう使いますか（How do I use react-router?）

詳しくは、react-routerやNext.jsなどの[サードパーティのルーティングのライブラリとの組み合わせ](https://mui.com/material-ui/integrations/routing/)のガイドを見てください。

## DOMの要素にアクセスするにはどうしますか（How can I access the DOM element?）

DOMに何かをレンダーするMaterial UIのコンポーネントは、すべて、そのrefを内側のDOMのコンポーネントに転送します。つまり、Material UIのコンポーネントに付けたrefを読めば、DOMの要素を取れます。

```jsx
// or a ref setter function
const ref = React.createRef();
// render
<Button ref={ref} />;
// usage
const element = ref.current;
```

対象のMaterial UIのコンポーネントがrefを転送するかどうかわからない場合は、APIのドキュメントの「Props」の下で確かめられます。[ButtonのAPI](https://mui.com/material-ui/api/button/#props)のように、次の文が見つかるはずです。

> refはルート要素に転送されます。

## アプリがサーバーで正しくレンダーされません（My App doesn't render correctly on the server）

うまく動かない場合、99%は設定の問題です。プロパティが足りない、呼び出しの順番が違う、コンポーネントが足りない、といったものです。サーバーサイドレンダリングは設定に厳しい仕組みです。

何が悪いかを見つける一番よい方法は、自分のプロジェクトを「すでに動いている構成」と比べることです。[参照の実装](https://mui.com/material-ui/guides/server-rendering/#reference-implementations)を少しずつ見比べてください。

## 見えている色が、ここで見る色と違うのはなぜですか（Why are the colors I am seeing different from what I see here?）

このドキュメントのサイトは独自のテーマを使っています。そのため、カラーパレットが、Material UIに付いている既定のテーマとは違います。テーマのカスタマイズについては[このページ](https://mui.com/material-ui/customization/theming/)を参照してください。

## コンポーネントXのpropに、refのオブジェクトではなくDOMのノードが要るのはなぜですか（Why does component X require a DOM node in a prop instead of a ref object?）

[Portal](https://mui.com/material-ui/api/portal/#props)や[Popper](https://mui.com/material-ui/api/popper/#props)などのコンポーネントは、それぞれ`container`か`anchorEl`のpropにDOMのノードを求めます。これらのpropにrefのオブジェクトをそのまま渡し、Material UIに現在の値を読ませるほうが便利に見えます。

単純な場面では、これでも動きます。

```jsx
function App() {
  const container = React.useRef(null);

  return (
    <div className="App">
      <Portal container={container}>
        <span>portaled children</span>
      </Portal>
      <div ref={container} />
    </div>
  );
}
```

ここで`Portal`は、`container.current`が使えるようになったときだけ、子をコンテナにマウントします。Portalを素朴に実装すると次のようになります。

```jsx
function Portal({ children, container }) {
  const [node, setNode] = React.useState(null);

  React.useEffect(() => {
    setNode(container.current);
  }, [container]);

  if (node === null) {
    return null;
  }
  return ReactDOM.createPortal(children, node);
}
```

この単純なやり方では、refはどのエフェクトが動くよりも前に更新されているので、`Portal`はマウントのあとに再レンダーされるかもしれません。しかし、refが更新されているからといって、それが実在するインスタンスを指しているとは限りません。refを転送するコンポーネントにrefが付いている場合、DOMのノードがいつ使えるようになるかははっきりしません。上の例では、`Portal`はエフェクトを1回動かしますが、`ref.current`がまだ`null`のままなので、再レンダーされないかもしれません。これはSuspenseの中のReact.lazyのコンポーネントで特に目立ちます。また、上の実装は、DOMのノードが変わった場合にも対応できません。

このため、実際のDOMのノードをpropで渡す必要があります。そうすれば、`Portal`をいつ再レンダーすべきかをReactが判断できます。

```jsx
function App() {
  const [container, setContainer] = React.useState(null);
  const handleRef = React.useCallback(
    (instance) => setContainer(instance),
    [setContainer],
  );

  return (
    <div className="App">
      <Portal container={container}>
        <span>Portaled</span>
      </Portal>
      <div ref={handleRef} />
    </div>
  );
}
```

## clsxへの依存は何のためですか（What's the clsx dependency for?）

[clsx](https://github.com/lukeed/clsx)は、`className`の文字列を条件に応じて組み立てる小さなユーティリティです。キーがクラスの文字列で、値が真偽値のオブジェクトから組み立てます。

次のように書く代わりに、

```jsx
// let disabled = false, selected = true;

return (
  <div
    className={`MuiButton-root ${disabled ? 'Mui-disabled' : ''} ${
      selected ? 'Mui-selected' : ''
    }`}
  />
);
```

次のように書けます。

```jsx
import clsx from 'clsx';

return (
  <div
    className={clsx('MuiButton-root', {
      'Mui-disabled': disabled,
      'Mui-selected': selected,
    })}
  />
);
```

## styled()ユーティリティで、コンポーネントをセレクターとして使えません。どうすればよいですか（I cannot use components as selectors in the styled() utility. What should I do?）

`TypeError: Cannot convert a Symbol value to a string`のエラーが出る場合は、直し方を[styled()](https://mui.com/system/styled/#how-to-use-components-selector-api)のドキュメントのページで見てください。

## 無料のテンプレートに貢献するにはどうしますか（How can I contribute to the free templates?）

テンプレートは[共通のテーマ](https://github.com/mui/material-ui/tree/v6.0.2/docs/data/material/getting-started/templates/shared-theme)を使って作られています。新しいテンプレートを作るための構成は次のとおりです。

### テンプレートのページ（Template page）

`docs/pages/material-ui/getting-started/templates/<name>.js`のディレクトリに、次のコードで新しいページを作ります。

```js
import * as React from 'react';
import AppTheme from 'docs/src/modules/components/AppTheme';
import TemplateFrame from 'docs/src/modules/components/TemplateFrame';
import Template from 'docs/data/material/getting-started/templates/<name>/<Template>';

export default function Page() {
  return (
    <AppTheme>
      <TemplateFrame>
        <Template />
      </TemplateFrame>
    </AppTheme>
  );
}
```

次に、`docs/data/material/getting-started/templates/<name>/<Template>.tsx`にテンプレートのファイルを作ります（必要ならファイルを増やします）。

> 注意：`<Template>`は、`<name>`のフォルダの名前をパスカルケースにした文字列にします。

### 共通のテーマ（Shared theme）

すべてのテンプレートで見た目と操作感をそろえるために、テンプレートは`../shared-theme/AppTheme`の`AppTheme`を使う必要があります。

テンプレートに独自のテーマを当てたコンポーネントがある場合は（たとえば、MUI Xのコンポーネントにテーマを当てたダッシュボードのテンプレート）、それらを`AppTheme`の`themedComponents`のpropに渡します。

```js
import AppTheme from '../shared-theme/AppTheme';

const xThemeComponents = {
  ...chartsCustomizations,
  ...dataGridCustomizations,
  ...datePickersCustomizations,
  ...treeViewCustomizations,
};

export default function Dashboard(props: { disableCustomTheme?: boolean }) {
  return (
    <AppTheme {...props} themeComponents={xThemeComponents}>...</AppTheme>
  )
}
```

:::message
【この本の注釈】補足：本文ではpropの名前を`themedComponents`と書いていますが、上のコードでは`themeComponents`と書かれていて、原文の中で食い違っています。テンプレートの共通のテーマのコード（`shared-theme/AppTheme.tsx`）でpropとして定義されているのは`themeComponents`です（根拠：公式のドキュメントのリポジトリの`docs/data/material/getting-started/templates/shared-theme/AppTheme.tsx`）。
:::

### カラーモードの切り替え（Color mode toggle）

共通のテーマには、カラーモードの切り替えの見た目が2つ、`ColorModeSelect`と`ColorModeIconDropdown`があります。テンプレートではどちらを使ってもかまいません。`TemplateFrame`の中では隠れますが、CodeSandboxとStackBlitzでは表示されます。

### テンプレートのフレーム（Template frame）

テンプレートに、上に固定するサイドバーやヘッダーがある場合は、CSSの変数`--template-frame-height`を参照して位置を合わせます。

たとえば、ダッシュボードのテンプレートには固定のヘッダーがあり、テンプレートのフレームの高さを考える必要があります。

```js
<AppBar
  position="fixed"
  sx={{
    top: 'var(--template-frame-height, 0px)',
    // ...other styles
  }}
>
```

こうすると、`AppBar`は、プレビューのモードでは`TemplateFrame`の下にとどまり、CodeSandboxとStackBlitzでは一番上に固定されます。

## 旧来の方式：ページにスタイルのインスタンスが複数ある（[legacy] I have several instances of styles on the page）

コンソールに次のような警告が出る場合は、おそらくページで`@mui/styles`のインスタンスが複数初期化されています。

:::message alert
このアプリケーションでは、`@mui/styles`のインスタンスが複数初期化されているようです。テーマが伝わらない、クラス名が壊れる、詳細度の問題が起こる、といった不具合の原因になることがあり、理由もなくアプリケーションが大きくなります。
:::

:::message
【この本の注釈】補足：見出しに「[legacy]」と付いた質問は、JSSを使う旧来のスタイルの仕組み`@mui/styles`についてのものです。`@mui/styles`はv5で非推奨になったパッケージで、公式のガイドはJSSからEmotionへ移行するよう案内しています（根拠：公式のMigrating to v5: getting startedとMigrating from JSSのページ）。
:::

### 考えられる原因（Possible reasons）

これが起こるよくある原因はいくつかあります。

- 依存関係のどこかに、別の`@mui/styles`のライブラリがある。
- プロジェクトがモノレポの構成（たとえばlernaやyarnのworkspaces）で、`@mui/styles`のモジュールが複数のパッケージの依存関係になっている（1つめの原因とほぼ同じです）。
- `@mui/styles`を使う複数のアプリケーションが、同じページで動いている（たとえば、webpackの複数のエントリーポイントが同じページで読み込まれている）。

### node_modulesの中のモジュールの重複（Duplicated module in node_modules）

依存関係のどこかで@mui/stylesのモジュールが重複していることが問題だと思う場合は、確かめる方法がいくつかあります。アプリケーションのフォルダで、`npm ls @mui/styles`、`yarn list @mui/styles`、`find -L ./node_modules | grep /@mui/styles/package.json`のコマンドを使えます。

これらのコマンドで重複が見つからなかった場合は、バンドルを調べて、@mui/stylesのインスタンスが複数ないかを確かめてください。バンドルのソースをそのまま見るか、[source-map-explorer](https://github.com/danvk/source-map-explorer)や[webpack-bundle-analyzer](https://github.com/webpack/webpack-bundle-analyzer)のようなツールを使えます。

重複が問題だとわかった場合は、次のような方法を試せます。

npmを使っている場合は、`npm dedupe`を実行してみてください。このコマンドは、手元の依存関係を調べ、共通の依存関係をツリーの上のほうへ移して、構成を単純にしようとします。

webpackを使っている場合は、@mui/stylesのモジュールの[解決](https://webpack.js.org/configuration/resolve/#resolve-modules)のしかたを変えられます。webpackが依存関係を探す既定の順番を上書きして、既定のnodeのモジュールの解決順よりも、アプリケーションのnode_modulesを優先させます。

```diff
 resolve: {
+  alias: {
+    '@mui/styles': path.resolve(appFolder, 'node_modules', '@mui/styles'),
+  },
 },
```

### 1つのページで複数のアプリケーションを動かす（Running multiple applications on one page）

1つのページで複数のアプリケーションが動いている場合は、すべてで1つの@mui/stylesのモジュールを使うことを検討してください。webpackを使っている場合は、[`splitChunks`](https://webpack.js.org/plugins/split-chunks-plugin/)の設定を使って、@mui/stylesのモジュールを含む共通の[vendorのチャンク](https://webpack.js.org/plugins/split-chunks-plugin/#split-chunks-example-2)を作れます。

```diff
  module.exports = {
    entry: {
      app1: './src/app.1.js',
      app2: './src/app.2.js',
    },
+   optimization: {
+     splitChunks: {
+       cacheGroups: {
+         vendor: {
+           test: /[\\/]node_modules[\\/]@mui[\\/]styles[\\/]/,
+           name: 'vendor',
+           chunks: 'all',
+         },
+       },
+     },
+   },
  }
```

## 旧来の方式：本番のビルドでコンポーネントが正しくレンダーされないのはなぜですか（[legacy] Why aren't my components rendering correctly in production builds?）

これが起こる一番の原因は、おそらく、コードが本番のバンドルになったときのクラス名の衝突です。Material UIが動くには、ページのすべてのコンポーネントの`className`の値が、1つの[クラス名のジェネレーター](https://v6.mui.com/system/styles/advanced/#class-names)のインスタンスで作られている必要があります。

この問題を直すには、ページのすべてのコンポーネントを、その間で「クラス名のジェネレーターが常に1つだけ」になるように初期化する必要があります。

さまざまな場面で、うっかり2つのクラス名のジェネレーターを使ってしまうことがあります。

- `@mui/styles`の2つのバージョンを、うっかり「バンドル」している。依存関係のどれかが、Material UIを正しくピア依存関係にしていないのかもしれません。
- Reactのツリーの「一部」にだけ`StylesProvider`を使っている。
- バンドラーを使っていて、クラス名のジェネレーターのインスタンスが複数作られるような分け方でコードが分割されている。

:::message
webpackを[SplitChunksPlugin](https://webpack.js.org/plugins/split-chunks-plugin/)と一緒に使っている場合は、[`optimizations`の下の`runtimeChunk`の設定](https://webpack.js.org/configuration/optimization/#optimization-runtimechunk)を試してください。
:::

全体として、この問題から立て直すのは簡単です。それぞれのMaterial UIのアプリケーションを、コンポーネントのツリーの一番上で[`StylesProvider`](https://v6.mui.com/system/styles/api/#stylesprovider)のコンポーネントで包み、「それらの間で1つのクラス名のジェネレーターを共有」してください。

### 旧来の方式：CSSが最初の読み込みでだけ効き、その後消える（[legacy] CSS works only on first load and goes missing）

CSSはページの最初の読み込みのときにだけ作られます。そのあとの要求では、サーバーでCSSが欠けます。

#### とるべき対応（Action to Take）

このスタイルの仕組みは、キャッシュ（「sheets manager」）に頼って、コンポーネントの種類ごとにCSSを1回だけ注入します（ボタンを2つ使っても、ボタンのCSSは1回だけで足ります）。要求ごとに「新しい`sheets`のインスタンス」を作る必要があります。

直し方の例は次のとおりです。

```diff
-// Create a sheets instance.
-const sheets = new ServerStyleSheets();

 function handleRender(req, res) {
+  // Create a sheets instance.
+  const sheets = new ServerStyleSheets();

   //…

   // Render the component to a string.
   const html = ReactDOMServer.renderToString(
```

### 旧来の方式：Reactのクラス名のハイドレーションの不一致（[legacy] React class name hydration mismatch）

:::message alert
Prop className did not match.（propのclassNameが一致しません）
:::

クライアントとサーバーの間で、クラス名が一致していません。最初の要求ではうまく動くかもしれません。ほかの症状として、ページの最初の読み込みから、クライアントのスクリプトをダウンロードし終わるまでの間に、スタイルが変わることもあります。

#### とるべき対応（Action to Take）

クラス名の値は、[クラス名のジェネレーター](https://v6.mui.com/system/styles/advanced/#class-names)の考え方に基づいています。ページ全体を「1つのジェネレーター」でレンダーする必要があります。このジェネレーターは、サーバーとクライアントでまったく同じようにふるまう必要があります。たとえば次のとおりです。

- 要求ごとに新しいクラス名のジェネレーターを用意する必要があります。異なる要求の間で`createGenerateClassName()`を共有してはいけません。

  直し方の例は次のとおりです。

  ```diff
  -// Create a new class name generator.
  -const generateClassName = createGenerateClassName();

   function handleRender(req, res) {
  +  // Create a new class name generator.
  +  const generateClassName = createGenerateClassName();

     //…

     // Render the component to a string.
     const html = ReactDOMServer.renderToString(
  ```

- クライアントとサーバーで、Material UIの「まったく同じバージョン」が動いていることを確かめる必要があります。マイナーバージョンが違うだけでも、スタイルの問題が起こることがあります。バージョンの番号を確かめるには、アプリケーションをビルドする環境と、デプロイする環境の両方で`npm list @mui/styles`を実行します。

  package.jsonの依存関係に、Material UIの特定のバージョンを指定して、環境が違っても同じバージョンになるようにすることもできます。

  直し方の例（package.json）は次のとおりです。

  ```diff
    "dependencies": {
      ...
  -   "@mui/styles": "^5.0.0",
  +   "@mui/styles": "5.0.0",
      ...
    },
  ```

- サーバーとクライアントで、`process.env.NODE_ENV`の値が同じであることを確かめる必要があります。
