---
title: 日本語の表示とテスト
---

## 何を扱うか

MUIの既定の言語は英語（米国）です。この章は、ページ送りのような部品が自分で出す文言を日本語にする方法と、日本語のフォントをテーマで指定する方法を説明します。後半では、公式のTestingのページが勧めるテストの書き方を、タスク一覧の部品の例で示します。

## 部品の文言を日本語にする

部品が自分で出す文言は、テーマにlocaleを渡して、アプリ全体でまとめて切り替えます。localeは`@mui/material/locale`からimportし、`createTheme`の2つめの引数に渡します。公式の対応している言語の一覧に、日本語は次の名前で載っています。

| 言語 | BCP 47の言語タグ | importの名前 |
| --- | --- | --- |
| Japanese | ja-JP | `jaJP` |

```tsx
import { createTheme } from '@mui/material/styles';
import { jaJP } from '@mui/material/locale';

export const theme = createTheme(
  {
    typography: {
      fontFamily: ['"Noto Sans JP"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'].join(','),
    },
  },
  jaJP,
);
```

作ったテーマは、いつもどおり`ThemeProvider`でアプリを包んで渡します。公式のページの例では、TablePaginationの1ページの行数や件数の表示が、渡したlocaleの言語に変わります。

{{demo tour-localization-and-testing/JapaneseLocale}}

公式のページに書かれている注意は次のとおりです。

- Data GridとData Grid Proは、独自のlocalizationのページを持っています
- 訳を自分で作るときや、英語の文言を変えたいときは、GitHubにあるlocaleのファイル（`packages/mui-material/src/locale/index.ts`）をプロジェクトに写し、直してから、そのファイルのlocaleをimportします
- 右から左へ書く言語は別のガイドで扱っています

テーマの作り方そのものは[テーマを作る](theme-basics.md)にあります。

## 日本語のフォントを指定する

フォントは`theme.typography.fontFamily`で変えます。公式の例は、既定のRobotoの代わりにシステムのフォントを使う指定を、名前の配列を`join(',')`でつないで書いています。上の例は、その並びの先頭に日本語のフォントを足したものです。CSSの`font-family`と同じく、先頭のフォントが使えないときは次の候補が使われます。

文字の大きさについて、公式の`typography.fontSize`の例には、中国語と日本語は文字が大きく見えることが多いので小さめの値が合うことがある、という注記があります。`fontSize`の既定値は14です。

```tsx
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  typography: {
    // 公式の例の値。日本語の文字は大きく見えやすいので、既定の14より小さくしている
    fontSize: 12,
  },
});
```

`<html>`の文字の大きさを変えているときは、`typography.htmlFontSize`でその値をMUIに伝えます。公式は、`<html>`の文字の大きさを変えると、ブラウザで文字を大きくしている利用者の設定を損なうことがあると書いています。

フォントのファイルを自分の配信元から読み込むときは、`woff2`のファイルをimportし、`@font-face`をCssBaselineのスタイルの上書きで宣言します。`@font-face`を複数書くときは、先に書いた宣言が置き換わらないよう、文字列のCSSで書きます。文字の大きさをsxで上書きしない理由は[文字の大きさはsxで上書きせず、Typographyのvariantで指定する](typography-variant.md)にあります。

## テストについて公式が書いていること

公式のTestingのページは短く、書かれているのは次のことです。

- アプリのテストは、MUIに強く結び付けずに書くことを勧めています。MUI自身の部品も内部ではそう試験しています
- この書き方を正面から支える道具として`@testing-library/react`を挙げています
- たとえばTextFieldを描いたとき、テストはMUIのTextFieldの部品そのものを探すのではなく、`input`や`[role="textbox"]`を探すべきだとしています
- Reactの部品の木に頼らなければ、MUIの内部の変更や、スナップショットのテストをするならcontextのproviderのような包む部品を足したときにもテストが壊れにくくなります
- スナップショットのテストは勧めていません

テストを動かす道具（`test`、`expect`、DOMの環境）については書かれていません。次の例では、テストの実行にVitestを使っています。これはこの本での選択で、公式が勧めているものではありません。

## タスク一覧を役割と名前で確かめる

確かめる部品です。TextFieldに`id`と`label`を渡し、削除のIconButtonには`aria-label`を付けます。

