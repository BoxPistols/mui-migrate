---
title: "クラス名のジェネレーター（ClassName generator）"
original: "ClassName generator"
---

# クラス名のジェネレーター（ClassName generator）

<p class="description">クラス名の生成をビルド時に設定します。</p>

このAPIは、非推奨になった[`createGenerateClassName`](https://v6.mui.com/system/styles/api/#creategenerateclassname-options-class-name-generator)の代わりとして、`@mui/material`（バージョン5.0.5）で導入されました。

:::annot
このページの要点
- `ClassNameGenerator.configure`で、Material UIのコンポーネントが生成するグローバルなクラス名をまとめて変えられます
- 接頭辞を足す、`Mui`を外すといった設定ができますが、状態クラスは変えられません
- 設定は、どの`@mui/*`のimportよりも前に読み込む別のファイルに書きます
- テーマで上書きするときは、`[component]Classes`を使って生成されたクラス名を参照します
:::

:::warning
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

Material UIのコンポーネントのクラス名は、どれも`${componentName}-${slot}`の形です。たとえば、[`Chip`](/material-ui/react-chip/)のコンポーネント名は`MuiChip`で、すべての`<Chip />`要素のグローバルなクラス名に使われます。`Mui`の接頭辞は、次のようにして取り除いたり変えたりできます。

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

:::warning
[状態クラス](/material-ui/customization/how-to-customize/#state-classes)はコンポーネント名ではないため、変えることも取り除くこともできません。
:::

:::annot
補足：状態クラスは、`Mui-selected`のように、ホバー・フォーカス・無効・選択などの状態を表すグローバルなクラス名です。CSSの疑似クラスと同じ詳細度で当たり、ウェブの仕様に無い状態にスタイルを当てるのに使います（根拠：公式のHow to customizeのページ）。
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
