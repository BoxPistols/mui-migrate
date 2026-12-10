---
title: "RadioGroup API"
original: "RadioGroup API"
---

# RadioGroup API

ReactのRadioGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Radio Group](/material-ui/react-radio-button/)

## インポート（Import）
```jsx
import RadioGroup from '@mui/material/RadioGroup';
// or
import { RadioGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
[FormGroup](/material-ui/api/form-group/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| defaultValue | any | 既定値です。コンポーネントが制御されていないときに使います。 |
| name | string | コントロールの値を参照するのに使う名前です。このpropを渡さない場合は、ランダムに作った名前が使われます。 |
| onChange | func | ラジオボタンが選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>, value: string) => voidevent: コールバックの元になったイベントです。value: 選ばれたラジオボタンの値です。新しい値はevent.target.value（string）で取り出せます。 |
| value | any | 選択されたラジオボタンの値です。DOMのAPIはこれを文字列に変換します。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、RadioGroupでも[FormGroup](/material-ui/api/form-group/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiRadioGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiRadioGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiRadioGroup-row | row | row={true}の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/RadioGroup/RadioGroup.js)を見ることを検討してください。
