---
title: バージョンを上げる
---

## 何を扱うか

Material UIをv5から最新のv9まで上げるときに、各段階で何が変わるかと、公式が勧める進め方を説明します。公式の移行の手引きは、v5からv6、v6からv7、v7からv9の3つに分かれています。この章はその3つと、Gridの移行、廃止された書き方の移行のページを元にしています。

## 各段階で変わること

公式の手引きに書かれている主なものを、段階ごとに並べます。すべての変更は各手引きにあります。

{{demo tour-upgrade/UpgradePath}}

### v5からv6

- 必要な条件: React 17以上（v5と同じ）。TypeScript 4.7以上。Node.js 14以上。IE 11は対象外
- 主な壊れる変更: UMDのバンドルの削除。`Grid2`の大きさのpropsが`size`と`offset`に。`ListItem`の`button`などの削除。Accordionの見出しが`<h3>`で包まれる
- codemod: `v6.0.0/grid-v2-props`、`v6.0.0/list-item-button-prop`、`v6.0.0/styled`、`v6.0.0/sx-prop`、`v6.0.0/theme-v6`

### v6からv7

- 必要な条件: TypeScript 4.9以上
- 主な壊れる変更: `package.json`の`exports`による2段以上の深さのimportの禁止。`Grid`が`GridLegacy`に、`Grid2`が`Grid`に改名。`InputLabel`の`size="normal"`が`"medium"`に。v5で廃止した`createMuiTheme`や`Hidden`などの削除。`@mui/lab`の一部の部品が`@mui/material`へ
- codemod: `v7.0.0/grid-props`、`v7.0.0/input-label-size-normal-medium`、`v7.0.0/lab-removed-components`

### v7からv9

- 必要な条件: 既定の対象のブラウザがChrome 117、Firefox 121、Safari 17.0などに上がる
- 主な壊れる変更: 廃止されていた書き方の削除（system propsを含む）。`GridLegacy`の削除。`Grid`の`direction="column"`の削除。`Dialog`と`Modal`の`disableEscapeKeyDown`の削除。末尾が`Outline`のアイコン23個の削除
- codemod: `deprecations/<名前>`の各codemod、`v9.0.0/system-props`

### Reactとほかのパッケージのバージョン

React 18以前を使っているときは、v6とv7の手引きが、`react-is`を使っている`react`と同じバージョンにそろえるよう書いています。v6以降は`react-is@19`を使っていて、ずれるとpropsの型の検査で実行時のエラーが出ることがあるためです。v9の手引きには、ReactとTypeScriptの最低のバージョンの記載がありません。v9で対応する範囲は[インストールと最初の画面](getting-started.md)の「対応する環境」にあります。

いっしょに使っているMUIのパッケージ（`@mui/icons-material`、`@mui/system`、`@mui/lab`、`@mui/material-nextjs`、`@mui/utils`など）も、同じバージョンに上げます。MUI Xのパッケージ（`@mui/x-data-grid`など）はバージョンの付け方が別で、v6とv7の手引きは、上げる作業のあいだは変えないよう書いています。

## v8が無いこと

公式の「Versions」の表にはv8の行がありますが、リリースノートの欄は空です。リリースの予定の表は、v7.0.0（2025年3月）の次がv9.0.0（2026年4月）です。v9の手引きも、v7からv9へ上げる手順として書かれています。v8を飛ばした理由は、読んだページには書かれていませんでした。

## 進め方

公式の手引きが勧めていることを、順に並べます。

1. 段階ごとの手引きに沿って、1つずつ上げます。v6とv7の手引きは、ReactやTypeScriptを上げたあと、アプリがエラーなしで動くことを確かめ、変更をコミットしてから次へ進むよう書いています
2. 廃止された書き方は、次の大きなバージョンで削除されます。v6とv7の手引きは、使い始めるときにすぐ直す必要はないとしていますが、v9では削除されているので、v7のうちに直しておきます。廃止された書き方のcodemodは、次のコマンドでまとめて実行できます

```bash
npx @mui/codemod@latest deprecations/all <path>
```

3. 各段階のcodemodを実行し、codemodが扱わない箇所を手で直します。たとえばGridのcodemodは、`styled(Grid)`や`Grid`を包んだ部品を書き換えません
4. Gridの移行は、Material UIのバージョンを上げ終えてから行うよう、Gridの手引きが書いています

