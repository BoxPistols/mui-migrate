---
title: "Button（ボタン）"
original: "Button"
---

# ボタン（Button）

<p class="description">ボタンを使うと、利用者は1回のタップで操作を実行したり、選択をしたりできます。</p>

ボタンは、利用者が実行できる操作を伝えます。ボタンは通常、UIのさまざまな場所に置かれます。たとえば次のような場所です。

- モーダルウィンドウ
- フォーム
- カード
- ツールバー

:::annot
このページの要点
- Buttonには`text`（既定）・`contained`・`outlined`の3つのバリアントがあります
- 大きさは`size`、色は`color`、読み込み中の状態は`loading`で指定します
- アイコンだけのボタンには`IconButton`を使います
- Button、IconButton、Fabはどれも`ButtonBase`の上に作られています
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のボタン（Basic button）

`Button`には、text（既定）、contained、outlinedの3つのバリアントがあります。

{{"demo": "BasicButtons.js"}}

### テキストボタン（Text button）

[テキストボタン](https://m2.material.io/components/buttons#text-button)は通常、目立たせる必要の少ない操作に使います。ダイアログの中やカードの中に置く操作が、その例です。カードの中では、テキストボタンを使うとカードの内容に重きが置かれたままになります。

{{"demo": "TextButtons.js"}}

### 塗りつぶしのボタン（Contained button）

[塗りつぶしのボタン](https://m2.material.io/components/buttons#contained-button)は強調の度合いが高いボタンで、エレベーションと塗りつぶしで見分けられます。アプリの中で主となる操作に使います。

{{"demo": "ContainedButtons.js"}}

`disableElevation` propを使うと、エレベーションをなくせます。

{{"demo": "DisableElevation.js"}}

### 枠線のボタン（Outlined button）

[枠線のボタン](https://m2.material.io/components/buttons#outlined-button)は、強調の度合いが中くらいのボタンです。重要ではあるものの、アプリの主となる操作ではないものに使います。

枠線のボタンは、塗りつぶしのボタンより強調を弱めたいときや、テキストボタンより強調を強めたいときの代わりにも使えます。

{{"demo": "OutlinedButtons.js"}}

## クリックを扱う（Handling clicks）

すべてのコンポーネントは`onClick`ハンドラーを受け取り、ルートのDOM要素に設定します。

```jsx
<Button
  onClick={() => {
    alert('clicked');
  }}
>
  Click me
</Button>
```

なお、このドキュメントでは、コンポーネントのAPIの節でネイティブのprops（数が多いため）に触れることを[避けています](/material-ui/guides/api/#native-properties)。

## 色（Color）

{{"demo": "ColorButtons.js"}}

既定のボタンの色を使うほかに、独自の色を足したり、要らない色を無効にしたりできます。詳しくは[新しい色を足す](/material-ui/customization/palette/#custom-colors)例を見てください。

## 大きさ（Sizes）

ボタンを大きくしたり小さくしたりするには、`size` propを使います。

{{"demo": "ButtonSizes.js"}}

## アイコンとラベルのあるボタン（Buttons with icons and label）

人は文字だけよりもロゴのほうを見分けやすいため、アプリのUXを良くする目的で、ボタンにアイコンを付けたい場合があります。たとえば削除のボタンには、ごみ箱のアイコンを付けられます。

{{"demo": "IconLabelButtons.js"}}

## アイコンボタン（Icon button）

アイコンボタンは、アプリバーやツールバーでよく使われます。

アイコンは、1つの選択を選んだり外したりするトグルボタンにも適しています。たとえば、項目に星を付けたり外したりする場合です。

{{"demo": "IconButtons.js"}}

### 大きさ（Sizes）

アイコンボタンを大きくしたり小さくしたりするには、`size` propを使います。

{{"demo": "IconButtonSizes.js"}}

### 色（Colors）

コンポーネントにテーマのカラーパレットを当てるには、`color` propを使います。

{{"demo": "IconButtonColors.js"}}

### 読み込み中（Loading）

バージョン6.4.0から、`loading` propを使うと、アイコンボタンを読み込み中の状態にし、操作できないようにできます。

{{"demo": "LoadingIconButton.js"}}

### バッジ（Badge）

[`Badge`](/material-ui/react-badge/)コンポーネントを使うと、`IconButton`にバッジを付けられます。

{{"demo": "IconButtonWithBadge.js"}}

## ファイルのアップロード（File upload）

ファイルをアップロードするボタンを作るには、`component="label"`でボタンをlabelにし、見た目では隠した`file`型のinputを作ります。

{{"demo": "InputFileUpload.js"}}

## 読み込み中（Loading）

バージョン6.4.0から、`loading` propを使うと、ボタンを読み込み中の状態にし、操作できないようにできます。

{{"demo": "LoadingButtons.js"}}

読み込み中のスイッチを切り替えると、状態の間のトランジションを見られます。

{{"demo": "LoadingButtonsTransition.js"}}

:::warning
`loading` propに`boolean`を設定すると、[Google翻訳によるクラッシュ](https://github.com/mui/material-ui/issues/27853)を防ぐため、読み込み中の表示のラッパーが常にDOMに置かれます。

`loading`の値は、常に`null`か`boolean`にしてください。次の書き方はGoogle翻訳によるクラッシュを起こすことがあるため、勧めません。

```jsx
<Button {...(isFetching && { loading: true })}> // ❌ Don't do this
```

:::

## ネイティブでないボタンをレンダーする（Rendering non-native buttons）

`<div>`のような操作できない要素をレンダーするReactコンポーネントを[`component`](/material-ui/guides/composition/#passing-other-react-components) propに渡すとき、`nativeButton` propを使うと、ボタンをキーボードで操作できるままにできます。

```jsx
const CustomButton = React.forwardRef(function CustomButton(props, ref) {
  return <div ref={ref} {...props} />;
})

<Button component={CustomButton} nativeButton={false}>
  OK
</Button>
```

:::annot
補足：`nativeButton`は、`component`や`slots`に渡したReactコンポーネントがネイティブの`<button>`要素をレンダーするかどうかを、MUIに伝えるpropです。`component`に文字列のタグ名を渡したときは、それが`'button'`かどうかでMUIが判断します（根拠：MUI v9.6.0のButtonBaseの型と実装）。
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を見てください。

{{"demo": "CustomizedButtons.js", "defaultCodeOpen": false}}

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/button)を見てください。

## 複雑なボタン（Complex button）

テキストボタン、塗りつぶしのボタン、フローティングアクションボタン、アイコンボタンは、どれも同じコンポーネントである`ButtonBase`の上に作られています。この低いレベルのコンポーネントを使うと、独自の操作を作れます。

{{"demo": "ButtonBaseDemo.js"}}

## 他社製のルーティングライブラリ（Third-party routing library）

よくある使い方の1つに、サーバーとのHTTPのやり取りをせず、クライアントの中だけでページを移ることがあります。`ButtonBase`コンポーネントは、この使い方のために`component` propを持っています。[詳しいガイド](/material-ui/integrations/routing/#button)もあります。

## 制約（Limitations）

### カーソルのnot-allowed（Cursor not-allowed）

ButtonBaseコンポーネントは、無効のボタンに`pointer-events: none;`を設定します。このため、無効を示すカーソルが表示されません。

`not-allowed`を使いたい場合は、2つの方法があります。

1. 「CSSだけ」。`<button>`要素の無効の状態で、pointer-eventsのスタイルを外します。

```css
.MuiButtonBase-root:disabled {
  cursor: not-allowed;
  pointer-events: auto;
}
```

ただし、次の点に注意してください。

- [無効の要素にツールチップ](/material-ui/react-tooltip/#disabled-elements)を表示する必要があるときは、`pointer-events: none;`を戻してください。
- ボタン以外の要素、たとえばリンクの`<a>`要素をレンダーする場合は、カーソルが変わりません。

2. 「DOMを変える」。ボタンを包みます。

```jsx
<span style={{ cursor: 'not-allowed' }}>
  <Button component={Link} disabled>
    disabled
  </Button>
</span>
```

この方法には、どんな要素でも使えるという利点があります。たとえば、リンクの`<a>`要素にも使えます。