```tsx
// TaskList.tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';

export function TaskList() {
  const [name, setName] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);

  return (
    <Stack spacing={2}>
      <Typography variant="h6" component="h2">Tasks</Typography>
      <TextField id="task-name" label="Task name" value={name} onChange={(e) => setName(e.target.value)} />
      <Button onClick={() => { setTasks([...tasks, name]); setName(''); }}>Add task</Button>
      {tasks.map((task) => (
        <Stack key={task} direction="row" spacing={1}>
          <Typography>{task}</Typography>
          <IconButton aria-label={`Delete ${task}`} onClick={() => setTasks(tasks.filter((t) => t !== task))}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      ))}
    </Stack>
  );
}
```

テストは、MUIの部品の名前やクラス名を使わず、利用者に見える役割と名前で要素を探します。

```tsx
// TaskList.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { ThemeProvider } from '@mui/material/styles';
// 上の「部品の文言を日本語にする」で作ったテーマ
import { theme } from './theme';
import { TaskList } from './TaskList';

test('adds and deletes a task', async () => {
  render(
    <ThemeProvider theme={theme}>
      <TaskList />
    </ThemeProvider>,
  );

  // TextFieldの部品ではなく、role="textbox"とラベルの名前で探す
  fireEvent.change(screen.getByRole('textbox', { name: 'Task name' }), { target: { value: 'Write report' } });
  // ボタンのクリックは、波紋の表示の更新を待つためにactとawaitで包む
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Add task' })); });

  // アイコンだけのボタンも、aria-labelの名前で探せる
  const deleteButton = screen.getByRole('button', { name: 'Delete Write report' });
  await act(async () => { fireEvent.click(deleteButton); });
  expect(screen.queryByRole('button', { name: 'Delete Write report' })).toBeNull();
});
```

`getByRole`は、当たる要素が無いと例外を投げてテストを落とします。そのため、TextFieldの`label`やIconButtonの`aria-label`を付け忘れると、このテストは要素を見つけられずに落ちます。アクセシビリティの指定は[アクセシビリティ](accessibility.md)で扱っています。

ラベルを入力欄の上に置くテーマ（[フォームを作る](forms.md)）を入れても、このテストは書き換えずに済みます。テーマが変えるのはラベルの場所と大きさだけです。TextFieldのラベルは`<label>`要素のままで、`for`で入力欄の`id`に結び付いているので、`getByRole('textbox', { name: 'Task name' })`や`getByLabelText('Task name')`で同じ入力欄が見つかります。

## つまずきやすい点

- Data Gridを使うときは、このページの手順だけで済ませず、Data Gridのlocalizationのページも確かめます
- `fontFamily`に`'Noto Sans JP'`のように空白を含む名前を書くときは、公式の例の`'"Segoe UI"'`と同じく、名前を引用符で囲みます
- `.MuiTextField-root`のようなクラス名や、部品の木の形でテストの要素を探すと、MUIの内部が変わったときに壊れます。公式は`input`や`role`で探すよう書いています
- ボタン、Checkbox、Chip、Radio Group、Switch、Tabsへの`fireEvent`を`act`と`await`で包まないと、Reactの警告が出ます。v6で波紋の表示の作りが変わったためで、公式のv6への手引きに書かれています。ほかのバージョンでの変更は[バージョンを上げる](upgrade.md)にまとめています
- テストの`render`をThemeProviderで包まないと、テーマに渡したlocaleやフォントの指定は当たりません。文言を確かめるテストでは、アプリと同じテーマで包みます

## 確かめ方

- TablePaginationのように文言を出す部品を画面に置き、表示が日本語に変わっているかを見ます
- ブラウザの開発者ツールで文字の要素を選び、使われているフォントが`fontFamily`の先頭のものになっているかを見ます
- テストで、ラベルを一時的に消してみて、`getByRole`がテストを落とすことを確かめます。落ちないなら、そのテストは名前を確かめていません

## MUI公式のページ

- [Localization](https://mui.com/material-ui/guides/localization/)
- [Testing](https://mui.com/material-ui/guides/testing/)
- [Upgrade to v6](https://mui.com/material-ui/migration/upgrade-to-v6/)
- [Typography](https://mui.com/material-ui/customization/typography/)
