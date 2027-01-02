---
id: icons
title: アイコンはMaterial Iconsから選び、無いものだけcreateSvgIconで作る
summary: MUIの画面のアイコンは、Material Iconsをパスから読み込み、系統を1つにそろえます。一覧に無いものだけを同じ作りで自作し、色は直に書かず親の文字色を継がせます。
refs:
  - Icons | https://mui.com/material-ui/icons/
  - Material Icons | https://mui.com/material-ui/material-icons/
  - SvgIcon API | https://mui.com/material-ui/api/svg-icon/
  - Minimizing bundle size | https://mui.com/material-ui/guides/minimizing-bundle-size/
---

## 何が問題か

MUIの画面に別のアイコンのセット（lucide-reactなど）を混ぜると、次のずれが出ます。

- 作りが違う：Material Iconsは24pxの格子に面で描き、lucideは線（stroke）で描きます。並べると太さと余白がそろいません
- テーマが届かない：別のセットの部品は`color="primary"`や`fontSize="small"`を受け取りません。Buttonの`startIcon`（20px）のように、MUIが部品の中で決める大きさも当たりません
- 選び方が2通りになる：依存が1つ増え、同じプロジェクトの中で「どちらのセットから選ぶか」を毎回決めることになります

自作のアイコンで色を直に書く（`fill="#1976d2"`）と、ダークに切り替えても色が変わらず、テーマの色を変えても追従しません。

## どう直すか

読み込み方は、`@mui/icons-material`から、パスで既定の書き出しを読み込み、名前の末尾に`Icon`を付けます（`import DeleteIcon from '@mui/icons-material/Delete'`）。公式は、`import { Delete } from '@mui/icons-material'`のようにまとめて読み込む書き方は、開発中の起動と再ビルドを遅くするとしています。

系統は1つにそろえます。Filled（既定）、Outlined、Rounded、TwoTone、Sharpのうちプロジェクトで1つを決め、すべてのアイコンをその系統で読み込みます（Outlinedなら`@mui/icons-material/DeleteOutlined`）。系統が混ざると、線の太さと角の形がそろいません。

アイコンは次の順で選びます。

1. Material Iconsの一覧（https://mui.com/material-ui/material-icons/ ）から探す
2. 無ければ、同じ意味を伝える別のアイコンで足りないかを考える（「完了」なら`CheckCircle`や`TaskAlt`）
3. それでも無ければ、`createSvgIcon`で作る

別のセットは混ぜません。公式は、Material系のコミュニティのセット（MDI、https://pictogrammers.com/library/mdi/ ）の`path`を写して`createSvgIcon`で包む使い方を案内しています。この形なら、作りがそろったまま数を増やせます。

自作するときの決まりは次のとおりです。

- `@mui/material/utils`の`createSvgIcon`で作る。呼ぶ側は、Material Iconsと同じく`color`・`fontSize`・`titleAccess`を使えます
- 変数の名前は末尾に`Icon`を付け、2つめの引数（表示名）には付けない（`createSvgIcon(<path … />, 'TaskStack')`）
- 24×24の格子（`viewBox="0 0 24 24"`、既定のまま）で、外周に2pxの余白を残し、内側の20×20に描く。Material Iconsと同じ作りです
- 面で描き、`path`に`fill`や`stroke`の色を書かない。SvgIconが`fill: currentColor`を当てるので、親の文字色になります
- 選んだ系統に形を合わせる。Outlinedなら中を抜き、Roundedなら角を丸めます

色と大きさは、値を直に書かず名前で渡します。

- `color`を書かなければ、親の文字色を継ぎます。ライトとダークの切り替えは、親の文字色が変わることで追従します
- テーマの色は`color="primary"`、`color="action"`のように名前で渡す。`htmlColor`や`sx`に色の値を書かない
- 大きさは`fontSize="small"`（20px）、`"medium"`（24px、既定）、`"large"`（35px）、`"inherit"`（周りの文字と同じ）から選ぶ
- プロジェクト全体の既定を変えるときは、テーマの`components.MuiSvgIcon.defaultProps`に書く。Material Iconsにも自作のアイコンにも効きます

読み上げは、飾りのアイコンなら何もしません（`aria-hidden`が付きます）。意味を持つアイコンには`titleAccess`を、アイコンだけのボタンには`IconButton`の`aria-label`を付けます。

ほかの書き方との使い分けは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
// 別のセットを混ぜ、Material Iconsはまとめて読み込んでいる
import { Check, X } from 'lucide-react';
import { Delete, Add } from '@mui/icons-material';

// 色を直に書いた自作のアイコン。ダークでも色が変わらない
const TaskStackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <path fill="#1976d2" d="M4 4h12v12H4z" />
  </svg>
);
```

## 正解例

```tsx
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { createSvgIcon } from '@mui/material/utils';
// このプロジェクトのアイコンはOutlinedにそろえる
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

// 一覧に無いものだけ作る。内側の20×20に描き、中を抜いてOutlinedに合わせ、色は書かない
const TaskStackIcon = createSvgIcon(
  <path d="M2 2h16v16H2zm2 2v12h12V4zM20 6h2v16H6v-2h14z" />,
  'TaskStack',
);

export default function TaskToolbar() {
  return (
    <>
      <Button startIcon={<AddOutlinedIcon />}>タスクを追加</Button>
      <IconButton aria-label="タスクを削除">
        <DeleteOutlinedIcon />
      </IconButton>
      <TaskStackIcon color="action" titleAccess="まとめたタスク" />
    </>
  );
}
```

## 確かめ方

- まとめての読み込みと、ほかのセットの読み込みが無いこと：`grep -rnE "from ['\"](@mui/icons-material|lucide-react|react-icons[^'\"]*)['\"]" src`が何も出さない
- 系統がそろっていること：`grep -rhoE "@mui/icons-material/[A-Za-z0-9]+" src | sort -u`の名前の後ろ（`Outlined`など）が1種類になっている
- アイコンの名前が実在すること：`tsc`が通る。無い名前は、パスからの読み込みがモジュールの見つからない誤りになります
- 自作のアイコンに色の値が無いこと：`fill="#`や`stroke="#`が無い。画面をダークに切り替え、周りの文字と同じ色に変わることを見る
