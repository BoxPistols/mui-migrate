---
title: "部品：Autocomplete（3/3）カスタマイズ（Customization）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Autocomplete API](https://mui.com/material-ui/api/autocomplete/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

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

:::message alert
Autocompleteの中で独自の入力のコンポーネントを使うときは、その下にあるDOM要素へrefを転送してください。
:::

デモ「CustomInputAutocomplete」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#custom-input)）

![デモ「CustomInputAutocomplete」の画面](/images/mui-complete-manual/components/autocomplete/CustomInputAutocomplete.png =700x)

```tsx:CustomInputAutocomplete.tsx
import Autocomplete from '@mui/material/Autocomplete';

const options = ['Option 1', 'Option 2'];

export default function CustomInputAutocomplete() {
  return (
    <label>
      Value:{' '}
      <Autocomplete
        sx={(theme) => ({
          display: 'inline-block',
          '& input': {
            width: 200,
            bgcolor: 'background.paper',
            color: theme.palette.getContrastText(theme.palette.background.paper),
          },
        })}
        id="custom-input-demo"
        options={options}
        renderInput={(params) => (
          <div ref={params.slotProps.input.ref}>
            <input type="text" {...params.slotProps.htmlInput} />
          </div>
        )}
      />
    </label>
  );
}
```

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

