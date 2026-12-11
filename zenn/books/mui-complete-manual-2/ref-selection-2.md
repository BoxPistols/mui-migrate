---
title: "部品：Checkbox・Radio Group・Switch（2/2）スイッチ（Switch）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Switch](https://mui.com/material-ui/react-switch/)
- [Checkbox API](https://mui.com/material-ui/api/checkbox/)
- [FormControlLabel API](https://mui.com/material-ui/api/form-control-label/)
- [FormGroup API](https://mui.com/material-ui/api/form-group/)
- [FormLabel API](https://mui.com/material-ui/api/form-label/)
- [Radio API](https://mui.com/material-ui/api/radio/)
- [RadioGroup API](https://mui.com/material-ui/api/radio-group/)
- [Switch API](https://mui.com/material-ui/api/switch/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スイッチ（Switch）

スイッチは、1つの設定の状態をオンとオフで切り替えます。

モバイルで設定を変えるときは、スイッチを使うのが望ましい方法です。スイッチが何を切り替えるのかと、いまどの状態なのかは、横に並べたラベルで明確に示してください。

:::message
【この本の注釈】このページの要点
- ラベルは`FormControlLabel`で付け、位置も変えられます
- 大きさは`size`、制御するには`checked`と`onChange`を使います
- 関連する複数の選択肢には、スイッチよりCheckboxが勧められています
- ラベルを使えないときは、`slotProps.input`で`aria-label`などを渡します
:::

## 基本のスイッチ（Basic switches）

デモ「BasicSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#basic-switches)）

![デモ「BasicSwitches」の画面](/images/mui-complete-manual/components/switches/BasicSwitches.png =700x)

```tsx
<Switch {...label} defaultChecked />
<Switch {...label} />
<Switch {...label} disabled defaultChecked />
<Switch {...label} disabled />
```

:::details BasicSwitches.tsx（コードの全体、14行）
```tsx:BasicSwitches.tsx
import Switch from '@mui/material/Switch';

const label = { slotProps: { input: { 'aria-label': 'Switch demo' } } };

export default function BasicSwitches() {
  return (
    <div>
      <Switch {...label} defaultChecked />
      <Switch {...label} />
      <Switch {...label} disabled defaultChecked />
      <Switch {...label} disabled />
    </div>
  );
}
```
:::

## ラベル（Label）

`FormControlLabel`コンポーネントを使うと、`Switch`にラベルを付けられます。

デモ「SwitchLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#label)）

![デモ「SwitchLabels」の画面](/images/mui-complete-manual/components/switches/SwitchLabels.png =700x)

```tsx
<FormGroup>
  <FormControlLabel control={<Switch defaultChecked />} label="Label" />
  <FormControlLabel required control={<Switch />} label="Required" />
  <FormControlLabel disabled control={<Switch />} label="Disabled" />
</FormGroup>
```

:::details SwitchLabels.tsx（コードの全体、13行）
```tsx:SwitchLabels.tsx
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

export default function SwitchLabels() {
  return (
    <FormGroup>
      <FormControlLabel control={<Switch defaultChecked />} label="Label" />
      <FormControlLabel required control={<Switch />} label="Required" />
      <FormControlLabel disabled control={<Switch />} label="Disabled" />
    </FormGroup>
  );
}
```
:::

## 大きさ（Size）

スイッチの大きさを変えるには、`size`のpropを使います。

デモ「SwitchesSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#size)）

![デモ「SwitchesSize」の画面](/images/mui-complete-manual/components/switches/SwitchesSize.png =700x)

```tsx
<Switch {...label} defaultChecked size="small" />
<Switch {...label} defaultChecked />
```

:::details SwitchesSize.tsx（コードの全体、12行）
```tsx:SwitchesSize.tsx
import Switch from '@mui/material/Switch';

const label = { slotProps: { input: { 'aria-label': 'Size switch demo' } } };

export default function SwitchesSize() {
  return (
    <div>
      <Switch {...label} defaultChecked size="small" />
      <Switch {...label} defaultChecked />
    </div>
  );
}
```
:::

## 色（Color）

デモ「ColorSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#color)）

![デモ「ColorSwitches」の画面](/images/mui-complete-manual/components/switches/ColorSwitches.png =700x)

```tsx
<Switch {...label} defaultChecked />
<Switch {...label} defaultChecked color="secondary" />
<Switch {...label} defaultChecked color="warning" />
<Switch {...label} defaultChecked color="default" />
<PinkSwitch {...label} defaultChecked />
```

:::details ColorSwitches.tsx（コードの全体、29行）
```tsx:ColorSwitches.tsx
import { alpha, styled } from '@mui/material/styles';
import { pink } from '@mui/material/colors';
import Switch from '@mui/material/Switch';

const PinkSwitch = styled(Switch)(({ theme }) => ({
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: pink[600],
    '&:hover': {
      backgroundColor: alpha(pink[600], theme.palette.action.hoverOpacity),
    },
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundColor: pink[600],
  },
}));

const label = { slotProps: { input: { 'aria-label': 'Color switch demo' } } };

export default function ColorSwitches() {
  return (
    <div>
      <Switch {...label} defaultChecked />
      <Switch {...label} defaultChecked color="secondary" />
      <Switch {...label} defaultChecked color="warning" />
      <Switch {...label} defaultChecked color="default" />
      <PinkSwitch {...label} defaultChecked />
    </div>
  );
}
```
:::

## 制御（Controlled）

`checked`と`onChange`のpropsで、スイッチを制御できます。

デモ「ControlledSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#controlled)）

![デモ「ControlledSwitches」の画面](/images/mui-complete-manual/components/switches/ControlledSwitches.png =700x)

```tsx
<Switch
  checked={checked}
  onChange={handleChange}
  slotProps={{ input: { 'aria-label': 'controlled' } }}
/>
```

:::details ControlledSwitches.tsx（コードの全体、18行）
```tsx:ControlledSwitches.tsx
import * as React from 'react';
import Switch from '@mui/material/Switch';

export default function ControlledSwitches() {
  const [checked, setChecked] = React.useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <Switch
      checked={checked}
      onChange={handleChange}
      slotProps={{ input: { 'aria-label': 'controlled' } }}
    />
  );
}
```
:::

## FormGroupと組み合わせる（Switches with FormGroup）

`FormGroup`は、選択の操作のコンポーネントをまとめるのに使う便利なラッパーで、より簡単なAPIを提供します。ただし、関連する操作が複数要る場合は、代わりに[Checkbox](https://mui.com/material-ui/react-checkbox/)を使うことを勧めます。（[使いどころ](#%E4%BD%BF%E3%81%84%E3%81%A9%E3%81%93%E3%82%8D%EF%BC%88when-to-use%EF%BC%89)を参照してください。）

デモ「SwitchesGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#switches-with-formgroup)）

![デモ「SwitchesGroup」の画面](/images/mui-complete-manual/components/switches/SwitchesGroup.png =700x)

```tsx:SwitchesGroup.tsx
import * as React from 'react';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Switch from '@mui/material/Switch';

export default function SwitchesGroup() {
  const [state, setState] = React.useState({
    gilad: true,
    jason: false,
    antoine: true,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState({
      ...state,
      [event.target.name]: event.target.checked,
    });
  };

  return (
    <FormControl component="fieldset" variant="standard">
      <FormLabel component="legend">Assign responsibility</FormLabel>
      <FormGroup>
        <FormControlLabel
          control={
            <Switch checked={state.gilad} onChange={handleChange} name="gilad" />
          }
          label="Gilad Gray"
        />
        <FormControlLabel
          control={
            <Switch checked={state.jason} onChange={handleChange} name="jason" />
          }
          label="Jason Killian"
        />
        <FormControlLabel
          control={
            <Switch checked={state.antoine} onChange={handleChange} name="antoine" />
          }
          label="Antoine Llorca"
        />
      </FormGroup>
      <FormHelperText>Be careful</FormHelperText>
    </FormControl>
  );
}
```

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#customization)）

![デモ「CustomizedSwitches」の画面](/images/mui-complete-manual/components/switches/CustomizedSwitches.png =700x)

コードは230行あるので載せていません。[CustomizedSwitches.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/switches/CustomizedSwitches.tsx)

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/switch)を見られます。

## ラベルの配置（Label placement）

ラベルの配置を変えられます。

デモ「FormControlLabelPosition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#label-placement)）

![デモ「FormControlLabelPosition」の画面](/images/mui-complete-manual/components/switches/FormControlLabelPosition.png =700x)

```tsx:FormControlLabelPosition.tsx
import Switch from '@mui/material/Switch';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPosition() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend">Label placement</FormLabel>
      <FormGroup aria-label="position" row>
        <FormControlLabel
          value="bottom"
          control={<Switch color="primary" />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<Switch color="primary" />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </FormControl>
  );
}
```

## 使いどころ（When to use）

- [CheckboxとSwitchの使い分け](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

- フォームのすべての操作には、ラベルが要ります。ラジオボタン、チェックボックス、スイッチも含みます。多くの場合、ラベルは`<label>`の要素（[FormControlLabel](#formcontrollabel-api)）で付けます。
- ラベルを使えない場合は、入力のコンポーネントに直接属性を足す必要があります。その場合は、`slotProps.input`のpropを通して、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を渡せます。

```jsx
<Switch value="checkedA" slotProps={{ input: { 'aria-label': 'Switch A' } }} />
```

# APIリファレンス

## Checkbox API

ReactのCheckboxコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

### インポート（Import）
```jsx
import Checkbox from '@mui/material/Checkbox';
// or
import { Checkbox } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | <CheckBoxIcon /> | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultChecked | bool | \- | 既定のチェックの状態です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| icon | node | <CheckBoxOutlineBlankIcon /> | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| indeterminate | bool | false | trueの場合、コンポーネントを不確定の状態で表示します。ネイティブのinput要素をindeterminateにし、inputにdata-indeterminate属性も付けます。 |
| indeterminateIcon | node | <IndeterminateCheckBoxIcon /> | コンポーネントが不確定（indeterminate）のときに表示するアイコンです。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたチェックボックスのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。ブラウザーは既定値として"on"を使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Checkboxでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCheckbox`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCheckbox-root | SwitchBase | ルートのスロットをレンダーするコンポーネントです。 |
| input |  | SwitchBase's input | inputスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | checked={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-indeterminate | indeterminate | indeterminate={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Checkbox/Checkbox.js)を見ることを検討してください。

## FormControlLabel API

ReactのFormControlLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormControlLabel from '@mui/material/FormControlLabel';
// or
import { FormControlLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`Radio`、`Switch`、`Checkbox`コンポーネントをそのまま置き換えられるものです。追加のラベルを表示したいときにこのコンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| control\* | element | \- | コントロールの要素です。たとえばRadio、Switch、Checkboxです。 |
| checked | bool | \- | trueの場合、コンポーネントを選ばれた状態で表示します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| disabled | bool | \- | trueの場合、コントロールを無効にします。 |
| disableTypography | bool | \- | trueの場合、ラベルを渡されたとおりにレンダーし、タイポグラフィのノードを追加しません。 |
| label | node | \- | 囲みのlabel要素の中で使う文字列または要素です。 |
| labelPlacement | 'bottom'\| 'end'\| 'start'\| 'top' | 'end' | ラベルの位置です。 |
| name | string | \- | コントロールの名前です。コントロールが自身の名前を設定しないときに使われます。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | \- | trueの場合、ラベルはinputが必須であることを示します。 |
| slotProps | { typography?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { typography?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormControlLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| typography |  | Typography | ラベルを描画するコンポーネントです。disableTypographyがtrueの場合は使われません。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormControlLabel-asterisk | asterisk | アスタリスクの要素に適用されるスタイルです。 |
| .MuiFormControlLabel-label | label | ラベルのTypographyコンポーネントに適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementBottom | labelPlacementBottom | labelPlacement="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementEnd | labelPlacementEnd | labelPlacement="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementStart | labelPlacementStart | labelPlacement="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementTop | labelPlacementTop | labelPlacement="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormControlLabel/FormControlLabel.js)を見ることを検討してください。

## FormGroup API

ReactのFormGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormGroup from '@mui/material/FormGroup';
// or
import { FormGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`FormGroup`は、`Checkbox`や`Switch`のようなコントロールを包みます。詰めた横並びのレイアウトにします。`Radio`には、このコンポーネントではなく`RadioGroup`コンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| row | bool | false | 要素のまとまりを詰めた1行で表示します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFormGroup-row | row | row={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormGroup/FormGroup.js)を見ることを検討してください。

## FormLabel API

ReactのFormLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormLabel from '@mui/material/FormLabel';
// or
import { FormLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| color | 'error'\| 'info'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | trueの場合、ラベルを無効の状態で表示します。 |
| error | bool | trueの場合、ラベルをエラーの状態で表示します。 |
| filled | bool | trueの場合、ラベルにfilledのclassesのキーを使います。 |
| focused | bool | trueの場合、このラベルの入力欄がフォーカスされています（FormGroupのコンポーネントで使います）。 |
| required | bool | trueの場合、ラベルはinputが必須であることを示します。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | focused={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormLabel-asterisk | asterisk | アスタリスクの要素に適用されるスタイルです。 |
| .MuiFormLabel-colorSecondary | colorSecondary | colorがsecondaryの場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormLabel-filled | filled | filled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormLabel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormLabel/FormLabel.js)を見ることを検討してください。

## Radio API

ReactのRadioコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Radio Group](https://mui.com/material-ui/react-radio-button/)

### インポート（Import）
```jsx
import Radio from '@mui/material/Radio';
// or
import { Radio } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | <RadioButtonIcon checked /> | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| icon | node | <RadioButtonIcon /> | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。event.target.checked（boolean）にアクセスすると、新しいチェックの状態を取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたラジオのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Radioでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiRadio`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiRadio-root | SwitchBase | ルートのスロットをレンダーするコンポーネントです。 |
| input |  | SwitchBase's input | inputスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | checked={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiRadio-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRadio-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRadio-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Radio/Radio.js)を見ることを検討してください。

## RadioGroup API

ReactのRadioGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Radio Group](https://mui.com/material-ui/react-radio-button/)

### インポート（Import）
```jsx
import RadioGroup from '@mui/material/RadioGroup';
// or
import { RadioGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[FormGroup](#formgroup-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| defaultValue | any | 既定値です。コンポーネントが制御されていないときに使います。 |
| name | string | コントロールの値を参照するのに使う名前です。このpropを渡さない場合は、ランダムに作った名前が使われます。 |
| onChange | func | ラジオボタンが選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>, value: string) => voidevent: コールバックの元になったイベントです。value: 選ばれたラジオボタンの値です。新しい値はevent.target.value（string）で取り出せます。 |
| value | any | 選択されたラジオボタンの値です。DOMのAPIはこれを文字列に変換します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、RadioGroupでも[FormGroup](#formgroup-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiRadioGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiRadioGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiRadioGroup-row | row | row={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/RadioGroup/RadioGroup.js)を見ることを検討してください。

## Switch API

ReactのSwitchコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import Switch from '@mui/material/Switch';
// or
import { Switch } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[IconButton](https://mui.com/material-ui/api/icon-button/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | \- | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultChecked | bool | \- | 既定のチェックの状態です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| edge | 'end'\| 'start'\| false | false | 指定すると、負のマージンで片側のパディングを打ち消します（境界線のサイズと形を崩さずに、アイコンの左端や右端を上下のコンテンツとそろえるときによく役立ちます）。 |
| icon | node | \- | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。event.target.checked（boolean）にアクセスすると、新しいチェックの状態を取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたスイッチのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object, switchBase?: func\| object, thumb?: func\| object, track?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType, switchBase?: elementType, thumb?: elementType, track?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。ブラウザーは既定値として"on"を使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Switchでも[IconButton](https://mui.com/material-ui/api/icon-button/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSwitch-root | 'span' | ルートのスロットをレンダーするコンポーネントです。 |
| track | .MuiSwitch-track | 'span' | trackスロットを描画するコンポーネントです。 |
| thumb | .MuiSwitch-thumb | 'span' | thumbスロットを描画するコンポーネントです。 |
| switchBase | .MuiSwitch-switchBase | SwitchBase | switchBaseスロットを描画するコンポーネントです。 |
| input | .MuiSwitch-input | SwitchBaseInput | switchBaseのinputスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | 内部のSwitchBaseコンポーネントのcheckedのクラスに適用される状態のクラスです。 |
| .Mui-disabled |  | 内部のSwitchBaseコンポーネントのdisabledのクラスに適用される状態のクラスです。 |
| .MuiSwitch-colorPrimary | colorPrimary | color="primary"の場合に、内部のSwitchBaseコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiSwitch-colorSecondary | colorSecondary | color="secondary"の場合に、内部のSwitchBaseコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiSwitch-edgeEnd | edgeEnd | edge="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-edgeStart | edgeStart | edge="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Switch/Switch.js)を見ることを検討してください。
