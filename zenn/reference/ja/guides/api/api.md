---
title: "APIの設計方針（API design approach）"
original: "API design approach"
---

# APIの設計方針（API design approach）

<p class="description">Material UIがどのように使われているかについて多くのことが分かり、バージョン1での書き直しによって、コンポーネントのAPIを根本から考え直すことができました。</p>

> APIの設計は難しいものです。単純に見せかけて実は見かけ以上に複雑にしてしまうこともあれば、実際には単純なのに複雑に見せてしまうこともあるからです。
> [@sebmarkbage](https://x.com/sebmarkbage/status/728433349337841665)

Sebastian Markbageが[指摘したように](https://2014.jsconf.eu/speakers/sebastian-markbage-minimal-api-surface-area-learning-patterns-instead-of-frameworks.html)、誤った抽象化よりは抽象化しないほうがましです。私たちは、組み合わせの自由度を最大にするために、低水準のコンポーネントを提供しています。

:::annot
このページの要点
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

`disableRipple` propは、[`MenuItem`](/material-ui/api/menu-item/) > [`ListItem`](/material-ui/api/list-item/) > [`ButtonBase`](/material-ui/api/button-base/)の順に渡っていきます。

:::annot
補足：v9.6.0のMenuItemは、ListItemを通らず、ButtonBaseを直接のルート要素にしています。`disableRipple`は、MenuItemからButtonBaseへ渡ります（根拠：MUI v9.6.0のMenuItemの実装）。
:::

### ネイティブのプロパティ（Native properties）

[`className`](/material-ui/customization/how-to-customize/#overriding-styles-with-class-names)のように、DOMがサポートするネイティブのプロパティはドキュメントに書かないようにしています。

### CSSのクラス（CSS Classes）

すべてのコンポーネントは、スタイルをカスタマイズするための[`classes`](/material-ui/customization/how-to-customize/#overriding-styles-with-class-names) propを受け付けます。クラスの設計は2つの制約を満たすようにしています。クラスの構成をできるだけ単純にすることと、それでもMaterial Designのガイドラインを実装するのに足りることです。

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
- 命令的な操作が必要になりうる場合は、その要素用の`xxxRef` prop。たとえば、`Input`コンポーネントでネイティブの`input`にアクセスするために`inputRef` propを用意することです。これは[「DOM要素にアクセスするには？」](/material-ui/getting-started/faq/#how-can-i-access-the-dom-element)という問いへの答えになります。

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

:::info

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
