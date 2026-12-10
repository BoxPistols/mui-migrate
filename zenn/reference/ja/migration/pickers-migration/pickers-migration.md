---
title: "@material-ui/pickersからの移行（Migration from @material-ui/pickers）"
original: "Migration from @material-ui/pickers"
---

# @material-ui/pickersからの移行（Migration from @material-ui/pickers）

<p class="description"><code>@material-ui/pickers</code>は<code>@mui/lab</code>に移りました。</p>

:::annot
このページの要点
- `@mui/lab`の日付と時刻のピッカーは`v5.0.0-alpha.30`から`v5.0.0-alpha.89`までにだけあり、安定したバージョンは`@mui/x-date-pickers`です
- `keyboard`のピッカーは無くなり、デスクトップとモバイルの表示はインポートするコンポーネントで分けます
- `MuiPickersUtilsProvider`は`LocalizationProvider`に置き換わり、`renderInput` propが必須になりました
- 状態の管理の仕組みは作り直されたので、フォームとの組み合わせを入念に確かめます
:::

:::success
このガイドは、`@mui/lab`の日付と時刻のピッカーを使う必要がある場合にだけ使ってください。

これらのコンポーネントは、labの中で、`v5.0.0-alpha.30`から`v5.0.0-alpha.89`まで（両端を含む）のアルファのバージョンとして使えます。新しい機能や不具合の修正は入らず、Material UIのパッケージの今後のメジャーリリースとも互換性がありません。

これらのコンポーネントの安定したバージョンを使いたい場合は、新しい[MUI Xのパッケージ](/x/react-date-pickers/)である`@mui/x-date-pickers`と`@mui/x-date-pickers-pro`を確かめてください。

`@mui/lab`から`@mui/x-date-pickers`へ移るには、専用の[移行ガイド](/x/migration/migration-pickers-lab/)に従ってください。
:::

:::warning
日付のピッカーのコンポーネントは書き直されました。ほとんどの部分でロジックを一から書き直したため、変更の一覧をすべて保つことはできません。ここでは、変わったものの中で最も大事な考え方の概要を示します。アップグレードするなら、コードベースでピッカーを使っている箇所を1つずつ見て、1つずつ書き直すのがいちばん簡単かもしれません。1つ直すごとに、テストを実行するのを忘れないでください。
:::

このガイドは、ピッカーのv3.2.10から変わった中心の考え方の概要です。

## インストール（Installation）

`@mui/lab`パッケージがまだ入っていなければ、インストールする必要があります。注意：`v5.0.0-alpha.30`から`v5.0.0-alpha.89`まで（両端を含む）のバージョンを入れていることを確かめてください。

:::warning
`v5.0.0-alpha.90`からは、ピッカーは`@mui/lab`にありません。最新のピッカーのコンポーネントを使うには、このページの最初にある情報を参照してください。
:::

## インポート（Imports）

ピッカーの`keyboard`のバージョンは公開されなくなりました。モバイルとデスクトップのすべてのピッカーが、アクセシビリティのためにキーボードでの入力に対応しています。

```diff
-import { KeyboardDatePicker } from '@material-ui/pickers';
+import DatePicker from '@mui/lab/DatePicker';

-<KeyboardDatePicker />
+<DatePicker />
```

また、`variant` propを渡す代わりに、別々のインポートに分かれました。そのため、デスクトップのピッカーだけを使っていれば、バンドルに`Dialog`は含まれません。

- `<DesktopDatePicker />`：デスクトップの表示だけ
- `<MobileDatePicker />`：モバイルの表示だけ
- `<DatePicker />`：利用者の「ポインター」の設定に応じて、モバイルかデスクトップの表示
- `<StaticDatePicker />`：入力欄やほかのラッパーを持たない、ピッカーの表示だけ

```diff
-import { DatePicker } from '@material-ui/pickers';
+import DesktopDatePicker from '@mui/lab/DesktopDatePicker';

-<DatePicker variant="inline" />
+<DesktopDatePicker />
```

同じ決まりが`TimePicker`にも当てはまります（`<DesktopTimePicker>`と`<MobileTimePicker />`）。

## MuiPickersUtilsProvider

`MuiPickersUtilsProvider`は削除され、`LocalizationProvider`に置き換わりました。また、date-ioのアダプターを手でインストールする必要もなくなりました。必要なものはすべて`lab`に含まれています。

変更前：

```js
import AdapterDateFns from '@date-io/date-fns';
import { MuiPickersUtilsProvider } from '@material-ui/pickers';
```

変更後：

```jsx
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';


function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      ...
    </LocalizationProvider>
  )
);
```

## 入力欄のレンダー（Render input）

必須の`renderInput` propを新しく入れました。これで、Material UI以外のテキストフィールドの入力コンポーネントを使いやすくなります。

```jsx
<DatePicker renderInput={(props) => <TextField {...props} />} />
<TimePicker renderInput={(props) => <TextField {...props} />} />
```

以前は、propsは`<TextField />`コンポーネントに展開されていました。これからは、新しい`renderInput` propを使ってそれらを渡す必要があります。

```diff
 <DatePicker
-  label="Date"
-  helperText="Something"
+  renderInput={props => <TextField label="Date" helperText="Something" /> }
 />
```

## 状態の管理（State management）

ピッカーの状態と値を管理するロジックは、一から書き直しました。ピッカーは、日付のピッカーの各ビューでの操作が終わるたびに、`onChange` propを呼ぶようになりました。`onError`のハンドラーもまったく別のものになりました。フォームとの組み合わせの問題は見つけにくいことがあるので、フォームと組み合わせたピッカーは念入りに確かめてください。

## マスクは必須ではない（No required mask）

マスクは必須ではなくなりました。また、渡したマスクが正しくない場合、ピッカーはマスクを無視し、任意の入力を受け付けます。

```jsx
<DatePicker
  mask="mm"
  value={new Date()}
  onChange={console.log}
  renderInput={(props) => (
    <TextField {...props} helperText="invalid mask" />
  )}
/>

<DatePicker
  value={new Date()}
  onChange={console.log}
  renderInput={(props) => (
    <TextField {...props} helperText="valid mask" />
  )}
/>
```

## ほかにも多くの変更（And many more）

```diff
 <DatePicker
-  format="DD-MM-YYYY"
+  inputFormat="DD-MM-YYYY"
```

変更は多いので、注意して進め、テストとビルドが通ることを確かめてください。日付のピッカーを高度な使い方をしている場合は、書き直すほうが簡単なことが多いでしょう。

:::success
ピッカーのコンポーネントの書き直しを考えているなら、最新の[MUI Xのパッケージ](/x/react-date-pickers/)を使うことを検討してください。
:::

このガイドを改善できるところに気づいたら、プルリクエストを開いてください。
