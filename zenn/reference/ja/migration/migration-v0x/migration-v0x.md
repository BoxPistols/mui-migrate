---
title: "v0.xからv1への移行（Migration from v0.x to v1）"
original: "Migration from v0.x to v1"
---

# v0.xからv1への移行（Migration from v0.x to v1）

<p class="description">v1がリリースされました。2年分の取り組みの成果を活かしてください。</p>

:::annot
このページの要点
- v1ではAPIが大きく変わりましたが、中心となる考え方は変わっていません
- 移行は、v1.xをv0.xと並べて入れ、codemodを実行し、コンポーネントを1つずつ置き換える順で進めます
- FlatButtonはButtonに、RaisedButtonは`variant="contained"`のButtonに、ToggleはSwitchになるなど、名前とpropsが変わったコンポーネントがあります
- v1のパッケージ名は`@material-ui/core`です。いまのMaterial UIは`@mui/material`で配布されています
:::

## よくある質問（FAQ）

### APIがまるで違います。1.0はまったく別物で、基本から学び直す必要があり、移行は事実上できないということですか（Woah - the API is way different! Does that mean 1.0 is completely different, I'll have to learn the basics all over again, and migrating will be practically impossible?）

良い質問です。答えは「いいえ」です。中心となる考え方は変わっていません。APIの柔軟性は高くなりましたが、その代わりに、コンポーネントがより低水準になり、隠してくれる複雑さが減っています。

### これほど大きな変更をした理由は何ですか（What motivated such a large change?）

Material UIは[4年前](https://github.com/mui/material-ui/commit/28b768913b75752ecf9b6bb32766e27c241dbc46)に始まりました。それ以来エコシステムは大きく変わり、私たちも多くを学びました。[@nathanmarks](https://github.com/nathanmarks/)が、その知見を活かして長年の課題を解決するために、Material UIを土台から作り直すという大きな仕事を始めました。主な変更を挙げます。

- CSS-in-JSを使った新しいスタイルの仕組み（[カスタマイズ](/material-ui/customization/how-to-customize/)の自由度が上がり、性能も良くなった）
- テーマの新しい扱い方（入れ子にできる、単独で成り立つ、など）
- [Next.js](https://github.com/vercel/next.js)による、非常に速いドキュメント
- [テストの網羅率](/material-ui/guides/testing/)の大幅な向上（99%以上、主要なブラウザすべてで実行、[ビジュアルリグレッションテスト](https://app.argos-ci.com/mui/material-ui/builds)）
- [サーバーサイドレンダリング](/material-ui/guides/server-rendering/)への完全な対応
- 幅広い[対応ブラウザ](/material-ui/getting-started/supported-platforms/)

:::annot
補足：v1でスタイルの仕組みとして導入されたCSS-in-JSは、その後のバージョンで変わっています。いまのMaterial UIは既定でEmotionを使ってスタイルを当てます（根拠：公式のInstallationのページ）。
:::

### 移行はどこから始めればよいですか（Where should I start in a migration?）

1. まず、Material UIのv1.xを、v0.xと並べてインストールします。

yarnの場合。

```bash
yarn add material-ui
yarn add @material-ui/core
```

npmの場合。

```bash
npm install material-ui
npm install @material-ui/core
```

次に、次のようにします。

```js
import FlatButton from 'material-ui/FlatButton'; // v0.x
import Button from '@material-ui/core/Button'; // v1.x
```

2. プロジェクトで[移行の補助ツール](https://github.com/mui/material-ui/tree/master/packages/mui-codemod)を実行します。
3. v1.xでは`MuiThemeProvider`は必須ではありません。ただし独自のテーマがある場合は、次のようにして、v0.xとv1.xのコンポーネントを同時に使えます。

```jsx
import * as React from 'react';
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles'; // v1.x
import { MuiThemeProvider as V0MuiThemeProvider } from 'material-ui';
import getMuiTheme from 'material-ui/styles/getMuiTheme';

const theme = createMuiTheme({/* theme for v1.x */});
const themeV0 = getMuiTheme({/* theme for v0.x */});

function App() {
  return (
    <MuiThemeProvider theme={theme}>
      <V0MuiThemeProvider muiTheme={themeV0}>{/*Components*/}</V0MuiThemeProvider>
    </MuiThemeProvider>
  );
}

export default App;
```

4. そのあとは、コンポーネントを1つずつ移行していけます。

## コンポーネント（Components）

### Autocomplete

Material UIは、この問題を解くための高水準のAPIを提供していません。[Reactのコミュニティが作った解決策](/material-ui/react-autocomplete/)を調べてみてください。

今後、単純な用途に対応する簡単なコンポーネントを提供することを検討します：[#9997](https://github.com/mui/material-ui/issues/9997)。

:::annot
補足：いまのMaterial UIには、`@mui/material`の中にAutocompleteコンポーネントがあります（根拠：公式のAutocompleteのページ）。
:::

### Svg Icon

プロジェクトで[移行の補助ツール](https://github.com/mui/material-ui/tree/master/packages/mui-codemod)を実行します。

次のような変更が加えられます。

```diff
-import AddIcon from 'material-ui/svg-icons/Add';
+import AddIcon from '@mui/icons-material/Add';

 <AddIcon />
```

### Flat Button

```diff
-import FlatButton from 'material-ui/FlatButton';
+import Button from '@material-ui/core/Button';

-<FlatButton />
+<Button />
```

### Raised Button

RaisedButtonの移行の方法。

```diff
-import RaisedButton from 'material-ui/RaisedButton';
+import Button from '@material-ui/core/Button';

-<RaisedButton />
+<Button variant="contained" />
```

### Subheader

```diff
-import Subheader from 'material-ui/Subheader';
+import ListSubheader from '@material-ui/core/ListSubheader';

-<Subheader>Sub Heading</Subheader>
+<ListSubheader>Sub Heading</ListSubheader>
```

### Toggle

```diff
-import Toggle from 'material-ui/Toggle';
+import Switch from '@material-ui/core/Switch';

-<Toggle
-  toggled={this.state.checkedA}
-  onToggle={this.handleToggle}
-/>
+<Switch
+  checked={this.state.checkedA}
+  onChange={this.handleSwitch}
+/>
```

### Menu Item

```diff
-import MenuItem from 'material-ui/MenuItem';
+import MenuItem from '@material-ui/core/MenuItem';

-<MenuItem primaryText="Profile" />
+<MenuItem>Profile</MenuItem>
```

### Font Icon

```diff
-import FontIcon from 'material-ui/FontIcon';
+import Icon from '@material-ui/core/Icon';

-<FontIcon>home</FontIcon>
+<Icon>home</Icon>
```

### Circular Progress

```diff
-import CircularProgress from 'material-ui/CircularProgress';
+import CircularProgress from '@material-ui/core/CircularProgress';

-<CircularProgress mode="indeterminate" />
+<CircularProgress variant="indeterminate" />
```

### Drop Down Menu

```diff
-import DropDownMenu from 'material-ui/DropDownMenu';
+import Select from '@material-ui/core/Select';

-<DropDownMenu></DropDownMenu>
+<Select value={this.state.value}></Select>
```
