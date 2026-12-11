---
title: "部品：Autocomplete（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# オートコンプリート（Autocomplete）

オートコンプリートは、普通の文字の入力欄に、候補の選択肢のパネルを足したものです。

このウィジェットは、1行のテキストボックスの値を決める次の2種類の場面で役に立ちます。

1. テキストボックスの値を、あらかじめ決めた許される値の中から選ばなければならない場面。たとえば、場所の欄には正しい場所の名前が入っていなければなりません。[コンボボックス](#%E3%82%B3%E3%83%B3%E3%83%9C%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88combo-box%EF%BC%89)を使います。
2. テキストボックスにはどんな値を入れてもよいが、入りそうな値を利用者に提案すると役に立つ場面。たとえば、検索の欄では、似た検索や以前の検索を提案して利用者の手間を省けます。[フリーソロ](#%E3%83%95%E3%83%AA%E3%83%BC%E3%82%BD%E3%83%AD%EF%BC%88free-solo%EF%BC%89)を使います。

「react-select」と「downshift」のパッケージを改良したものを目指しています。

:::message
【この本の注釈】このページの要点
- 決まった選択肢から選ぶならコンボボックス、自由に入力させるなら`freeSolo`を使います
- 選択肢の形は`getOptionLabel`で、比べ方は`isOptionEqualToValue`で、値の取り出し方は`getOptionValue`で変えられます
- 選んだ値（`value`）と入力欄の文字（`inputValue`）は別々の状態で、別々に制御します
- 描画を伴わない`useAutocomplete()`フックがあり、Autocompleteもこのフックで作られています
- 絞り込みは`createFilterOptions`で変えられ、`filterOptions`に渡します
:::

:::message
【この本の注釈】補足：この本でのラベルの扱い
- このページの見本は、公式のデモを既定のテーマで描いたものです。ラベルは枠の中から浮き上がります
- この本が勧めるのは、ラベルを入力欄の外の上に置く形です。空の欄と値の入った欄でラベルの場所と大きさが変わらず、`placeholder`が空の欄でも見えます
- 理由、得るものと失うもの、テーマの設定は、「MUIリセット：入力欄のラベルを枠の外に置く」の章（4冊め）にあります
:::

## コンボボックス（Combo box）

値は、あらかじめ決めた許される値の中から選ばなければなりません。

デモ「ComboBox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#combo-box)）

![デモ「ComboBox」の画面](/images/mui-complete-manual/components/autocomplete/ComboBox.png =700x)

```tsx
<Autocomplete
  disablePortal
  options={top100Films}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Movie" />}
/>
```

:::details ComboBox.tsx（コードの全体、14行）
```tsx:ComboBox.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import top100Films from './top100Films';

export default function ComboBox() {
  return (
    <Autocomplete
      disablePortal
      options={top100Films}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Movie" />}
    />
  );
}
```
:::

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

:::message alert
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

デモ「OptionValueMapping」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#object-options-with-primitive-values)）

![デモ「OptionValueMapping」の画面](/images/mui-complete-manual/components/autocomplete/OptionValueMapping.png =700x)

```tsx
<div>{`value: ${value ?? 'null'}`}</div>
<br />
<Autocomplete
  options={films}
  getOptionLabel={(option) => option.label}
  getOptionValue={getFilmValue}
  value={value}
  onChange={(_event, newValue) => {
    setValue(newValue);
  }}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Film" />}
/>
```

:::details OptionValueMapping.tsx（コードの全体、40行）
```tsx:OptionValueMapping.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

interface Film {
  id: number;
  label: string;
}

const films: Film[] = [
  { id: 1, label: 'The Shawshank Redemption' },
  { id: 2, label: 'The Godfather' },
  { id: 3, label: 'The Dark Knight' },
];

function getFilmValue(film: Film) {
  return film.id;
}

export default function OptionValueMapping() {
  const [value, setValue] = React.useState<number | null>(2);

  return (
    <div>
      <div>{`value: ${value ?? 'null'}`}</div>
      <br />
      <Autocomplete
        options={films}
        getOptionLabel={(option) => option.label}
        getOptionValue={getFilmValue}
        value={value}
        onChange={(_event, newValue) => {
          setValue(newValue);
        }}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Film" />}
      />
    </div>
  );
}
```
:::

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

デモ「Playground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#playground)）

![デモ「Playground」の画面](/images/mui-complete-manual/components/autocomplete/Playground.png =700x)

:::details Playground.tsx（コード、173行）
```tsx:Playground.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Stack from '@mui/material/Stack';

export default function Playground() {
  const defaultProps = {
    options: top100Films,
    getOptionLabel: (option: FilmOptionType) => option.title,
  };
  const flatProps = {
    options: top100Films.map((option) => option.title),
  };
  const [value, setValue] = React.useState<FilmOptionType | null>(null);

  return (
    <Stack spacing={1} sx={{ width: 300 }}>
      <Autocomplete
        {...defaultProps}
        id="disable-close-on-select"
        disableCloseOnSelect
        renderInput={(params) => (
          <TextField {...params} label="disableCloseOnSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="clear-on-escape"
        clearOnEscape
        renderInput={(params) => (
          <TextField {...params} label="clearOnEscape" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-clearable"
        disableClearable
        renderInput={(params) => (
          <TextField {...params} label="disableClearable" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="include-input-in-list"
        includeInputInList
        renderInput={(params) => (
          <TextField {...params} label="includeInputInList" variant="standard" />
        )}
      />
      <Autocomplete
        {...flatProps}
        id="flat-demo"
        renderInput={(params) => (
          <TextField {...params} label="flat" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="controlled-demo"
        value={value}
        onChange={(event: any, newValue: FilmOptionType | null) => {
          setValue(newValue);
        }}
        renderInput={(params) => (
          <TextField {...params} label="controlled" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-complete"
        autoComplete
        includeInputInList
        renderInput={(params) => (
          <TextField {...params} label="autoComplete" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-list-wrap"
        disableListWrap
        renderInput={(params) => (
          <TextField {...params} label="disableListWrap" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="open-on-focus"
        openOnFocus
        renderInput={(params) => (
          <TextField {...params} label="openOnFocus" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-highlight"
        autoHighlight
        renderInput={(params) => (
          <TextField {...params} label="autoHighlight" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-select"
        autoSelect
        renderInput={(params) => (
          <TextField {...params} label="autoSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disabled"
        disabled
        renderInput={(params) => (
          <TextField {...params} label="disabled" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-portal"
        disablePortal
        renderInput={(params) => (
          <TextField {...params} label="disablePortal" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="blur-on-select"
        blurOnSelect
        renderInput={(params) => (
          <TextField {...params} label="blurOnSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="clear-on-blur"
        clearOnBlur
        renderInput={(params) => (
          <TextField {...params} label="clearOnBlur" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="select-on-focus"
        selectOnFocus
        renderInput={(params) => (
          <TextField {...params} label="selectOnFocus" variant="standard" />
        )}
      />
      <Autocomplete
        {...flatProps}
        id="readOnly"
        readOnly
        defaultValue={flatProps.options[13]}
        renderInput={(params) => (
          <TextField {...params} label="readOnly" variant="standard" />
        )}
      />
    </Stack>
  );
}

interface FilmOptionType {
  title: string;
  year: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### 国の選択（Country select）

248の国から1つを選びます。

デモ「CountrySelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#country-select)）

![デモ「CountrySelect」の画面](/images/mui-complete-manual/components/autocomplete/CountrySelect.png =700x)

:::details CountrySelect.tsx（コード、65行）
```tsx:CountrySelect.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function CountrySelect() {
  return (
    <Autocomplete
      id="country-select-demo"
      sx={{ width: 300 }}
      options={countries}
      autoHighlight
      getOptionLabel={(option) => option.label}
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        return (
          <Box
            key={key}
            component="li"
            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
            {...optionProps}
          >
            <img
              loading="lazy"
              width="20"
              srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
              src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
              alt=""
            />
            {option.label} ({option.code}) +{option.phone}
          </Box>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Choose a country"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              autoComplete: 'new-password', // disable autocomplete and autofill
            },
          }}
        />
      )}
    />
  );
}
interface CountryType {
  code: string;
  label: string;
  phone: string;
  suggested?: boolean;
}
// From https://bitbucket.org/atlassian/atlaskit-mk-2/raw/4ad0e56649c3e6c973e226b7efaeb28cb240ccb0/packages/core/select/src/data/countries.js
const countries: readonly CountryType[] = [
  { code: 'AD', label: 'Andorra', phone: '376' },
  {
    code: 'AE',
    label: 'United Arab Emirates',
    phone: '971',
  },
  { code: 'AF', label: 'Afghanistan', phone: '93' },
  // …ほか245件は省略しています。全体は公式のソースにあります
];
```
:::

### 制御された状態（Controlled states）

このコンポーネントには、制御できる状態が2つあります。

1. 「value」の状態。`value`と`onChange`のpropsの組み合わせで制御します。この状態は、たとえば`Enter`を押したときなどに、利用者が選んだ値を表します。
2. 「input value」の状態。`inputValue`と`onInputChange`のpropsの組み合わせで制御します。この状態は、テキストボックスに表示されている値を表します。

この2つの状態は切り離されていて、別々に制御する必要があります。

:::message

- 親がpropsを使って管理するコンポーネントを「制御された」コンポーネントと言います。
- コンポーネント自身のローカルの状態で管理するコンポーネントを「非制御の」コンポーネントと言います。

制御されたコンポーネントと非制御のコンポーネントについて詳しくは、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)を参照してください。
:::

デモ「ControllableStates」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#controlled-states)）

![デモ「ControllableStates」の画面](/images/mui-complete-manual/components/autocomplete/ControllableStates.png =700x)

```tsx:ControllableStates.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const options = ['Option 1', 'Option 2'];

