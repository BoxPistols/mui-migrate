---
title: "テーマに対応したコンポーネントを作る（Creating themed components）"
original: "Creating themed components"
---

# テーマに対応したコンポーネントを作る（Creating themed components）

<p class="description">アプリのテーマを受け付ける、独自のコンポーネントを作る方法を説明します。</p>

:::annot
このページの要点
- `styled`に`name`と`slot`を渡してスロットを作ると、テーマの`components.<name>.styleOverrides`からスロットごとにスタイルを上書きできます
- propsや内部の状態でスタイルを変えるには、`ownerState`にまとめて各スロットに渡します。`ownerState`は`styled`がDOMに渡しません
- `useThemeProps`を使うと、テーマの`defaultProps`でコンポーネントの既定のpropsを変えられます
- TypeScriptでは、`ComponentNameToClassKey`・`ComponentsPropsList`・`Components`を拡張して、テーマの型にコンポーネントを足します
:::

## はじめに（Introduction）

Material UIのテーマの機能は強力で、独自のコンポーネントをテーマに足し、組み込みのコンポーネントと同じように扱えます。

Material UIの上にコンポーネントライブラリを作っている場合は、下の手順に沿って進めると、複数のプロジェクトをまたいでテーマを当てられる独自のコンポーネントを作れます。

代わりに、用意してある[テンプレート](#template)をコンポーネントの出発点にすることもできます。

:::info
コンポーネントを1つのプロジェクトでしか使わない場合は、コンポーネントをテーマにつなぐ必要はありません。
:::

## 手順（Step-by-step guide）

この手順では、次の統計のコンポーネントを作ります。このコンポーネントは、Material UIの組み込みのコンポーネントと同じように、アプリのテーマを受け付けます。

{{"demo": "StatComponent.js", "hideToolbar": true}}

### 1. コンポーネントのスロットを作る（1. Create the component slots）

スロットを使うと、[テーマのstyleOverrides](/material-ui/customization/theme-components/#theme-style-overrides)と[テーマのvariants](/material-ui/customization/theme-components/#variants)でそれぞれの名前を指定して、コンポーネントの個々の要素をカスタマイズできます。

この統計のコンポーネントは、3つのスロットでできています。

- `root`：コンポーネントのコンテナ
- `value`：統計の数値
- `unit`：統計の単位または説明

:::success
スロットには好きな名前を付けられますが、ライブラリのほかの部分とそろえるために、いちばん外側のコンテナの要素には`root`を使うことを勧めます。
:::

{{"demo": "StatSlots.js", "hideToolbar": true}}

次のように、`styled` APIに`name`と`slot`の引数を渡してスロットを作ります。

```js
import * as React from 'react';
import { styled } from '@mui/material/styles';

const StatRoot = styled('div', {
  name: 'MuiStat', // The component name
  slot: 'root', // The slot name
})(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  letterSpacing: '-0.025em',
  fontWeight: 600,
  ...theme.applyStyles('dark', {
    backgroundColor: 'inherit',
  }),
}));

const StatValue = styled('div', {
  name: 'MuiStat',
  slot: 'value',
})(({ theme }) => ({
  ...theme.typography.h3,
}));

const StatUnit = styled('div', {
  name: 'MuiStat',
  slot: 'unit',
})(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
}));
```

### 2. コンポーネントを作る（2. Create the component）

前の手順で作ったスロットを使って、コンポーネントを組み立てます。

```js
// /path/to/Stat.js
import * as React from 'react';

const StatRoot = styled('div', {
  name: 'MuiStat',
  slot: 'root',
})(…);

const StatValue = styled('div', {
  name: 'MuiStat',
  slot: 'value',
})(…);

const StatUnit = styled('div', {
  name: 'MuiStat',
  slot: 'unit',
})(…);

const Stat = React.forwardRef(function Stat(props, ref) {
  const { value, unit, ...other } = props;

  return (
    <StatRoot ref={ref} {...other}>
      <StatValue>{value}</StatValue>
      <StatUnit>{unit}</StatUnit>
    </StatRoot>
  );
});

export default Stat;
```

この時点で、次のように`Stat`コンポーネントにテーマを当てられます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    // the component name defined in the `name` parameter
    // of the `styled` API
    MuiStat: {
      styleOverrides: {
        // the slot name defined in the `slot` and `overridesResolver` parameters
        // of the `styled` API
        root: {
          backgroundColor: '#121212',
        },
        value: {
          color: '#fff',
        },
        unit: {
          color: '#888',
        },
      },
    },
  },
});
```

### 3. ownerStateでスロットにスタイルを当てる（3. Style the slot with ownerState）

スロットに渡すpropsや内部の状態をもとにスタイルを当てるときは、それらを`ownerState`オブジェクトにまとめ、各スロットにpropとして渡します。`ownerState`は特別な名前で、`styled` APIを通してDOMに展開されることはありません。

次のように、`Stat`コンポーネントに`variant` propを足し、それを使って`root`スロットにスタイルを当てます。

```diff
  const Stat = React.forwardRef(function Stat(props, ref) {
+   const { value, unit, variant, ...other } = props;
+
+   const ownerState = { ...props, variant };

    return (
-      <StatRoot ref={ref} {...other}>
-        <StatValue>{value}</StatValue>
-        <StatUnit>{unit}</StatUnit>
-      </StatRoot>
+      <StatRoot ref={ref} ownerState={ownerState} {...other}>
+        <StatValue ownerState={ownerState}>{value}</StatValue>
+        <StatUnit ownerState={ownerState}>{unit}</StatUnit>
+      </StatRoot>
    );
  });
