---
title: "よくある疑問"
---

sxとstyledの使い分けや、mui-migrateの動きについて、よく出る疑問への答えです。

## styledにすると速くなりますか

要素の種類によります。mui-migrateで測った範囲では、次のようになりました。

- `Box`に`sx`を付けた行と、`styled('div')`の行を比べると、styledのほうが速くなりました。MUI公式の「Performance tradeoffs」の表と同じ向きです。ただし差は公式の表ほど大きくありませんでした
- 公式が回避策として挙げる「親の1つの`sx`に子セレクタで書き、各行は素の`div`にする」書き方が、測った中でいちばん速くなりました。3,000行の再描画で、行ごとの`Box`と`sx`の約半分の時間でした
- `ListItem`や`Typography`のようなMUIの部品の行では、最初に描く時間の差は、測るたびのばらつきと同じくらいでした。部品そのものの描画にかかる時間のほうが大きいためです。一方で、行を描き直す時間は、3回測った3回ともstyledのほうが長くなりました（3,000行で6〜8%）
- 見本の`TaskList`も同じ傾向でした。最初に描く時間は変換の前後で変わらず、描き直す時間は変換後のほうが3回とも約3%長くなりました

このため、mui-migrateは速さを主な理由にしていません。ループの中をstyledにするのは、使い回す見た目に名前を付けて、行の構造と見た目を分けて読めるようにするためです。数値は画面の「速さの測定」で見られます。測った環境と違う端末では結果が変わることがあります。

