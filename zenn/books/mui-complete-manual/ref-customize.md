---
title: "カスタマイズ：カスタマイズの方法とコンポーネントの構造の上書き"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [How to customize](https://mui.com/material-ui/customization/how-to-customize/)
- [Overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)
- [GlobalStyles API](https://mui.com/material-ui/api/global-styles/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# カスタマイズの方法（How to customize）

用途に合わせたいくつかの方法を使い分けて、Material UIのコンポーネントをカスタマイズする方法を説明します。

Material UIには、コンポーネントのスタイルをカスタマイズする方法がいくつかあります。どれが最適かは、それぞれの状況によって決まります。対象の狭いものから広いものの順に、次の選択肢があります。

1. [一度だけのカスタマイズ](#1.-%E4%B8%80%E5%BA%A6%E3%81%A0%E3%81%91%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%881.-one-off-customization%EF%BC%89)
1. [再利用できるコンポーネント](#2.-%E5%86%8D%E5%88%A9%E7%94%A8%E3%81%A7%E3%81%8D%E3%82%8B%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%EF%BC%882.-reusable-component%EF%BC%89)
1. [テーマでの全体の上書き](#3.-%E3%83%86%E3%83%BC%E3%83%9E%E3%81%A7%E3%81%AE%E5%85%A8%E4%BD%93%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%883.-global-theme-overrides%EF%BC%89)
1. [CSSでの全体の上書き](#4.-css%E3%81%A7%E3%81%AE%E5%85%A8%E4%BD%93%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%884.-global-css-override%EF%BC%89)

:::message
【この本の注釈】このページの要点
- 1つのインスタンスだけを変えるなら`sx` prop、何か所でも同じ上書きを使うなら`styled()`で作ったコンポーネントを使います
- コンポーネントの一部分は`.MuiSlider-thumb`のような`Mui[コンポーネント名]-[スロット名]`のクラス名で指定します
- `.Mui-selected`などの状態のクラスは、必ずコンポーネントのクラスと組み合わせて指定します
- アプリ全体のそろえ方はテーマの上書き、HTMLの要素への全体のスタイルは`GlobalStyles`か`MuiCssBaseline`の上書きで当てます
:::

:::message
[Material UIのスタイルのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-styling)を使うと、`sx`、`styled()`、テーマの上書き、グローバルなCSSのどれを選ぶかについての手引きを、AIのコーディングアシスタントに渡せます。
:::

## 1. 一度だけのカスタマイズ（1. One-off customization）

コンポーネントの1つのインスタンスだけのスタイルを変えるには、次の方法のどれかを使えます。

### `sx` prop（The `sx` prop）

ほとんどの場合、コンポーネントの1つのインスタンスにスタイルの上書きを加えるには、[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)が最適です。Material UIのすべてのコンポーネントで使えます。

デモ「SxProp」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)）

![デモ「SxProp」の画面](/images/mui-complete-manual/customization/how-to-customize/SxProp.png =700x)

```tsx
<Slider defaultValue={30} sx={{ width: 300, color: 'success.main' }} />
```

:::details SxProp.tsx（コードの全体、5行）
```tsx:SxProp.tsx
import Slider from '@mui/material/Slider';

export default function SxProp() {
  return <Slider defaultValue={30} sx={{ width: 300, color: 'success.main' }} />;
}
```
:::

### 入れ子のコンポーネントのスタイルを上書きする（Overriding nested component styles）

コンポーネントの特定の部分をカスタマイズするには、`sx` propの中で、Material UIが付けるクラス名を使えます。例として、`Slider`コンポーネントのつまみを円から四角に変えたいとします。

まず、ブラウザの開発者ツールで、上書きしたいコンポーネントのスロットのクラスを調べます。

Material UIがDOMに挿入するスタイルは、すべて[決まった形に従う](https://v6.mui.com/system/styles/advanced/#class-names)クラス名に基づいています。その形は`[hash]-Mui[Component name]-[name of the slot]`です。

この例では、スタイルは`.css-ae2u5c-MuiSlider-thumb`で当てられていますが、実際に対象にする必要があるのは`.MuiSlider-thumb`だけです。ここで`Slider`はコンポーネント、`thumb`はスロットです。このクラス名を使って`sx` propの中にCSSのセレクター（`& .MuiSlider-thumb`）を書き、上書きを加えます。

![dev-tools](https://mui.com/static/images/customization/dev-tools.png)

デモ「DevTools」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#overriding-nested-component-styles)）

![デモ「DevTools」の画面](/images/mui-complete-manual/customization/how-to-customize/DevTools.png =700x)

```tsx
<Slider
  defaultValue={30}
  sx={{
    width: 300,
    color: 'success.main',
    '& .MuiSlider-thumb': {
      borderRadius: '1px',
    },
  }}
/>
```

:::details DevTools.tsx（コードの全体、16行）
```tsx:DevTools.tsx
import Slider from '@mui/material/Slider';

export default function DevTools() {
  return (
    <Slider
      defaultValue={30}
      sx={{
        width: 300,
        color: 'success.main',
        '& .MuiSlider-thumb': {
          borderRadius: '1px',
        },
      }}
    />
  );
}
```
:::

:::message alert
これらのクラス名は安定していないので、CSSのセレクターとしては使えません。
:::

:::message
【この本の注釈】補足：上の注意書きが指しているのは、`css-ae2u5c`のようなハッシュを含むクラス名です。前の段落のとおり、対象にするのはハッシュを除いた`.MuiSlider-thumb`のほうです。各コンポーネントは、これらのクラス名を`sliderClasses`のようなオブジェクトとしても公開していて、`sliderClasses.thumb`のように参照できます（根拠：MUI v9.6.0の型`@mui/material/Slider`の`sliderClasses`）。
:::

### クラス名でスタイルを上書きする（Overriding styles with class names）

独自のクラスでコンポーネントのスタイルを上書きしたい場合は、どのコンポーネントにもある`className` propを使えます。コンポーネントの特定の部分のスタイルを上書きするには、[`sx` propの節](#sx-prop%EF%BC%88the-sx-prop%EF%BC%89)の中の前の節「入れ子のコンポーネントのスタイルを上書きする」で説明したように、Material UIが付けるグローバルなクラスを使います。

いろいろなスタイルのライブラリでこの方法を使う例は、[スタイルのライブラリとの相互運用](https://mui.com/material-ui/integrations/interoperability/)のガイドを見てください。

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

:::message alert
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

アプリケーションのいろいろな場所で同じ上書きを使い回すには、[`styled()`](https://mui.com/system/styled/)ユーティリティーで再利用できるコンポーネントを作ります。

デモ「StyledCustomization」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component)）

![デモ「StyledCustomization」の画面](/images/mui-complete-manual/customization/how-to-customize/StyledCustomization.png =700x)

```tsx
<SuccessSlider defaultValue={30} />
```

:::details StyledCustomization.tsx（コードの全体、20行）
```tsx:StyledCustomization.tsx
import type { SliderProps } from '@mui/material/Slider';
import Slider from '@mui/material/Slider';
import { alpha, styled } from '@mui/material/styles';

const SuccessSlider = styled(Slider)<SliderProps>(({ theme }) => ({
  width: 300,
  color: theme.palette.success.main,
  '& .MuiSlider-thumb': {
    '&:hover, &.Mui-focusVisible': {
      boxShadow: `0px 0px 0px 8px ${alpha(theme.palette.success.main, 0.16)}`,
    },
    '&.Mui-active': {
      boxShadow: `0px 0px 0px 14px ${alpha(theme.palette.success.main, 0.16)}`,
    },
  },
}));

export default function StyledCustomization() {
  return <SuccessSlider defaultValue={30} />;
}
```
:::

### 動的な上書き（Dynamic overrides）

`styled()`ユーティリティーを使うと、コンポーネントのpropsに基づく動的なスタイルを加えられます。これは「動的なCSS」か「CSS変数」で行えます。

#### 動的なCSS（Dynamic CSS）

:::message alert
TypeScriptを使っている場合は、新しいコンポーネントのpropの型を更新する必要があります。
:::

デモ「DynamicCSS」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides)）

![デモ「DynamicCSS」の画面](/images/mui-complete-manual/customization/how-to-customize/DynamicCSS.png =700x)

```tsx
<React.Fragment>
  <FormControlLabel
    control={
      <Switch
        checked={success}
        onChange={handleChange}
        color="primary"
        value="dynamic-class-name"
      />
    }
    label="Success"
  />
  <StyledSlider success={success} defaultValue={30} sx={{ mt: 1 }} />
</React.Fragment>
```

:::details DynamicCSS.tsx（コードの全体、57行）
```tsx:DynamicCSS.tsx
import * as React from 'react';
import { alpha, styled } from '@mui/material/styles';
import type { SliderProps } from '@mui/material/Slider';
import Slider from '@mui/material/Slider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

interface StyledSliderProps extends SliderProps {
  success?: boolean;
}

const StyledSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'success',
})<StyledSliderProps>(({ theme }) => ({
  width: 300,
  variants: [
    {
      props: ({ success }) => success,
      style: {
        color: theme.palette.success.main,
        '& .MuiSlider-thumb': {
          [`&:hover, &.Mui-focusVisible`]: {
            boxShadow: `0px 0px 0px 8px ${alpha(theme.palette.success.main, 0.16)}`,
          },
          [`&.Mui-active`]: {
            boxShadow: `0px 0px 0px 14px ${alpha(theme.palette.success.main, 0.16)}`,
          },
        },
      },
    },
  ],
}));

export default function DynamicCSS() {
  const [success, setSuccess] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSuccess(event.target.checked);
  };

  return (
    <React.Fragment>
      <FormControlLabel
        control={
          <Switch
            checked={success}
            onChange={handleChange}
            color="primary"
            value="dynamic-class-name"
          />
        }
        label="Success"
      />
      <StyledSlider success={success} defaultValue={30} sx={{ mt: 1 }} />
    </React.Fragment>
  );
}
```
:::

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

デモ「DynamicCSSVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides)）

![デモ「DynamicCSSVariables」の画面](/images/mui-complete-manual/customization/how-to-customize/DynamicCSSVariables.png =700x)

```tsx
<React.Fragment>
  <FormControlLabel
    control={
      <Switch
        checked={vars === successVars}
        onChange={handleChange}
        color="primary"
        value="dynamic-class-name"
      />
    }
    label="Success"
  />
  <CustomSlider style={vars} defaultValue={30} sx={{ mt: 1 }} />
</React.Fragment>
```

:::details DynamicCSSVariables.tsx（コードの全体、53行）
```tsx:DynamicCSSVariables.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

const CustomSlider = styled(Slider)({
  width: 300,
  color: 'var(--color)',
  '& .MuiSlider-thumb': {
    [`&:hover, &.Mui-focusVisible`]: {
      boxShadow: '0px 0px 0px 8px var(--box-shadow)',
    },
    [`&.Mui-active`]: {
      boxShadow: '0px 0px 0px 14px var(--box-shadow)',
    },
  },
});

const successVars = {
  '--color': '#4caf50',
  '--box-shadow': 'rgb(76, 175, 80, .16)',
} as React.CSSProperties;

const defaultVars = {
  '--color': '#1976d2',
  '--box-shadow': 'rgb(25, 118, 210, .16)',
} as React.CSSProperties;

export default function DynamicCSSVariables() {
  const [vars, setVars] = React.useState<React.CSSProperties>(defaultVars);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVars(event.target.checked ? successVars : defaultVars);
  };

  return (
    <React.Fragment>
      <FormControlLabel
        control={
          <Switch
            checked={vars === successVars}
            onChange={handleChange}
            color="primary"
            value="dynamic-class-name"
          />
        }
        label="Success"
      />
      <CustomSlider style={vars} defaultValue={30} sx={{ mt: 1 }} />
    </React.Fragment>
  );
}
```
:::

## 3. テーマでの全体の上書き（3. Global theme overrides）

Material UIには、ユーザーインターフェースのすべてのコンポーネントの間でスタイルの一貫性を保つためのテーマの道具があります。詳しくは、[コンポーネントのテーマのカスタマイズ](https://mui.com/material-ui/customization/theme-components/)のページを見てください。

## 4. CSSでの全体の上書き（4. Global CSS override）

一部のHTMLの要素に全体の基本のスタイルを加えるには、`GlobalStyles`コンポーネントを使います。次は、`h1`要素のスタイルを上書きする例です。

デモ「GlobalCssOverride」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

![デモ「GlobalCssOverride」の画面](/images/mui-complete-manual/customization/how-to-customize/GlobalCssOverride.png =700x)

```tsx
<React.Fragment>
  <GlobalStyles styles={{ h1: { color: 'grey' } }} />
  <h1>Grey h1 element</h1>
</React.Fragment>
```

:::details GlobalCssOverride.tsx（コードの全体、11行）
```tsx:GlobalCssOverride.tsx
import * as React from 'react';
import GlobalStyles from '@mui/material/GlobalStyles';

export default function GlobalCssOverride() {
  return (
    <React.Fragment>
      <GlobalStyles styles={{ h1: { color: 'grey' } }} />
      <h1>Grey h1 element</h1>
    </React.Fragment>
  );
}
```
:::

`GlobalStyles`コンポーネントの`styles` propは、テーマを参照する必要がある場合のために、コールバックにも対応しています。

デモ「GlobalCssOverrideTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

![デモ「GlobalCssOverrideTheme」の画面](/images/mui-complete-manual/customization/how-to-customize/GlobalCssOverrideTheme.png =700x)

```tsx
<React.Fragment>
  <GlobalStyles
    styles={(theme) => ({
      h1: { color: theme.palette.primary.main },
    })}
  />
  <h1>Grey h1 element</h1>
</React.Fragment>
```

:::details GlobalCssOverrideTheme.tsx（コードの全体、15行）
```tsx:GlobalCssOverrideTheme.tsx
import * as React from 'react';
import GlobalStyles from '@mui/material/GlobalStyles';

export default function GlobalCssOverrideTheme() {
  return (
    <React.Fragment>
      <GlobalStyles
        styles={(theme) => ({
          h1: { color: theme.palette.primary.main },
        })}
      />
      <h1>Grey h1 element</h1>
    </React.Fragment>
  );
}
```
:::

:::message alert
`GlobalStyles`の値は、そのままスタイルシートに書き込まれます。値が利用者の入力から来る場合は、先に検証してください。[`sx`の動的な値](https://mui.com/system/getting-started/the-sx-prop/#dynamic-values)を見てください。
:::

基本のスタイルを設定するのにすでに[CssBaseline](https://mui.com/material-ui/react-css-baseline/)コンポーネントを使っている場合は、これらのグローバルなスタイルを、このコンポーネントへの上書きとして加えることもできます。この方法で同じことをするには、次のようにします。

デモ「OverrideCssBaseline」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

![デモ「OverrideCssBaseline」の画面](/images/mui-complete-manual/customization/how-to-customize/OverrideCssBaseline.png =700x)

```tsx
<ThemeProvider theme={theme}>
  <CssBaseline />
  <h1>Grey h1 element</h1>
</ThemeProvider>
```

:::details OverrideCssBaseline.tsx（コードの全体、23行）
```tsx:OverrideCssBaseline.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        h1 {
          color: grey;
        }
      `,
    },
  },
});

export default function OverrideCssBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <h1>Grey h1 element</h1>
    </ThemeProvider>
  );
}
```
:::

`MuiCssBaseline`コンポーネントのスロットの`styleOverrides`のキーも、テーマを参照できるコールバックに対応しています。この方法で同じことをするには、次のようにします。

デモ「OverrideCallbackCssBaseline」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

![デモ「OverrideCallbackCssBaseline」の画面](/images/mui-complete-manual/customization/how-to-customize/OverrideCallbackCssBaseline.png =700x)

```tsx
<ThemeProvider theme={theme}>
  <CssBaseline />
  <h1>h1 element</h1>
</ThemeProvider>
```

:::details OverrideCallbackCssBaseline.tsx（コードの全体、28行）
```tsx:OverrideCallbackCssBaseline.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    success: {
      main: '#ff0000',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (themeParam) => `
        h1 {
          color: ${themeParam.palette.success.main};
        }
      `,
    },
  },
});

export default function OverrideCallbackCssBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <h1>h1 element</h1>
    </ThemeProvider>
  );
}
```
:::

:::message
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

# コンポーネントの構造の上書き（Overriding component structure）

Material UIのコンポーネントの既定のDOM構造を上書きする方法を説明します。

Material UIのコンポーネントはできるだけ多くの用途に合うように作られていますが、コンポーネントの構造がDOMにどうレンダーされるかを変えたい場面がときどきあります。

その方法を理解するには、APIの設計がこれまでどう移り変わってきたかを少し知り、コンポーネントそのものについて正確なメンタルモデルを持っておくと役に立ちます。

:::message
【この本の注釈】このページの要点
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

:::message
コンポーネントで使えるスロットは、各コンポーネントのAPIドキュメントのスロットの節で確かめてください。
:::

ユーティリティを除くすべてのMaterial UIのコンポーネントは、レンダーされるHTMLの構造を上書きするための2つのpropsを受け取ります。

- `component`：ルートのスロットを上書きします
- `slots`：内側のスロット（ある場合）とルートを置き換えます

さらに、`slotProps`を使うと、内側のスロットへ独自のpropsを渡せます。

## ルートのスロット（The root slot）

ルートのスロットは、コンポーネントのいちばん外側の要素を表します。ここには、適切なHTML要素を持つスタイル付きのコンポーネントが入ります。

たとえば、[Button](https://mui.com/material-ui/react-button/)のルートのスロットは`<button>`要素です。このコンポーネントにはルートのスロットしかありません。より複雑なコンポーネントには、ほかに[内側のスロット](#%E5%86%85%E5%81%B4%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88interior-slots%EF%BC%89)があることもあります。

### componentのprop（The component prop）

コンポーネントのルートのスロットを上書きするには、`component`のpropを使います。次のデモは、Buttonの`<button>`タグを`<a>`に置き換え、リンクのボタンを作る例です。

デモ「OverridingRootSlot」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/overriding-component-structure/#the-component-prop)）

![デモ「OverridingRootSlot」の画面](/images/mui-complete-manual/customization/overriding-component-structure/OverridingRootSlot.png =700x)

```tsx
<Button component="a" href="https://mui.com/about/" target="_blank">
  About us
