---
title: "ガイド：APIの設計方針とコンポジション"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [API design approach](https://mui.com/material-ui/guides/api/)
- [Composition](https://mui.com/material-ui/guides/composition/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# APIの設計方針（API design approach）

Material UIがどのように使われているかについて多くのことが分かり、バージョン1での書き直しによって、コンポーネントのAPIを根本から考え直すことができました。

> APIの設計は難しいものです。単純に見せかけて実は見かけ以上に複雑にしてしまうこともあれば、実際には単純なのに複雑に見せてしまうこともあるからです。
> [@sebmarkbage](https://x.com/sebmarkbage/status/728433349337841665)

Sebastian Markbageが[指摘したように](https://2014.jsconf.eu/speakers/sebastian-markbage-minimal-api-surface-area-learning-patterns-instead-of-frameworks.html)、誤った抽象化よりは抽象化しないほうがましです。私たちは、組み合わせの自由度を最大にするために、低水準のコンポーネントを提供しています。

:::message
【この本の注釈】このページの要点
- 組み合わせには`children` propを使うのが基本で、順番を入れ替える必要がない場合は`icon`や`label`のような明示的なpropsを用意します
- 説明に無いpropsはルート要素に渡り、`classes`のルートのクラス名は常に`root`です
- 真偽値のpropは既定値が`false`になるように名前を付け、値が3つ以上になりうるときは列挙型にします
- `ref`はルート要素に転送されます
:::

## 組み合わせ（Composition）

コンポーネントの組み合わせに関するAPIには、一貫していないところがあると気づいたかもしれません。経緯を明らかにするために、私たちがAPIを設計するときに使ってきた決まりを示します。

1. Reactで組み合わせを行う標準的な方法は、`children` propを使うことです。
2. 子要素の組み合わせが限られた形で足りることもあります。たとえば、子要素の順番の入れ替えを許す必要がない場合です。このときは明示的なpropsを用意したほうが、実装が単純になり、性能も上がります。たとえば、`Tab`は`icon`と`label`のpropを受け取ります。
3. APIの一貫性は大切です。

## 決まり（Rules）

上に述べた組み合わせについての兼ね合いのほかに、次の決まりを守っています。

### 展開（Spread）

コンポーネントに渡されたpropsのうち、ドキュメントに明示的に書かれていないものはルート要素に展開されます。たとえば、`className` propはルート要素に適用されます。

ここで、`MenuItem`のリップルを無効にしたいとします。この展開の仕組みを利用できます。

```jsx
<MenuItem disableRipple />
```

`disableRipple` propは、[`MenuItem`](https://mui.com/material-ui/api/menu-item/) > [`ListItem`](https://mui.com/material-ui/api/list-item/) > [`ButtonBase`](https://mui.com/material-ui/api/button-base/)の順に渡っていきます。

:::message
【この本の注釈】補足：v9.6.0のMenuItemは、ListItemを通らず、ButtonBaseを直接のルート要素にしています。`disableRipple`は、MenuItemからButtonBaseへ渡ります（根拠：MUI v9.6.0のMenuItemの実装）。
:::

### ネイティブのプロパティ（Native properties）

[`className`](https://mui.com/material-ui/customization/how-to-customize/#overriding-styles-with-class-names)のように、DOMがサポートするネイティブのプロパティはドキュメントに書かないようにしています。

### CSSのクラス（CSS Classes）

すべてのコンポーネントは、スタイルをカスタマイズするための[`classes`](https://mui.com/material-ui/customization/how-to-customize/#overriding-styles-with-class-names) propを受け付けます。クラスの設計は2つの制約を満たすようにしています。クラスの構成をできるだけ単純にすることと、それでもMaterial Designのガイドラインを実装するのに足りることです。

- ルート要素に適用されるクラスの名前は、常に`root`です。
- 既定のスタイルは、すべて1つのクラスにまとめます。
- ルート以外の要素に適用されるクラスには、その要素の名前を接頭辞として付けます。たとえば、Dialogコンポーネントの`paperWidthXs`です。
- 真偽値のpropによって適用されるバリアントには、接頭辞を付けません。たとえば、`rounded` propによって適用される`rounded`クラスです。
- 列挙型のpropによって適用されるバリアントには、接頭辞を付けます。たとえば、`color="primary"` propによって適用される`colorPrimary`クラスです。
- バリアントの詳細度は1段階だけです。`color`と`variant`のpropsはバリアントとみなします。スタイルの詳細度が低いほど、上書きは簡単になります。
- バリアントを修飾するもの（modifier）については詳細度を上げます。疑似クラス（`:hover`、`:focus`など）についてはすでにそうせざるを得ません。決まりきった記述は増えますが、そのぶんずっと細かく制御できます。こちらのほうが直感的でもあると考えています。

```js
const styles = {
  root: {
    color: green[600],
    '&$checked': {
      color: green[500],
    },
  },
  checked: {},
};
```

### 入れ子のコンポーネント（Nested components）

コンポーネントの中に入れ子になったコンポーネントは、次のものを持ちます。

- 上位のコンポーネントの抽象化にとって欠かせないものは、平坦にしたその要素自身のprops。たとえば、`Input`コンポーネントに対する`id` propです。
- 内部のレンダーメソッドの下位コンポーネントを利用者が調整する必要がありそうな場合は、その要素用の`xxxProps` prop。たとえば、内部で`Input`を使うコンポーネントに`inputProps`と`InputProps`のpropsを用意することです。
- コンポーネントを差し込むための、その要素用の`xxxComponent` prop。
- 命令的な操作が必要になりうる場合は、その要素用の`xxxRef` prop。たとえば、`Input`コンポーネントでネイティブの`input`にアクセスするために`inputRef` propを用意することです。これは[「DOM要素にアクセスするには？」](https://mui.com/material-ui/getting-started/faq/#how-can-i-access-the-dom-element)という問いへの答えになります。

### propの命名（Prop naming）

- 真偽値（Boolean）
  - 真偽値のpropの既定値は`false`にします。そうすると短い書き方がしやすくなります。既定で有効になっている入力欄の例で考えてみます。この状態を制御するpropにはどんな名前を付けるべきでしょうか。`disabled`と名付けるべきです。

    ```jsx
    ❌ <Input enabled={false} />
    ✅ <Input disabled />
    ```

  - 真偽値の名前が1語なら、動詞ではなく形容詞か名詞にします。propsが表すのは「動作」ではなく「状態」だからです。たとえば、入力欄のpropは状態によって制御できますが、その状態は動詞では表しません。

    ```jsx
    const [disabled, setDisabled] = React.useState(false);

    ❌ <Input disable={disabled} />
    ✅ <Input disabled={disabled} />
    ```

### 制御されたコンポーネント（Controlled components）

制御されたコンポーネントの多くは、`value`と`onChange`のpropsで制御します。関連する状態の表示には、`open` / `onClose` / `onOpen`の組み合わせも使います。イベントがもっと多い場合は、名詞を先に、動詞を後に置きます。たとえば、`onPageChange`、`onRowsChange`です。

:::message

- 親がpropsを使って管理しているコンポーネントを、「制御された」コンポーネントといいます。
- 自身のローカルな状態で管理しているコンポーネントを、「非制御の」コンポーネントといいます。

制御されたコンポーネントと非制御のコンポーネントについては、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)で詳しく説明しています。
:::

### 真偽値と列挙型（boolean vs. enum）

コンポーネントの種類の違いを表すAPIの設計には、「真偽値（boolean）」を使う方法と「列挙型（enum）」を使う方法の2つがあります。たとえば、種類の異なるボタンを考えてみます。どちらの方法にも利点と欠点があります。

- 方法1：真偽値

  ```tsx
  type Props = {
    contained: boolean;
    fab: boolean;
  };
  ```

  このAPIでは、`<Button>`、`<Button contained />`、`<Button fab />`のように短く書けます。

- 方法2：列挙型

  ```tsx
  type Props = {
    variant: 'text' | 'contained' | 'fab';
  };
  ```

  このAPIでは、`<Button>`、`<Button variant="contained">`、`<Button variant="fab">`のように記述が長くなります。

  一方で、無効な組み合わせが使われるのを防ぎ、公開するpropsの数を抑え、将来新しい値を簡単に追加できます。

Material UIのコンポーネントは、次の決まりに従って2つの方法を組み合わせて使っています。

- 取りうる値が2つの場合は、真偽値を使います。
- 取りうる値が2つより多い場合、または将来さらに値が必要になる可能性がある場合は、列挙型を使います。

先ほどのボタンの例に戻ると、取りうる値が3つ必要なので、列挙型を使います。

### Ref

`ref`はルート要素に転送されます。つまり、`component` propでレンダーするルート要素を変えていなければ、`ref`はそのコンポーネントがレンダーする最も外側のDOM要素に転送されます。`component` propで別のコンポーネントを渡した場合は、`ref`はそのコンポーネントに付けられます。

## 用語集（Glossary）

- 「host component」（ホストコンポーネント）：`react-dom`の文脈でのDOMノードの種類。たとえば`'div'`です。[React Implementation Notes](https://legacy.reactjs.org/docs/implementation-notes.html#mounting-host-elements)も参照してください。
- 「host element」（ホスト要素）：`react-dom`の文脈でのDOMノード。たとえば`window.HTMLDivElement`のインスタンスです。
- 「outermost」（最も外側）：コンポーネントのツリーを上から下へ読んだときの最初のコンポーネント。つまり幅優先探索で見つかる最初のものです。
- 「root component」（ルートコンポーネント）：ホストコンポーネントをレンダーする、最も外側のコンポーネント。
- 「root element」（ルート要素）：ホストコンポーネントをレンダーする、最も外側の要素。

# 組み合わせ（Composition）

Material UIは、コンポーネントの組み合わせをできるだけ簡単にしようとしています。

:::message
【この本の注釈】このページの要点
- 子要素の種類を見分けるために`muiName`の静的プロパティを使うコンポーネントがあり、ラップするときは同じ`muiName`を付けてpropsを転送します
- `mergeSlotProps`を使うと、独自のpropsとスロットのpropsをマージできます
- `component` propでルート要素を変えられ、ルーティングのライブラリの`Link`なども渡せます
- `component`や`children`に渡す独自のコンポーネントは、`ref`を受け取れる形にする必要があります
:::

## コンポーネントのラップ（Wrapping components）

柔軟性と性能を最大にするために、Material UIは、コンポーネントが受け取る子要素の性質を知る方法を必要としています。この問題を解決するために、必要に応じて、いくつかのコンポーネントに`muiName`という静的プロパティで目印を付けています。

ただ、コンポーネントを拡張するためにラップしたくなることがあり、それが`muiName`による解決法とぶつかる場合があります。コンポーネントをラップするときは、そのコンポーネントにこの静的プロパティが設定されているかを確かめてください。

この問題に当たったら、ラップするコンポーネントにも、ラップされるコンポーネントと同じ目印を付ける必要があります。また、親のコンポーネントがラップされたコンポーネントのpropsを制御する必要がある場合に備えて、propsを転送するようにします。

次に例を示します。

```jsx
const WrappedIcon = (props) => <Icon {...props} />;
WrappedIcon.muiName = Icon.muiName;
```

デモ「Composition」（[公式サイトで動きを見る](https://mui.com/material-ui/guides/composition/#wrapping-components)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x1" aria-hidden="true">alarm</span></span><span class="x0" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span class="x1" aria-hidden="true">alarm</span></span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:1em;height:1em;overflow:hidden;display:inline-block;text-align:center;flex-shrink:0;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<IconButton>
  <Icon>alarm</Icon>
</IconButton>
<IconButton>
  <WrappedIcon>alarm</WrappedIcon>
</IconButton>
```

:::details Composition.tsx（コードの全体、21行）
```tsx:Composition.tsx
import IconButton from '@mui/material/IconButton';
import type { IconProps } from '@mui/material/Icon';
import Icon from '@mui/material/Icon';

function WrappedIcon(props: IconProps) {
  return <Icon {...props} />;
}
WrappedIcon.muiName = 'Icon';

export default function Composition() {
  return (
    <div>
      <IconButton>
        <Icon>alarm</Icon>
      </IconButton>
      <IconButton>
        <WrappedIcon>alarm</WrappedIcon>
      </IconButton>
    </div>
  );
}
```
:::

### スロットのpropsの転送（Forwarding slot props）

独自のpropsをスロットのpropsとマージするには、`mergeSlotProps`ユーティリティ関数を使います。引数が関数の場合は、マージの前に呼び出して値を得ます。1つめの引数から得た結果が、2つめの引数の結果を上書きします。

2つの引数の間で特別な方法でマージされるプロパティを次に示します。

- `className`：値は上書きされず、つなげられます。

  次のコードでは、`custom-tooltip-popper`クラスがTooltipのpopperスロットに適用されます。

  ```jsx
  import Tooltip, { TooltipProps } from '@mui/material/Tooltip';
  import { mergeSlotProps } from '@mui/material/utils';

  export const CustomTooltip = (props: TooltipProps) => {
    const { children, title, sx: sxProps } = props;

    return (
      <Tooltip
        {...props}
        title={<Box sx={{ p: 4 }}>{title}</Box>}
        slotProps={{
          ...props.slotProps,
          popper: mergeSlotProps(props.slotProps?.popper, {
            className: 'custom-tooltip-popper',
            disablePortal: true,
            placement: 'top',
          }),
        }}
      >
        {children}
      </Tooltip>
    );
  };
  ```

  次のように、このCustom Tooltipの`slotProps` propで別の`className`を足すと、レンダーされたpopperスロットには両方が付きます。

  ```js
  <CustomTooltip slotProps={{ popper: { className: 'foo' } }} />
  ```

  元の例のpopperスロットには、ほかに付いているクラスに加えて、両方のクラスが適用されます：`"[…] custom-tooltip-popper foo"`。

- `style`：オブジェクトは置き換えられず、浅くマージされます。1つめの引数のスタイルのキーが優先されます。
- `sx`：値はつなげられて1つの配列になります。
- `^on[A-Z]`のイベントハンドラー：2つの引数の関数が合成されます。

  ```js
  mergeSlotProps(props.slotProps?.popper, {
    onClick: (event) => {}, // composed with the `slotProps?.popper?.onClick`
    createPopper: (popperOptions) => {}, // overridden by the `slotProps?.popper?.createPopper`
  });
  ```

:::message
【この本の注釈】補足：上のコードのコメントのとおり、イベントハンドラーではない`createPopper`は合成されず、1つめの引数（`props.slotProps?.popper`）の値が2つめの引数の値を上書きします。これは段落の「1つめの引数から得た結果が、2つめの引数の結果を上書きする」という決まりに沿ったものです（根拠：公式の組み合わせのページと、MUI v9.6.0の`utils/mergeSlotProps.js`の実装）。
:::

## component prop（Component prop）

Material UIでは、`component`というpropで、レンダーするルート要素を変えられます。

たとえば、`List`コンポーネントは既定で`<ul>`要素をレンダーします。これは、`component` propに[Reactコンポーネント](https://react.dev/reference/react/Component)を渡して変えられます。次の例では、`List`コンポーネントのルート要素を`<menu>`要素にしてレンダーします。

```jsx
<List component="menu">
  <ListItem>
    <ListItemButton>
      <ListItemText primary="Trash" />
    </ListItemButton>
  </ListItem>
  <ListItem>
    <ListItemButton>
      <ListItemText primary="Spam" />
    </ListItemButton>
  </ListItem>
</List>
```

この方法を使うと非常に柔軟に組み立てられ、好みのルーティングやフォームのライブラリなど、ほかのライブラリと連携することもできます。

### ほかのReactコンポーネントを渡す（Passing other React components）

`component` propには、ほかのどんなReactコンポーネントでも渡せます。たとえば、`react-router`の`Link`コンポーネントを渡せます。

```tsx
import { Link } from 'react-router';
import Button from '@mui/material/Button';

function Demo() {
  return (
    <Button component={Link} to="/react-router">
      React router link
    </Button>
  );
}
```

### TypeScriptで使う（With TypeScript）

`component` propを使えるようにするには、propsの型を型引数付きで使う必要があります。そうしないと、`component` propが型に含まれません。

次の例では`TypographyProps`を使っていますが、`OverrideProps`でpropsが定義されているコンポーネントであれば、どれでも同じように使えます。

```ts
import { TypographyProps } from '@mui/material/Typography';

function CustomComponent(props: TypographyProps<'a', { component: 'a' }>) {
  /* ... */
}
// ...
<CustomComponent component="a" />;
```

これで、`CustomComponent`は、`'a'`を指定する`component` propとともに使えます。さらに、`CustomComponent`は`<a>`のHTML要素のpropsをすべて持ちます。`Typography`コンポーネントのほかのpropsも、`CustomComponent`のpropsに含まれます。

Buttonとreact-routerを使うコードの例は、[こちらのデモ](https://mui.com/material-ui/integrations/routing/#component-prop)にあります。

### ジェネリック（Generic）

どんなReactコンポーネントでも受け付ける、ジェネリックな独自のコンポーネントを作ることもできます。[組み込みのコンポーネント](https://react.dev/reference/react-dom/components/common)も受け付けます。

```ts
function GenericCustomComponent<C extends React.ElementType>(
  props: TypographyProps<C, { component?: C }>,
) {
  /* ... */
}
```

`GenericCustomComponent`を`component` propを指定して使う場合は、指定したコンポーネントが必須とするpropsもすべて渡す必要があります。

```ts
function ThirdPartyComponent({ prop1 }: { prop1: string }) {
  /* ... */
}
// ...
<GenericCustomComponent component={ThirdPartyComponent} prop1="some value" />;
```

`ThirdPartyComponent`が`prop1`を必須としているので、`GenericCustomComponent`でも`prop1`が必須になりました。

渡したどんな種類のコンポーネントにも完全に対応しているコンポーネントばかりではありません。TypeScriptで`component` propsを受け付けないコンポーネントがあれば、issueを作ってください。コンポーネントのpropsをジェネリックにしてこれを直す作業が進んでいます。

## refについての注意（Caveat with refs）

この節では、独自のコンポーネントを`children`や`component` propに使うときの注意点を説明します。

コンポーネントの中には、DOMノードにアクセスする必要があるものがあります。以前は`ReactDOM.findDOMNode`を使ってアクセスできました。この関数は非推奨になり、代わりに`ref`とrefの転送を使うことになっています。ただし、`ref`を渡せるのは次の種類のコンポーネントだけです。

- すべてのMaterial UIのコンポーネント
- クラスコンポーネント。つまり`React.Component`または`React.PureComponent`
- DOM（またはホスト）コンポーネント。たとえば`div`や`button`
- [React.forwardRefのコンポーネント](https://react.dev/reference/react/forwardRef)
- [React.lazyのコンポーネント](https://react.dev/reference/react/lazy)
- [React.memoのコンポーネント](https://react.dev/reference/react/memo)

独自のコンポーネントをMaterial UIと組み合わせて使うときに、上のどの種類にも当てはまらないと、コンソールにReactから次のような警告が出ることがあります。

:::message alert
Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?
:::

`lazy`と`memo`のコンポーネントでも、ラップされたコンポーネントがrefを保持できなければ、この警告が出ることに注意してください。場合によっては、デバッグを助けるために、次のような警告も出ます。

:::message alert
Invalid prop `component` supplied to `ComponentName`. Expected an element type that can hold a ref.
:::

ここでは最もよくある2つの使い方だけを扱います。詳しくは、[Reactの公式ドキュメントのこの節](https://react.dev/reference/react/forwardRef)を参照してください。

```diff
-const MyButton = () => <div role="button" />;
+const MyButton = React.forwardRef((props, ref) =>
+  <div role="button" {...props} ref={ref} />);

 <Button component={MyButton} />;
```

```diff
-const SomeContent = props => <div {...props}>Hello, World!</div>;
+const SomeContent = React.forwardRef((props, ref) =>
+  <div {...props} ref={ref}>Hello, World!</div>);

 <Tooltip title="Hello again."><SomeContent /></Tooltip>;
```

使っているMaterial UIのコンポーネントにこの要件があるかどうかは、そのコンポーネントのpropsのAPIドキュメントで確かめてください。refを転送する必要がある場合は、説明からこの節にリンクしています。

### StrictModeについての注意（Caveat with StrictMode）

上で説明した場合にクラスコンポーネントを使うと、`React.StrictMode`では引き続き警告が出ます。後方互換性のために、内部で`ReactDOM.findDOMNode`を使っているからです。`React.forwardRef`と、クラスコンポーネントの専用のpropを使って、`ref`をDOMコンポーネントに転送できます。そうすれば、`ReactDOM.findDOMNode`の非推奨に関する警告はもう出なくなるはずです。

```diff
 class Component extends React.Component {
   render() {
-    const { props } = this;
+    const { forwardedRef, ...props } = this.props;
     return <div {...props} ref={forwardedRef} />;
   }
 }

-export default Component;
+export default React.forwardRef((props, ref) => <Component {...props} forwardedRef={ref} />);
```