export default function ControllableStates() {
  const [value, setValue] = React.useState<string | null>(options[0]);
  const [inputValue, setInputValue] = React.useState('');

  return (
    <div>
      <div>{`value: ${value !== null ? `'${value}'` : 'null'}`}</div>
      <div>{`inputValue: '${inputValue}'`}</div>
      <br />
      <Autocomplete
        value={value}
        onChange={(event: any, newValue: string | null) => {
          setValue(newValue);
        }}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
        id="controllable-states-demo"
        options={options}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Controllable" />}
      />
    </div>
  );
}
```

:::message alert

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

デモ「FreeSolo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#search-input)）

![デモ「FreeSolo」の画面](/images/mui-complete-manual/components/autocomplete/FreeSolo.png =700x)

:::details FreeSolo.tsx（コード、65行）
```tsx:FreeSolo.tsx
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';

export default function FreeSolo() {
  return (
    <Stack spacing={2} sx={{ width: 300 }}>
      <Autocomplete
        id="free-solo-demo"
        freeSolo
        resetHighlightOnMouseLeave
        options={top100Films.map((option) => option.title)}
        renderInput={(params) => <TextField {...params} label="freeSolo" />}
      />
      <Autocomplete
        freeSolo
        resetHighlightOnMouseLeave
        id="free-solo-2-demo"
        disableClearable
        options={top100Films.map((option) => option.title)}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Search input"
            slotProps={{
              ...params.slotProps,
              input: {
                ...params.slotProps.input,
                type: 'search',
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="free-solo-demo3"
        freeSolo
        resetHighlightOnMouseLeave
        options={top100Films}
        renderInput={(params) => (
          <TextField {...params} label="freeSolo (handle string values)" />
        )}
        getOptionLabel={(option) =>
          typeof option === 'string' ? option : option.title
        }
        // this demo demonstrates how the value parameter can be either an object (same type as option) or a string
        // it could become a string if, for example, you press "Enter" in the input field
        isOptionEqualToValue={(option, value) => {
          if (typeof value === 'string') {
            return option.title === value;
          }
          return option.title === value.title;
        }}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

:::message alert
文字列ではない選択肢でフリーソロのモードを使うときは注意してください。型が合わなくなることがあります。

テキストボックスに入力して作った値は、選択肢の型に関係なく、いつも文字列です。
:::

### 新しい値を作る（Creatable）

このモードを[コンボボックス](#%E3%82%B3%E3%83%B3%E3%83%9C%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88combo-box%EF%BC%89)のような使い心地（select要素を強化したもの）で使うつもりなら、次の設定をお勧めします。

- `selectOnFocus`：利用者が選んだ値を消しやすくします。
- `clearOnBlur`：利用者が新しい値を入れやすくします。
- `handleHomeEndKeys`：`Home`と`End`のキーでポップアップの中のフォーカスを動かせるようにします。
- `resetHighlightOnMouseLeave`：ポインターがポップアップから出たときに、マウスで付いた強調を消します。
- 最後の選択肢。たとえば`Add "YOUR SEARCH"`。

デモ「FreeSoloCreateOption」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#creatable)）

![デモ「FreeSoloCreateOption」の画面](/images/mui-complete-manual/components/autocomplete/FreeSoloCreateOption.png =700x)

:::details FreeSoloCreateOption.tsx（コード、89行）
```tsx:FreeSoloCreateOption.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';

const filter = createFilterOptions<FilmOptionType>();

export default function FreeSoloCreateOption() {
  const [value, setValue] = React.useState<FilmOptionType | null>(null);

  return (
    <Autocomplete
      value={value}
      onChange={(event, newValue) => {
        if (typeof newValue === 'string') {
          setValue({
            title: newValue,
          });
        } else if (newValue && newValue.inputValue) {
          // Create a new value from the user input
          setValue({
            title: newValue.inputValue,
          });
        } else {
          setValue(newValue);
        }
      }}
      filterOptions={(options, params) => {
        const filtered = filter(options, params);

        const { inputValue } = params;
        // Suggest the creation of a new value
        const isExisting = options.some((option) => inputValue === option.title);
        if (inputValue !== '' && !isExisting) {
          filtered.push({
            inputValue,
            title: `Add "${inputValue}"`,
          });
        }

        return filtered;
      }}
      selectOnFocus
      clearOnBlur
      handleHomeEndKeys
      id="free-solo-with-text-demo"
      options={top100Films}
      getOptionLabel={(option) => {
        // Value selected with enter, right from the input
        if (typeof option === 'string') {
          return option;
        }
        // Add "xxx" option created dynamically
        if (option.inputValue) {
          return option.inputValue;
        }
        // Regular option
        return option.title;
      }}
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        return (
          <li key={key} {...optionProps}>
            {option.title}
          </li>
        );
      }}
      sx={{ width: 300 }}
      freeSolo
      resetHighlightOnMouseLeave
      renderInput={(params) => (
        <TextField {...params} label="Free solo with text demo" />
      )}
    />
  );
}

interface FilmOptionType {
  inputValue?: string;
  title: string;
  year?: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films: readonly FilmOptionType[] = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

利用者が新しい値を足したいときに、ダイアログを表示することもできます。

デモ「FreeSoloCreateOptionDialog」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#creatable)）

![デモ「FreeSoloCreateOptionDialog」の画面](/images/mui-complete-manual/components/autocomplete/FreeSoloCreateOptionDialog.png =700x)

:::details FreeSoloCreateOptionDialog.tsx（コード、162行）
```tsx:FreeSoloCreateOptionDialog.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';

const filter = createFilterOptions<FilmOptionType>();

export default function FreeSoloCreateOptionDialog() {
  const [value, setValue] = React.useState<FilmOptionType | null>(null);
  const [open, toggleOpen] = React.useState(false);

  const handleClose = () => {
    setDialogValue({
      title: '',
      year: '',
    });
    toggleOpen(false);
  };

  const [dialogValue, setDialogValue] = React.useState({
    title: '',
    year: '',
  });

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValue({
      title: dialogValue.title,
      year: parseInt(dialogValue.year, 10),
    });
    handleClose();
  };

  return (
    <React.Fragment>
      <Autocomplete
        value={value}
        onChange={(event, newValue) => {
          if (typeof newValue === 'string') {
            // timeout to avoid instant validation of the dialog's form.
            setTimeout(() => {
              toggleOpen(true);
              setDialogValue({
                title: newValue,
                year: '',
              });
            });
          } else if (newValue && newValue.inputValue) {
            toggleOpen(true);
            setDialogValue({
              title: newValue.inputValue,
              year: '',
            });
          } else {
            setValue(newValue);
          }
        }}
        filterOptions={(options, params) => {
          const filtered = filter(options, params);

          if (params.inputValue !== '') {
            filtered.push({
              inputValue: params.inputValue,
              title: `Add "${params.inputValue}"`,
            });
          }

          return filtered;
        }}
        id="free-solo-dialog-demo"
        options={top100Films}
        getOptionLabel={(option) => {
          // for example value selected with enter, right from the input
          if (typeof option === 'string') {
            return option;
          }
          if (option.inputValue) {
            return option.inputValue;
          }
          return option.title;
        }}
        selectOnFocus
        clearOnBlur
        handleHomeEndKeys
        renderOption={(props, option) => {
          const { key, ...optionProps } = props;
          return (
            <li key={key} {...optionProps}>
              {option.title}
            </li>
          );
        }}
        sx={{ width: 300 }}
        freeSolo
        resetHighlightOnMouseLeave
        renderInput={(params) => <TextField {...params} label="Free solo dialog" />}
      />
      <Dialog open={open} onClose={handleClose}>
        <form onSubmit={handleSubmit}>
          <DialogTitle>Add a new film</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Did you miss any film in our list? Please, add it!
            </DialogContentText>
            <TextField
              autoFocus
              margin="dense"
              id="name"
              value={dialogValue.title}
              onChange={(event) =>
                setDialogValue({
                  ...dialogValue,
                  title: event.target.value,
                })
              }
              label="title"
              type="text"
              variant="standard"
            />
            <TextField
              margin="dense"
              id="name"
              value={dialogValue.year}
              onChange={(event) =>
                setDialogValue({
                  ...dialogValue,
                  year: event.target.value,
                })
              }
              label="year"
              type="number"
              variant="standard"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit">Add</Button>
          </DialogActions>
        </form>
      </Dialog>
    </React.Fragment>
  );
}

interface FilmOptionType {
  inputValue?: string;
  title: string;
  year?: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films: readonly FilmOptionType[] = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## グループ分け（Grouped）

`groupBy` propで選択肢をグループに分けられます。そのときは、選択肢もグループ分けと同じ観点で並べておいてください。そうしないと、見出しが重複して表示されます。

デモ「Grouped」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#grouped)）

![デモ「Grouped」の画面](/images/mui-complete-manual/components/autocomplete/Grouped.png =700x)

```tsx
<Autocomplete
  options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
  groupBy={(option) => option.firstLetter}
  getOptionLabel={(option) => option.title}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="With categories" />}
/>
```

:::details Grouped.tsx（コードの全体、30行）
```tsx:Grouped.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function Grouped() {
  const options = top100Films.map((option) => {
    const firstLetter = option.title[0].toUpperCase();
    return {
      firstLetter: /[0-9]/.test(firstLetter) ? '0-9' : firstLetter,
      ...option,
    };
  });

  return (
    <Autocomplete
      options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
      groupBy={(option) => option.firstLetter}
      getOptionLabel={(option) => option.title}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="With categories" />}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

グループのレンダーのしかたを制御するには、独自の`renderGroup` propを渡します。これは、次の2つの項目を持つオブジェクトを受け取る関数です。

- `group`：グループの名前を表す文字列
- `children`：グループに属するリストの項目の集まり

次のデモでは、このpropを使って独自のマークアップを定義し、既定のグループのスタイルを上書きする方法を示します。

デモ「RenderGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#grouped)）

![デモ「RenderGroup」の画面](/images/mui-complete-manual/components/autocomplete/RenderGroup.png =700x)

```tsx
<Autocomplete
  options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
  groupBy={(option) => option.firstLetter}
  getOptionLabel={(option) => option.title}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="With categories" />}
  renderGroup={(params) => (
    <li key={params.key}>
      <GroupHeader>{params.group}</GroupHeader>
      <GroupItems>{params.children}</GroupItems>
    </li>
  )}
/>
```

:::details RenderGroup.tsx（コードの全体、52行）
```tsx:RenderGroup.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { styled, lighten, darken } from '@mui/system';

const GroupHeader = styled('div')(({ theme }) => ({
  position: 'sticky',
  top: '-8px',
  padding: '4px 10px',
  color: theme.palette.primary.main,
  backgroundColor: lighten(theme.palette.primary.light, 0.85),
  ...theme.applyStyles('dark', {
    backgroundColor: darken(theme.palette.primary.main, 0.8),
  }),
}));

const GroupItems = styled('ul')({
  padding: 0,
});

export default function RenderGroup() {
  const options = top100Films.map((option) => {
    const firstLetter = option.title[0].toUpperCase();
    return {
      firstLetter: /[0-9]/.test(firstLetter) ? '0-9' : firstLetter,
      ...option,
    };
  });

  return (
    <Autocomplete
      options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
      groupBy={(option) => option.firstLetter}
      getOptionLabel={(option) => option.title}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="With categories" />}
      renderGroup={(params) => (
        <li key={params.key}>
          <GroupHeader>{params.group}</GroupHeader>
          <GroupItems>{params.children}</GroupItems>
        </li>
      )}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## 無効な選択肢（Disabled options）

デモ「DisabledOptions」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#disabled-options)）

![デモ「DisabledOptions」の画面](/images/mui-complete-manual/components/autocomplete/DisabledOptions.png =700x)

```tsx
<Autocomplete
  options={timeSlots}
  getOptionDisabled={(option) =>
    option === timeSlots[0] || option === timeSlots[2]
  }
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Disabled options" />}
/>
```

:::details DisabledOptions.tsx（コードの全体、23行）
```tsx:DisabledOptions.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function DisabledOptions() {
  return (
    <Autocomplete
      options={timeSlots}
      getOptionDisabled={(option) =>
        option === timeSlots[0] || option === timeSlots[2]
      }
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Disabled options" />}
    />
  );
}

// One time slot every 30 minutes.
const timeSlots = Array.from(new Array(24 * 2)).map(
  (_, index) =>
    `${index < 20 ? '0' : ''}${Math.floor(index / 2)}:${
      index % 2 === 0 ? '00' : '30'
    }`,
);
```
:::

## `useAutocomplete`

高度なカスタマイズのために、描画を伴わない（ヘッドレスの）`useAutocomplete()`フックを公開しています。このフックは、JSXのレンダーに関わるpropsを除いて、Autocompleteコンポーネントとほぼ同じオプションを受け取ります。Autocompleteコンポーネントはこのフックで作られています。

```tsx
import useAutocomplete from '@mui/material/useAutocomplete';
```

- [gzipで圧縮して4.6 kB](https://bundlephobia.com/package/@mui/material)です。

デモ「UseAutocomplete」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#useautocomplete)）

![デモ「UseAutocomplete」の画面](/images/mui-complete-manual/components/autocomplete/UseAutocomplete.png =700x)

```tsx
<div {...getRootProps()}>
  <Label {...getInputLabelProps()}>useAutocomplete</Label>
  <Input {...getInputProps()} />
</div>
{groupedOptions.length > 0 ? (
  <Listbox {...getListboxProps()}>
    {groupedOptions.map((option, index) => {
      const { key, ...optionProps } = getOptionProps({ option, index });
      return (
        <li key={key} {...optionProps}>
          {option.title}
        </li>
      );
    })}
  </Listbox>
) : null}
```

:::details UseAutocomplete.tsx（コードの全体、85行）
```tsx:UseAutocomplete.tsx
import useAutocomplete from '@mui/material/useAutocomplete';
import { styled } from '@mui/system';

const Label = styled('label')({
  display: 'block',
});

const Input = styled('input')(({ theme }) => ({
  width: 200,
  backgroundColor: '#fff',
  color: '#000',
  ...theme.applyStyles('dark', {
    backgroundColor: '#000',
    color: '#fff',
  }),
}));

const Listbox = styled('ul')(({ theme }) => ({
  width: 200,
  margin: 0,
  padding: 0,
  zIndex: 1,
  position: 'absolute',
  listStyle: 'none',
  backgroundColor: '#fff',
  overflow: 'auto',
  maxHeight: 200,
  border: '1px solid rgba(0,0,0,.25)',
  '& li.Mui-focused': {
    backgroundColor: '#4a8df6',
    color: 'white',
    cursor: 'pointer',
  },
  '& li:active': {
    backgroundColor: '#2977f5',
    color: 'white',
  },
  ...theme.applyStyles('dark', {
    backgroundColor: '#000',
  }),
}));

export default function UseAutocomplete() {
  const {
    getRootProps,
    getInputLabelProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    id: 'use-autocomplete-demo',
    options: top100Films,
    getOptionLabel: (option) => option.title,
  });

  return (
    <div>
      <div {...getRootProps()}>
        <Label {...getInputLabelProps()}>useAutocomplete</Label>
        <Input {...getInputProps()} />
      </div>
      {groupedOptions.length > 0 ? (
        <Listbox {...getListboxProps()}>
          {groupedOptions.map((option, index) => {
            const { key, ...optionProps } = getOptionProps({ option, index });
            return (
              <li key={key} {...optionProps}>
                {option.title}
              </li>
            );
          })}
        </Listbox>
      ) : null}
    </div>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### カスタマイズしたフック（Customized hook）

デモ「CustomizedHook」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#customized-hook)）

![デモ「CustomizedHook」の画面](/images/mui-complete-manual/components/autocomplete/CustomizedHook.png =700x)

```tsx
<CustomAutocomplete<FilmOptionType>
  id="customized-hook-demo"
  defaultValue={[top100Films[1]]}
  options={top100Films}
  getOptionLabel={(option) => option.title}
/>
```

コードは243行あるので載せていません。[CustomizedHook.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/CustomizedHook.tsx)

フックではなく`Autocomplete`コンポーネントを使う例は、[カスタマイズ](https://mui.com/material-ui/react-autocomplete/#customization)の節を参照してください。

## 非同期のリクエスト（Asynchronous requests）

このコンポーネントは、2つの異なる非同期の使い方に対応しています。

- [開いたときに読み込む](#%E9%96%8B%E3%81%84%E3%81%9F%E3%81%A8%E3%81%8D%E3%81%AB%E8%AA%AD%E3%81%BF%E8%BE%BC%E3%82%80%EF%BC%88load-on-open%EF%BC%89)：コンポーネントが操作されるのを待ってから選択肢を読み込みます。
- [入力しながら検索する](#%E5%85%A5%E5%8A%9B%E3%81%97%E3%81%AA%E3%81%8C%E3%82%89%E6%A4%9C%E7%B4%A2%E3%81%99%E3%82%8B%EF%BC%88search-as-you-type%EF%BC%89)：キーを押すたびに新しいリクエストを出します。

### 開いたときに読み込む（Load on open）

ネットワークのリクエストが終わるまで、読み込み中の状態を表示します。

デモ「Asynchronous」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#load-on-open)）

![デモ「Asynchronous」の画面](/images/mui-complete-manual/components/autocomplete/Asynchronous.png =700x)

:::details Asynchronous.tsx（コード、78行）
```tsx:Asynchronous.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';

interface Film {
  title: string;
  year: number;
}

function sleep(duration: number): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, duration);
  });
}

export default function Asynchronous() {
  const [open, setOpen] = React.useState(false);
  const [options, setOptions] = React.useState<readonly Film[]>([]);
  const [loading, setLoading] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
    (async () => {
      setLoading(true);
      await sleep(1e3); // For demo purposes.
      setLoading(false);

      setOptions([...topFilms]);
    })();
  };

  const handleClose = () => {
    setOpen(false);
    setOptions([]);
  };

  return (
    <Autocomplete
      sx={{ width: 300 }}
      open={open}
      onOpen={handleOpen}
      onClose={handleClose}
      isOptionEqualToValue={(option, value) => option.title === value.title}
      getOptionLabel={(option) => option.title}
      options={options}
      loading={loading}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Asynchronous"
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <React.Fragment>
                  {loading ? <CircularProgress color="inherit" size={20} /> : null}
                  {params.slotProps.input.endAdornment}
                </React.Fragment>
              ),
            },
          }}
        />
      )}
    />
  );
}

