---
title: "コンポーネントの構造の上書き（Overriding component structure）"
original: "Overriding component structure"
---

# コンポーネントの構造の上書き（Overriding component structure）

<p class="description">Material UIのコンポーネントの既定のDOM構造を上書きする方法を説明します。</p>

Material UIのコンポーネントはできるだけ多くの用途に合うように作られていますが、コンポーネントの構造がDOMにどうレンダーされるかを変えたい場面がときどきあります。

その方法を理解するには、APIの設計がこれまでどう移り変わってきたかを少し知り、コンポーネントそのものについて正確なメンタルモデルを持っておくと役に立ちます。

:::annot
このページの要点
- コンポーネントの構造は、スロットを埋める要素で決まります。どのコンポーネントにもルートのスロットがあります
- ルートの要素だけを替えるときは`component`、内側のスロットまで替えるときは`slots`を使います
- 内側のスロットへpropsを渡すときは`slotProps`を使い、`ownerState`を受け取るコールバックも渡せます
- 独自のスロットに替えたとき、`slotProps`の型は自動では変わらないので、型の変換と`satisfies`を使います
:::

## 経緯（Context）

Material UI v6より前は、ライブラリのほとんどのコンポーネントで構造を上書きできませんでした。一部のコンポーネントには、特定のスロットへpropsを渡すための`*Props`というpropsがありましたが、この形は一貫して使われてはいませんでした。

v6では、これらのpropsは非推奨になり、`slots`と`slotProps`のpropsに置き換わりました。この2つのpropsで、コンポーネントの構造をより細かく制御でき、ライブラリ全体でAPIの一貫性も高まります。

## メンタルモデル（The mental model）

コンポーネントの構造は、そのコンポーネントの「スロット」を埋める要素で決まります。スロットを埋めるのはHTMLのタグであることが最も多いですが、Reactのコンポーネントで埋めることもできます。

どのコンポーネントにも、DOMツリーでの主なノードを決めるルートのスロットがあります。より複雑なコンポーネントには、そのほかに内側のスロットがあり、それぞれが表す要素にちなんだ名前が付いています。

:::info
コンポーネントで使えるスロットは、各コンポーネントのAPIドキュメントのスロットの節で確かめてください。
:::

ユーティリティを除くすべてのMaterial UIのコンポーネントは、レンダーされるHTMLの構造を上書きするための2つのpropsを受け取ります。

- `component`：ルートのスロットを上書きします
- `slots`：内側のスロット（ある場合）とルートを置き換えます

さらに、`slotProps`を使うと、内側のスロットへ独自のpropsを渡せます。

## ルートのスロット（The root slot）

ルートのスロットは、コンポーネントのいちばん外側の要素を表します。ここには、適切なHTML要素を持つスタイル付きのコンポーネントが入ります。

