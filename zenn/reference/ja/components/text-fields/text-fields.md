---
title: "Text Field（テキストフィールド）"
original: "Text Field"
---

# テキストフィールド（Text Field）

<p class="description">テキストフィールドを使うと、利用者は文字を入力し、編集できます。</p>

テキストフィールドは、利用者がUIに文字を入力するためのものです。通常はフォームやダイアログの中に置かれます。

:::annot
このページの要点
- `TextField`は、ラベル・入力欄・補助テキストをまとめたフォームの部品で、`outlined`（既定）・`filled`・`standard`の3つのバリアントがあります
- 中の`<input>`要素に属性を渡すときは`slotProps.htmlInput`を使い、`slotProps.input`（Inputコンポーネント）と区別します
- `multiline`で複数行、`select`で選択式になり、`InputAdornment`で前後に文字やアイコンを置けます
- 細かく組み立てたいときは、`FormControl`・`InputLabel`・`Input`・`FormHelperText`などの小さなコンポーネントを直接使います
:::

:::annot
補足：この本でのラベルの扱い
- このページの見本は、公式のデモを既定のテーマで描いたものです。ラベルは枠の中から浮き上がります
- この本が勧めるのは、ラベルを入力欄の外の上に置く形です。空の欄と値の入った欄でラベルの場所と大きさが変わらず、`placeholder`が空の欄でも見えます
- 理由、得るものと失うもの、テーマの設定は、「MUIリセット：入力欄のラベルを枠の外に置く」の章（4冊め）にあります
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のTextField（Basic TextField）

ラッパーである`TextField`コンポーネントは、ラベル、入力欄、補助テキストを含む、完結したフォームの部品です。outlined（既定）、filled、standardの3つのバリアントがあります。

{{"demo": "BasicTextFields.js"}}

:::info
テキストフィールドのstandardバリアントは、[Material Designのガイドライン](https://m2.material.io/)には載らなくなりました（[理由はこの記事で説明されています](https://medium.com/google-design/the-evolution-of-material-designs-text-fields-603688b3fe03)）。ただし、Material UIは今後もこのバリアントに対応します。
:::

## フォームのprops（Form props）

`required`、`disabled`、`type`など、フォームの標準の属性に対応しています。また、入力欄の文脈（入力した内容がどう使われるかなど）を伝えるための`helperText`にも対応しています。

{{"demo": "FormPropsTextFields.js"}}

## HTMLのinput要素を制御する（Controlling the HTML input）

中にある`<input>`要素に属性を渡すには、`slotProps.htmlInput`を使います。

```jsx
<TextField slotProps={{ htmlInput: { 'data-testid': '…' } }} />
```

レンダーされるHTMLのinput要素は次のようになります。

```html
<input
  aria-invalid="false"
  class="MuiInputBase-input MuiOutlinedInput-input"
  type="text"
  data-testid="…"
/>
```

:::warning
`slotProps.htmlInput`と`slotProps.input`は別のものです。`slotProps.input`は、指定した`variant` propに応じてレンダーされるReactの`<Input />`コンポーネントを指します。`slotProps.htmlInput`は、バリアントにかかわらず、そのInputコンポーネントの中にレンダーされるHTMLの`<input>`要素を指します。
:::

## 入力値の検証（Validation）

`error` propで見た目のエラーの状態を切り替え、エラーの内容を説明する`helperText`のメッセージと組み合わせます。

{{"demo": "ValidationTextFields.js"}}

## 複数行（Multiline）

`multiline` propを付けると、テキストフィールドは[Textarea Autosize](/material-ui/react-textarea-autosize/)の要素に変わります。`rows` propを設定しない限り、テキストフィールドの高さは内容に合わせて動的に変わります。`minRows`と`maxRows`のpropsで、高さの範囲を決められます。

{{"demo": "MultilineTextFields.js"}}

## 選択式（Select）

`select` propを付けると、テキストフィールドは内部で[Select](/material-ui/react-select/)コンポーネントを使います。

{{"demo": "SelectTextFields.js"}}

## アイコン（Icons）

テキストフィールドにアイコンを表示する方法はいくつかあります。

{{"demo": "InputWithIcon.js"}}

### 入力欄の装飾（Input Adornments）

主な方法は`InputAdornment`を使うことです。入力欄に、前に付ける文字、後ろに付ける文字、操作を加えられます。たとえば、アイコンボタンでパスワードを隠したり表示したりできます。

{{"demo": "InputAdornments.js"}}

#### 装飾をカスタマイズする（Customizing adornments）

装飾には独自のスタイルを当てられます。また、ある要素の属性をもとに、別の装飾を変えることもできます。たとえば次のデモでは、ラベルが縮んだ状態のときに付く`[data-shrink=true]`属性を使い、後ろに付ける文字を（不透明度で）見えるようにしています。

{{"demo": "InputSuffixShrink.js"}}

## 大きさ（Sizes）

小さめの入力欄にしたいときは、`size` propを使います。

{{"demo": "TextFieldSizes.js"}}

`filled`バリアントの入力欄は、ラベルを入力欄の外にレンダーすると、高さをさらに小さくできます。

{{"demo": "TextFieldHiddenLabel.js"}}

## 余白（Margin）

`margin` propで、テキストフィールドの上下の余白を変えられます。`none`（既定）では`FormControl`に余白を付けず、`dense`と`normal`では付けます。

{{"demo": "LayoutTextFields.js"}}

## 幅いっぱい（Full width）

`fullWidth`を使うと、入力欄をコンテナの幅いっぱいに広げられます。

{{"demo": "FullWidthTextField.js"}}

## 非制御と制御（Uncontrolled vs. Controlled）

このコンポーネントは、制御された使い方も、非制御の使い方もできます。

:::info

- 親がpropsで管理するコンポーネントは「制御された」コンポーネントです。
- 自身のローカルな状態で管理するコンポーネントは「非制御の」コンポーネントです。

制御されたコンポーネントと非制御のコンポーネントについては、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)で詳しく説明されています。
:::

