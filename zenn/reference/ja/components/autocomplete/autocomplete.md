---
title: "Autocomplete（オートコンプリート）"
original: "Autocomplete"
---

# オートコンプリート（Autocomplete）

<p class="description">オートコンプリートは、普通の文字の入力欄に、候補の選択肢のパネルを足したものです。</p>

このウィジェットは、1行のテキストボックスの値を決める次の2種類の場面で役に立ちます。

1. テキストボックスの値を、あらかじめ決めた許される値の中から選ばなければならない場面。たとえば、場所の欄には正しい場所の名前が入っていなければなりません。[コンボボックス](#combo-box)を使います。
2. テキストボックスにはどんな値を入れてもよいが、入りそうな値を利用者に提案すると役に立つ場面。たとえば、検索の欄では、似た検索や以前の検索を提案して利用者の手間を省けます。[フリーソロ](#free-solo)を使います。

「react-select」と「downshift」のパッケージを改良したものを目指しています。

:::annot
このページの要点
- 決まった選択肢から選ぶならコンボボックス、自由に入力させるなら`freeSolo`を使います
- 選択肢の形は`getOptionLabel`で、比べ方は`isOptionEqualToValue`で、値の取り出し方は`getOptionValue`で変えられます
- 選んだ値（`value`）と入力欄の文字（`inputValue`）は別々の状態で、別々に制御します
- 描画を伴わない`useAutocomplete()`フックがあり、Autocompleteもこのフックで作られています
- 絞り込みは`createFilterOptions`で変えられ、`filterOptions`に渡します
:::

:::annot
補足：この本でのラベルの扱い
- このページの見本は、公式のデモを既定のテーマで描いたものです。ラベルは枠の中から浮き上がります
- この本が勧めるのは、ラベルを入力欄の外の上に置く形です。空の欄と値の入った欄でラベルの場所と大きさが変わらず、`placeholder`が空の欄でも見えます
- 理由、得るものと失うもの、テーマの設定は、「MUIリセット：入力欄のラベルを枠の外に置く」の章（4冊め）にあります
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## コンボボックス（Combo box）

値は、あらかじめ決めた許される値の中から選ばなければなりません。

{{"demo": "ComboBox.js"}}

### 選択肢の形（Options structure）

既定では、コンポーネントは次の形の選択肢を受け取ります。

```ts
interface AutocompleteOption {
  label: string;
}
// or
type AutocompleteOption = string;
```

たとえば次のとおりです。

```js
const options = [
  { label: 'The Godfather', id: 1 },
  { label: 'Pulp Fiction', id: 2 },
];
// or
const options = ['The Godfather', 'Pulp Fiction'];
```

ただし、`getOptionLabel` propを渡すと、ほかの形も使えます。

`getOptionValue`が無いとき、コンポーネントは選択肢といまの値を厳密等価で比べます。選択肢がオブジェクトで、値が選択肢のインスタンスと同じものではないときは、`isOptionEqualToValue` propを渡して比べ方をカスタマイズします。`getOptionValue`を渡したときは、代わりにその戻り値を既定の比較に使います。

:::warning
選択肢のラベルが重なるときは、`getOptionKey` propで一意のキーを取り出す必要があります。

```tsx
const options = [
  { label: 'The Godfather', id: 1 },
  { label: 'The Godfather', id: 2 },
];

return <Autocomplete options={options} getOptionKey={(option) => option.id} />;
```

:::

### プリミティブの値を持つオブジェクトの選択肢（Object options with primitive values）

既定では、`value`、`defaultValue`、`onChange`に渡される値には、選んだ選択肢のオブジェクトが入ります。代わりにIDのようなプリミティブの値を入れたいときは、`getOptionValue` propを使います。このpropは、どの選択肢にも、一意でnullではない文字列、数値、真偽値のどれかを返さなければなりません。`freeSolo`を有効にしているときは、文字列はフリーソロの値のために取っておかれるので、数値か真偽値を返さなければなりません。

この条件は、`filterOptions`が作る選択肢にも当てはまります。作るどの選択肢にも、`getOptionValue`が読む項目を含めてください。

`getOptionLabel`や`renderOption`のような、選択肢を扱うコールバックは、引き続き元の選択肢のオブジェクトを受け取ります。`onChange`に渡される`details.option`にも、元の選択肢が入ります。

選択肢を探した結果のキャッシュを使い回せるように、`getOptionValue`と、独自の`isOptionEqualToValue`のコールバックは、レンダーのたびに変わらないようにしてください。次のデモのようにコンポーネントの外で定義するか、すべての依存を指定した`React.useCallback`を使います。一致を決めるコールバックを変えると、探すための表を作り直すので、結果は新しい動作を反映します。

{{"demo": "OptionValueMapping.js"}}

#### 型付きのラッパー（Typed wrappers）

型付きのラッパーでは、変換したあとの値の型を、`AutocompleteProps`か`UseAutocompleteProps`の最後のジェネリック引数に渡します。`Value`は元の選択肢の型で、`MappedValue`は`getOptionValue`が返す型です。次のラッパーは映画の選択肢を受け取り、選んだ値には`number | null`を使います。呼び出す側が必ず変換を渡すように、`getOptionValue`を必須にしています。

```tsx
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';
import { ChipTypeMap } from '@mui/material/Chip';

interface Film {
  id: number;
  label: string;
}

interface FilmAutocompleteProps extends AutocompleteProps<
  Film, // Value: the original option type
  false, // Multiple
  false, // DisableClearable
  false, // FreeSolo
  ChipTypeMap['defaultComponent'], // ChipComponent
  number // MappedValue: the type returned by getOptionValue
> {
  getOptionValue: (option: Film) => number;
}

function FilmAutocomplete(props: FilmAutocompleteProps) {
  return <Autocomplete {...props} />;
}
```

`useAutocomplete`を包むラッパーでは、`UseAutocompleteProps<Film, false, false, false, number>`を使い、同じように`getOptionValue`を必須にします。最後のジェネリック引数を省くと、元の選択肢の値をそのまま使います。

### 試せる例（Playground）

次の例は、それぞれAutocompleteコンポーネントの機能を1つずつ示しています。

{{"demo": "Playground.js"}}

### 国の選択（Country select）

248の国から1つを選びます。

{{"demo": "CountrySelect.js"}}

### 制御された状態（Controlled states）

このコンポーネントには、制御できる状態が2つあります。

1. 「value」の状態。`value`と`onChange`のpropsの組み合わせで制御します。この状態は、たとえば<kbd class="key">Enter</kbd>を押したときなどに、利用者が選んだ値を表します。
2. 「input value」の状態。`inputValue`と`onInputChange`のpropsの組み合わせで制御します。この状態は、テキストボックスに表示されている値を表します。

この2つの状態は切り離されていて、別々に制御する必要があります。

:::info

- 親がpropsを使って管理するコンポーネントを「制御された」コンポーネントと言います。
- コンポーネント自身のローカルの状態で管理するコンポーネントを「非制御の」コンポーネントと言います。

制御されたコンポーネントと非制御のコンポーネントについて詳しくは、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)を参照してください。
:::

{{"demo": "ControllableStates.js"}}

:::warning

`value`を制御するときは、レンダーのたびに参照が変わらないようにしてください。言い換えると、値が変わらないなら、値への参照も変えてはいけません。

```tsx
// ⚠️ BAD
return <Autocomplete multiple value={allValues.filter((v) => v.selected)} />;

// 👍 GOOD
const selectedValues = React.useMemo(
  () => allValues.filter((v) => v.selected),
  [allValues],
);
return <Autocomplete multiple value={selectedValues} />;
```

最初の例では、レンダーのたびに`allValues.filter`が呼ばれ、新しい配列を返します。直し方は、値をメモ化して、必要なときだけ変わるようにすることです。
:::

## フリーソロ（Free solo）

`freeSolo`をtrueにすると、テキストボックスにどんな値でも入れられます。

### 検索の入力欄（Search input）

このpropは、Googleの検索やreact-autowhateverのような、候補を出す「検索の入力欄」という主な使い方に向けて作られています。

{{"demo": "FreeSolo.js"}}

:::warning
文字列ではない選択肢でフリーソロのモードを使うときは注意してください。型が合わなくなることがあります。

テキストボックスに入力して作った値は、選択肢の型に関係なく、いつも文字列です。
:::

### 新しい値を作る（Creatable）

このモードを[コンボボックス](#combo-box)のような使い心地（select要素を強化したもの）で使うつもりなら、次の設定をお勧めします。

- `selectOnFocus`：利用者が選んだ値を消しやすくします。
- `clearOnBlur`：利用者が新しい値を入れやすくします。
- `handleHomeEndKeys`：<kbd class="key">Home</kbd>と<kbd class="key">End</kbd>のキーでポップアップの中のフォーカスを動かせるようにします。
- `resetHighlightOnMouseLeave`：ポインターがポップアップから出たときに、マウスで付いた強調を消します。
- 最後の選択肢。たとえば`Add "YOUR SEARCH"`。

{{"demo": "FreeSoloCreateOption.js"}}

利用者が新しい値を足したいときに、ダイアログを表示することもできます。

{{"demo": "FreeSoloCreateOptionDialog.js"}}

## グループ分け（Grouped）

`groupBy` propで選択肢をグループに分けられます。そのときは、選択肢もグループ分けと同じ観点で並べておいてください。そうしないと、見出しが重複して表示されます。

{{"demo": "Grouped.js"}}

グループのレンダーのしかたを制御するには、独自の`renderGroup` propを渡します。これは、次の2つの項目を持つオブジェクトを受け取る関数です。

- `group`：グループの名前を表す文字列
- `children`：グループに属するリストの項目の集まり

次のデモでは、このpropを使って独自のマークアップを定義し、既定のグループのスタイルを上書きする方法を示します。

{{"demo": "RenderGroup.js"}}

## 無効な選択肢（Disabled options）

{{"demo": "DisabledOptions.js"}}

## `useAutocomplete`

高度なカスタマイズのために、描画を伴わない（ヘッドレスの）`useAutocomplete()`フックを公開しています。このフックは、JSXのレンダーに関わるpropsを除いて、Autocompleteコンポーネントとほぼ同じオプションを受け取ります。Autocompleteコンポーネントはこのフックで作られています。

```tsx
import useAutocomplete from '@mui/material/useAutocomplete';
```

- [gzipで圧縮して4.6 kB](https://bundlephobia.com/package/@mui/material)です。

{{"demo": "UseAutocomplete.js", "defaultCodeOpen": false}}

### カスタマイズしたフック（Customized hook）

{{"demo": "CustomizedHook.js", "defaultCodeOpen": false}}

フックではなく`Autocomplete`コンポーネントを使う例は、[カスタマイズ](#customization)の節を参照してください。

## 非同期のリクエスト（Asynchronous requests）

このコンポーネントは、2つの異なる非同期の使い方に対応しています。

- [開いたときに読み込む](#load-on-open)：コンポーネントが操作されるのを待ってから選択肢を読み込みます。
- [入力しながら検索する](#search-as-you-type)：キーを押すたびに新しいリクエストを出します。

### 開いたときに読み込む（Load on open）

ネットワークのリクエストが終わるまで、読み込み中の状態を表示します。

{{"demo": "Asynchronous.js"}}

### 入力しながら検索する（Search as you type）

キーを押すたびに新しい選択肢を取得し、テキストボックスのいまの値でサーバー側で絞り込む仕組みなら、リクエストの間引き（スロットリング）を考えるとよいでしょう。

あわせて、`filterOptions` propを上書きして、`Autocomplete`コンポーネントに組み込まれた絞り込みを無効にする必要があります。

```jsx
<Autocomplete filterOptions={(x) => x} />
```

### Google Mapsの場所（Google Maps place）

Google Maps Places Autocompleteのための、カスタマイズしたUIです。このデモでは、[Google Maps JavaScript](https://developers.google.com/maps/documentation/javascript/overview)と[Google Places](https://developers.google.com/maps/documentation/places/web-service/overview)のAPIを読み込む必要があります。

{{"demo": "GoogleMaps.js"}}

このデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

:::error
Google Maps JavaScript APIとPlaces APIを使い始める前に、自分の[APIキー](https://developers.google.com/maps/documentation/javascript/get-api-key)を取得する必要があります。

このデモでは、APIへのリクエストの割り当て量が限られています。割り当て量を超えると、「Paris」に対する応答が表示されます。
:::

### 無限の読み込み（Infinite loading）

このデモでは、`@tanstack/react-query`を使い、いまのリストの最後に達したときに新しいデータを取得して、既存の`options`に足していきます。リストは`@tanstack/react-virtual`で仮想化しています。

{{"demo": "InfiniteLoading.js"}}

## 1つの値のレンダー（Single value rendering）

既定では（`multiple={false}`のとき）、選んだ選択肢は入力欄の中に普通の文字として表示されます。`renderValue` propを使うと、選んだ値のレンダーのしかたをカスタマイズできます。独自のスタイルを足す、追加の情報を表示する、値の書式を変える、といった場面で役に立ちます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などのpropsを返します。正しいアクセシビリティのために、これらのpropsをレンダーするコンポーネントに展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

{{"demo": "CustomSingleValueRendering.js"}}

## 複数の値（Multiple values）

`multiple={true}`のとき、利用者は複数の値を選べます。選んだ値は「アイテム」と呼び、`renderValue` propでカスタマイズできます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などの欠かせないpropsを渡します。レンダーするそれぞれのアイテムに、必ず展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

{{"demo": "Tags.js"}}

スクリーンリーダーの利用者が、選んだアイテムへのたどり着き方と消し方を見つけられるように、デモのように入力欄と、消せるそれぞれの`<Chip>`に`aria-description`を足します。この説明はアプリの文なので、インターフェースのほかの部分と一緒に翻訳してください。

### 固定の選択肢（Fixed options）

特定のタグを消せないように固定する必要があるときは、チップを無効にできます。

{{"demo": "FixedTags.js"}}

### 選択の表示（Selection indicators）

この例では、リストボックスのそれぞれの項目が選ばれているかどうかを、アイコンで示す方法を示します。

{{"demo": "CheckboxesTags.js"}}

### タグの数の制限（Limit tags）

`limitTags` propを使うと、フォーカスが無いときに表示する選択肢の数を制限できます。

{{"demo": "LimitTags.js"}}

## サイズ（Sizes）

小さい入力欄にしたいときは、`size` propを使います。

{{"demo": "Sizes.js"}}

## カスタマイズ（Customization）

### 独自の入力欄（Custom input）

`renderInput` propを使うと、レンダーする入力欄をカスタマイズできます。その引数には、そのまま渡さなければならないpropsが入っています。特に、`params.slotProps.input`（その`ref`を含む）と`params.slotProps.htmlInput`に注意してください。

Autocompleteは、選んだ値を`params.slotProps.input.startAdornment`を通してレンダーします。独自の先頭の装飾を足すときは、渡された装飾も残してください。

```tsx
const getInputSlotProps = (params) => ({
  ...params.slotProps.input,
  startAdornment: (
    <>
      {customStartAdornment}
      {params.slotProps.input.startAdornment}
    </>
  ),
});

<Autocomplete
  options={options}
  renderInput={(params) => (
    <TextField
      {...params}
      slotProps={{
        ...params.slotProps,
        input: getInputSlotProps(params),
      }}
    />
  )}
/>;
```

同じように、`params.slotProps.input.endAdornment`をカスタマイズするときも、渡されたものを残してください。ここにはAutocompleteに組み込まれた操作の部品が入っています。

:::warning
Autocompleteの中で独自の入力のコンポーネントを使うときは、その下にあるDOM要素へrefを転送してください。
:::

{{"demo": "CustomInputAutocomplete.js"}}

### `styled()`で包む（Wrapping with `styled()`）

Autocompleteはジェネリックなコンポーネントです。TypeScriptは`options` propから選択肢の型を推論し、その型を`getOptionLabel`、`renderOption`、`onChange`などのpropsの型付けに使います。`styled()`ユーティリティで包むと、これらのジェネリックの型が失われ、選択肢の型は`unknown`になります。型を残すには、スタイルを当てたコンポーネントを`typeof Autocomplete`にキャストし直します。

```tsx
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

interface Film {
  label: string;
  year: number;
}

const StyledAutocomplete = styled(Autocomplete)({
  // your custom styles go here
}) as typeof Autocomplete;

function FilmPicker({ films }: { films: Film[] }) {
  return (
    <StyledAutocomplete
      options={films}
      getOptionLabel={(option) => option.label} // option is typed as Film
      renderInput={(params) => <TextField {...params} label="Film" />}
    />
  );
}
```

### 選択肢をアプリ全体でカスタマイズする（Globally customized options）

アプリのすべてのAutocompleteの選択肢をまとめてカスタマイズするには、[テーマの既定のprops](/material-ui/customization/theme-components/#theme-default-props)を使い、`defaultProps`のキーに`renderOption`のプロパティを設定します。`renderOption`のプロパティは、4つめの引数として`ownerState`を受け取ります。ここにはpropsとコンポーネントの内部の状態が入っています。ラベルを表示するには、`ownerState`の`getOptionLabel` propを使えます。この方法なら、選択肢のスタイルを揃えたまま、Autocompleteごとに違う選択肢を使えます。

{{"demo": "GloballyCustomizedOptions.js"}}

### GitHubのピッカー（GitHub's picker）

このデモは、GitHubのラベルのピッカーを再現しています。

{{"demo": "GitHubLabel.js"}}

コンポーネントではなく`useAutocomplete`フックを使うカスタマイズの例は、[カスタマイズしたフック](#customized-hook)の節を参照してください。

### ヒント（Hint）

次のデモでは、Autocompleteにヒントの機能を足す方法を示します。

{{"demo": "AutocompleteHint.js"}}

## 強調表示（Highlights）

次のデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

{{"demo": "Highlights.js"}}

## 独自の絞り込み（Custom filter）

このコンポーネントは、`filterOptions` propに渡せる絞り込みの関数を作るファクトリーを公開しています。これを使って、選択肢の既定の絞り込みの動作を変えられます。

```js
import { createFilterOptions } from '@mui/material/Autocomplete';
```

### `createFilterOptions(config) => filterOptions`

#### 引数（Arguments）

1. `config`（object、任意）

- `config.ignoreAccents`（bool、任意）：既定値は`true`です。発音区別符号を取り除きます。
- `config.ignoreCase`（bool、任意）：既定値は`true`です。すべてを小文字にします。
- `config.limit`（number、任意）：既定値はnullです。表示する候補の選択肢の数を制限します。たとえば`config.limit`が`100`なら、一致した選択肢のうち最初の`100`個だけを表示します。多くの選択肢が一致し、仮想化を設定していないときに役に立ちます。
- `config.matchFrom`（'any' | 'start'、任意）：既定値は`'any'`です。
- `config.stringify`（func、任意）：選択肢を文字列に変える方法を制御します。この文字列を入力した文字と照らし合わせます。
- `config.trim`（bool、任意）：既定値は`false`です。末尾の空白を取り除きます。

:::annot
補足：`config.trim`を`true`にすると、v9.6.0の実装では入力した文字の前後の空白を取り除いてから照らし合わせます。原文の「末尾の空白」だけではありません（根拠：MUI v9.6.0のuseAutocompleteの実装）。
:::

#### 戻り値（Returns）

`filterOptions`：返された絞り込みの関数は、`Autocomplete`コンポーネントの`filterOptions` propか、フックの同じ名前の引数に、そのまま渡せます。

次のデモでは、選択肢が入力した文字で始まっていなければなりません。

```jsx
const filterOptions = createFilterOptions({
  matchFrom: 'start',
  stringify: (option) => option.title,
});

<Autocomplete filterOptions={filterOptions} />;
```

{{"demo": "Filter.js", "defaultCodeOpen": false}}

### 高度な絞り込み（Advanced）

あいまい一致のような、より豊かな絞り込みの仕組みが必要なら、[match-sorter](https://github.com/kentcdodds/match-sorter)を検討することをお勧めします。たとえば次のとおりです。

```jsx
import { matchSorter } from 'match-sorter';

const filterOptions = (options, { inputValue }) => matchSorter(options, inputValue);

<Autocomplete filterOptions={filterOptions} />;
```

## 仮想化（Virtualization）

ランダムに作った10,000個の選択肢の中から検索します。リストは[react-window](https://github.com/bvaughn/react-window)で仮想化しています。

{{"demo": "Virtualize.js"}}

## イベント（Events）

キーの既定の処理を止めたいときは、イベントの`defaultMuiPrevented`プロパティを`true`にします。

```jsx
<Autocomplete
  onKeyDown={(event) => {
    if (event.key === 'Enter') {
      // Prevent's default 'Enter' behavior.
      event.defaultMuiPrevented = true;
      // your handler code
    }
  }}
/>
```

## 制限（Limitations）

### 自動補完と自動入力（autocomplete/autofill）

ブラウザには、利用者がフォームの入力欄を埋めるのを助ける経験則の仕組みがあります。ただし、これがこのコンポーネントの使い心地を損なうことがあります。

既定では、このコンポーネントは`autoComplete="off"`属性で、入力欄の「autocomplete」の機能（ある欄に利用者が以前のセッションで入力したものを覚えておく機能）を無効にします。Google Chromeは、いまのところこの属性の設定に対応していません（[Issue 41239842](https://issues.chromium.org/issues/41239842)）。回避策として、`id`を取り除き、コンポーネントにランダムなidを作らせる方法があります。

過去に入力した値を覚えるほかに、ブラウザは「autofill」の候補（保存したログイン、住所、支払いの情報）を出すこともあります。autofillを避けたいときは、次の方法を試せます。

- ブラウザが使える情報が漏れない名前を入力欄に付けます。たとえば`id="country"`ではなく`id="field1"`にします。idを空にすると、コンポーネントはランダムなidを使います。
- `autoComplete="new-password"`を設定します（この属性の設定がある入力欄には、強いパスワードを提案するブラウザもあります）。

  ```jsx
  <TextField
    {...params}
    slotProps={{
      ...params.slotProps,
      htmlInput: {
        ...params.slotProps.htmlInput,
        autoComplete: 'new-password',
      },
    }}
  />
  ```

詳しくは[MDNのガイド](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Turning_off_form_autocompletion)を参照してください。

### ListboxComponent

独自の`ListboxComponent` propを渡すときは、スクロールさせたいコンテナーの`role`属性を`listbox`にしてください。こうすると、キーボードで移動するときなどに、スクロールが正しく動きます。

:::annot
補足：`ListboxComponent` propはv9で取り除かれ、`slots.listbox`に置き換わりました。元のリストボックスのスタイルを残したまま部品だけを替えるときは、このページのVirtualizeのデモのように`slotProps.listbox.component`を使います（根拠：公式のUpgrade to v9のページと、Migrating from deprecated APIsのページ）。
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/combobox/）

テキストボックスにはラベルを付けることをお勧めします。このコンポーネントは、WAI-ARIAのオーサリングプラクティスを実装しています。
