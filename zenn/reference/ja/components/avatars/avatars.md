---
title: "Avatar（アバター）"
original: "Avatar"
---

# アバター（Avatar）

<p class="description">アバターは、Material Designのあらゆる所に登場し、表からダイアログのメニューまで、さまざまな場面で使われます。</p>

:::annot
このページの要点
- 画像は`src`か`srcSet`で、文字やアイコンは`children`で渡します
- 大きさはCSSの`height`と`width`で、形は`variant`で変えます
- 画像を読み込めないときは、`children`、`alt`の最初の文字、汎用のアイコンの順に代わりを表示します
- 複数のアバターは`AvatarGroup`で重ねて並べ、`max`・`total`・`renderSurplus`・`spacing`で表示を調整します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 画像のアバター（Image avatars）

画像のアバターは、標準の`img`のprops、`src`か`srcSet`をコンポーネントに渡して作ります。

{{"demo": "ImageAvatars.js"}}

## 文字のアバター（Letter avatars）

簡単な文字を入れたアバターは、`children`に文字列を渡して作ります。

{{"demo": "LetterAvatars.js"}}

アバターの背景色は変えられます。次のデモでは、人の名前から色を作っています。

{{"demo": "BackgroundLetterAvatars.js"}}

## サイズ（Sizes）

アバターの大きさは、CSSの`height`と`width`のプロパティで変えられます。

{{"demo": "SizeAvatars.js"}}

## アイコンのアバター（Icon avatars）

アイコンのアバターは、`children`にアイコンを渡して作ります。

{{"demo": "IconAvatars.js"}}

## バリアント（Variants）

四角や角の丸いアバターが必要なときは、`variant` propを使います。

{{"demo": "VariantAvatars.js"}}

## 代わりの表示（Fallbacks）

アバターの画像を読み込むときにエラーが起きると、コンポーネントは次の順で代わりのものを表示します。

- 渡されたchildren
- `alt`の文の最初の文字
- 汎用のアバターのアイコン

{{"demo": "FallbackAvatars.js"}}

## グループ（Grouped）

`AvatarGroup`は、childrenを重ねて並べてレンダーします。アバターの数を制限するには、`max` propを使います。

{{"demo": "GroupAvatars.js"}}

:::annot
補足：`max`の既定値は`5`です。数えるときは、あふれた数を示す「+n」のアバターも1つに含みます（根拠：MUI v9.6.0のAvatarGroupの型と実装）。
:::

### アバターの総数（Total avatars）

表示していないアバターの総数を制御する必要があるときは、`total` propを使えます。

{{"demo": "TotalAvatars.js"}}

### あふれた分の独自の表示（Custom surplus）

あふれた分を示すアバターをカスタマイズするには、`renderSurplus` propにコールバックを設定します。このコールバックは、childrenと`max` propから決まる、あふれた数を引数に受け取り、`React.ReactNode`を返す必要があります。

`renderSurplus` propは、サーバーから送られたデータをもとにあふれた分をレンダーしたいときに役に立ちます。

{{"demo": "CustomSurplusAvatars.js"}}

### 間隔（Spacing）

`spacing` propで、アバターどうしの間隔を変えられます。用意された値（既定の`"medium"`か`"small"`）のどちらかを使うか、独自の数値を設定します。

{{"demo": "Spacing.js"}}

## バッジ付き（With badge）

{{"demo": "BadgeAvatars.js"}}

## アバターのアップロード（Avatar upload）

{{"demo": "UploadAvatars.js"}}