{{"demo": "StateTextFields.js"}}

## コンポーネント（Components）

`TextField`は、より小さなコンポーネント（[`FormControl`](/material-ui/api/form-control/)、[`Input`](/material-ui/api/input/)、[`FilledInput`](/material-ui/api/filled-input/)、[`InputLabel`](/material-ui/api/input-label/)、[`OutlinedInput`](/material-ui/api/outlined-input/)、[`FormHelperText`](/material-ui/api/form-helper-text/)）から組み立てられています。これらを直接使うと、フォームの入力欄を大きくカスタマイズできます。

`TextField`コンポーネントに、HTMLのinput要素のいくつかのネイティブの属性が無いことに気づいたかもしれません。これは意図したものです。このコンポーネントは、よく使われる属性を扱います。それ以外は、次のデモのように、中にあるコンポーネントを利用者が使います。それでも、決まりきった記述を避けたいときは、`slotProps.htmlInput`（と`slotProps.input`、`slotProps.inputLabel`）を使えます。

{{"demo": "ComposedTextField.js"}}

## 入力欄（Inputs）

{{"demo": "Inputs.js"}}

## 色（Color）

`color` propは、フォーカスしたときのテキストフィールドの強調色を変えます。

{{"demo": "ColorTextFields.js"}}

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例をいくつか示します。カスタマイズについては、[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)で詳しく説明しています。

### styled APIを使う（Using the styled API）

{{"demo": "CustomizedInputsStyled.js"}}

### テーマのスタイルの上書きのAPIを使う（Using the theme style overrides API）

