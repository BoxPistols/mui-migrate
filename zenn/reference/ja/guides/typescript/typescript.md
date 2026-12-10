---
title: "TypeScript"
original: "TypeScript"
---

# TypeScript

<p class="description">TypeScriptを使うと、JavaScriptに静的な型を付けて、開発の生産性とコードの品質を上げられます。</p>

:::annot
このページの要点
- Material UIはTypeScript 5以降に対応し、`tsconfig.json`では`"strict": true`を推奨しています
- 子要素によって型が決まる`value`（`Select`や`RadioGroup`など）は`unknown`として型付けされ、絞り込みは利用者が行います
- `DataAttributesOverrides`のインターフェイスを拡張すると、`slotProps`に`data-*`属性を書けるようになります
- `styled()`で作ったコンポーネントで`component` propを使うには、`as typeof Button`のように型をキャストします
:::

## 最小限の設定（Minimum configuration）

<!-- #target-branch-reference -->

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

:::annot
補足：ここでの`declare module`はTypeScriptのモジュール拡張（module augmentation）という仕組みで、ライブラリが公開しているインターフェイスに自分の宣言を足します。`DataAttributesOverrides`は、MUI v9.6.0の型では`@mui/material/utils`から書き出されています（根拠：MUI v9.6.0の型`@mui/material/utils/index.d.ts`）。
:::

## `Theme`のカスタマイズ（Customization of `Theme`）

[テーマのカスタマイズのページ](/material-ui/customization/theming/#custom-variables)に移りました。

:::annot
補足：移った先では、`Theme`と`ThemeOptions`にモジュール拡張で独自の変数を足す方法が説明されています（根拠：公式のThemingのページ）。
:::

## `component` propで起きる問題（Complications with the `component` prop）

TypeScriptのいくつかの制約のため、Material UIのコンポーネントをもとに独自のコンポーネントを作る場合、`component` propを使うと問題が起きることがあります。コンポーネントを組み合わせるには、おそらく次の2つの方法のどちらかを使う必要があります。

1. Material UIのコンポーネントをラップして拡張する
2. `styled()`ユーティリティを使ってコンポーネントのスタイルをカスタマイズする

1つめの方法を使う場合は、詳しくは[組み合わせのガイド](/material-ui/guides/composition/#with-typescript)を参照してください。

`styled()`ユーティリティを使う場合（`@mui/material`のものでも`@emotion/styled`のものでも同じです）は、次のように、できたコンポーネントの型をキャストする必要があります。

```tsx
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

const CustomButton = styled(Button)({
  // your custom styles go here
}) as typeof Button;
```