// Top films as rated by IMDb users. http://www.imdb.com/chart/top
const topFilms = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

### 入力しながら検索する（Search as you type）

キーを押すたびに新しい選択肢を取得し、テキストボックスのいまの値でサーバー側で絞り込む仕組みなら、リクエストの間引き（スロットリング）を考えるとよいでしょう。

あわせて、`filterOptions` propを上書きして、`Autocomplete`コンポーネントに組み込まれた絞り込みを無効にする必要があります。

```jsx
<Autocomplete filterOptions={(x) => x} />
```

### Google Mapsの場所（Google Maps place）

Google Maps Places Autocompleteのための、カスタマイズしたUIです。このデモでは、[Google Maps JavaScript](https://developers.google.com/maps/documentation/javascript/overview)と[Google Places](https://developers.google.com/maps/documentation/places/web-service/overview)のAPIを読み込む必要があります。

デモ「GoogleMaps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#google-maps-place)）

![デモ「GoogleMaps」の画面](/images/mui-complete-manual/components/autocomplete/GoogleMaps.png =700x)

コードは351行あるので載せていません。[GoogleMaps.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/GoogleMaps.tsx)

このデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

:::message alert
Google Maps JavaScript APIとPlaces APIを使い始める前に、自分の[APIキー](https://developers.google.com/maps/documentation/javascript/get-api-key)を取得する必要があります。

このデモでは、APIへのリクエストの割り当て量が限られています。割り当て量を超えると、「Paris」に対する応答が表示されます。
:::

### 無限の読み込み（Infinite loading）

このデモでは、`@tanstack/react-query`を使い、いまのリストの最後に達したときに新しいデータを取得して、既存の`options`に足していきます。リストは`@tanstack/react-virtual`で仮想化しています。

デモ「InfiniteLoading」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#infinite-loading)）

![デモ「InfiniteLoading」の画面](/images/mui-complete-manual/components/autocomplete/InfiniteLoading.png =700x)

```tsx
<QueryClientProvider client={queryClient}>
  <InfiniteQueryAutocomplete />
</QueryClientProvider>
```

コードは356行あるので載せていません。[InfiniteLoading.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/InfiniteLoading.tsx)
