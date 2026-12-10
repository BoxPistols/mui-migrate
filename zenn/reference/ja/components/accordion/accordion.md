---
title: "Accordion（アコーディオン）"
original: "Accordion"
---

# Accordion

<p class="description">Accordionコンポーネントを使うと、利用者はページの中の関連する内容の区切りを表示したり隠したりできます。</p>

:::annot
このページの要点
- Accordionは、Accordion・Accordion Summary・Accordion Details・Accordion Actionsの4つを組み合わせて使います
- 開閉のアイコンは`expandIcon`、最初から開くには`defaultExpanded`、無効にするには`disabled`を使います
- 制御された使い方と非制御の使い方のどちらもでき、`expanded`と`useState`で1つだけ開くようにもできます
- 見出しの要素は既定で`h3`で、`slotProps.heading.component`で変えられます
- 閉じていても内容はマウントされ、`slotProps.transition`の`unmountOnExit`で変えられます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

Material UIのAccordionコンポーネントには、さまざまな使い方に対応するための、補い合ういくつかのユーティリティのコンポーネントがあります。

- Accordion：関連するコンポーネントをまとめるラッパー。
- Accordion Summary：Accordionの見出しのラッパー。押すと内容を開いたり閉じたりします。
- Accordion Details：Accordionの内容のラッパー。
- Accordion Actions：ボタンの組をまとめる、任意のラッパー。

{{"demo": "AccordionUsage.js", "bg": true}}

:::info
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には載っていませんが、Material UIは今後もサポートします。
:::

## 基本（Basics）

```jsx
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
```

### 開閉のアイコン（Expand icon）

開閉を示すアイコンを変えるには、Accordion Summaryコンポーネントの`expandIcon` propを使います。アイコンを上下に反転させるトランジションは、コンポーネントが自動で行います。

{{"demo": "AccordionExpandIcon.js", "bg": true}}

### 最初から開く（Expanded by default）

Accordionコンポーネントを最初から開いておくには、`defaultExpanded` propを使います。

{{"demo": "AccordionExpandDefault.js", "bg": true}}

### トランジション（Transition）

Accordionの既定のトランジションを変えるには、`slots.transition`と`slotProps.transition`のpropsを使います。

{{"demo": "AccordionTransition.js", "bg": true}}

### 無効にした項目（Disabled item）

操作とフォーカスを無効にするには、Accordionコンポーネントの`disabled` propを使います。

{{"demo": "DisabledAccordion.js", "bg": true}}

### 制御されたAccordion（Controlled Accordion）

Accordionコンポーネントは、制御された使い方も非制御の使い方もできます。

{{"demo": "ControlledAccordions.js", "bg": true}}

:::info

- 親がpropsで管理するコンポーネントを、「制御された」コンポーネントと呼びます。
- 自分のローカルな状態で管理するコンポーネントを、「非制御の」コンポーネントと呼びます。

制御されたコンポーネントと非制御のコンポーネントについて詳しくは、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)を見てください。
:::

## カスタマイズ（Customization）

### 一度に1つだけ開く（Only one expanded at a time）

一度に1つのAccordionの項目だけを開けるようにするには、`expanded` propとReactの`useState`フックを使います。下のデモでは、見た目のカスタマイズも少し行っています。

{{"demo": "CustomizedAccordions.js", "bg": true}}

### 見出しのレベルを変える（Changing heading level）

Accordionは、既定で見出しに`h3`要素を使います。文書の見出しの階層を正しく保つために、`slotProps.heading.component` propで見出しの要素を変えられます。

```jsx
<Accordion slotProps={{ heading: { component: 'h4' } }}>
  <AccordionSummary
    expandIcon={<ExpandMoreIcon />}
    aria-controls="panel1-content"
    id="panel1-header"
  >
    Accordion
  </AccordionSummary>
  <AccordionDetails>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
    lacus ex, sit amet blandit leo lobortis eget.
  </AccordionDetails>
</Accordion>
```

## 性能（Performance）

Accordionの内容は、開いていなくても既定でマウントされます。この既定の動作は、サーバーサイドレンダリングとSEOを考えたものです。

Accordion Detailsの中に大きなコンポーネントのツリーを入れてレンダーする場合や、Accordionがたくさんある場合は、性能を上げるために、`slotProps.transition` propの中で`unmountOnExit`を`true`にして、この動作を変えるとよい場合があります。

```jsx
<Accordion slotProps={{ transition: { unmountOnExit: true } }} />
```

## アクセシビリティ（Accessibility）

[アコーディオンについてのWAI-ARIAのガイドライン](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)は、`id`と`aria-controls`を設定することを勧めています。この場合、それらはAccordion Summaryコンポーネントに設定します。Accordionコンポーネントは、必要な`aria-labelledby`と`id`を、その内容から導きます。

```jsx
<Accordion>
  <AccordionSummary id="panel-header" aria-controls="panel-content">
    Header
  </AccordionSummary>
  <AccordionDetails>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </AccordionDetails>
</Accordion>
```

## 構造（Anatomy）

Accordionコンポーネントは、ルートの`<div>`から成ります。その中に、Accordion Summary、Accordion Details、アクションのボタンを入れる任意のAccordion Actionsがあります。

```jsx
<div class="MuiAccordion-root">
  <h3 class="MuiAccordion-heading">
    <button class="MuiButtonBase-root MuiAccordionSummary-root" aria-expanded="">
      <!-- Accordion summary goes here -->
    </button>
  </h3>
  <div class="MuiAccordion-region" role="region">
    <div class="MuiAccordionDetails-root">
      <!-- Accordion content goes here -->
    </div>
  </div>
</div>
```
