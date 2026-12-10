---
title: "組み合わせ（Composition）"
original: "Composition"
---

# 組み合わせ（Composition）

<p class="description">Material UIは、コンポーネントの組み合わせをできるだけ簡単にしようとしています。</p>

:::annot
このページの要点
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

{{"demo": "Composition.js"}}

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

:::annot
補足：上のコードのコメントのとおり、イベントハンドラーではない`createPopper`は合成されず、1つめの引数（`props.slotProps?.popper`）の値が2つめの引数の値を上書きします。これは段落の「1つめの引数から得た結果が、2つめの引数の結果を上書きする」という決まりに沿ったものです（根拠：公式の組み合わせのページと、MUI v9.6.0の`utils/mergeSlotProps.js`の実装）。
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

Buttonとreact-routerを使うコードの例は、[こちらのデモ](/material-ui/integrations/routing/#component-prop)にあります。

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

:::warning
Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?
:::

`lazy`と`memo`のコンポーネントでも、ラップされたコンポーネントがrefを保持できなければ、この警告が出ることに注意してください。場合によっては、デバッグを助けるために、次のような警告も出ます。

:::warning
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