たとえば、[Button](/material-ui/react-button/)のルートのスロットは`<button>`要素です。このコンポーネントにはルートのスロットしかありません。より複雑なコンポーネントには、ほかに[内側のスロット](#interior-slots)があることもあります。

### componentのprop（The component prop）

コンポーネントのルートのスロットを上書きするには、`component`のpropを使います。次のデモは、Buttonの`<button>`タグを`<a>`に置き換え、リンクのボタンを作る例です。

{{"demo": "OverridingRootSlot.js"}}

:::info
`href`・`target`・`rel`のpropsは、`<a>`タグに固有のものです。`component`のpropを使うときは、差し込む要素に合った属性を必ず足してください。
:::

## 内側のスロット（Interior slots）

複雑なコンポーネントは、ルートのほかに1つ以上の内側のスロットで構成されます。これらのスロットは、ルートの中に入れ子になっていることが多いですが、必ずそうとは限りません。

たとえば、[Autocomplete](/material-ui/react-autocomplete/)は、ルートの`<div>`と、その中のいくつもの内側のスロットで構成されます。内側のスロットには、input、startDecorator、endDecorator、clearIndicator、popupIndicatorなど、それぞれが表す要素にちなんだ名前が付いています。

:::annot
補足：v9.6.0のAutocompleteのスロットは、型では`root`・`chip`・`clearIndicator`・`popupIndicator`・`listbox`・`status`・`paper`・`popper`の8つで、`input`・`startDecorator`・`endDecorator`はありません（根拠：MUI v9.6.0の型の`AutocompleteSlots`）。
:::

### slotsのprop（The slots prop）

コンポーネントの内側のスロットを置き換えるには、`slots`のpropを使います。次の例は、[Autocomplete](/material-ui/react-autocomplete/)コンポーネントのpopperのスロットを置き換え、ポップアップの機能を取り除くものです。

{{"demo": "OverridingInternalSlot.js"}}

### slotPropsのprop（The slotProps prop）

`slotProps`のpropは、コンポーネントの中のすべてのスロットのpropsを持つオブジェクトです。これを使うと、コンポーネントの内側のスロットへ渡す独自のpropsを決められます。

たとえば、次のコードは、[Autocomplete](/material-ui/react-autocomplete/)コンポーネントのpopperのスロットに独自の`data-testid`を足す例です。

```jsx
<Autocomplete slotProps={{ popper: { 'data-testid': 'my-popper' } }} />
```

スロットごとのpropsには、コンポーネントの`ownerState`を受け取ってそのスロットのpropsを返すコールバックも渡せます。スロットのpropsをコンポーネントのpropsや内部の状態に合わせて変えたいときに使います。

```jsx
<Popover
  open={open}
  slotProps={{
    paper: (ownerState) => ({
      elevation: ownerState.open ? 8 : 0,
    }),
  }}
/>
```

主のコンポーネントに付けたそのほかのpropsも、すべてルートのスロットへ渡されます（`slotProps.root`に付けた場合と同じです）。次の2つの例は同じ結果になります。

```jsx
<Badge id="badge1">
```

```jsx
<Badge slotProps={{ root: { id: 'badge1' } }}>
```

:::warning
`slotProps.root`とそのほかのpropsに同じキーがあり、値が違うときは、`slotProps.root`のpropsが優先されます。classesと`style`のpropはこの限りではなく、両方が合わせられます。
:::

### 型の安全性（Type safety）

`slotProps`のpropの型は、独自に渡した`slots`のpropに合わせて動的に変わりません。そのため、独自のスロットの型が既定のスロットと違うときは、TypeScriptのエラーを避けるために型を変換し、独自のスロットの型が正しいことを`satisfies`（TypeScript 4.9から使えます）で確かめる必要があります。

次の例は、[Avatar](/material-ui/react-avatar/)コンポーネントの`img`のスロットを、[Next.jsのImage](https://nextjs.org/docs/app/api-reference/components/image)コンポーネントに替える例です。

```tsx
import Image, { ImageProps } from 'next/image';
import Avatar, { AvatarProps } from '@mui/material/Avatar';

<Avatar
  slots={{
    img: Image,
  }}
  slotProps={
    {
      img: {
        src: 'https://example.com/image.jpg',
        alt: 'Image',
        width: 40,
        height: 40,
        blurDataURL: 'data:image/png;base64',
      } satisfies ImageProps,
    } as AvatarProps['slotProps']
  }
/>;
```

## 推奨される使い方（Best practices）

スロットのスタイルを保ったまま要素だけを替えたいときは、`component`または`slotProps.{slot}.component`のpropを使います。

スロットのスタイルと機能を独自のコンポーネントに置き換えたいときは、`slots`のpropを使います。

`component`で上書きすると、その要素の属性をルートに直接付けられます。たとえば、Buttonのルートを`<li>`タグに替えた場合、`<li>`の属性である`value`をコンポーネントに直接付けられます。同じことを`slots.root`で行った場合は、TypeScriptのエラーを避けるために、この属性を`slotProps.root`のオブジェクトに書く必要があります。

複雑なコンポーネントのスロットを上書きするときは、レンダーされるDOM構造に気を付けてください。既定の構造から大きく離れると、意味のあるアクセシブルなHTMLの決まりを簡単に破ってしまいます。たとえば、インライン要素の中にブロックレベルの要素をうっかり入れ子にしてしまう場合です。