参考: [MUI System: Performance tradeoffs](https://mui.com/system/getting-started/usage/#performance-tradeoffs)

![見本「RowRerender」の画面](/images/mui-complete-manual/book/rule-qa/RowRerender.png =700x)

:::details RowRerender.tsx（コード、72行）
```tsx:RowRerender.tsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// mui-migrateの速さの測定（visual-test/bench）で、同じ見た目の行を3,000行描き直した時間の中央の値。
// 2026-12-13、Apple M2・Chromium 159で12回測った結果。端末が違えば値は変わる
type Row = { label: string; code: string; ms: number };

const rows: Row[] = [
  { label: '行ごとにBoxとsx', code: '<Box sx={…}>', ms: 65.7 },
  { label: '行ごとにstyledの部品', code: "styled('div')", ms: 51.0 },
  { label: '親の1つのsxに子のセレクタ', code: "sx={{ '& .row': … }}", ms: 32.0 },
];

const MAX = 70;

const Chart = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '220px 1fr',
  alignItems: 'center',
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(1.25),
  width: '100%',
}));

const Name = styled('div')({ display: 'flex', flexDirection: 'column' });

const NameText = styled(Typography)({ fontSize: 14, fontWeight: 700 });

const Code = styled('code')(({ theme }) => ({ fontFamily: 'monospace', fontSize: 12, color: theme.palette.text.secondary }));

const Track = styled('div')({ display: 'flex', alignItems: 'center' });

// 棒の長さは値に比例させる。幅はCSS変数で渡す
const Bar = styled('div')(({ theme }) => ({
  height: 20,
  width: 'calc(var(--ratio) * 85%)',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.primary.main,
}));

const Value = styled(Typography)(({ theme }) => ({ fontSize: 13, marginLeft: theme.spacing(1), fontVariantNumeric: 'tabular-nums' }));

const Caption = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary, marginTop: theme.spacing(1.5) }));

function BarRow({ row }: { row: Row }) {
  return (
    <>
      <Name>
        <NameText>{row.label}</NameText>
        <Code>{row.code}</Code>
      </Name>
      <Track>
        <Bar style={{ '--ratio': row.ms / MAX } as React.CSSProperties} />
        <Value>{row.ms.toFixed(1)}ms</Value>
      </Track>
    </>
  );
}

export default function RowRerender() {
  return (
    <Box sx={{ width: '100%' }}>
      <Chart>
        {rows.map((row) => (
          <BarRow key={row.label} row={row} />
        ))}
      </Chart>
      <Caption>同じ見た目の行を3,000行描き直した時間（中央の値）。2026-12-13、Apple M2・Chromium 159で12回測った。端末が違えば値は変わる</Caption>
    </Box>
  );
}
```
:::

## 全部styledにしたほうが、書き方がそろってよいのでは

そろいますが、読みにくくなります。1回しか使わない見た目まで部品にすると、ファイルの末尾に部品の定義が並び、JSXを読むたびに定義の場所まで移動することになります。MUIの公式ドキュメントも、1つの要素だけの調整にはsxを勧めています。

mui-migrateが既定でループの中だけをstyledにするのはこのためです。すべてをstyledにしたいときは`--all`を付けます。

参考: [How to customize: The sx prop](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)

## sxとstyle（ふつうのstyle属性）は何が違いますか

`style`はブラウザの機能で、テーマの値（`text.secondary`や`spacing`）、hover、画面の幅ごとの指定（`{ xs: 1, md: 2 }`）が使えません。`sx`はMUIの機能で、これらが使えます。

見た目の指定には`sx`かstyledを使い、`style`は行ごとに変わる数値をCSS変数で渡すときだけに使います（「ループの変数で変わる見た目は、propsかCSS変数で渡す」を参照）。

参考: [The sx prop](https://mui.com/system/getting-started/the-sx-prop/)

## palette.modeの分岐で、ダークでも動いているように見えます

テーマに`cssVariables: true`を付けていなければ、動きます。付けると、ライトとダークの切り替えをCSSが行うようになり、JavaScriptから見えるテーマはライトのままなので、分岐はいつもライトの側を選びます。

`theme.applyStyles('dark', …)`は、どちらのテーマでも正しく動きます。あとから`cssVariables`を有効にしても壊れないように、最初から`applyStyles`で書いてください。

参考: [CSS theme variables: Applying dark styles](https://mui.com/material-ui/customization/css-theme-variables/usage/#applying-dark-styles)

## theme.varsとtheme.paletteは、どちらを使いますか

テーマに`cssVariables: true`があれば`theme.vars.palette.*`、無ければ`theme.palette.*`です。`theme.vars`は色をCSS変数（`var(--mui-palette-text-secondary)`）で返すので、ライトとダークの切り替えに追従します。

CLIの`convert`とESLintの`--fix`は、どちらのテーマか分からなくても動くように、既定では`(theme.vars || theme).palette.*`と書きます。CSS変数のテーマでは`theme.vars`が、そうでないテーマでは`theme`が使われます。MUIの部品自身が使っている書き方で、下の型の設定も要りません。`theme.vars.palette.*`に揃えるときは設定の`useVars`を`true`に（CLIでは`--vars`）、`theme.palette.*`に揃えるときは`false`に（CLIでは`--no-vars`）します。

TypeScriptで`theme.vars`を使うと、「`theme.vars`はundefinedかもしれない」という型の誤りが出ます。MUIの既定では`theme.vars`の型が有効でないためです。プロジェクトのどこか1つのファイル（tsconfig.jsonの対象に入るもの）に、次の1行を足します。

```tsx
import type {} from '@mui/material/themeCssVarsAugmentation';
```

参考: [CSS theme variables: Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)

## 変換で作られた部品の名前が`TaskListTypography`のようになります

名前は、ファイル名と要素の名前から機械的に付けています。役割を表す名前（`TaskRow`、`TaskName`）に変えてください。エディタの「名前の変更」を使えば、使っている箇所も一緒に変わります。

## 直書きの色を、なぜ自動で直さないのですか

`#1c2320`をどのテーマの色に当てるかは、見た目の判断だからです。近い色を機械的に選ぶと、ライトでは合っていてもダークで意図と違う色になることがあります。mui-migrateは、プロジェクトの設定（`tokens`）に対応が書かれた色だけを直し、それ以外は「人が決める箇所」として知らせます。設定の書き方は「直書きの色はテーマの色にする」の解説にあります。

参考: [Palette: Default colors](https://mui.com/material-ui/customization/palette/#default-colors)

## variant="h6"にすると、見出しになってしまいませんか

なります。Typographyの`variant="h6"`は、既定では`<h6>`の要素を描きます。そのため、mui-migrateは`component="p"`を一緒に付けて、元の`<p>`のままにします。見出しにしたいときは`component="p"`を外してください。

参考: [Typography: Changing the semantic element](https://mui.com/material-ui/react-typography/#changing-the-semantic-element)

## 見た目が変わっていないことは、どう確かめますか

`visual-test`フォルダで`npm run compare`（手順は「sx・styled・テーマの使い分け」の章の「見た目が変わっていないか確かめる」）を実行します。変換の手順ごとに、ライトとダーク、幅375pxと1280px、hoverの前後を撮り、1つ前の手順と画素単位で比べます。直したことで見た目が変わった箇所（ダークで読めなかった文字が読めるようになった、など）は「意図した差」として分けて表示します。

ただし、比べて分かるのは「変わっていない」ことだけです。変換の前から崩れていた見た目は、比べても見つかりません。ライトとダークの両方を、画面で一度は目で見てください。

## 既存のコードは、一度に全部変換したほうがよいですか

いいえ。ファイルごとに、別のコミットにして変換してください。機能の変更と同じコミットに混ぜると、レビューのときにどちらの変更か見分けられなくなります。プラグインの`touched`モードは、作業したファイルの古いsxを、作業の後に別のコミットで直すよう提案します。

## AIに作業を頼むとき、どう伝えればよいですか

このプラグインを入れていれば、AIがMUIの画面を書くときに`mui-styling`のSkillが読まれ、ここに書いた決まりで書きます。編集のたびにHookが変更した行を調べ、違反があれば直させます。頼む側は「MUIの決まりに従って」と書く必要はありません。

AIが書いたコードの理由を知りたいときは、「この変更の理由を、解説のページを引いて説明して」と頼むと、該当する解説とMUI公式のページを示して説明します。

## 自分のプロジェクトがcssVariables: trueかは、どう確かめますか

テーマを作るコードを探し、`createTheme({ cssVariables: true, ... })`のように`cssVariables`が`true`になっているかを見ます。もう1つの確かめ方は、ブラウザで画面を開き、開発者ツールで`<html>`の要素のスタイルを見ることです。`--mui-palette-primary-main`のような`--mui-`で始まる変数が並んでいれば、CSS変数のテーマです。

CSS変数のテーマでは、`palette.mode`の分岐がダークで効かないので、`theme.applyStyles`で書きます（「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」を参照）。CSS変数のテーマでない場合も`theme.applyStyles`は使えるので、書き方は同じで構いません。

参考: [CSS theme variables](https://mui.com/material-ui/customization/css-theme-variables/overview/)

## プラグインを入れていないとき、AIにどう頼めばよいですか

解説のファイルを読むよう、頼む文に書きます。そのまま貼れる文の例は「sx・styled・テーマの使い分け」の章の「AIへの頼み方」にあります。ポイントは3つです。直す前に`rules/start.md`の使い分けの表と、当たる解説を読ませること。自動で決められない箇所（色の当て先など）は直させずに一覧にさせること。直した箇所ごとに、当たる解説とMUI公式のURLを添えさせることです。

## sxのborderRadiusの数値は、なぜ余白と倍率が違うのですか

sxの数値は、指定ごとにテーマの別の値を掛けます。余白（`p`、`m`、`gap`）はテーマの`spacing`（既定は8px）を掛け、角の丸さ（`borderRadius`）はテーマの`shape.borderRadius`（既定は4px）を掛けます。このため`p: 1`は8px、`borderRadius: 1`は4pxです。`borderRadius: 2`は8pxで、余白の`p: 1`と同じになります。

styledやテーマの`styleOverrides`では掛け算をしないので、pxの数値で書きます。sxからstyledに移すとき、`borderRadius: 1`を`borderRadius: 1`のまま写すと1pxになります。mui-migrateの`convert`はこの掛け算をして書き換えます。

参考: [The sx prop: Borders](https://mui.com/system/getting-started/the-sx-prop/#borders)

## どのバージョンのMUIで使えますか

MUI v6以降を前提にしています。変換後のコードが使う`theme.applyStyles`は、v6のドキュメントから載っていて、v5のドキュメントには載っていません。見本はv9.6で確かめています。v9では`Grid`の`item`と`xs`が無くなり、`size={{ xs: 6, md: 3 }}`の形になります。mui-migrateはGridの書き換えは行いません。

MUI v5のプロジェクトでも、ループの中のsxをstyledにする変換と、直書きの値の検査は使えます。ただし変換後のコードが`theme.applyStyles`や`theme.vars`を使う箇所は、v5では動かないことがあります。`convert`に`--no-vars`を付けると`theme.vars.palette`ではなく`theme.palette`で書きます。v5で使うときは、変換後に画面で確かめ、MUIのバージョンを上げる作業とは別のコミットに分けてください。

参考: [Upgrade to Grid v2: Remove legacy props](https://mui.com/material-ui/migration/upgrade-to-grid-v2/#2-remove-legacy-props)