```

これで、スロットの中で`ownerState`を読み、`variant` propに応じてスタイルを当てられます。

```diff
  const StatRoot = styled('div', {
    name: 'MuiStat',
    slot: 'root',
-  })(({ theme }) => ({
+  })(({ theme, ownerState }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    padding: theme.spacing(3, 4),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[2],
    letterSpacing: '-0.025em',
    fontWeight: 600,
    ...theme.applyStyles('dark', {
      backgroundColor: 'inherit',
    }),
+   ...ownerState.variant === 'outlined' && {
+    border: `2px solid ${theme.palette.divider}`,
+   },
  }));
```

### 4. テーマの既定のpropsに対応する（4. Support theme default props）

プロジェクトごとにコンポーネントの既定のpropsをカスタマイズできるようにするには、`useThemeProps` APIを使う必要があります。

```diff
+ import { useThemeProps } from '@mui/material/styles';

- const Stat = React.forwardRef(function Stat(props, ref) {
+ const Stat = React.forwardRef(function Stat(inProps, ref) {
+   const props = useThemeProps({ props: inProps, name: 'MuiStat' });
    const { value, unit, ...other } = props;

    return (
      <StatRoot ref={ref} {...other}>
        <StatValue>{value}</StatValue>
        <StatUnit>{unit}</StatUnit>
      </StatRoot>
    );
  });
```

これで、次のようにコンポーネントの既定のpropsをカスタマイズできます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiStat: {
      defaultProps: {
        variant: 'outlined',
      },
    },
  },
});
```

## TypeScript

TypeScriptを使う場合は、コンポーネントのpropsとownerStateのインターフェースを作る必要があります。

```js
interface StatProps {
  value: number | string;
  unit: string;
  variant?: 'outlined';
}

interface StatOwnerState extends StatProps {
  // …key value pairs for the internal state that you want to style the slot
  // but don't want to expose to the users
}
```

次に、それらをコンポーネントとスロットで使います。

```js
const StatRoot = styled('div', {
  name: 'MuiStat',
  slot: 'root',
})<{ ownerState: StatOwnerState }>(({ theme, ownerState }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  letterSpacing: '-0.025em',
  fontWeight: 600,
  ...theme.applyStyles('dark', {
    backgroundColor: 'inherit',
  }),
  // typed-safe access to the `variant` prop
  ...(ownerState.variant === 'outlined' && {
    border: `2px solid ${theme.palette.divider}`,
    boxShadow: 'none',
  }),
}));

// …do the same for other slots

const Stat = React.forwardRef<HTMLDivElement, StatProps>(function Stat(inProps, ref) {
  const props = useThemeProps({ props: inProps, name: 'MuiStat' });
  const { value, unit, variant, ...other } = props;

  const ownerState = { ...props, variant };

  return (
    <StatRoot ref={ref} ownerState={ownerState} {...other}>
      <StatValue ownerState={ownerState}>{value}</StatValue>
      <StatUnit ownerState={ownerState}>{unit}</StatUnit>
    </StatRoot>
  );
});
```

最後に、Statコンポーネントをテーマの型に足します。

```ts
import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from '@mui/material/styles';
import { StatProps } from 'path/to/Stat';

type Theme = Omit<MuiTheme, 'components'>;

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiStat: 'root' | 'value' | 'unit';
  }

  interface ComponentsPropsList {
    MuiStat: Partial<StatProps>;
  }

  interface Components {
    MuiStat?: {
      defaultProps?: ComponentsPropsList['MuiStat'];
      styleOverrides?: ComponentsOverrides<Theme>['MuiStat'];
      variants?: ComponentsVariants['MuiStat'];
    };
  }
}
```

---

## テンプレート（Template）

このテンプレートは、上の手順を最後まで進めた完成形です。組み込みのコンポーネントと同じようにテーマでスタイルを当てられる独自のコンポーネントの作り方を示しています。

{{"demo": "StatFullTemplate.js", "defaultCodeOpen": true}}
