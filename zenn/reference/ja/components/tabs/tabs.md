---
title: "Tabs（タブ）"
original: "Tabs"
---

# タブ（Tabs）

<p class="description">タブを使うと、いくつかの表示を見て回ったり切り替えたりしやすくなります。</p>

タブは、互いに関係があり、階層が同じ内容のまとまりを整理し、その間を行き来できるようにします。

:::annot
このページの要点
- タブは`Tabs`と`Tab`で作り、`@mui/lab`の`TabContext`・`TabList`・`TabPanel`を使うとアクセシビリティの属性が自動で付きます
- 幅の使い方は`variant`（`fullWidth`、`scrollable`）と`centered`で決め、スクロールボタンは`scrollButtons`で制御します
- 縦のタブは`orientation="vertical"`、アイコンの位置は`iconPosition`で決めます
- キーボードの操作は既定で手動の選択で、`selectionFollowsFocus`でフォーカスに選択が付いてくる動きにできます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

タブは、関連するコンポーネントの集まりで作られています。

- `<Tab />` - タブの要素。タブをクリックすると、対応するパネルが表示されます。
- `<Tabs />` - タブを入れるコンテナー。タブの間のフォーカスとキーボードのナビゲーションを受け持ちます。

{{"demo": "BasicTabs.js"}}

## 基本（Basics）

```jsx
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
```

## 実験的なAPI（Experimental API）

`@mui/lab`は、[WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)に沿ったアクセシブルなタブを実装するために、propsを注入する補助のコンポーネントを提供しています。

- `<TabList />` - タブを入れるコンテナー。タブの間のフォーカスとキーボードのナビゲーションを受け持ちます。
- `<TabPanel />` - タブに対応する内容を入れるカード。
- `<TabContext />` - Tab ListとTab Panelのコンポーネントを包む、最上位のコンポーネント。

{{"demo": "LabTabs.js"}}

## パネルを常にマウントしておく（Keep panels always mounted）

パネルをマウントしたままにすると、状態が保たれ、2回目以降のタブの切り替えが速くなります。ただし、最初の読み込みですべてのパネルがレンダーされ、メモリーを使い、隠れている間もエフェクトが動き続けることがあります。状態を持つパネルや、よく開くパネルに絞って使ってください。

### labのAPIで（With lab API）

`@mui/lab`のAPIを使うときは、各`TabPanel`に`keepMounted`を渡します。

{{"demo": "KeepMountedLabTabs.js"}}

### 標準のAPIで（With standard API）

標準のAPIでは、パネルの子要素を条件なしでレンダーし、表示するかどうかはhidden属性で制御します。

{{"demo": "KeepMountedStandardTabs.js"}}

## ラベルの折り返し（Wrapped labels）

長いラベルは、タブの中で自動で折り返されます。ラベルがタブに対して長すぎると、はみ出して文字が見えなくなります。

{{"demo": "TabsWrappedLabel.js"}}

## 色つきのタブ（Colored tab）

{{"demo": "ColorTabs.js"}}

## 無効なタブ（Disabled tab）

`disabled`のpropを設定すると、タブを無効にできます。

{{"demo": "DisabledTabs.js"}}

## 固定のタブ（Fixed tabs）

固定のタブは、タブの数が限られていて、位置が変わらないことで利用者が手の動きで覚えやすくなる場合に使います。

### 全幅（Full width）

小さな表示領域では、`variant="fullWidth"`のpropを使います。

{{"demo": "FullWidthTabs.js", "bg": true}}

### 中央揃え（Centered）

大きな表示領域では、`centered`のpropを使います。

{{"demo": "CenteredTabs.js", "bg": true}}

## スクロールできるタブ（Scrollable tabs）

### 自動のスクロールボタン（Automatic scroll buttons）

`variant="scrollable"`と`scrollButtons="auto"`のpropsを使うと、デスクトップでは左右のスクロールボタンを表示し、モバイルでは隠します。

{{"demo": "ScrollableTabsButtonAuto.js", "bg": true}}

### スクロールボタンを常に出す（Forced scroll buttons）