`styleOverrides`のキーを使うと、Material UIがDOMに入れるどのスタイルでも変えられます。詳しくは[テーマのスタイルの上書き](/material-ui/customization/theme-components/#theme-style-overrides)のドキュメントを見てください。

{{"demo": "CustomizedInputsStyleOverrides.js"}}

カスタマイズはCSSだけにとどまりません。コンポーネントを組み合わせて独自のコンポーネントを作り、アプリに独自の印象を持たせられます。次の例は、Googleマップを参考にして[`InputBase`](/material-ui/api/input-base/)コンポーネントで作ったものです。

{{"demo": "CustomizedInputBase.js", "bg": true}}

### 自動入力のスタイル（Autofill styles）

ブラウザーが入力欄を自動入力すると、ブラウザーは入力欄に独自の背景色を塗ります。outlinedとfilledのバリアントでは、内側の`box-shadow`でこの背景色を覆えます。この`box-shadow`は、配色ごとにテーマのトークン`palette.Input.autofillWebkitBoxShadow`で設定します。既定では、ライトの配色では`none`（ブラウザーの色がそのまま見える）、ダークの配色では`0 0 0 100px #266798 inset`です。

このトークンは、[CSSテーマ変数](/material-ui/customization/css-theme-variables/overview/)を有効にしたときだけ適用されます。

```js
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        Input: { autofillWebkitBoxShadow: '0 0 0 100px #e8f0fe inset' },
      },
    },
    dark: {
      palette: {
        Input: { autofillWebkitBoxShadow: '0 0 0 100px #1e3a5f inset' },
      },
    },
  },
});
```

このトークンは文字の色には影響しません。ダークの配色では、自動入力された文字とキャレットは白のままです。

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/text-field)を見てください。

## `useFormControl`

高度なカスタマイズのために、`useFormControl()`フックが公開されています。このフックは、親の`FormControl`コンポーネントのコンテキストの値を返します。

API

```jsx
import { useFormControl } from '@mui/material/FormControl';
```

戻り値

`value`（object）

- `value.adornedStart`（bool）：子の`Input`または`Select`コンポーネントに、先頭の装飾があるかどうかを示します。
- `value.setAdornedStart`（func）：状態の値`adornedStart`を設定する関数です。
- `value.color`（string）：使われているテーマの色です。`FormControl`の`color` propから引き継ぎます。
- `value.disabled`（bool）：コンポーネントが無効の状態で表示されているかどうかを示します。`FormControl`の`disabled` propから引き継ぎます。
- `value.error`（bool）：コンポーネントがエラーの状態で表示されているかどうかを示します。`FormControl`の`error` propから引き継ぎます。
- `value.filled`（bool）：入力欄に値が入っているかどうかを示します。
- `value.focused`（bool）：コンポーネントとその子がフォーカスされた状態で表示されているかどうかを示します。
- `value.fullWidth`（bool）：コンポーネントがコンテナの幅いっぱいに広がっているかどうかを示します。`FormControl`の`fullWidth` propから引き継ぎます。
- `value.hiddenLabel`（bool）：ラベルが隠されているかどうかを示します。`FormControl`の`hiddenLabel` propから引き継ぎます。
- `value.required`（bool）：ラベルが、入力が必須であることを示しているかどうかを示します。`FormControl`の`required` propから引き継ぎます。
- `value.size`（string）：コンポーネントの大きさです。`FormControl`の`size` propから引き継ぎます。
- `value.variant`（string）：`FormControl`コンポーネントとその子で使われているバリアントです。`FormControl`の`variant` propから引き継ぎます。
- `value.onBlur`（func）：入力欄からフォーカスが外れたときに呼びます。
- `value.onFocus`（func）：入力欄にフォーカスが当たったときに呼びます。
- `value.onEmpty`（func）：入力欄が空になったときに呼びます。
- `value.onFilled`（func）：入力欄に値が入ったときに呼びます。

例

{{"demo": "UseFormControl.js"}}

## 制限（Limitations）

### 縮小（Shrink）

入力欄のラベルの「縮小」の状態は、常に正しいとは限りません。入力欄のラベルは、入力欄に何かが表示されたらすぐに縮むはずです。しかし、状況によっては「縮小」の状態を判断できません（日時の入力欄、Stripeの入力欄）。ラベルと内容が重なることがあります。

![shrink](/static/images/text-fields/shrink.png)

この問題を回避するには、ラベルの「縮小」の状態を強制します。

```jsx
<TextField slotProps={{ inputLabel: { shrink: true } }} />
```

または

```jsx
<InputLabel shrink>Count</InputLabel>
```

### 浮かぶラベル（Floating label）

浮かぶラベルは絶対位置で配置されます。ページのレイアウトには影響しません。正しく表示されるよう、入力欄をラベルより大きくしてください。

### type="number"

:::warning
使い勝手の問題が起こりうるため、テキストフィールドで`type="number"`を使うことはおすすめしません。

