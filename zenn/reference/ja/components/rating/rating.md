---
title: "Rating（評価）"
original: "Rating"
---

# 評価（Rating）

<p class="description">評価は、ほかの人の意見や体験を知る手がかりになり、利用者が自分の評価を送れるようにもします。</p>

:::annot
このページの要点
- `value`には小数も渡せ、選べる最小の刻みは`precision`で決めます
- ホバーしている値は`onChangeActive`で受け取れ、ラベルの表示に使えます
- 内部はラジオグループで作られており、フォームの中で一意な`name`を渡します
- 英語以外のページでは、`getLabelText`に読み上げの文を作る関数を渡します
- jsdomでのテストでは`getBoundingClientRect()`が`0`を返すため、ホバーに頼らず`fireEvent`でクリックを再現します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本の評価（Basic rating）

{{"demo": "BasicRating.js"}}

## 評価の精度（Rating precision）

評価は、`value` propで任意の浮動小数点数を表示できます。許す値の変化の最小の刻みを決めるには、`precision` propを使います。

{{"demo": "HalfRating.js"}}

## ホバーでの反応（Hover feedback）

ホバーしたときにラベルを表示して、利用者が正しい評価の値を選べるように助けられます。このデモは`onChangeActive` propを使っています。

{{"demo": "HoverRating.js"}}

## 大きさ（Sizes）

評価を大きくしたり小さくしたりするには、`size` propを使います。

{{"demo": "RatingSize.js"}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を見てください。

{{"demo": "CustomizedRating.js"}}

## ラジオグループ（Radio group）

評価はラジオグループで実装されています。ラジオグループ本来の動作に戻すには、`highlightSelectedOnly`を設定します。

{{"demo": "RadioGroupRating.js"}}

## アクセシビリティ（Accessibility）

（[WAIのチュートリアル](https://www.w3.org/WAI/tutorials/forms/custom-controls/#a-star-rating)）

このコンポーネントのアクセシビリティは、次のものに支えられています。

- 入力欄を見た目の上で隠したラジオグループ。星1つごとに1つと、既定で選ばれている星0のためのもう1つの、計6つのラジオボタンを含みます。`name` propには、親のフォームの中で一意な値を必ず渡してください。
- 実際のテキスト（"1 Star"、"2 Stars"、…）を含むラジオボタンのラベル。ページが英語以外の言語のときは、`getLabelText` propに適切な関数を必ず渡してください。[同梱のロケール](/material-ui/guides/localization/)を使うことも、自前のものを渡すこともできます。
- 見た目ではっきり区別できる評価のアイコン。既定では、評価のコンポーネントは色と形（塗りつぶしたアイコンと空のアイコン）の両方の違いで値を示します。色だけで値を示す場合は、このデモのように、情報をテキストでも表示するべきです。これは[WCAG 2.2の達成基準1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)を満たすのに重要です。

{{"demo": "TextRating.js"}}

### ARIA

読み取り専用の評価は、ロール"img"と、表示している評価を説明するaria-labelを持ちます。

### キーボード（Keyboard）

評価のコンポーネントはラジオボタンを使うため、キーボードでの操作はブラウザー本来の動作に従います。Tabキーで現在の評価にフォーカスが移り、矢印キーで選ぶ評価を変えます。

読み取り専用の評価には、フォーカスが移りません。

## テスト（Testing）

jsdomを使うJestのような環境でRatingコンポーネントをテストすると、利用者の一部の操作、特にホバーに基づく操作が、期待どおりに動かないことがあります。これは、このコンポーネントが`getBoundingClientRect()`を使って各アイコンの位置を計算し、いまどのアイコンがホバーされているかを判断しているためです。jsdomでは、`getBoundingClientRect()`は既定で`0`の値を返すため、`onChange`ハンドラーに`NaN`が渡されるような誤った動作につながることがあります。

テストでこの問題を避けるには、次のようにします。

- クリックのイベントを再現するときは、`userEvent`より`fireEvent`を使う。
- 変更のきっかけをホバーの動作に頼らない。
- 必要なら、より高度な操作のために`getBoundingClientRect()`を手でモックする。

```tsx
// @vitest-environment jsdom

import { Rating } from '@mui/material';
import { render, fireEvent, screen } from '@testing-library/react';

import { describe, test, vi } from 'vitest';

describe('Rating', () => {
  test('should update rating on click', () => {
    const handleChange = vi.fn();
    render(<Rating onChange={(_, newValue) => handleChange(newValue)} />);

    fireEvent.click(screen.getByLabelText('2 Stars'));

    expect(handleChange).toHaveBeenCalledWith(2);
  });
});
```
