---
title: "部品：Autocomplete（3/3）APIリファレンス"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete API](https://mui.com/material-ui/api/autocomplete/)
:::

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
