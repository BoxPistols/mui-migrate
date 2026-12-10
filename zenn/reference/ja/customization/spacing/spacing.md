---
title: "Spacing（スペーシング）"
original: "Spacing"
---

# スペーシング（Spacing）

<p class="description">theme.spacing()のヘルパーを使い、UIの要素の間に一貫したスペーシングを作ります。</p>

Material UIは、既定で[推奨されている8pxの倍率](https://m2.material.io/design/layout/understanding-layout.html)を使います。

```js
const theme = createTheme();

theme.spacing(2); // `${8 * 2}px` = '16px'
```

:::annot
このページの要点
- `theme.spacing(n)`は、既定で`8 * n`pxを返します
- テーマの`spacing`には、数・関数・配列のどれかを渡して変換の仕方を変えられます
- 配列で決めると、`0.5`や負の数、`'auto'`などを扱えないので、必要なら関数で書きます
- `theme.spacing()`は引数を4つまで受け取り、`'auto'`のような文字列も混ぜられます
:::

## 独自のスペーシング（Custom spacing）

スペーシングの変換の仕方は、次のどれかを渡して変えられます。

- 数

```js
const theme = createTheme({
  spacing: 4,
});

theme.spacing(2); // `${4 * 2}px` = '8px'
```

- 関数

```js
const theme = createTheme({
  spacing: (factor) => `${0.25 * factor}rem`, // (Bootstrap strategy)
});

theme.spacing(2); // = 0.25 * 2rem = 0.5rem = 8px
```

- 配列

```js
const theme = createTheme({
  spacing: [0, 4, 8, 16, 32, 64],
});

theme.spacing(2); // = '8px'
```

:::warning
スペーシングを配列で決めたときは、配列の添え字として使われる正の整数でしか動かないことに注意してください。<br />
`theme.spacing()`のヘルパーが受け取れるすべての呼び出し方には対応しません。たとえば、`theme.spacing(0.5)`、`theme.spacing(-1)`、`theme.spacing(1, 'auto')`は使えません。

どうしても配列のスペーシングを使う必要があるときは、`theme.spacing()`のヘルパーのすべての呼び出し方を扱える関数の形で書くことを検討してください。

<details>
<summary>スペーシングの関数の例</summary>

```tsx
const spacings = [0, 4, 8, 16, 32, 64];

const theme = createTheme({
  spacing: (factor: number | 'auto' = 1) => {
    if (factor === 'auto') {
      return 'auto';
    }
    const sign = factor >= 0 ? 1 : -1;
    const factorAbs = Math.min(Math.abs(factor), spacings.length - 1);
    if (Number.isInteger(factor)) {
      return spacings[factorAbs] * sign;
    }
    return interpolate(factorAbs, spacings) * sign;
  },
});

const interpolate = (value: number, array: readonly number[]) => {
  const floor = Math.floor(value);
  const ceil = Math.ceil(value);
  const diff = value - floor;
  return array[floor] + (array[ceil] - array[floor]) * diff;
};
```

</details>

:::

## 複数の引数（Multiple arity）

`theme.spacing()`のヘルパーは、引数を4つまで受け取ります。引数を使うと、決まりきった記述を減らせます。

```diff
-padding: `${theme.spacing(1)} ${theme.spacing(2)}`, // '8px 16px'
+padding: theme.spacing(1, 2), // '8px 16px'
```

文字列の値を混ぜることもできます。

```js
margin: theme.spacing(1, 'auto'), // '8px auto'
```