`scrollButtons={true}`と`allowScrollButtonsMobile`のpropを使うと、どの表示領域でも左右のスクロールボタンを表示します。

{{"demo": "ScrollableTabsButtonForce.js", "bg": true}}

ボタンが常に見えるようにしたい場合は、不透明度をカスタマイズしてください。

```css
.MuiTabs-scrollButtons.Mui-disabled {
  opacity: 0.3;
}
```

{{"demo": "ScrollableTabsButtonVisible.js", "bg": true}}

### スクロールボタンを出さない（Prevent scroll buttons）

`scrollButtons={false}`にすると、左右のスクロールボタンは表示されません。スクロールはすべて、ユーザーエージェントのスクロールの仕組み（たとえば左右のスワイプや、Shiftを押しながらのマウスホイールなど）で行います。

{{"demo": "ScrollableTabsButtonPrevent.js", "bg": true}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedTabs.js"}}

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/tabs)を見られます。

## 縦のタブ（Vertical tabs）

既定の横のタブではなく縦のタブにするには、`orientation="vertical"`を使います。

{{"demo": "VerticalTabs.js", "bg": true}}

`visibleScrollbar`で、スクロールバーを表示できる点も覚えておいてください。

## ナビゲーションのタブ（Nav tabs）

既定では、タブは`button`の要素を使いますが、独自のタグやコンポーネントを渡せます。タブによるナビゲーションを実装する例を示します。

{{"demo": "NavTabs.js"}}

### 外部のルーティングライブラリ（Third-party routing library）

よくある用途の1つは、サーバーへのHTTPの往復をせずに、クライアントだけでナビゲーションを行うことです。`Tab`コンポーネントは、この用途のために`component`のpropを用意しています。[より詳しいガイド](/material-ui/integrations/routing/#tabs)を参照してください。

## アイコンのタブ（Icon tabs）

タブのラベルは、すべてアイコンにするか、すべて文字にします。

{{"demo": "IconTabs.js"}}

{{"demo": "IconLabelTabs.js"}}

## アイコンの位置（Icon position）

既定では、アイコンはタブの`top`に置かれます。ほかに対応している位置は、`start`、`end`、`bottom`です。

{{"demo": "IconPositionTabs.js"}}

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/）

支援技術に必要な情報を渡すには、次の手順が要ります。

1. `Tabs`に、`aria-label`か`aria-labelledby`でラベルを付けます。
2. 各`Tab`は、正しい`id`、`aria-controls`、`aria-labelledby`を設定して、対応する`[role="tabpanel"]`と結び付ける必要があります。
3. タブパネルにフォーカスできる内容が無い場合や、意味のある内容を持つ最初の要素がフォーカスできない場合は、パネルに`tabIndex={0}`を設定します。

いまの実装の例は、このページのデモにあります。`@mui/lab`には、追加の作業が要らない[実験的なAPI](#experimental-api)も公開しています。

### キーボードのナビゲーション（Keyboard navigation）

このコンポーネントは、「手動での選択」の動きでキーボードのナビゲーションを実装しています。「選択がフォーカスに自動で付いてくる」動きに切り替えたい場合は、`Tabs`コンポーネントに`selectionFollowsFocus`を渡します。WAI-ARIA Authoring Practicesには、[選択をフォーカスに自動で付いてこさせるかどうかの決め方](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#x6-4-deciding-when-to-make-selection-automatically-follow-focus)についての詳しいガイドがあります。

#### デモ（Demo）

次の2つのデモは、キーボードのナビゲーションの動きだけが違います。タブにフォーカスを置き、矢印キー（たとえば<kbd class="key">Arrow Left</kbd>）で移動すると、違いが分かります。

```jsx
/* Tabs where selection follows focus */
<Tabs selectionFollowsFocus />
```

{{"demo": "AccessibleTabs1.js", "defaultCodeOpen": false}}

```jsx
/* Tabs where each tab needs to be selected manually */
<Tabs />
```

{{"demo": "AccessibleTabs2.js", "defaultCodeOpen": false}}
