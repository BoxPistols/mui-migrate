---
title: "部品：Menu・Menubar（2/2）チェックボックスの項目（Checkbox items）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Menubar](https://mui.com/material-ui/react-menubar/)
- [Menu API](https://mui.com/material-ui/api/menu/)
- [MenuItem API](https://mui.com/material-ui/api/menu-item/)
- [MenuList API](https://mui.com/material-ui/api/menu-list/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## チェックボックスの項目（Checkbox items）

それぞれを別々に有効や無効にできる、切り替えの選択肢に使います。

デモ「CheckboxItemsMenubar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menubar/#checkbox-items)）

![デモ「CheckboxItemsMenubar」の画面](/images/mui-complete-manual/components/menubar/CheckboxItemsMenubar.png =700x)

:::details CheckboxItemsMenubar.tsx（コード、82行）
```tsx:CheckboxItemsMenubar.tsx
import * as React from 'react';
import {
  Menubar,
  MenuRoot,
  MenuTrigger,
  MenuPortal,
  MenuPositioner,
  MenuPopup,
  MenuItem,
  MenuCheckboxItem,
  MenuSeparator,
} from './components/Menubar';

export default function CheckboxItemsMenubar() {
  const [showSidebar, setShowSidebar] = React.useState(true);
  const [showToolbar, setShowToolbar] = React.useState(true);
  const [showStatusBar, setShowStatusBar] = React.useState(false);
  const [googleTasks, setGoogleTasks] = React.useState(true);
  const [mail, setMail] = React.useState(false);
  const [messages, setMessages] = React.useState(false);

  return (
    <Menubar>
      <MenuRoot>
        <MenuTrigger>View</MenuTrigger>
        <MenuPortal>
          <MenuPositioner sideOffset={4} alignOffset={-2}>
            <MenuPopup>
              <MenuCheckboxItem
                checked={showSidebar}
                onCheckedChange={setShowSidebar}
              >
                Show Sidebar
              </MenuCheckboxItem>
              <MenuCheckboxItem
                checked={showToolbar}
                onCheckedChange={setShowToolbar}
              >
                Show Toolbar
              </MenuCheckboxItem>
              <MenuCheckboxItem
                checked={showStatusBar}
                onCheckedChange={setShowStatusBar}
              >
                Show Status Bar
              </MenuCheckboxItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </MenuRoot>

      <MenuRoot>
        <MenuTrigger>Window</MenuTrigger>
        <MenuPortal>
          <MenuPositioner sideOffset={4} alignOffset={-2}>
            <MenuPopup>
              <MenuItem hint="⌘M">Minimize</MenuItem>
              <MenuItem>Zoom</MenuItem>
              <MenuItem hint="⌃⌥F">Fill</MenuItem>
              <MenuItem hint="⌃⌥C">Center</MenuItem>
              <MenuSeparator />
              <MenuItem>Bring All to Front</MenuItem>
              <MenuSeparator />
              <MenuCheckboxItem
                checked={googleTasks}
                onCheckedChange={setGoogleTasks}
              >
                Google Tasks - Tasks
              </MenuCheckboxItem>
              <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                Mail
              </MenuCheckboxItem>
              <MenuCheckboxItem checked={messages} onCheckedChange={setMessages}>
                Messages
              </MenuCheckboxItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </MenuRoot>
    </Menubar>
  );
}
```
:::

## ラジオグループの項目（Radio group items）

一度に1つしか選べない、互いに排他的な選択肢に使います。

デモ「RadioGroupItemsMenubar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menubar/#radio-group-items)）

![デモ「RadioGroupItemsMenubar」の画面](/images/mui-complete-manual/components/menubar/RadioGroupItemsMenubar.png =700x)

:::details RadioGroupItemsMenubar.tsx（コード、52行）
```tsx:RadioGroupItemsMenubar.tsx
import * as React from 'react';
import {
  Menubar,
  MenuRoot,
  MenuTrigger,
  MenuPortal,
  MenuPositioner,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
} from './components/Menubar';

export default function RadioGroupItemsMenubar() {
  const [theme, setTheme] = React.useState('system');
  const [density, setDensity] = React.useState('compact');

  return (
    <Menubar>
      <MenuRoot>
        <MenuTrigger>Appearance</MenuTrigger>
        <MenuPortal>
          <MenuPositioner sideOffset={4} alignOffset={-2}>
            <MenuPopup>
              <MenuSubmenuRoot>
                <MenuSubmenuTrigger>Theme</MenuSubmenuTrigger>
                <MenuPortal>
                  <MenuPositioner alignOffset={-4}>
                    <MenuPopup>
                      <MenuRadioGroup value={theme} onValueChange={setTheme}>
                        <MenuRadioItem value="light">Light</MenuRadioItem>
                        <MenuRadioItem value="dark">Dark</MenuRadioItem>
                        <MenuRadioItem value="system">System</MenuRadioItem>
                      </MenuRadioGroup>
                    </MenuPopup>
                  </MenuPositioner>
                </MenuPortal>
              </MenuSubmenuRoot>
              <MenuSeparator />
              <MenuRadioGroup value={density} onValueChange={setDensity}>
                <MenuRadioItem value="compact">Compact</MenuRadioItem>
                <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
              </MenuRadioGroup>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </MenuRoot>
    </Menubar>
  );
}
```
:::

## アイコンのあるメニューの項目（Icon menu items）

`icon` propを使ってメニューの項目にアイコンを付けると、見てすぐに見分けられるようになります。

デモ「IconItemsMenubar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menubar/#icon-menu-items)）

![デモ「IconItemsMenubar」の画面](/images/mui-complete-manual/components/menubar/IconItemsMenubar.png =700x)

```tsx:IconItemsMenubar.tsx
import * as React from 'react';
import AddIcon from '@mui/icons-material/Add';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import {
  Menubar,
  MenuRoot,
  MenuTrigger,
  MenuPortal,
  MenuPositioner,
  MenuPopup,
  MenuItem,
  MenuSeparator,
} from './components/Menubar';

export default function IconItemsMenubar() {
  return (
    <Menubar>
      <MenuRoot>
        <MenuTrigger>File</MenuTrigger>
        <MenuPortal>
          <MenuPositioner sideOffset={4} alignOffset={-2}>
            <MenuPopup>
              <MenuItem icon={<AddIcon fontSize="small" />}>New</MenuItem>
              <MenuItem icon={<FolderOpenIcon fontSize="small" />}>Open…</MenuItem>
              <MenuItem icon={<SaveIcon fontSize="small" />}>Save</MenuItem>
              <MenuSeparator />
              <MenuItem icon={<PrintIcon fontSize="small" />}>Print…</MenuItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </MenuRoot>

      <MenuRoot>
        <MenuTrigger>Edit</MenuTrigger>
        <MenuPortal>
          <MenuPositioner sideOffset={4} alignOffset={-2}>
            <MenuPopup>
              <MenuItem icon={<UndoIcon fontSize="small" />}>Undo</MenuItem>
              <MenuItem icon={<RedoIcon fontSize="small" />}>Redo</MenuItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </MenuRoot>
    </Menubar>
  );
}
```

## グループのラベル（Group labels）

ラベルを付けたグループで、メニューの項目を論理的な節に分けて整理します。

デモ「GroupLabelMenubar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menubar/#group-labels)）

![デモ「GroupLabelMenubar」の画面](/images/mui-complete-manual/components/menubar/GroupLabelMenubar.png =700x)

:::details GroupLabelMenubar.tsx（コード、124行）
```tsx:GroupLabelMenubar.tsx
import * as React from 'react';
import InfoIcon from '@mui/icons-material/Info';
import SettingsIcon from '@mui/icons-material/Settings';
import BuildIcon from '@mui/icons-material/Build';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import TimelineIcon from '@mui/icons-material/Timeline';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import TuneIcon from '@mui/icons-material/Tune';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import {
  Menubar,
  MenuRoot,
  MenuTrigger,
  MenuPortal,
  MenuPositioner,
  MenuPopup,
  MenuItem,
  MenuSeparator,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  MenuGroup,
  MenuGroupLabel,
} from './components/Menubar';

export default function GroupLabelMenubar() {
  return (
    <Menubar>
      <MenuRoot>
        <MenuTrigger>App</MenuTrigger>
        <MenuPortal>
          <MenuPositioner sideOffset={4} alignOffset={-2}>
            <MenuPopup>
              <MenuGroup>
                <MenuGroupLabel>General</MenuGroupLabel>
                <MenuItem icon={<InfoIcon fontSize="small" />}>About</MenuItem>
                <MenuItem icon={<SettingsIcon fontSize="small" />}>
                  Settings...
                </MenuItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuSubmenuRoot>
                <MenuSubmenuTrigger icon={<BuildIcon fontSize="small" />}>
                  Services
                </MenuSubmenuTrigger>
                <MenuPortal>
                  <MenuPositioner alignOffset={-4}>
                    <MenuPopup>
                      <MenuGroup>
                        <MenuGroupLabel>Development</MenuGroupLabel>
                        <MenuItem icon={<MonitorHeartIcon fontSize="small" />}>
                          Activity Monitor
                        </MenuItem>
                        <MenuItem icon={<TimelineIcon fontSize="small" />}>
                          System Trace
                        </MenuItem>
                        <MenuItem icon={<InsertDriveFileIcon fontSize="small" />}>
                          File Activity
                        </MenuItem>
                      </MenuGroup>
                      <MenuSeparator />
                      <MenuGroup>
                        <MenuGroupLabel>Shortcuts</MenuGroupLabel>
                        <MenuItem icon={<ToggleOnIcon fontSize="small" />}>
                          Toggle Gate
                        </MenuItem>
                        <MenuItem icon={<TuneIcon fontSize="small" />}>
                          Services Settings...
                        </MenuItem>
                      </MenuGroup>
                    </MenuPopup>
                  </MenuPositioner>
                </MenuPortal>
              </MenuSubmenuRoot>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>Window</MenuGroupLabel>
                <MenuItem icon={<VisibilityOffIcon fontSize="small" />}>
                  Hide App
                </MenuItem>
                <MenuItem icon={<VisibilityOffIcon fontSize="small" />}>
                  Hide Others
                </MenuItem>
                <MenuItem icon={<VisibilityIcon fontSize="small" />}>
                  Show All
                </MenuItem>
              </MenuGroup>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </MenuRoot>

      <MenuRoot>
        <MenuTrigger>Edit</MenuTrigger>
        <MenuPortal>
          <MenuPositioner sideOffset={4}>
            <MenuPopup>
              <MenuGroup>
                <MenuGroupLabel>History</MenuGroupLabel>
                <MenuItem icon={<UndoIcon fontSize="small" />}>Undo</MenuItem>
                <MenuItem icon={<RedoIcon fontSize="small" />}>Redo</MenuItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>Clipboard</MenuGroupLabel>
                <MenuItem icon={<ContentCutIcon fontSize="small" />}>Cut</MenuItem>
                <MenuItem icon={<ContentCopyIcon fontSize="small" />}>Copy</MenuItem>
                <MenuItem icon={<ContentPasteIcon fontSize="small" />}>
                  Paste
                </MenuItem>
              </MenuGroup>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </MenuRoot>
    </Menubar>
  );
}
```
:::

## Base UIのAPI（Base UI API）

すべてのpropsの完全なリファレンスは、次のドキュメントを参照してください。

- [`Menubar`](https://base-ui.com/react/components/menubar#api-reference)
- [`Menu`](https://base-ui.com/react/components/menu#api-reference)

# APIリファレンス

## Menu API

ReactのMenuコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [App Bar](https://mui.com/material-ui/react-app-bar/)
- [Menu](https://mui.com/material-ui/react-menu/)

### インポート（Import）
```jsx
import Menu from '@mui/material/Menu';
// or
import { Menu } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Popover](https://mui.com/material-ui/api/popover/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| anchorEl | HTML element\| func | \- | HTML要素、またはそれを返す関数です。メニューの位置を決めるのに使います。 |
| autoFocus | bool | true | true（既定）の場合、フォーカスできる子要素が無ければ\[role="menu"\]にフォーカスします。無効になっている子要素はフォーカスできません。このpropをfalseにすると、フォーカスは親のモーダルのコンテナに置かれます。アクセシビリティに大きく影響するので、ほかの方法でフォーカスを管理している場合にだけ検討してください。 |
| children | node | \- | メニューの内容です。ふつうはMenuItemを入れます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#menu-api)を参照してください。 |
| disableAutoFocusItem | bool | false | メニューを開いたとき、アクティブなアイテムではなく\[role="menu"\]にフォーカスします。ただし、autoFocusもfalseにした場合はフォーカスしません。既定の動作を使わないことは、WAI-ARIAのオーサリングプラクティスに従わないことを意味します。アクセシビリティへの影響に配慮してください。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"escapeKeyDown"、"backdropClick"、"tabKeyDown"のいずれかです。 |
| PopoverClasses | object | \- | [Popover](https://mui.com/material-ui/api/popover/)要素に適用するclasses propです。 |
| slotProps | { backdrop?: func\| object, list?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, list?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | トランジションの長さ（ms）、または'auto' |
| variant | 'menu'\| 'selectedMenu' | 'selectedMenu' | 使うバリアントです。選択されたアイテムが最初のフォーカスに影響しないようにするには、menuを使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Menuでも[Popover](https://mui.com/material-ui/api/popover/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiMenu-root | Modal | popperに使うコンポーネントです。 |
| paper | .MuiMenu-paper | PopoverPaper | paperに使うコンポーネントです。 |
| list | .MuiMenu-list | MenuList | リストに使うコンポーネントです。 |
| transition |  | Grow | transitionスロットに使うコンポーネントです。 |
| backdrop |  | Backdrop | backdropスロットに使うコンポーネントです。 |

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Menu/Menu.js)を見ることを検討してください。

## MenuItem API

ReactのMenuItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Menu](https://mui.com/material-ui/react-menu/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

### インポート（Import）
```jsx
import MenuItem from '@mui/material/MenuItem';
// or
import { MenuItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoFocus | bool | false | trueの場合、最初のマウントのときにリストの項目にフォーカスします。値がfalseからtrueに変わったときにもフォーカスします。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| dense | bool | false | trueの場合、キーボードとマウスでの入力向けに詰めた縦のpaddingを使います。このpropの既定値は、親のMenuコンポーネントから引き継いだ値です。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| divider | bool | false | trueの場合、メニューの項目の下に1pxの薄い境界線を加えます。 |
| focusVisibleClassName | string | \- | このpropは、キーボードのフォーカスがどの要素にあるかを見分けやすくします。要素がキーボードの操作でフォーカスを得たときに、このクラス名が適用されます。[CSSの:focus-visibleセレクター](https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo)のポリフィルです。この機能を使う理由は[こちらで説明しています](https://github.com/WICG/focus-visible/blob/HEAD/explainer.md)。必要なら、[ポリフィルを使って](https://github.com/WICG/focus-visible)ほかのコンポーネントにfocus-visibleクラスを適用できます。 |
| selected | bool | false | trueの場合、コンポーネントが選ばれた状態になります。menuitemcheckboxとmenuitemradioのroleでは、aria-checkedもこれで決まります。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| tabIndex | number | \- | ルート要素のtabIndexです。渡されない場合は、親のメニューのキーボードフォーカスの処理が管理します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、MenuItemでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiMenuItem`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiMenuItem-dense | dense | denseの場合に、ルート要素に適用されるスタイルです。 |
| .MuiMenuItem-divider | divider | divider={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiMenuItem-gutters | gutters | disableGutters={true}でない場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiMenuItem-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/MenuItem/MenuItem.js)を見ることを検討してください。

## MenuList API

ReactのMenuListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Menu](https://mui.com/material-ui/react-menu/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

### インポート（Import）
```jsx
import MenuList from '@mui/material/MenuList';
// or
import { MenuList } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

<https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/>に沿った、常に表示されるメニューです。[Menu](#menu-api)コンポーネントをカスタマイズしやすくするために公開しています。単独で使う場合は、コンポーネントの中へ手動でフォーカスを移す必要があります。フォーカスがコンポーネントの中に置かれると、キーボードですべて操作できます。

### Props
[List](https://mui.com/material-ui/api/list/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoFocus | bool | false | trueの場合、\[role="menu"\]のコンテナにフォーカスし、タブ順に加えます。 |
| autoFocusItem | bool | false | trueの場合、variant="menu"のときは最初のmenuitemに、variant="selectedMenu"のときは選ばれた項目にフォーカスします。 |
| children | node | \- | MenuListの内容です。ふつうはMenuItemを入れます。 |
| disabledItemsFocusable | bool | false | trueの場合、無効になっている項目にもフォーカスできるようにします。 |
| disableListWrap | bool | false | trueの場合、メニューの項目でフォーカスが端から反対の端へ回りません。 |
| variant | 'menu'\| 'selectedMenu' | 'selectedMenu' | 使うバリアントです。選択されたアイテムが、最初のフォーカスと、アンカー要素を基準にした縦の位置に影響しないようにするには、menuを使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、MenuListでも[List](https://mui.com/material-ui/api/list/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiMenuList`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiMenuList-dense | dense | denseの場合に、ルート要素に適用されるスタイルです。 |
| .MuiMenuList-padding | padding | disablePadding={true}でない場合に、ルート要素に適用されるスタイルです。 |
| .MuiMenuList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiMenuList-subheader | subheader | サブヘッダーを指定した場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/MenuList/MenuList.js)を見ることを検討してください。
