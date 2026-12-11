---
title: "実験的なAPI：クラス名のジェネレーターと密度の強化"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [ClassName generator](https://mui.com/material-ui/experimental-api/classname-generator/)
- [Enhance density](https://mui.com/material-ui/experimental-api/enhance-density/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# クラス名のジェネレーター（ClassName generator）

クラス名の生成をビルド時に設定します。

このAPIは、非推奨になった[`createGenerateClassName`](https://v6.mui.com/system/styles/api/#creategenerateclassname-options-class-name-generator)の代わりとして、`@mui/material`（バージョン5.0.5）で導入されました。

:::message
【この本の注釈】このページの要点
- `ClassNameGenerator.configure`で、Material UIのコンポーネントが生成するグローバルなクラス名をまとめて変えられます
- 接頭辞を足す、`Mui`を外すといった設定ができますが、状態クラスは変えられません
- 設定は、どの`@mui/*`のimportよりも前に読み込む別のファイルに書きます
- テーマで上書きするときは、`[component]Classes`を使って生成されたクラス名を参照します
:::

:::message alert
このAPIは不安定な段階にあり、今後変わる可能性があります。
:::

## 準備（Setup）

既定では、Material UIはコンポーネントのスロットごとにグローバルなクラス名を生成します。たとえば、`<Button>Text</Button>`は次のHTMLを生成します。

```html
<button
  class="MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButtonBase-root css-1ujsas3"
>
  Text
</button>
```

Material UIのコンポーネントが生成するクラス名をすべてカスタマイズするには、別のJavaScriptのファイルを作り、`ClassNameGenerator`のAPIを使います。

```js
// create a new file called `MuiClassNameSetup.js` at the root or src folder.
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure(
  // Do something with the componentName
  (componentName) => componentName,
);
```

そして、そのファイルを、エントリーのファイルの先頭で、どの`@mui/*`のimportよりも前に読み込みます。

```js
import './MuiClassNameSetup';
import Button from '@mui/material/Button';
// ...other component imports

function App() {
  return <Button>Text</Button>;
}
```

設定の例をいくつか示します。

### クラス名の接頭辞を変える（Change class name prefix）

```js
// MuiClassNameSetup.js
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure((componentName) => `foo-bar-${componentName}`);
```

その結果、HTMLは次のように変わります。

```html
<button
  class="foo-bar-MuiButton-root foo-bar-MuiButton-text foo-bar-MuiButton-textPrimary foo-bar-MuiButton-sizeMedium foo-bar-MuiButton-textSizeMedium foo-bar-MuiButtonBase-root css-1ujsas3"
>
  Button
</button>
```

### コンポーネントのクラス名を変える（Rename component class name）

Material UIのコンポーネントのクラス名は、どれも`${componentName}-${slot}`の形です。たとえば、[`Chip`](https://mui.com/material-ui/react-chip/)のコンポーネント名は`MuiChip`で、すべての`<Chip />`要素のグローバルなクラス名に使われます。`Mui`の接頭辞は、次のようにして取り除いたり変えたりできます。

```js
// MuiClassNameSetup.js
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure((componentName) => componentName.replace('Mui', ''));
```

これで`Mui`のクラスが無くなります。

```html
<div
  class="Chip-root Chip-filled Chip-sizeMedium Chip-colorDefault Chip-filledDefault css-mttbc0"
>
  Chip
</div>
```

:::message alert
[状態クラス](https://mui.com/material-ui/customization/how-to-customize/#state-classes)はコンポーネント名ではないため、変えることも取り除くこともできません。
:::

:::message
【この本の注釈】補足：状態クラスは、`Mui-selected`のように、ホバー・フォーカス・無効・選択などの状態を表すグローバルなクラス名です。CSSの疑似クラスと同じ詳細度で当たり、ウェブの仕様に無い状態にスタイルを当てるのに使います（根拠：公式のHow to customizeのページ）。
:::

## 注意点（Caveat）

- `ClassNameGenerator.configure`は、Material UIのコンポーネントをどれか1つでもimportするより前に呼び出す必要があります。
- テーマでのスタイル指定やカスタマイズでは、生成された正しいクラス名を得るために、常に`[component]Classes`を使ってください。

  ```diff
  +import { outlinedInputClasses } from '@mui/material/OutlinedInput';

   const theme = createTheme({
     components: {
       MuiOutlinedInput: {
         styleOverrides: {
           root: {
  -          '& .MuiOutlinedInput-notchedOutline': {
  +          // the result will contain the prefix.
  +          [`& .${outlinedInputClasses.notchedOutline}`]: {
               borderWidth: 1,
             }
           }
         }
       }
     }
   });
  ```

- このAPIはビルド時にだけ使ってください。
- 設定はアプリケーション全体のすべてのコンポーネントに当たります。アプリケーションの特定の部分だけを対象にすることはできません。

## フレームワークごとの例（Framework examples）

`ClassNameGenerator`の呼び出しを先頭に引き上げるため、初期化用のファイルを必ず作ります。

```js
// create a new file called `MuiClassNameSetup.js` at the root or src folder.
'use client'; // remove this line if you are not using React Server Components
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure(
  // Do something with the componentName
  (componentName) => componentName,
);

export default null;
```

次に、フレームワークに応じて、メインのJavaScriptのソースでそのファイルを読み込みます。

### Next.js App Router

`/app/page.js`に`'use client'`ディレクティブを足し、初期化用のファイルを読み込みます。

```diff
+'use client';
+import './MuiClassNameSetup';
 import * as React from 'react';
 import Button from '@mui/material/Button';

 export default function Page() {
   return (
     <Button>Text</Button>
   );
 }
```

### Next.js Pages Router

`/pages/_app.js`で初期化用のファイルを読み込みます。

```diff
+import './MuiClassNameSetup';
 import * as React from 'react';
 import PropTypes from 'prop-types';
 import Head from 'next/head';

 export default function MyApp(props) {
   const { Component, pageProps } = props;

   return (
     <Component {...pageProps} />
   );
 }
```

### Create React App

`/src/index.js`で初期化用のファイルを読み込みます。

```diff
+import './MuiClassNameSetup';
 import * as React from 'react';
 import * as ReactDOM from 'react-dom';
 import App from './App';

 ReactDOM.render(<App />);
```

# 密度の強化（Enhance density）

Material UIのコンポーネント全体に、一貫した、調整できるサイズを当てます。

バージョン9.6から、Material UIは、ほとんどのコンポーネントを1つの共通のスペーシングの尺度に対応させる、オプトインのテーマのエンハンサーを提供します。同じサイズのコントロールは同じ大きさの箱に収まり、1つの尺度ですべてをまとめて調整できます。

:::message
【この本の注釈】このページの要点
- `enhanceDensity`をテーマにかけると、コンポーネントの余白と高さが共通の7段階の尺度と`touchTarget`・`iconSize`に従います
- `theme.spacing('small')`のように、段階の名前でスペーシングを指定できます
- CSSテーマ変数のテーマでは、段階と2つのサイズがCSS変数としても出力され、ページの一部だけ密度を変えられます
- 尺度は`enhanceDensity`の2つめの引数で変えられますが、段階を足したり減らしたりはできません
- エンハンサーを使わないテーマの表示は変わりません
:::

:::message alert
このAPIは不安定な段階にあり、今後変わる可能性があります。
:::

## 使い方（Usage）

テーマに`enhanceDensity`をかけ、その結果を`ThemeProvider`に渡すと、プロバイダーの下のコンポーネントが新しい尺度を使い始めます。

```js
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';

const theme = enhanceDensity(createTheme());

function App() {
  return <ThemeProvider theme={theme}>{/* ... */}</ThemeProvider>;
}
```

次のデモは、サイズごとのButtonに`enhanceDensity`がどう効くかを示します。

エンハンサーを使うと、ButtonのCSSの実装は、ピクセルの数値の直書きから、新しいスペーシングの尺度と`touchTarget`のサイズに切り替わります。

デモ「EnhanceDensityDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#usage)）

![デモ「EnhanceDensityDemo」の画面](/images/mui-complete-manual/experimental-api/enhance-density/EnhanceDensityDemo.png =700x)

:::details EnhanceDensityDemo.tsx（コード、160行）
```tsx:EnhanceDensityDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const colorSchemes = { light: true, dark: true };

const defaultTheme = createTheme({ colorSchemes });
const densityTheme = enhanceDensity(createTheme({ colorSchemes }));

const STAGE_WIDTH = 520;
const STAGE_HEIGHT = 240;

const tokens = {
  gap: 'xSmall',
  icon: '0.8lh',
  bySize: {
    small: {
      height: 'touchTarget - xxSmall',
      padding: 'small',
    },
    medium: { height: 'touchTarget', padding: 'medium' },
    large: {
      height: 'touchTarget + small',
      padding: 'large',
    },
  },
};

type Size = keyof typeof tokens.bySize;

const SIZES = Object.keys(tokens.bySize) as Size[];

function claimsFor(enhanced: boolean, size: Size): Claim[] {
  const named = (token: string) => (enhanced ? token : undefined);
  const claims: Claim[] = [
    {
      on: '.MuiButton-root',
      aspect: 'padding',
      axis: 'inline',
      token: named(tokens.bySize[size].padding),
      route: { gutter: 'bottom' },
    },
    {
      on: '.MuiButton-root',
      aspect: 'gap',
      token: named(tokens.gap),
      route: { gutter: 'top' },
    },
    {
      on: '.MuiButton-startIcon svg',
      aspect: 'icon',
      token: named(tokens.icon),
      route: { gutter: 'left' },
    },
  ];
  if (enhanced) {
    claims.push({
      on: '.MuiButton-root',
      aspect: 'touch-target',
      token: tokens.bySize[size].height,
      route: { gutter: 'right' },
    });
  }
  return claims;
}

export default function EnhanceDensityDemo() {
  // @focus-start @padding 1
  const [enhanced, setEnhanced] = React.useState(true);
  const [size, setSize] = React.useState<Size>('medium');
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, claimsFor(enhanced, size));

  return (
    <Paper variant="outlined" sx={{ width: '100%' }}>
      <Box sx={{ overflowX: 'auto', p: 2 }}>
        <Box
          ref={stageRef}
          sx={{
            position: 'relative',
            width: '100%',
            minWidth: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            mx: 'auto',
          }}
        >
          <ThemeProvider theme={enhanced ? densityTheme : defaultTheme}>
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Box ref={demoRef} sx={{ display: 'contents' }}>
                <Button variant="outlined" size={size} startIcon={<AddIcon />}>
                  <span>Button</span>
                </Button>
              </Box>
            </Box>
          </ThemeProvider>
          {state ? <Annotate items={state.items} bounds={state.bounds} /> : null}
        </Box>
      </Box>
      <Divider />
      <Box
        sx={{
          px: 2,
          py: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          flexWrap: 'wrap',
        }}
      >
        <FormControlLabel
          control={
            <Switch
              checked={enhanced}
              onChange={(event) => setEnhanced(event.target.checked)}
            />
          }
          label="Enhance density"
        />
        <TextField
          select
          size="small"
          label="Button size"
          value={size}
          onChange={(event) => setSize(event.target.value as Size)}
          sx={{ minWidth: 120 }}
        >
          {SIZES.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>
    </Paper>
  );
  // @focus-end
}
```
:::

エンハンサーは、Buttonのように子要素の間隔をマージンで取るコンポーネントも、代わりに`gap`プロパティを使う形に新しくします。これにより、コンポーネントが崩れにくくなり、カスタマイズもしやすくなります。

ほかの点でも変わるコンポーネントがあります。

- FormControlLabelは、自分ではマージンを足さなくなります。FormGroupはラベルの間隔を`gap`で取るので、ラベルをFormGroupの外に置くときは、間隔を自分で足してください。
- ButtonとToggleButtonは、どのサイズでも`theme.typography.button`を使います。エンハンサーが無いと、smallとlargeのサイズは13pxと15pxの文字を使います。

:::message
`enhanceDensity`は完全にオプトインです。エンハンサーを使わないテーマは、これまでとまったく同じようにレンダーされます。
:::

## 利点（Benefits）

### 一貫したサイズ（Consistent sizing）

エンハンサーでは、サイズの変数を2つ設定できます。

- `touchTarget`（既定値は32px）：中くらいの操作できるコントロールの高さです。ライブラリ全体に当てられ、同じサイズのコントロールが同じ大きさの箱を持ちます。既定では、小さいコントロールは28px、大きいコントロールは44pxです。
- `iconSize`（既定値は16px）：中くらいのアイコンのサイズです。`SvgIcon`と、IconButton・Checkbox・Radio・Chip（削除のアイコンを除く）の中のアイコン、Selectのキャレットに当てられます。既定では、小さいアイコンは12px、大きいアイコンは24pxです。

:::message
エンハンサーが無いと、中くらいのアイコンは24pxです。既定の`iconSize`では、上に挙げたアイコンは16pxでレンダーされます。次のアイコンは自分のサイズを保ちます：Buttonの先頭と末尾のアイコン、Alertのアイコン、StepIcon、Paginationの矢印、Chipの削除のアイコン。
:::

```ts
const theme = enhanceDensity(createTheme(), {
  touchTarget: 40,
  iconSize: 20,
});
```

デモ「TouchTargetDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#consistent-sizing)）

![デモ「TouchTargetDemo」の画面](/images/mui-complete-manual/experimental-api/enhance-density/TouchTargetDemo.png =700x)

:::details TouchTargetDemo.tsx（コード、158行）
```tsx:TouchTargetDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import DraftsIcon from '@mui/icons-material/Drafts';
import InboxIcon from '@mui/icons-material/Inbox';
import SettingsIcon from '@mui/icons-material/Settings';
import StarIcon from '@mui/icons-material/Star';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const TOUCH_STEPS = [32, 36, 40, 44];
const ICON_STEPS = [12, 14, 16, 20, 24];

const ITEMS = [
  { label: 'Inbox', icon: <InboxIcon /> },
  { label: 'Starred', icon: <StarIcon /> },
  { label: 'Drafts', icon: <DraftsIcon /> },
  { label: 'Settings', icon: <SettingsIcon /> },
];

const CLAIMS: Claim[] = [
  {
    on: '.MuiListItemButton-root',
    aspect: 'touch-target',
    token: 'touchTarget',
    route: { gutter: 'right' },
  },
  {
    on: '.MuiListItemIcon-root',
    aspect: 'icon',
    token: 'iconSize',
    route: { gutter: 'left' },
  },
];

function Knob({
  label,
  value,
  steps,
  onChange,
}: {
  label: string;
  value: number;
  steps: number[];
  onChange: (next: number) => void;
}) {
  return (
    <Box sx={{ px: 3, py: 1.5 }}>
      <Typography variant="body2" sx={{ mb: 0.5 }}>
        <code>{label}</code>
      </Typography>
      <Slider
        value={value}
        onChange={(event, next) => onChange(next as number)}
        step={null}
        min={steps[0]}
        max={steps[steps.length - 1]}
        marks={steps.map((step) => ({ value: step, label: `${step}` }))}
        valueLabelDisplay="off"
        aria-label={label}
      />
    </Box>
  );
}

const themes = new Map<string, ReturnType<typeof enhanceDensity>>();
function themeFor(touchTarget: number, iconSize: number) {
  const key = `${touchTarget}:${iconSize}`;
  let theme = themes.get(key);
  if (!theme) {
    theme = enhanceDensity(
      createTheme({ colorSchemes: { light: true, dark: true } }),
      {
        touchTarget,
        iconSize,
      },
    );
    themes.set(key, theme);
  }
  return theme;
}

export default function TouchTargetDemo() {
  // @focus-start @padding 1
  const [touchTarget, setTouchTarget] = React.useState(32);
  const [iconSize, setIconTarget] = React.useState(16);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, CLAIMS);

  const theme = React.useMemo(
    () => themeFor(touchTarget, iconSize),
    [touchTarget, iconSize],
  );

  return (
    <Paper variant="outlined" sx={{ width: '100%' }}>
      <Box sx={{ overflowX: 'auto', py: 2 }}>
        <Box ref={stageRef} sx={{ position: 'relative', minWidth: 440 }}>
          <ThemeProvider theme={theme}>
            <Box
              ref={demoRef}
              component="nav"
              aria-label="mailbox folders"
              sx={{ width: 240, mx: 'auto' }}
            >
              <List disablePadding>
                {ITEMS.map((item, index) => (
                  <React.Fragment key={item.label}>
                    {index > 0 ? <Divider component="li" /> : null}
                    <ListItem disablePadding>
                      <ListItemButton>
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
            </Box>
          </ThemeProvider>
          {state ? <Annotate items={state.items} bounds={state.bounds} /> : null}
        </Box>
      </Box>
      <Divider />
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <Knob
          label="iconSize"
          value={iconSize}
          steps={ICON_STEPS}
          onChange={setIconTarget}
        />
        <Box sx={{ borderLeft: '1px solid', borderColor: 'divider' }}>
          <Knob
            label="touchTarget"
            value={touchTarget}
            steps={TOUCH_STEPS}
            onChange={setTouchTarget}
          />
        </Box>
      </Box>
    </Paper>
  );
  // @focus-end
}
```
:::

:::message
サイズが1つしかない操作できるコンポーネントと、`size="medium"`のものは、少なくとも`touchTarget`の大きさを占めます。

`small`のサイズのpropを持つ操作できるコンポーネントは、WCAG 2.2の最小のターゲットサイズである24×24px以上のタッチ領域を保ちます。

- Checkbox、Radio、Switch、グループにしたToggleButton、縦向きのButtonGroupの中のボタンは、24pxまで大きくなります。
- Button、IconButton、ToggleButton、PaginationItem、クリックできるChipは、サイズを保ちます。透明な`::before`がタッチ領域を広げ、マージンでその場所を確保して、近くのコントロールと重ならないようにします。横向きのButtonGroupでは、代わりにグループがその場所を確保します。

密なListItemButtonも24pxまで大きくなります。コンポーネントがすでに24px以上の高さなら、何も変わりません。
:::

### スペーシングの尺度（Spacing scale）

すべてのコンポーネントが、同じ決まった段階の組から余白とサイズを取ります。そのため、コンポーネントをまたいでそろうべき部分は同じ値を共有します。

| 段階 | 値 | 主な用途 |
| :-------- | :---- | :------------------------------------ |
| `xxSmall` | 4px   | アイコンとラベルの間隔、詰めた内側の余白 |
| `xSmall`  | 8px   | 詰めたパディング、小さいコントロールの内側の余白 |
| `small`   | 12px  | 既定の行内のパディング |
| `medium`  | 16px  | コンテナーのパディング |
| `large`   | 24px  | 大きい行内のパディング、ダイアログのマージン |
| `xLarge`  | 32px  | 広い内側の余白 |
| `xxLarge` | 48px  | 大きい面 |

中くらいのコントロールの高さは、上で説明した`touchTarget`です。ほかの高さは、そこに段階を1つ足すか引くかで決まります。小さいコントロールは`touchTarget`から`xxSmall`を引いたもの、大きいコントロールは`touchTarget`に`small`を足したもの、小さい表の行は`touchTarget`に`xxSmall`を足したもの、中くらいの表の行は`touchTarget`に`xxSmall`を2つ足したものです。

これらはテーマのスペーシングの単位の倍数ではなく絶対的な値なので、`spacing`を何に設定しても`small`は12pxです。値を変えるには、[カスタムの尺度](#%E5%B0%BA%E5%BA%A6%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customizing-the-scale%EF%BC%89)を渡します。

この尺度は、すでに使っているスペーシングのAPIの上に載っています。覚える新しい関数も、テーマの新しい項目もありません。[`theme.spacing()`](https://mui.com/material-ui/customization/spacing/)は、これまで受け付けていた数値やCSSの値に加えて段階の名前も解決し、先頭にダッシュを付けると段階の値を負にします。

```js
const theme = enhanceDensity(createTheme());

theme.spacing('small'); // '12px'
theme.spacing('-xSmall'); // '-8px'

<Box sx={{ p: 'small', gap: 'xSmall' }} />;
// .Box-hashed-class { padding: 12px; gap: 8px; }
```

:::message alert
自分の`styleOverrides`は、`enhanceDensity`に渡すテーマのほうに足してください。エンハンサーはあなたの上書きを最後の層として残すので、密度の値より優先されます。あとから`createTheme(enhancedTheme, { components: ... })`で足すと、上書きしたスロットがまるごと置き換わり（配列の値はマージされません）、そのスロットの密度のスタイルが知らないうちに失われます。
:::

テーマでのコンポーネントの上書きでこの尺度を使うには、テーマを受け取って`theme.spacing(<scale>)`を呼ぶコールバックを書きます。

```js
const customTheme = enhanceDensity(
  createTheme({
    components: {
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({ padding: theme.spacing('medium') }),
        },
      },
    },
  }),
);
```

### CSS変数への対応（CSS variables support）

[CSSテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)で作ったテーマでは、段階はグローバルなCSS変数としても出力され、`theme.spacing()`はその変数への参照を返します。代わりの値として段階のpxの値が付きます。

```js
const theme = enhanceDensity(createTheme({ cssVariables: true }));

theme.spacing('small'); // 'var(--mui-spacing-small, 12px)'

// A step given an explicit value falls back to that length:
const dense = enhanceDensity(createTheme({ cssVariables: true }), {
  spacing: { small: 8 },
});

dense.spacing('small'); // 'var(--mui-spacing-small, 8px)'
```

段階の変数は`--mui-spacing`の倍数ではなく、ただのpxの値で定義されます。そのため、CSSからスペーシングの単位を上書きすると`theme.spacing(2)`は変わりますが、名前の付いた段階は変わりません。

つまり、この尺度はふつうのCSSから読むことも上書きすることもでき、ページの一部の領域だけを対象にすることもできます。

```css
.dense-region {
  --mui-spacing-medium: 12px;
}
```

サイズの2つの定数も変数として出力されます。

```css
.compact-region {
  --mui-touchTarget: 28px;
  --mui-iconSize: 14px;
}
```

:::message alert
入れ子の`ThemeProvider`は、そのテーマが外側のテーマと同じ`cssVarPrefix`でCSS変数を使っていると、自分の尺度を当てません。入れ子のプロバイダーは自分のスタイルシートを出力しないので、中のコンポーネントは外側のテーマの変数を読みます。ページの一部の密度を変えるには、上に示したようにラッパー要素で変数を上書きするか、内側のテーマに別の`cssVarPrefix`を付けてください。
:::

:::message
【この本の注釈】補足：`cssVarPrefix`は、CSS変数の接頭辞（既定は`--mui`）を変える設定で、`createTheme({ cssVariables: { cssVarPrefix: 'any' } })`のように指定します（根拠：公式のCSS theme variablesのConfigurationのページ）。
:::

これらは箱の間隔ではなく箱の大きさを決めるものなので、スペーシングのキーではありません。代わりにテーマから読み取ります。

```js
const Control = styled('div')(({ theme }) => ({
  height: (theme.vars || theme).touchTarget,
}));
```

CSSテーマ変数のテーマでは、`theme.vars`が変数への参照を返すので、値はCSSでの上書きにも従います。そうでないテーマでは、テーマが長さの値そのものを持っています。

:::message
`theme.spacing()`は`touchTarget`と`iconSize`を解決しません。また、どちらも`enhanceDensity`をかけるまでは`undefined`です。
:::

### TypeScript

`enhanceDensity`が返すテーマには、`touchTarget`と`iconSize`の型が付いています。`styled`や`sx`のコールバックなど、どこでも`Theme`の型にこれらを持たせ、`theme.spacing()`の候補に段階の名前を出すには、アプリで密度の型を一度だけimportします。

```ts
import type {} from '@mui/material/themeDensityAugmentation';
```

これらの型がオプトインなのは、エンハンサーを使わないプロジェクトで、独自の`Theme`の拡張とスペーシングの型を変えずに保つためです。

## すべてのコンポーネント（All components）

コンポーネントを選ぶと、その寸法がスペーシングの尺度にどう対応するかが見られます。パディングの輪、子要素の間隔、コントロールが落ち着く高さを、それぞれレンダーされた要素から測り、それを生んだ段階の名前で示します。

デモ「AllComponentsDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#all-components)）

![デモ「AllComponentsDemo」の画面](/images/mui-complete-manual/experimental-api/enhance-density/AllComponentsDemo.png =700x)

コードは275行あるので載せていません。[AllComponentsDemo.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/experimental-api/enhance-density/AllComponentsDemo.tsx)

## 尺度のカスタマイズ（Customizing the scale）

既定値を上書きするには、`enhanceDensity`に2つめの引数を渡します。

次の例は、とても密なアプリケーション向けに尺度をすべて上書きしたものです。

```js
const theme = enhanceDensity(
  createTheme({
    typography: {
      body1: { fontSize: '0.75rem', lineHeight: '16px' },
      body2: { fontSize: '0.6875rem', lineHeight: '14px' },
      caption: { fontSize: '0.6875rem', lineHeight: '14px' },
      button: { fontSize: '0.75rem', lineHeight: '16px' },
    },
  }),
  {
    spacing: {
      xxSmall: 2,
      xSmall: 4,
      small: 8,
      medium: 12,
      large: 16,
      xLarge: 24,
      xxLarge: 32,
    },
    touchTarget: 24,
    iconSize: 12,
  },
);
```

コントロールの高さには、その文字1行とパディングが収まる必要があります。既定の文字の大きさの段階では、body1の1行は24pxなので、24pxの`touchTarget`ではパディングの余地がありません。`touchTarget`を下げるときは、上の例のように、文字の大きさの段階も合わせて下げてください。

尺度は7つの段階と2つのサイズからなる閉じた組です。値は数値でなければならず、ピクセルとして解釈されます。省いたものは既定値のままです。

`large`の段階はDialogのマージンを決めます。`scroll="body"`のDialogは、狭い画面でも32pxのマージンの場所を取るので、`large`の段階を32pxより大きくすると、そのDialogは画面より広くなります。

尺度は最初の呼び出しで渡してください。すでに強化されたテーマに`enhanceDensity`を呼ぶと、開発時にはエラーを記録し、そのテーマを変えずに返します。

テーマが最終的に持つ数値は、`theme.unstable_densityScale`（`spacing`、`touchTarget`、`iconSize`）として読み取れます。CSSではなくJavaScriptでサイズを計算するコードのためのものです。

:::message alert
エンハンサーは、新しい段階を足すことにも、既存の段階を取り除くことにも対応していません。7つの段階と2つのサイズは固定です。
:::

## 密度のレシピ（Density recipes）

このレシピは、さまざまな種類のアプリケーションに対応するため、複数の密度を必要とするデザインシステムを示します。密度は低・中・高の3つで定義され、それぞれが独自のスペーシングの値とターゲットのサイズを持ちます。低と高は、ターゲットのサイズに合うように文字の大きさの段階も変えます。中は既定のままです。

上にある密度の選択欄で、密度ごとの違いを見てください。それぞれの密度の実際の値を見るには、「Show code」を押して`./densityRecipes.ts`のファイルを探してください。

デモ「DensityRecipesDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#density-recipes)）

![デモ「DensityRecipesDemo」の画面](/images/mui-complete-manual/experimental-api/enhance-density/DensityRecipesDemo.png =700x)

:::details DensityRecipesDemo.tsx（コード、137行）
```tsx:DensityRecipesDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import densityRecipes from './densityRecipes';
import recipeUis from './recipeUis';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const colorSchemes = { light: true, dark: true };

const chromeTheme = enhanceDensity(createTheme({ colorSchemes }));

const CLAIMS: Claim[] = [
  {
    on: '[data-measure]:not([data-measure="left"])',
    aspect: 'touch-target',
    route: { gutter: 'right' },
  },
  {
    on: '[data-measure="left"]',
    aspect: 'touch-target',
    route: { gutter: 'left' },
  },
];

export default function DensityRecipesDemo() {
  // @focus-start @padding 1
  const [recipeId, setRecipeId] = React.useState('medium');
  const [measured, setMeasured] = React.useState(false);
  const [uiIndex, setUiIndex] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, measured ? CLAIMS : []);

  const recipe =
    densityRecipes.find((item) => item.id === recipeId) ?? densityRecipes[1];

  const theme = React.useMemo(
    () =>
      enhanceDensity(
        createTheme({
          colorSchemes,
          focusVisible: true,
          typography: recipe.typography,
        }),
        recipe.scale,
      ),
    [recipe],
  );

  const Ui = recipeUis[uiIndex].Component;

  return (
    <Box sx={{ width: '100%' }}>
      <ThemeProvider theme={chromeTheme}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            pt: 1,
            pb: 2,
          }}
        >
          <TextField
            select
            size="small"
            label="Density"
            value={recipeId}
            onChange={(event) => setRecipeId(event.target.value)}
            sx={{ minWidth: 140 }}
          >
            {densityRecipes.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.label}
              </MenuItem>
            ))}
          </TextField>
          <FormControlLabel
            sx={{ ml: 'auto', mr: 0 }}
            control={
              <Switch
                checked={measured}
                onChange={(event) => setMeasured(event.target.checked)}
              />
            }
            label="Height measurement"
          />
        </Box>
        <Tabs
          value={uiIndex}
          onChange={(event, next) => setUiIndex(next)}
          aria-label="example UI"
          slotProps={{ list: { sx: { justifyContent: 'center' } } }}
        >
          {recipeUis.map((ui) => (
            <Tab key={ui.id} label={ui.label} sx={{ textTransform: 'none' }} />
          ))}
        </Tabs>
      </ThemeProvider>
      <Divider />
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          ref={stageRef}
          sx={{
            position: 'relative',
            py: 4,
            px: 9,
            minWidth: 520,
          }}
        >
          <ThemeProvider theme={theme}>
            <Box ref={demoRef}>
              <Ui />
            </Box>
          </ThemeProvider>
          {measured && state ? (
            <Annotate items={state.items} bounds={state.bounds} />
          ) : null}
        </Box>
      </Box>
    </Box>
  );
  // @focus-end
}
```
:::