</Button>
```

:::details OverridingRootSlot.tsx（コードの全体、9行）
```tsx:OverridingRootSlot.tsx
import Button from '@mui/material/Button';

export default function OverridingRootSlot() {
  return (
    <Button component="a" href="https://mui.com/about/" target="_blank">
      About us
    </Button>
  );
}
```
:::

:::message
`href`・`target`・`rel`のpropsは、`<a>`タグに固有のものです。`component`のpropを使うときは、差し込む要素に合った属性を必ず足してください。
:::

## 内側のスロット（Interior slots）

複雑なコンポーネントは、ルートのほかに1つ以上の内側のスロットで構成されます。これらのスロットは、ルートの中に入れ子になっていることが多いですが、必ずそうとは限りません。

たとえば、[Autocomplete](https://mui.com/material-ui/react-autocomplete/)は、ルートの`<div>`と、その中のいくつもの内側のスロットで構成されます。内側のスロットには、input、startDecorator、endDecorator、clearIndicator、popupIndicatorなど、それぞれが表す要素にちなんだ名前が付いています。

:::message
【この本の注釈】補足：v9.6.0のAutocompleteのスロットは、型では`root`・`chip`・`clearIndicator`・`popupIndicator`・`listbox`・`status`・`paper`・`popper`の8つで、`input`・`startDecorator`・`endDecorator`はありません（根拠：MUI v9.6.0の型の`AutocompleteSlots`）。
:::

### slotsのprop（The slots prop）

コンポーネントの内側のスロットを置き換えるには、`slots`のpropを使います。次の例は、[Autocomplete](https://mui.com/material-ui/react-autocomplete/)コンポーネントのpopperのスロットを置き換え、ポップアップの機能を取り除くものです。

デモ「OverridingInternalSlot」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/overriding-component-structure/#the-slots-prop)）

![デモ「OverridingInternalSlot」の画面](/images/mui-complete-manual/customization/overriding-component-structure/OverridingInternalSlot.png =700x)

```tsx
<Autocomplete
  open
  options={['🆘 Need help', '✨ Improvement', '🚀 New feature', '🐛 Bug fix']}
  renderInput={(params) => <TextField {...params} />}
  slots={{
    popper: PopperComponent,
  }}