アプリのすべてのAutocompleteの選択肢をまとめてカスタマイズするには、[テーマの既定のprops](https://mui.com/material-ui/customization/theme-components/#theme-default-props)を使い、`defaultProps`のキーに`renderOption`のプロパティを設定します。`renderOption`のプロパティは、4つめの引数として`ownerState`を受け取ります。ここにはpropsとコンポーネントの内部の状態が入っています。ラベルを表示するには、`ownerState`の`getOptionLabel` propを使えます。この方法なら、選択肢のスタイルを揃えたまま、Autocompleteごとに違う選択肢を使えます。

デモ「GloballyCustomizedOptions」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#globally-customized-options)）

![デモ「GloballyCustomizedOptions」の画面](/images/mui-complete-manual/components/autocomplete/GloballyCustomizedOptions.png =700x)

```tsx
<ThemeProvider theme={customTheme(outerTheme)}>
  <Stack spacing={5} sx={{ width: 300 }}>
    <MovieSelect />
    <CountrySelect />
  </Stack>
</ThemeProvider>
```

:::details GloballyCustomizedOptions.tsx（コードの全体、115行）
```tsx:GloballyCustomizedOptions.tsx
import Autocomplete, { autocompleteClasses } from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import type { Theme } from '@mui/material/styles';
import { createTheme, useTheme, ThemeProvider } from '@mui/material/styles';

// Theme.ts
const customTheme = (outerTheme: Theme) =>
  createTheme({
    cssVariables: {
      colorSchemeSelector: 'class',
    },
    palette: {
      mode: outerTheme.palette.mode,
    },
    components: {
      MuiAutocomplete: {
        defaultProps: {
          renderOption: (props, option, state, ownerState) => {
            const { key, ...optionProps } = props;
            return (
              <Box
                key={key}
                sx={{
                  borderRadius: '8px',
                  margin: '5px',
                  [`&.${autocompleteClasses.option}`]: {
                    padding: '8px',
                  },
                }}
                component="li"
                {...optionProps}
              >
                {ownerState.getOptionLabel(option)}
              </Box>
            );
          },
        },
      },
    },
  });

export default function GloballyCustomizedOptions() {
  // useTheme is used to determine the dark or light mode of the docs to maintain the Autocomplete component default styles.
  const outerTheme = useTheme();

  return (
    <ThemeProvider theme={customTheme(outerTheme)}>
      <Stack spacing={5} sx={{ width: 300 }}>
        <MovieSelect />
        <CountrySelect />
      </Stack>
    </ThemeProvider>
  );
}

function MovieSelect() {
  return (
    <Autocomplete
      options={top100Films}
      getOptionLabel={(option: FilmOptionType) => `${option.title} (${option.year})`}
      id="movie-customized-option-demo"
      disableCloseOnSelect
      renderInput={(params) => (
        <TextField {...params} label="Choose a movie" variant="standard" />
      )}
    />
  );
}

function CountrySelect() {
  return (
    <Autocomplete
      options={countries}
      disableCloseOnSelect
      getOptionLabel={(option: CountryType) =>
        `${option.label} (${option.code}) +${option.phone}`
      }
      renderInput={(params) => <TextField {...params} label="Choose a country" />}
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

### GitHubのピッカー（GitHub's picker）

このデモは、GitHubのラベルのピッカーを再現しています。

デモ「GitHubLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#githubs-picker)）

![デモ「GitHubLabel」の画面](/images/mui-complete-manual/components/autocomplete/GitHubLabel.png =700x)

コードは321行あるので載せていません。[GitHubLabel.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/GitHubLabel.tsx)

コンポーネントではなく`useAutocomplete`フックを使うカスタマイズの例は、[カスタマイズしたフック](https://mui.com/material-ui/react-autocomplete/#customized-hook)の節を参照してください。

### ヒント（Hint）

次のデモでは、Autocompleteにヒントの機能を足す方法を示します。

デモ「AutocompleteHint」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#hint)）

![デモ「AutocompleteHint」の画面](/images/mui-complete-manual/components/autocomplete/AutocompleteHint.png =700x)

:::details AutocompleteHint.tsx（コード、78行）
```tsx:AutocompleteHint.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function AutocompleteHint() {
  const hint = React.useRef('');
  const [inputValue, setInputValue] = React.useState('');
  return (
    <Autocomplete
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          if (hint.current) {
            setInputValue(hint.current);
            event.preventDefault();
          }
        }
      }}
      onClose={() => {
        hint.current = '';
      }}
      onChange={(event, newValue) => {
        setInputValue(newValue && newValue.label ? newValue.label : '');
      }}
      disablePortal
      resetHighlightOnMouseLeave
      inputValue={inputValue}
      id="combo-box-hint-demo"
      options={top100Films}
      sx={{ width: 300 }}
      renderInput={(params) => {
        return (
          <Box sx={{ position: 'relative' }}>
            <Typography
              sx={{
                position: 'absolute',
                opacity: 0.5,
                left: 14,
                top: 16,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                width: 'calc(100% - 75px)', // Adjust based on padding of TextField
              }}
            >
              {hint.current}
            </Typography>
            <TextField
              {...params}
              onChange={(event) => {
                const newValue = event.target.value;
                setInputValue(newValue);
                const matchingOption = top100Films.find((option) =>
                  option.label.startsWith(newValue),
                );

                if (newValue && matchingOption) {
                  hint.current = matchingOption.label;
                } else {
                  hint.current = '';
                }
              }}
              label="Movie"
            />
          </Box>
        );
      }}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { label: 'The Shawshank Redemption', year: 1994 },
  { label: 'The Godfather', year: 1972 },
  { label: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## 強調表示（Highlights）

次のデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

デモ「Highlights」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#highlights)）

![デモ「Highlights」の画面](/images/mui-complete-manual/components/autocomplete/Highlights.png =700x)

```tsx:Highlights.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

export default function Highlights() {
  return (
    <Autocomplete
      sx={{ width: 300 }}
      options={top100Films}
      getOptionLabel={(option) => option.title}
      renderInput={(params) => (
        <TextField {...params} label="Highlights" margin="normal" />
      )}
      renderOption={(props, option, { inputValue }) => {
        const { key, ...optionProps } = props;
        const matches = match(option.title, inputValue, { insideWords: true });
        const parts = parse(option.title, matches);

        return (
          <li key={key} {...optionProps}>
            <div>
              {parts.map((part, index) => (
                <span
                  key={index}
                  style={{
                    fontWeight: part.highlight ? 700 : 400,
                  }}
                >
                  {part.text}
                </span>
              ))}
            </div>
          </li>
        );
      }}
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

:::message
【この本の注釈】補足：`config.trim`を`true`にすると、v9.6.0の実装では入力した文字の前後の空白を取り除いてから照らし合わせます。原文の「末尾の空白」だけではありません（根拠：MUI v9.6.0のuseAutocompleteの実装）。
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

デモ「Filter」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#createfilteroptions-config-filteroptions)）

![デモ「Filter」の画面](/images/mui-complete-manual/components/autocomplete/Filter.png =700x)

```tsx
<Autocomplete
  options={top100Films}
  getOptionLabel={(option) => option.title}
  filterOptions={filterOptions}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Custom filter" />}
/>
```

:::details Filter.tsx（コードの全体、32行）
```tsx:Filter.tsx
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';

const filterOptions = createFilterOptions({
  matchFrom: 'start',
  stringify: (option: FilmOptionType) => option.title,
});

export default function Filter() {
  return (
    <Autocomplete
      options={top100Films}
      getOptionLabel={(option) => option.title}
      filterOptions={filterOptions}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Custom filter" />}
    />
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

### 高度な絞り込み（Advanced）

あいまい一致のような、より豊かな絞り込みの仕組みが必要なら、[match-sorter](https://github.com/kentcdodds/match-sorter)を検討することをお勧めします。たとえば次のとおりです。

```jsx
import { matchSorter } from 'match-sorter';

const filterOptions = (options, { inputValue }) => matchSorter(options, inputValue);

<Autocomplete filterOptions={filterOptions} />;
```

## 仮想化（Virtualization）

ランダムに作った10,000個の選択肢の中から検索します。リストは[react-window](https://github.com/bvaughn/react-window)で仮想化しています。

デモ「Virtualize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#virtualization)）

![デモ「Virtualize」の画面](/images/mui-complete-manual/components/autocomplete/Virtualize.png =700x)

コードは216行あるので載せていません。[Virtualize.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/Virtualize.tsx)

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

:::message
【この本の注釈】補足：`ListboxComponent` propはv9で取り除かれ、`slots.listbox`に置き換わりました。元のリストボックスのスタイルを残したまま部品だけを替えるときは、このページのVirtualizeのデモのように`slotProps.listbox.component`を使います（根拠：公式のUpgrade to v9のページと、Migrating from deprecated APIsのページ）。
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/combobox/）

テキストボックスにはラベルを付けることをお勧めします。このコンポーネントは、WAI-ARIAのオーサリングプラクティスを実装しています。

# APIリファレンス

## Autocomplete API

ReactのAutocompleteコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

### インポート（Import）
```jsx
import Autocomplete from '@mui/material/Autocomplete';
// or
import { Autocomplete } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| options\* | array | \- | Autocompleteに表示する選択肢のリストです。 |
| renderInput\* | func | \- | inputをレンダーします。注：renderInput propは、TextFieldコンポーネントか、InputProps.refを正しく受け渡してinputPropsを展開する互換の独自コンポーネントを返す必要があります。これにより、Autocompleteの内部の処理（フォーカスの管理やキーボード操作など）と正しく連携します。DatePickerやSelectのようなコンポーネントを直接使うのは避けてください。必要なpropsを受け渡さない場合があり、実行時のエラーや予期しない動作につながります。シグネチャ:function(params: object) => ReactNode |
| autoComplete | bool | false | trueの場合、選ばれた候補のうち利用者がまだ入力していない部分（補完文字列）を、テキストボックスの入力カーソルの後ろにそのまま表示します。この補完文字列は見た目で強調され、選択された状態になります。 |
| autoHighlight | bool | false | trueの場合、最初の選択肢を自動で強調表示します。 |
| autoSelect | bool | false | trueの場合、次のいずれかの条件で、inputのフォーカスが外れたときに値を更新します。\- キーボード操作またはautoHighlightで強調表示された選択肢を選びます。ホバーとタッチによる強調表示は無視されます。- それ以外で、freeSoloモードの場合は、入力した文字が値になります。 |
| blurOnSelect | 'mouse'\| 'touch'\| bool | false | 選択肢が選ばれたときにinputのフォーカスを外すかどうかを決めます。false：inputのフォーカスを外しません。true：常にinputのフォーカスを外します。touch：タッチのイベントのあとにinputのフォーカスを外します。mouse：マウスのイベントのあとにinputのフォーカスを外します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| clearIcon | node | <ClearIcon fontSize="small" /> | 既定の消去アイコンの代わりに表示するアイコンです。 |
| clearOnBlur | bool | !props.freeSolo | trueの場合、値が選ばれていなければ、フォーカスが外れたときにinputの文字を消去します。利用者が新しい値を入力しやすくしたい場合はtrueにします。利用者が検索を続けやすくしたい場合はfalseにします。 |
| clearOnEscape | bool | false | trueの場合、ポップアップが閉じているときに利用者がEscapeキーを押すと、すべての値を消去します。 |
| clearText | string | 'Clear' | 「消去」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| closeText | string | 'Close' | 「ポップアップを閉じる」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| defaultValue | any | props.multiple ? \[\] : null | 既定値です。コンポーネントが制御されていないときに使います。 |
| disableClearable | bool | false | trueの場合、inputを消去できません。 |
| disableCloseOnSelect | bool | false | trueの場合、値が選ばれてもポップアップを閉じません。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disabledItemsFocusable | bool | false | trueの場合、無効になっている項目にもフォーカスできるようにします。 |
| disableListWrap | bool | false | trueの場合、ポップアップの中のリストボックスでフォーカスが端から反対の端へ回りません。 |
| disablePortal | bool | false | trueの場合、Popperの内容を親のコンポーネントのDOMの階層の下に置きます。 |
| filterOptions | func | createFilterOptions() | 検索のときにレンダーする、絞り込んだ選択肢を決める関数です。シグネチャ:function(options: Array<Value>, state: object) => Array<Value>。options：レンダーする選択肢です。state：コンポーネントの状態です。 |
| filterSelectedOptions | bool | false | trueの場合、選ばれた選択肢をリストボックスから隠します。 |
| forcePopupIcon | 'auto'\| bool | 'auto' | ポップアップのアイコンを必ず表示します。 |
| freeSolo | bool | false | trueの場合、Autocompleteはfree solo（自由入力）になります。つまり、利用者の入力は用意された選択肢に縛られません。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。Autocompleteはundefinedとfalseを区別します。undefinedの場合、内側のinputはコンテナの幅いっぱいに広がります。falseの場合、内側のinputは本来の幅に制限されます。 |
| getLimitTagsText | func | (more) => \`+${more}\` | タグが省略されたとき（limitTags）に表示するラベルです。シグネチャ:function(more: number) => ReactNode。more：省略されたタグの数です。 |
| getOptionDisabled | func | \- | 指定した選択肢を無効の状態にするかどうかを決めるのに使います。シグネチャ:function(option: Value) => boolean。option: Value：判定する選択肢です。 |
| getOptionKey | func | \- | 指定した選択肢のキーを決めるのに使います。選択肢のラベルが一意でない場合に役立ちます（既定ではラベルをキーに使うためです）。シグネチャ:function(option: Value) => string \| number。option：キーを求める選択肢です。 |
| getOptionLabel | func | (option) => option.label ?? option | 指定した選択肢の文字列の値を決めるのに使います。inputへの入力に使われます（renderOptionを指定していない場合は、リストボックスの選択肢にも使われます）。free soloモードで使う場合は、選択肢の型と文字列の両方を受け付ける必要があります。シグネチャ:function(option: Value \| string) => string |
| getOptionValue | func | \- | 指定した選択肢について、選ばれた値を決めるのに使います。指定すると、value、defaultValue、onChangeの値は、選択肢の型ではなく戻り値の型になります。戻り値は、一意でnullでないプリミティブである必要があります。freeSoloを有効にしている場合、文字列はfree soloの値のために予約されているので、文字列を返してはいけません。シグネチャ:function(option: Value) => MappedValue。option：値を求める選択肢です。 |
| groupBy | func | \- | 指定すると、返した文字列ごとに選択肢をグループにまとめます。renderGroupを指定していない場合、groupByの値はグループの見出しの文字にも使われます。シグネチャ:function(option: Value) => string。option：Autocompleteの選択肢です。 |
| handleHomeEndKeys | bool | !props.freeSolo | trueの場合、ポップアップが開いているときに、コンポーネントが"Home"キーと"End"キーを処理します。それぞれ最初の選択肢と最後の選択肢にフォーカスを移します。 |
| id | string | \- | このpropは、アクセシビリティの処理の実装に使います。idを指定しない場合は、ランダムに作ったidを使います。 |
| includeInputInList | bool | false | trueの場合、強調表示をinputへ移せます。 |
| inputValue | string | \- | inputの値です。 |
| isOptionEqualToValue | func | \- | 選択肢が、指定した値を表しているかどうかを判定するために使います。既定では選択肢との厳密な等価で比べ、getOptionValueを指定している場合は、getOptionValueが返した値と比べます。⚠️ 引数は両方とも扱う必要があります。1つの選択肢は1つの値にしか一致できません。シグネチャ:function(option: Value, value: Value \| MappedValue \| string) => boolean。option：判定する選択肢です。value：比べる対象の選ばれた値です。getOptionValueを指定している場合は、getOptionValueが返した値（またはfree soloの文字列）です。 |
| limitTags | integer | \-1 | フォーカスが無いときに表示するタグの最大の数です。\-1にすると上限が無くなります。 |
| loading | bool | false | trueの場合、コンポーネントは読み込み中の状態になります。候補の代わりにloadingTextを表示します（表示する候補が無い場合、たとえばoptionsが空の場合だけです）。 |
| loadingText | node | 'Loading…' | 読み込み中の状態で表示する文字です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| multiple | bool | false | trueの場合、valueは配列でなければならず、メニューで複数の項目を選べるようになります。 |
| noOptionsText | node | 'No options' | 選択肢が無いときに表示する文字です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: Value \| MappedValue \| Array<Value \| MappedValue>, reason: string, details?: string) => void。event：コールバックのイベントの発生元です。value：コンポーネントで新しく選ばれた値です。getOptionValueを指定している場合は、getOptionValueが返した値です。reason："createOption"、"selectOption"、"removeOption"、"blur"、"clear"のいずれかです。 |
| onClose | func | \- | ポップアップが閉じるよう求めたときに呼ばれるコールバックです。制御されたモードで使います（openを参照）。シグネチャ:function(event: React.SyntheticEvent, reason: string) => void。event：コールバックのイベントの発生元です。reason："toggleInput"、"escape"、"selectOption"、"removeOption"、"createOption"、"blur"のいずれかです。 |
| onHighlightChange | func | \- | 強調表示される選択肢が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, option: Value, reason: string) => void。event：コールバックのイベントの発生元です。option：強調表示された選択肢です。reason："keyboard"、"mouse"、"touch"のいずれかです。 |
| onInputChange | func | \- | 入力の値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent \| null, value: string, reason: string) => void。event：コールバックのイベントの発生元です。プログラムから入力の値をリセットしたときはnullです。value：テキスト入力の新しい値です。reason："input"（利用者の入力）、"reset"（プログラムによる変更）、"clear"、"blur"、"selectOption"、"removeOption"、"createOption"のいずれかです。 |
| onKeyDown | func | \- | キーが押されたときに呼ばれるコールバックです。event.defaultMuiPreventedをtrueにすると、コンポーネントの既定のキーボード操作の処理を飛ばせます。シグネチャ:function(event: React.KeyboardEvent) => void。event：コールバックのイベントの発生元です。 |
| onOpen | func | \- | ポップアップが開くよう求めたときに呼ばれるコールバックです。制御されたモードで使います（openを参照）。シグネチャ:function(event: React.SyntheticEvent) => void。event：コールバックのイベントの発生元です。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| openOnFocus | bool | false | trueの場合、inputにフォーカスしたときにポップアップを開きます。 |
| openText | string | 'Open' | 「ポップアップを開く」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| popupIcon | node | <ArrowDropDownIcon /> | 既定のポップアップのアイコンの代わりに表示するアイコンです。 |
| readOnly | bool | false | trueの場合、コンポーネントは読み取り専用になります。multipleのタグにも対応しており、その場合はタグを削除できません。 |
| renderGroup | func | \- | グループをレンダーします。シグネチャ:function(params: AutocompleteRenderGroupParams) => ReactNode。params：レンダーするグループです。 |
| renderOption | func | \- | 選択肢をレンダーします。既定ではgetOptionLabelを使います。シグネチャ:function(props: object, option: Value, state: object, ownerState: object) => ReactNode。props：li要素に当てるpropsです。option：レンダーする選択肢です。state：各選択肢の状態です。ownerState：Autocompleteコンポーネントの状態です。 |
| renderValue | func | \- | 単一選択と複数選択のどちらでも、選ばれた値をinputの中にリッチな内容としてレンダーします。シグネチャ:function(value: AutocompleteRenderValue<Value \| MappedValue, Multiple, FreeSolo>, getItemProps: function, ownerState: object) => ReactNode。value：コンポーネントに渡された値です。getOptionValueを指定している場合は、対応付けた後の値が入ります。getItemProps：値の項目のpropsです。ownerState：Autocompleteコンポーネントの状態です。 |
| resetHighlightOnMouseLeave | bool | false | trueの場合、マウスの移動で強調表示された選択肢を、マウスがリストボックスから離れたときに解除します。この動作は次のメジャーバージョンで既定で有効になります。 |
| selectOnFocus | bool | !props.freeSolo | trueの場合、フォーカスしたときにinputの文字を選択します。利用者が選んだ値を消しやすくなります。 |
| size | 'small'\| 'medium'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { chip?: func\| object, clearIndicator?: func\| object, listbox?: func\| object, status?: func\| object, paper?: func\| object, popper?: func\| object, popupIndicator?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { chip?: elementType, clearIndicator?: elementType, listbox?: elementType, paper?: elementType, popper?: elementType, popupIndicator?: elementType, root?: elementType, status?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | Autocompleteの値です。getOptionValueが無い場合、選択されるには、値が選択肢と参照として等しい必要があります。getOptionValueを指定している場合は、代わりにその戻り値を使います。等しさの判定はisOptionEqualToValue propでカスタマイズできます。 |

このコンポーネントはrefを保持できません。

#### テーマの既定のprops（Theme default props）
`MuiAutocomplete`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAutocomplete-root | 'div' | ルートをレンダーするコンポーネントです。 |
| chip |  | Chip | multipleがtrueのときに、選択された値を描画するのに使うコンポーネントです。 |
| clearIndicator | .MuiAutocomplete-clearIndicator | IconButton | クリアのインジケーターの要素を描画するのに使うコンポーネントです。 |
| popupIndicator | .MuiAutocomplete-popupIndicator | IconButton | ポップアップのインジケーターの要素を描画するのに使うコンポーネントです。 |
| listbox | .MuiAutocomplete-listbox | 'ul' | リストボックスを描画するのに使うコンポーネントです。 |
| status | .MuiAutocomplete-status | 'div' | 状態のメッセージのコンテナーを描画するのに使うコンポーネントです。 |
| paper | .MuiAutocomplete-paper | Paper | ポップアップの本体を描画するのに使うコンポーネントです。 |
| popper | .MuiAutocomplete-popper | Popper | ポップアップの位置を決めるのに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-expanded |  | リストボックスが表示されているときに、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | フォーカスされているときに、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされた場合に、選択肢の要素に適用されるスタイルです。 |
| .MuiAutocomplete-endAdornment | endAdornment | endAdornment要素に適用されるスタイルです。 |
| .MuiAutocomplete-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAutocomplete-groupLabel | groupLabel | グループのラベルの要素に適用されるスタイルです。 |
| .MuiAutocomplete-groupUl | groupUl | グループのul要素に適用されるスタイルです。 |
| .MuiAutocomplete-hasClearIcon | hasClearIcon | クリアのアイコンを描画するときに適用されるスタイルです。 |
| .MuiAutocomplete-hasPopupIcon | hasPopupIcon | ポップアップのアイコンを描画するときに適用されるスタイルです。 |
| .MuiAutocomplete-input | input | input要素に適用されるスタイルです。 |
| .MuiAutocomplete-inputFocused | inputFocused | 入力欄にフォーカスがある場合に、input要素に適用されるスタイルです。 |
| .MuiAutocomplete-inputRoot | inputRoot | Input要素に適用されるスタイルです。 |
| .MuiAutocomplete-loading | loading | 読み込み中の表示のラッパーに適用されるスタイルです。 |
| .MuiAutocomplete-noOptions | noOptions | 選択肢が無いときの表示のラッパーに適用されるスタイルです。 |
| .MuiAutocomplete-option | option | 選択肢の要素に適用されるスタイルです。 |
| .MuiAutocomplete-popperDisablePortal | popperDisablePortal | disablePortal={true}の場合に、popper要素に適用されるスタイルです。 |
| .MuiAutocomplete-popupIndicatorOpen | popupIndicatorOpen | ポップアップが開いている場合に、ポップアップのインジケーターに適用されるスタイルです。 |
| .MuiAutocomplete-tag | tag | タグの要素（たとえばチップ）に適用されるスタイルです。 |
| .MuiAutocomplete-tagSizeMedium | tagSizeMedium | size="medium"の場合に、タグの要素（たとえばチップ）に適用されるスタイルです。 |
| .MuiAutocomplete-tagSizeSmall | tagSizeSmall | size="small"の場合に、タグの要素（たとえばチップ）に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Autocomplete/Autocomplete.js)を見ることを検討してください。
