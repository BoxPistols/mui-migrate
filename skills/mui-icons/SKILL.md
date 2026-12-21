---
name: mui-icons
description: Collect the MUI icons a product actually uses (imports from @mui/icons-material, <Icon> font icons, custom createSvgIcon and SvgIcon icons) with counts and places, and write one self-contained HTML page to search them, copy names and import lines, and spot mixed styles. Reads only; never rewrites source. / プロダクトが実際に使っているMUIのアイコン（@mui/icons-materialのimport、<Icon>のフォント、createSvgIconとSvgIconの独自のアイコン）を、使用回数と使用箇所つきで集め、ビルドもStorybookも要らない1枚のHTMLにする。名前で探し、名前とimportの1行をコピーし、書き方や変種の混在を見つける。読むだけで、ソースは書き換えない。Triggers: アイコンの一覧, 使っているアイコン, アイコンを探す, アイコンを整理, アイコンの棚卸し, icon viewer, icons-material, Material Icons, <Icon>, createSvgIcon, SvgIcon, 同じ意味のアイコン, アイコンがばらばら, deleteとdelete_outline, フォントのアイコン.
---

# 使っているアイコンの一覧（icon viewer）

MUIのプロダクトでアイコンの一覧を見る手段は、Storybookか公式サイトのことが多い。Storybookは開くのに慣れが要り、公式サイトはそのプロダクトが何を使っているかを教えない。そのため、同じ意味に別のアイコンが使われる、フォントの書き方とimportの書き方が混ざる、既にあるアイコンを知らずに似たものを足す、ということが起きる。

このスキルは、ソースを読んで「使っているアイコン・使用回数・使用箇所」を集め、ダブルクリックで開ける1枚のHTMLにする。

## 決まり

1. 読むだけで、ソースは書き換えない。書き出すのはHTML（とJSON）だけ。
2. 書き出したHTMLは、プロジェクトのコミットに入れない。置き場所は利用者に聞き、既定はカレントフォルダの`mui-icons.html`。
3. アイコンをそろえる直し（`delete`と`delete_outline`のどちらに寄せるかなど）は、一覧を見せたうえで利用者が決める。このスキルからは書き換えない。

## 手順

### 1. 集める

```bash
node <このスキルのフォルダ>/scripts/icons.mjs <プロジェクトのフォルダ> --out mui-icons.html
# mui-migrateが入っていれば同じもの
npx github:BoxPistols/mui-migrate icons <プロジェクトのフォルダ> --out mui-icons.html
```

| オプション | 意味 |
|---|---|
| `--src <dir>` | 読むフォルダ。既定は`src`があれば`src`、無ければプロジェクトの全体 |
| `--group-depth <n>` | 「まとまり別」の束ね方。既定の0はファイルのあるフォルダごと、1以上は上からn段のフォルダ |
| `--out <file>` | 書き出すHTML。既定は`mui-icons.html`。この道具が前に書き出したファイルだけを上書きし、ソースやほかのHTMLを指定すると書かずに止まる |
| `--json` | 集めた結果をJSONで出す（`--out`を付けなければHTMLは書かない） |
| `--lang en` | 画面と出力を英語にする（環境変数`MUI_MIGRATE_LANG=en`でも同じ） |

読むのは`.ts`・`.tsx`・`.js`・`.jsx`・`.mjs`・`.cjs`で、`node_modules`や`dist`などの組み立てた結果は外す。構文の解析にはプロジェクトのtypescript（5か6）を使い、無ければmui-migrateに同梱のものを使う。

### 2. 集めるもの

| 書き方 | 例 | 数え方 |
|---|---|---|
| import | `import AddIcon from '@mui/icons-material/Add'`、`import { Add } from '@mui/icons-material'`、`Icons.Add` | importした名前を参照した箇所ごとに1回 |
| フォント | `<Icon>add</Icon>`、`<Icon baseClassName="material-icons-outlined">delete</Icon>` | 要素ごとに1回。`baseClassName`から変種を決める |
| 独自のSVG | `createSvgIcon(<path d="…" />, 'Name')`、`<SvgIcon>…</SvgIcon>`を返す部品 | 定義した名前を参照した箇所ごとに1回 |

- `add`（フォント）と`Add`（import）は同じアイコンとして1件にまとめ、書き方と変種（Filled・Outlined・Rounded・Sharp・TwoTone）の内訳を持つ。
- 数字で始まる名前は、`@mui/icons-material`の付け方で語に直す（`3d_rotation`→`ThreeDRotation`、`20mp`→`TwentyZeroMp`）。途中の数字は数字のまま（`filter_1`→`Filter1`）。
- `<Icon>{name}</Icon>`や`Icons[name]`のように名前を式で組み立てた箇所は数えられないので、「数えられなかった箇所」としてファイルと行を出す。
- 形と実在の確認は、プロジェクトに入っている`@mui/icons-material`の定義から取る（外のCDNを読まない）。入っていなければ、形は描かず実在は「未確認」にする。

### 3. 見せる

書き出したHTMLのフルパスを利用者に伝え、要約の数を添える。画面では次ができる。

- 名前で探す（`add_circle`でも`AddCircle`でも当たる）
- 「全アイコン」「まとまり別」「独自のSVG」を切り替える
- カードを押して名前をコピーし、「…」のボタンで詳細を開く（importの1行、フォントの1行、変種ごとの実在、使用箇所）
- ライトとダークを切り替える（既定はOSの設定）

キーボードだけで、検索・タブ（矢印キー）・カード・詳細の開閉（Escで閉じる）・コピーができる。

### 4. 次の一手を提案する

一覧から、そろえる候補を番号つきの選択肢で出す。

- 書き方が混ざっているアイコン（「書き方が混在」の印）: importかフォントのどちらに寄せるか
- 変種が混ざっているアイコン（「変種が混在」の印）: どの変種に寄せるか
- `@mui/icons-material`に見つからない名前: 名前の誤りか、v9で消えたアイコン（`mui-migrate upgrade-check`でも数える）
- 使用回数が1回だけのアイコンと、同じ意味に見える別のアイコン（例: `Delete`と`DeleteOutline`）

## 限り

- 文字の並びでなく構文で読むが、型は解かない。アイコンを別の部品に包んで名前を変えて渡すと、包んだ部品の参照として数える（独自のSVGのときだけ）。
- 独自のSVGの形は、値が文字で書いてある`path`・`circle`などだけを取る。値をpropsで受け取る部品は、名前と定義のファイルだけを出す。
- 別名のパス（`@/icons/...`）からのimportは場所を解けないので、同じ名前の独自のSVGが1つだけのときに結ぶ。