/>
```

:::details OverridingInternalSlot.tsx（コードの全体、31行）
```tsx:OverridingInternalSlot.tsx
import Box from '@mui/material/Box';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

interface PopperComponentProps {
  anchorEl?: any;
  disablePortal?: boolean;
  open: boolean;
}

function PopperComponent(props: PopperComponentProps) {
  const { disablePortal, anchorEl, open, ...other } = props;
  return <div {...other} />;
}

export default function OverridingInternalSlot() {
  return (
    <Box
      sx={{ display: 'flex', flexDirection: 'column', width: 320, minHeight: 220 }}
    >
      <Autocomplete
        open
        options={['🆘 Need help', '✨ Improvement', '🚀 New feature', '🐛 Bug fix']}
        renderInput={(params) => <TextField {...params} />}
        slots={{
          popper: PopperComponent,
        }}
      />
    </Box>
  );
}
```
:::

### slotPropsのprop（The slotProps prop）

`slotProps`のpropは、コンポーネントの中のすべてのスロットのpropsを持つオブジェクトです。これを使うと、コンポーネントの内側のスロットへ渡す独自のpropsを決められます。

たとえば、次のコードは、[Autocomplete](https://mui.com/material-ui/react-autocomplete/)コンポーネントのpopperのスロットに独自の`data-testid`を足す例です。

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

:::message alert
`slotProps.root`とそのほかのpropsに同じキーがあり、値が違うときは、`slotProps.root`のpropsが優先されます。classesと`style`のpropはこの限りではなく、両方が合わせられます。
:::

### 型の安全性（Type safety）

`slotProps`のpropの型は、独自に渡した`slots`のpropに合わせて動的に変わりません。そのため、独自のスロットの型が既定のスロットと違うときは、TypeScriptのエラーを避けるために型を変換し、独自のスロットの型が正しいことを`satisfies`（TypeScript 4.9から使えます）で確かめる必要があります。

次の例は、[Avatar](https://mui.com/material-ui/react-avatar/)コンポーネントの`img`のスロットを、[Next.jsのImage](https://nextjs.org/docs/app/api-reference/components/image)コンポーネントに替える例です。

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

# APIリファレンス

## GlobalStyles API

ReactのGlobalStylesコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [カスタマイズの方法](#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)

### インポート（Import）
```jsx
import GlobalStyles from '@mui/material/GlobalStyles';
// or
import { GlobalStyles } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| styles | array\| func\| number\| object\| string\| bool | グローバルに適用したいスタイルです。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/GlobalStyles/GlobalStyles.js)を見ることを検討してください。