- 一部の数字ではない文字（'e'、'+'、'-'、'.'）を受け付け、それ以外の文字は知らせずに捨てます
- スクロールで数を増減させる機能のせいで、意図しない、気づきにくい変更が起こることがあります
- ほかにもあります。`<input type="number">`の制限について詳しくは、[Why the GOV.UK Design System team changed the input type for numbers](https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/)を見てください

  :::

数の検証をするテキストフィールドが必要なときは、代わりに[Number Field](/material-ui/react-number-field/)を使えます。

### 補助テキスト（Helper text）

補助テキストのpropは、テキストフィールドの高さに影響します。補助テキストのあるテキストフィールドと無いテキストフィールドを横に並べると、高さがそろいません。例を示します。

{{"demo": "HelperTextMisaligned.js"}}

これは、`helperText` propに空白の文字を1つ渡すと直せます。

{{"demo": "HelperTextAligned.js"}}

## 他社の入力のライブラリーとの統合（Integration with 3rd party input libraries）

他社のライブラリーを使って、入力欄の書式を整えられます。`inputComponent`プロパティーで、`<input>`要素の独自の実装を渡す必要があります。

次のデモでは、[react-imask](https://github.com/uNmAnNeR/imaskjs)と[react-number-format](https://github.com/s-yadav/react-number-format)のライブラリーを使っています。同じ考え方は、たとえば[react-stripe-element](https://github.com/mui/material-ui/issues/16037)にも使えます。

{{"demo": "FormattedInputs.js"}}

渡す入力のコンポーネントは、次のインターフェースを実装した値を持つrefを公開する必要があります。

```ts
interface InputElement {
  focus(): void;
  value?: string;
}
```

```jsx
const MyInputComponent = React.forwardRef((props, ref) => {
  const { component: Component, ...other } = props;

  // implement `InputElement` interface
  React.useImperativeHandle(ref, () => ({
    focus: () => {
      // logic to focus the rendered component from 3rd party belongs here
    },
    // hiding the value e.g. react-stripe-elements
  }));

  // `Component` will be your `SomeThirdPartyComponent` from below
  return <Component {...other} />;
});

// usage
<TextField
  slotProps={{
    input: {
      inputComponent: MyInputComponent,
      inputProps: {
        component: SomeThirdPartyComponent,
      },
    },
  }}
/>;
```

## アクセシビリティ（Accessibility）

テキストフィールドをアクセシブルにするには、入力欄をラベルと補助テキストに結び付ける必要があります。中にあるDOMのノードは、次の構造にします。

```jsx
<div class="form-control">
  <label for="my-input">Email address</label>
  <input id="my-input" aria-describedby="my-helper-text" />
  <span id="my-helper-text">We'll never share your email.</span>
</div>
```

- `TextField`コンポーネントを使っている場合は、一意の`id`を渡すだけで済みます。ただし、`TextField`をクライアント側だけで使う場合は不要です。UIがハイドレーションされるまで、`id`を明示していない`TextField`には、ラベルが結び付きません。
- コンポーネントを組み立てて使う場合は、次のようにします。

```jsx
<FormControl>
  <InputLabel htmlFor="my-input">Email address</InputLabel>
  <Input id="my-input" aria-describedby="my-helper-text" />
  <FormHelperText id="my-helper-text">We'll never share your email.</FormHelperText>
</FormControl>
```

## 補完するプロジェクト（Supplementary projects）

<!-- To sync with related-projects.md -->

より高度な使い方では、次のものが役に立つかもしれません。

- [react-hook-form-mui](https://github.com/dohomi/react-hook-form-mui)：Material UIと[react-hook-form](https://react-hook-form.com/)を組み合わせたものです。
- [formik-material-ui](https://github.com/stackworx/formik-mui)：Material UIを[formik](https://formik.org/)と一緒に使うためのバインディングです。
- [mui-rff](https://github.com/lookfirst/mui-rff)：Material UIを[React Final Form](https://final-form.org/react)と一緒に使うためのバインディングです。
- [@ui-schema/ds-material](https://www.npmjs.com/package/@ui-schema/ds-material)：Material UIを[UI Schema](https://github.com/ui-schema/ui-schema)と一緒に使うためのバインディングです。JSON Schemaに対応しています。