v6で入った`theme.applyStyles()`は、ダークの見た目を`theme.palette.mode`の分岐で書く代わりの書き方です。v7からは、CSS変数とライト・ダークの両方を持つテーマで、モードを切り替えても`theme.palette.mode`が変わらなくなりました。書き方は[ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く](palette-mode-apply-styles.md)で扱います。

v9で削除されたsystem propsは、codemodで`sx`に移せます。

```bash
npx @mui/codemod@latest v9.0.0/system-props <path/to/folder>
```

```tsx
// 変更前（v9では使えない）
<Typography mt={2} color="text.secondary">Tasks</Typography>

// 変更後
<Typography sx={{ mt: 2, color: 'text.secondary' }}>Tasks</Typography>
```

codemodは、書かれていた場所のまま`sx`に移します。移したあとの`sx`を残すか、styledの部品やテーマに移すかは、[sx・styled・テーマの使い分け](choosing.md)で決めます。

## Gridの書き方の変更

v7で、それまでの`Grid`は`GridLegacy`に、v6で安定した`Grid2`は`Grid`に名前が替わりました。v9で`GridLegacy`は削除されています。今の`Grid`では、`item`と`zeroMinWidth`は要らず、画面の幅ごとの大きさは`size`に書きます。`xs`のように`true`を渡していたものは`size="grow"`にします。

```tsx
// src/TaskGrid.tsx
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

type Task = { id: string; name: string };

export default function TaskGrid({ tasks }: { tasks: Task[] }) {
  return (
    <Grid container spacing={2}>
      {tasks.map((task) => (
        <Grid key={task.id} size={{ xs: 12, sm: 6 }}>
          <Paper>{task.name}</Paper>
        </Grid>
      ))}
    </Grid>
  );
}
```

`GridLegacy`から移すときのcodemodは`v7.0.0/grid-props`です。先にimportを`@mui/material/Grid`に替えてから実行します。並べ方そのものは[Box・Stack・Grid・Containerで並べる](layout.md)で扱います。

## つまずきやすい点

- 今の`Grid`は負のmarginを使わず、項目の間を`gap`で空けます。`Grid`の`container`は、既定では親の幅いっぱいに広がりません。広げるときは`sx={{ width: '100%' }}`か、親がflexなら`sx={{ flexGrow: 1 }}`を付けます
- `Grid`で縦に並べていた（`direction="column"`）箇所は、v9では`Stack`に替えます
- v7からは、`@mui/material/styles/createTheme`のような2段以上の深さのimportがバンドラーで止められます。`@mui/material/styles`から読み込みます。テーマの型を広げる`declare module`も、`@mui/material/styles`に向けます
- v9で削除された`ErrorOutline`のようなアイコンは、名前に`d`を足すだけでは同じ見た目にならないことがあります。`ErrorOutlined`は塗りつぶした円です。同じ見た目にするには`ErrorOutlineOutlined`を使います
- v9では、`<button>`を描く部品（`Button`など）の`component`に、`<div>`のようなボタンでない要素を描く部品を渡すとき、`nativeButton={false}`を付けます。付け忘れると開発中に警告が出ます

## 確かめ方

- 各段階で、型の検査とテストを実行し、アプリがエラーなしで動くことを確かめてからコミットします
- テストの書き換えが要ることがあります。v6では、波紋の表示が変わったため、`fireEvent`のクリックを`act`と`await`で包みます。v7では、本番のビルドで`@mui/icons-material`のアイコンに既定の`data-testid`が付かなくなりました。v9では、jsdomやhappy-domの判定のしかたが変わり、CIの結果が変わることがあります
- 開発中のコンソールに出る警告を見ます。公式は、次の大きなバージョンで壊れる変更を開発中の警告で知らせています
- 見た目の変化は、上げる前と後の画面を撮って比べます。mui-migrateの公開サイト https://mui-migrate.netlify.app/ には、変換の前後の画面を並べて比べる画面があります

## MUI公式のページ

- [Upgrade to v9](https://mui.com/material-ui/migration/upgrade-to-v9/)
- [Upgrade to v7](https://mui.com/material-ui/migration/upgrade-to-v7/)
- [Upgrade to v6](https://mui.com/material-ui/migration/upgrade-to-v6/)
- [Upgrade to Grid v2](https://mui.com/material-ui/migration/upgrade-to-grid-v2/)
- [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/)
- [Material UI Versions](https://mui.com/material-ui/getting-started/versions/)
