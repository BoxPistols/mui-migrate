---
title: "Stepper（ステッパー）"
original: "Stepper"
---

# ステッパー（Stepper）

<p class="description">ステッパーは、番号の付いたステップで進み具合を伝えます。ウィザードのような作業の流れを作れます。</p>

ステッパーは、論理的に並んだ番号つきのステップで進み具合を表示します。ナビゲーションに使うこともできます。ステップが保存されたあとに、一時的なフィードバックのメッセージを表示することもあります。

- ステップの種類：編集できる、編集できない、モバイル、任意
- ステッパーの種類：横、縦、線形、非線形

:::annot
このページの要点
- ステッパーは`Stepper`・`Step`・`StepLabel`を基本に、`StepContent`・`StepButton`などを組み合わせて作ります
- いまのステップは`activeStep`（0から数える）で渡し、向きは`orientation`で決めます
- 非線形のステッパーでは、どのステップが完了したかを自分で管理します
- 小さな画面向けには、文・点・進捗バーで進み具合を示す`MobileStepper`があります
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

:::info
このコンポーネントは、[Material Designのガイドライン](https://m2.material.io/)には載らなくなりましたが、Material UIは今後も対応を続けます。
:::

## はじめに（Introduction）

Stepperコンポーネントは、論理的に並んだ番号つきのステップで進み具合を表示します。デスクトップとモバイルの表示領域に合わせて、横と縦の向きに対応しています。

ステッパーは、関連するコンポーネントの集まりで作られています。

- Stepper：ステップを入れるコンテナー。
- Step：並びの中の1つのステップ。
- Step Label：Stepのラベル。
- Step Content：Stepの任意の内容。
- Step Button：Stepの任意のボタン。
- Step Icon：Stepの任意のアイコン。
- Step Connector：Stepの間をつなぐ、任意でカスタマイズできる線。

## 基本（Basics）

```jsx
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
```

## 横のステッパー（Horizontal stepper）

横のステッパーは、あるステップの内容が前のステップに依存するときに向いています。

横のステッパーでは、長いステップの名前を使わないでください。

### 線形（Linear）

線形のステッパーでは、利用者は順番どおりにステップを完了します。

`Stepper`は、いまのステップの番号（0から数える）を`activeStep`のpropに渡して制御できます。`Stepper`の向きは`orientation`のpropで決めます。

この例では、2つめの`Step`コンポーネントに`optional`のpropを付けて、任意のステップの使い方も示しています。任意のステップがいつ飛ばされたかは、自分で管理する点に注意してください。あるステップについてそれを判断したら、`completed={false}`を設定し、いまのステップの番号が任意のステップを過ぎていても、実際には完了していないことを示す必要があります。

{{"demo": "HorizontalLinearStepper.js"}}

### 非線形（Non-linear）

非線形のステッパーでは、利用者は複数のステップの流れのどこからでも入れます。

この例は通常の横のステッパーに似ていますが、`activeStep`のpropに応じてステップが自動で`disabled={true}`になることはありません。

ここでの`StepButton`は、クリックできるステップのラベルと、`completed`のフラグの設定を示しています。ただし、ステップには順番に関係なく入れるので、すべてのステップがいつ完了したか（そもそも完了する必要があるか）は、自分の実装で判断します。

操作できるステップは、ある区画の内容の更新を制御します。アクセシビリティの観点では、各`StepButton`に、内容の区画の要素を指す`aria-controls`の属性が要るということです。

{{"demo": "HorizontalNonLinearStepper.js"}}

### ラベルを下に置く（Alternative label）

`Stepper`コンポーネントに`alternativeLabel`のpropを設定すると、ラベルをステップのアイコンの下に置けます。

{{"demo": "HorizontalLinearAlternativeLabelStepper.js"}}

### エラーのあるステップ（Error step）

{{"demo": "HorizontalStepperWithError.js"}}

### 横のステッパーをカスタマイズする（Customized horizontal stepper）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedSteppers.js"}}

## 縦のステッパー（Vertical stepper）

縦のステッパーは、幅の狭い画面に向けて作られていて、モバイルに向いています。横のステッパーの機能はすべて実装できます。

{{"demo": "VerticalLinearStepper.js"}}

### ラベルを下に置く（Alternative label）

縦の`Stepper`コンポーネントで`alternativeLabel`のpropを使うと、ラベルと内容の配置を逆にできます。

{{"demo": "VerticalLinearAlternativeLabelStepper.js"}}

## トランジション（Transition）

`StepContent`は、既定で[Collapse](/material-ui/transitions/#collapse)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

## 性能（Performance）

ステップの内容は、閉じるとアンマウントされます。内容を検索エンジンに読ませたい場合や、操作への応答の速さを保ちつつ重いコンポーネントのツリーをモーダルの中でレンダーしたい場合は、次のようにしてステップをマウントしたままにするとよいでしょう。

```jsx
<StepContent slotProps={{ transition: { unmountOnExit: false } }} />
```

## モバイルのステッパー（Mobile stepper）

このコンポーネントは、モバイルの端末に合った小さなステッパーを実装します。機能は縦のステッパーより限られています。元になった考え方は、[モバイルのステップ](https://m1.material.io/components/steppers.html#steppers-types-of-steps)を参照してください。

モバイルのステッパーは、ステップの進み具合を表示する3つのバリアントに対応しています。文、点、進捗バーです。

### 文（Text）

いまのステップとステップの総数を文で表示します。

{{"demo": "TextMobileStepper.js", "bg": true}}

### 点（Dots）

ステップの数が少ないときは、点を使います。

{{"demo": "DotsMobileStepper.js", "bg": true}}

### 進捗バー（Progress）

ステップの数が多いときや、（前のステップへの答えに応じて）途中でステップを挿し込む必要があるときは、進捗バーを使います。

{{"demo": "ProgressMobileStepper.js", "bg": true}}
