---
title: "カスタマイズの方法（How to customize）"
original: "How to customize"
---

# カスタマイズの方法（How to customize）

<p class="description">用途に合わせたいくつかの方法を使い分けて、Material UIのコンポーネントをカスタマイズする方法を説明します。</p>

Material UIには、コンポーネントのスタイルをカスタマイズする方法がいくつかあります。どれが最適かは、それぞれの状況によって決まります。対象の狭いものから広いものの順に、次の選択肢があります。

1. [一度だけのカスタマイズ](#1-one-off-customization)
1. [再利用できるコンポーネント](#2-reusable-component)
1. [テーマでの全体の上書き](#3-global-theme-overrides)
1. [CSSでの全体の上書き](#4-global-css-override)

:::annot
このページの要点
- 1つのインスタンスだけを変えるなら`sx` prop、何か所でも同じ上書きを使うなら`styled()`で作ったコンポーネントを使います
- コンポーネントの一部分は`.MuiSlider-thumb`のような`Mui[コンポーネント名]-[スロット名]`のクラス名で指定します
- `.Mui-selected`などの状態のクラスは、必ずコンポーネントのクラスと組み合わせて指定します
- アプリ全体のそろえ方はテーマの上書き、HTMLの要素への全体のスタイルは`GlobalStyles`か`MuiCssBaseline`の上書きで当てます
:::

:::success
[Material UIのスタイルのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-styling)を使うと、`sx`、`styled()`、テーマの上書き、グローバルなCSSのどれを選ぶかについての手引きを、AIのコーディングアシスタントに渡せます。
:::

## 1. 一度だけのカスタマイズ（1. One-off customization）

コンポーネントの1つのインスタンスだけのスタイルを変えるには、次の方法のどれかを使えます。

### `sx` prop（The `sx` prop）

ほとんどの場合、コンポーネントの1つのインスタンスにスタイルの上書きを加えるには、[`sx` prop](/system/getting-started/the-sx-prop/)が最適です。Material UIのすべてのコンポーネントで使えます。

{{"demo": "SxProp.js"}}

### 入れ子のコンポーネントのスタイルを上書きする（Overriding nested component styles）

コンポーネントの特定の部分をカスタマイズするには、`sx` propの中で、Material UIが付けるクラス名を使えます。例として、`Slider`コンポーネントのつまみを円から四角に変えたいとします。

まず、ブラウザの開発者ツールで、上書きしたいコンポーネントのスロットのクラスを調べます。

Material UIがDOMに挿入するスタイルは、すべて[決まった形に従う](https://v6.mui.com/system/styles/advanced/#class-names)クラス名に基づいています。その形は`[hash]-Mui[Component name]-[name of the slot]`です。

この例では、スタイルは`.css-ae2u5c-MuiSlider-thumb`で当てられていますが、実際に対象にする必要があるのは`.MuiSlider-thumb`だけです。ここで`Slider`はコンポーネント、`thumb`はスロットです。このクラス名を使って`sx` propの中にCSSのセレクター（`& .MuiSlider-thumb`）を書き、上書きを加えます。

<img src="/static/images/customization/dev-tools.png" alt="dev-tools" style="margin-bottom: 16px;" width="2400" height="800" />

{{"demo": "DevTools.js"}}

:::warning
これらのクラス名は安定していないので、CSSのセレクターとしては使えません。
:::

:::annot
補足：上の注意書きが指しているのは、`css-ae2u5c`のようなハッシュを含むクラス名です。前の段落のとおり、対象にするのはハッシュを除いた`.MuiSlider-thumb`のほうです。各コンポーネントは、これらのクラス名を`sliderClasses`のようなオブジェクトとしても公開していて、`sliderClasses.thumb`のように参照できます（根拠：MUI v9.6.0の型`@mui/material/Slider`の`sliderClasses`）。
:::

### クラス名でスタイルを上書きする（Overriding styles with class names）

独自のクラスでコンポーネントのスタイルを上書きしたい場合は、どのコンポーネントにもある`className` propを使えます。コンポーネントの特定の部分のスタイルを上書きするには、[`sx` propの節](#the-sx-prop)の中の前の節「入れ子のコンポーネントのスタイルを上書きする」で説明したように、Material UIが付けるグローバルなクラスを使います。

いろいろなスタイルのライブラリでこの方法を使う例は、[スタイルのライブラリとの相互運用](/material-ui/integrations/interoperability/)のガイドを見てください。

### 状態のクラス（State classes）

ホバー、フォーカス、無効、選択などの状態は、高いCSSの詳細度でスタイルが当てられています。これらをカスタマイズするには、詳細度を上げる必要があります。

次は、無効の状態と`Button`コンポーネントで、疑似クラス（`:disabled`）を使う例です。

```css
.Button {
  color: black;
}

/* Increase the specificity */
.Button:disabled {
  color: white;
}
```

```jsx
<Button disabled className="Button">
```

状態がWebの仕様に存在しないため、CSSの疑似クラスをいつも使えるとは限りません。`MenuItem`コンポーネントとその選択の状態を例にとります。この場合は、CSSの疑似クラスと同じように働く、Material UIの「状態のクラス」を使えます。`MenuItem`コンポーネントの特別な状態をカスタマイズするには、グローバルなクラス名`.Mui-selected`を対象にします。

```css
.MenuItem {
  color: black;
}

/* Increase the specificity */
.MenuItem.Mui-selected {
  color: blue;
}
```

```jsx
<MenuItem selected className="MenuItem">
```

この話題について詳しく知りたい場合は、[CSSの詳細度についてのMDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)を見ることを勧めます。

#### コンポーネントの1つの状態を上書きするのに、なぜ詳細度を上げる必要があるのか（Why do I need to increase specificity to override one component state?）

CSSの疑似クラスは詳細度が高くなっています。ネイティブの要素とそろえるために、Material UIの状態のクラスはCSSの疑似クラスと同じ詳細度を持ち、個々のコンポーネントの状態を対象にできるようにしています。

#### Material UIで使える独自の状態のクラスは何か（What custom state classes are available in Material UI?）

Material UIが生成する、次の[グローバルなクラス名](https://v6.mui.com/system/styles/advanced/#class-names)を使えます。

| 状態 | グローバルなクラス名 |
| :------------ | :------------------ |
| active | `.Mui-active` |
| checked | `.Mui-checked` |
| completed | `.Mui-completed` |
| disabled | `.Mui-disabled` |
| error | `.Mui-error` |
| expanded | `.Mui-expanded` |
| focus visible | `.Mui-focusVisible` |
| focused | `.Mui-focused` |
| readOnly | `.Mui-readOnly` |
| required | `.Mui-required` |
| selected | `.Mui-selected` |

:::error
状態のクラス名に直接スタイルを当てないでください。すべてのコンポーネントに影響し、どんな副作用が出るか分かりません。状態のクラスは、必ずコンポーネントと組み合わせて対象にしてください。
:::

```css
/* ❌ NOT OK */
.Mui-error {
  color: red;
}

/* ✅ OK */
.MuiOutlinedInput-root.Mui-error {
  color: red;
}
```

## 2. 再利用できるコンポーネント（2. Reusable component）

アプリケーションのいろいろな場所で同じ上書きを使い回すには、[`styled()`](/system/styled/)ユーティリティーで再利用できるコンポーネントを作ります。

{{"demo": "StyledCustomization.js", "defaultCodeOpen": true}}

### 動的な上書き（Dynamic overrides）

`styled()`ユーティリティーを使うと、コンポーネントのpropsに基づく動的なスタイルを加えられます。これは「動的なCSS」か「CSS変数」で行えます。

#### 動的なCSS（Dynamic CSS）

:::warning
TypeScriptを使っている場合は、新しいコンポーネントのpropの型を更新する必要があります。
:::

{{"demo": "DynamicCSS.js", "defaultCodeOpen": false}}

```tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider, { SliderProps } from '@mui/material/Slider';

interface StyledSliderProps extends SliderProps {
  success?: boolean;
}

const StyledSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'success',
})<StyledSliderProps>(({ success, theme }) => ({
  ...(success &&
    {
      // the overrides added when the new prop is used
    }),
}));
```

#### CSS変数（CSS variables）

{{"demo": "DynamicCSSVariables.js"}}

## 3. テーマでの全体の上書き（3. Global theme overrides）

Material UIには、ユーザーインターフェースのすべてのコンポーネントの間でスタイルの一貫性を保つためのテーマの道具があります。詳しくは、[コンポーネントのテーマのカスタマイズ](/material-ui/customization/theme-components/)のページを見てください。

## 4. CSSでの全体の上書き（4. Global CSS override）

一部のHTMLの要素に全体の基本のスタイルを加えるには、`GlobalStyles`コンポーネントを使います。次は、`h1`要素のスタイルを上書きする例です。

{{"demo": "GlobalCssOverride.js", "iframe": true, "height": 100}}

`GlobalStyles`コンポーネントの`styles` propは、テーマを参照する必要がある場合のために、コールバックにも対応しています。

{{"demo": "GlobalCssOverrideTheme.js", "iframe": true, "height": 100}}

:::warning
`GlobalStyles`の値は、そのままスタイルシートに書き込まれます。値が利用者の入力から来る場合は、先に検証してください。[`sx`の動的な値](/system/getting-started/the-sx-prop/#dynamic-values)を見てください。
:::

基本のスタイルを設定するのにすでに[CssBaseline](/material-ui/react-css-baseline/)コンポーネントを使っている場合は、これらのグローバルなスタイルを、このコンポーネントへの上書きとして加えることもできます。この方法で同じことをするには、次のようにします。

{{"demo": "OverrideCssBaseline.js", "iframe": true, "height": 100}}

`MuiCssBaseline`コンポーネントのスロットの`styleOverrides`のキーも、テーマを参照できるコールバックに対応しています。この方法で同じことをするには、次のようにします。

{{"demo": "OverrideCallbackCssBaseline.js", "iframe": true, "height": 100}}

:::success
再レンダーを避けるために、`<GlobalStyles />`を静的な定数に引き上げておくのがよい方法です。こうすると、生成される`<style>`タグがレンダーのたびに計算し直されなくなります。
:::

```diff
 import * as React from 'react';
 import GlobalStyles from '@mui/material/GlobalStyles';

+const inputGlobalStyles = <GlobalStyles styles={...} />;

 function Input(props) {
   return (
     <React.Fragment>
-      <GlobalStyles styles={...} />
+      {inputGlobalStyles}
       <input {...props} />
     </React.Fragment>
   )
 }
```
